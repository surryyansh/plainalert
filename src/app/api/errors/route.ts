/**
 * GET /api/errors?projectId=xxx
 * Returns recent errors for a project (or all errors if no projectId).
 */
import { NextRequest, NextResponse } from "next/server";
import { getAllErrors, getErrorsForProject } from "@/lib/store";

export async function GET(req: NextRequest) {
  const projectId = req.nextUrl.searchParams.get("projectId");
  const errors = projectId ? getErrorsForProject(projectId) : getAllErrors();
  return NextResponse.json(errors);
}
