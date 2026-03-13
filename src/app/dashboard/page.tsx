import Link from "next/link";
import { getAllErrors, getAllProjects } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ErrorEvent } from "@/lib/types";

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function severityVariant(count: number): "red" | "yellow" | "green" {
  if (count >= 10) return "red";
  if (count >= 3) return "yellow";
  return "green";
}

function ErrorRow({ error }: { error: ErrorEvent }) {
  const variant = severityVariant(error.count);
  const page = (() => {
    try {
      return new URL(error.url).pathname;
    } catch {
      return error.url;
    }
  })();

  return (
    <div className="p-4 border-b border-neutral-800 last:border-0 hover:bg-neutral-800/40 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Plain-English summary */}
          {error.plainEnglishSummary ? (
            <p className="text-sm text-neutral-100 leading-relaxed mb-2">
              {error.plainEnglishSummary}
            </p>
          ) : null}
          {/* Raw error for reference */}
          <p className="text-xs font-mono text-neutral-500 truncate">
            {error.errorMessage}
          </p>
          <div className="flex items-center gap-3 mt-2 text-xs text-neutral-500">
            <span>{page}</span>
            <span>·</span>
            <span>{relativeTime(error.timestamp)}</span>
            {error.alerted && (
              <>
                <span>·</span>
                <span className="text-emerald-500">✓ Alert sent</span>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <Badge variant={variant}>{error.count}x</Badge>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const projects = getAllProjects();
  const allErrors = getAllErrors();

  const totalErrors = allErrors.length;
  const alertedErrors = allErrors.filter((e) => e.alerted).length;
  const criticalErrors = allErrors.filter((e) => e.count >= 10).length;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <nav className="border-b border-neutral-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-red-500 flex items-center justify-center text-sm font-bold">
              !
            </div>
            <span className="font-semibold text-white">PlainAlert</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/setup"
              className="text-sm bg-white text-neutral-950 px-3 py-1.5 rounded-lg font-medium hover:bg-neutral-200 transition-colors"
            >
              + New Project
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
          <p className="text-neutral-400 text-sm">
            Plain-English error alerts for your apps
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">
              Unique Errors
            </p>
            <p className="text-3xl font-bold text-white">{totalErrors}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">
              Alerts Sent
            </p>
            <p className="text-3xl font-bold text-emerald-400">{alertedErrors}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">
              Critical (10+ hits)
            </p>
            <p className="text-3xl font-bold text-red-400">{criticalErrors}</p>
          </Card>
        </div>

        {/* Errors by project */}
        {projects.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-neutral-400 mb-4">No projects yet.</p>
            <Link
              href="/setup"
              className="inline-flex items-center gap-2 bg-white text-neutral-950 px-4 py-2 rounded-lg font-medium hover:bg-neutral-200 transition-colors text-sm"
            >
              Set up your first project →
            </Link>
          </Card>
        ) : (
          <div className="space-y-6">
            {projects.map((project) => {
              const errors = allErrors.filter(
                (e) => e.projectId === project.id
              );
              const hasErrors = errors.length > 0;

              return (
                <div key={project.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h2 className="font-semibold text-white">
                        {project.name}
                      </h2>
                      {hasErrors && (
                        <Badge
                          variant={
                            errors.some((e) => e.count >= 10)
                              ? "red"
                              : errors.some((e) => e.count >= 3)
                              ? "yellow"
                              : "green"
                          }
                        >
                          {errors.length} issue{errors.length !== 1 ? "s" : ""}
                        </Badge>
                      )}
                    </div>
                    <Link
                      href={`/setup?projectId=${project.id}`}
                      className="text-xs text-neutral-500 hover:text-white transition-colors"
                    >
                      Manage →
                    </Link>
                  </div>

                  <Card>
                    {!hasErrors ? (
                      <div className="p-6 text-center text-neutral-500 text-sm">
                        No errors detected yet — your app looks healthy!
                      </div>
                    ) : (
                      errors.map((error) => (
                        <ErrorRow key={error.id} error={error} />
                      ))
                    )}
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
