/**
 * GET /api/alerts?projectId=xxx
 * Returns alert history for a project (or all alerts).
 */
import { NextRequest, NextResponse } from "next/server";
import { getAllAlerts, getAlertsForProject } from "@/lib/store";

export async function GET(req: NextRequest) {
  const projectId = req.nextUrl.searchParams.get("projectId");
  const alerts = projectId ? getAlertsForProject(projectId) : getAllAlerts();
  return NextResponse.json(alerts);
}
