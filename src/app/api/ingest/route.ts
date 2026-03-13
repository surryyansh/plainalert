/**
 * POST /api/ingest
 * Receives error events from the monitoring snippet.
 * Runs LLM analysis and dispatches notifications when threshold is met.
 */

import { NextRequest, NextResponse } from "next/server";
import { analyzeError } from "@/lib/analyze";
import { dispatchAlerts } from "@/lib/notify";
import {
  getAllErrors,
  getProject,
  upsertError,
  upsertProject,
} from "@/lib/store";
import { ErrorEvent } from "@/lib/types";

function makeId(): string {
  return `err-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeSignature(msg: string): string {
  // Strip memory addresses and line numbers to group similar errors together
  return msg.replace(/0x[0-9a-f]+/gi, "0x...").replace(/:\d+:\d+/g, ":?:?").trim();
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const {
    projectId,
    errorMessage,
    errorStack,
    url,
    userAgent,
  } = body as {
    projectId?: string;
    errorMessage?: string;
    errorStack?: string;
    url?: string;
    userAgent?: string;
  };

  if (!projectId || !errorMessage || !url) {
    return NextResponse.json(
      { error: "projectId, errorMessage and url are required" },
      { status: 400 }
    );
  }

  // Auto-create project if it doesn't exist yet (new user pasting the snippet)
  let project = getProject(projectId);
  if (!project) {
    project = upsertProject({
      id: projectId,
      name: projectId,
      alertThreshold: 3,
      createdAt: new Date().toISOString(),
    });
  }

  // Check if this error has already been seen (group by signature)
  const sig = normalizeSignature(errorMessage);
  const allErrors = getAllErrors().filter((e) => e.projectId === projectId);
  const existing = allErrors.find(
    (e) => normalizeSignature(e.errorMessage) === sig
  );

  let event: ErrorEvent;

  if (existing) {
    // Increment occurrence count
    event = upsertError({ ...existing, count: existing.count + 1 });
  } else {
    // New unique error – run LLM analysis
    const plainEnglishSummary = await analyzeError(
      errorMessage,
      errorStack as string | undefined,
      url as string
    );

    event = upsertError({
      id: makeId(),
      projectId,
      timestamp: new Date().toISOString(),
      errorMessage,
      errorStack: errorStack as string | undefined,
      url: url as string,
      userAgent: userAgent as string | undefined,
      plainEnglishSummary,
      count: 1,
      alerted: false,
    });
  }

  // Dispatch alert when threshold is crossed (only once per error)
  if (!event.alerted && event.count >= project.alertThreshold) {
    await dispatchAlerts(event, project);
    upsertError({ ...event, alerted: true });
  }

  return NextResponse.json({ ok: true, errorId: event.id });
}
