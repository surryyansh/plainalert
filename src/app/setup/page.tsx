import Link from "next/link";
import { getProject } from "@/lib/store";
import SetupForm from "./SetupForm";

interface Props {
  searchParams: Promise<{ projectId?: string }>;
}

export default async function SetupPage({ searchParams }: Props) {
  const { projectId } = await searchParams;
  const existing = projectId ? getProject(projectId) : undefined;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <nav className="border-b border-neutral-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-red-500 flex items-center justify-center text-sm font-bold">
              !
            </div>
            <span className="font-semibold text-white">PlainAlert</span>
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-neutral-400 hover:text-white transition-colors"
          >
            Dashboard →
          </Link>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            {existing ? `Edit "${existing.name}"` : "Set up monitoring"}
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed">
            {existing
              ? "Update your project settings and notification preferences."
              : "Get a one-line snippet to paste into your app. We'll watch for errors and explain them in plain English."}
          </p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <SetupForm existing={existing} />
        </div>
      </div>
    </div>
  );
}
