/**
 * GET  /api/projects          – list all projects
 * POST /api/projects          – create / update a project
 */
import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, upsertProject } from "@/lib/store";
import { ProjectConfig } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getAllProjects());
}

export async function POST(req: NextRequest) {
  let body: Partial<ProjectConfig>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.name) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }

  const id =
    body.id ??
    body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
      "-" +
      Math.random().toString(36).slice(2, 6);

  const project = upsertProject({
    id,
    name: body.name,
    notifyEmail: body.notifyEmail,
    notifySlack: body.notifySlack,
    notifyWhatsapp: body.notifyWhatsapp,
    alertThreshold: body.alertThreshold ?? 3,
    createdAt: body.createdAt ?? new Date().toISOString(),
  });

  return NextResponse.json(project, { status: 201 });
}
