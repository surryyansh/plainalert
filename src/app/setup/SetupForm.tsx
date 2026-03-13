"use client";

import { useState } from "react";
import { ProjectConfig } from "@/lib/types";

interface Props {
  existing?: ProjectConfig;
}

export default function SetupForm({ existing }: Props) {
  const [name, setName] = useState(existing?.name ?? "");
  const [email, setEmail] = useState(existing?.notifyEmail ?? "");
  const [slack, setSlack] = useState(existing?.notifySlack ?? "");
  const [whatsapp, setWhatsapp] = useState(existing?.notifyWhatsapp ?? "");
  const [threshold, setThreshold] = useState(
    String(existing?.alertThreshold ?? 3)
  );
  const [saved, setSaved] = useState<{ id: string; name: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: existing?.id,
          name,
          notifyEmail: email || undefined,
          notifySlack: slack || undefined,
          notifyWhatsapp: whatsapp || undefined,
          alertThreshold: parseInt(threshold) || 3,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Something went wrong");
        return;
      }

      const project: ProjectConfig = await res.json();
      setSaved({ id: project.id, name: project.name });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const snippetTag = saved
    ? `<script src="${typeof window !== "undefined" ? window.location.origin : ""}/api/snippet?projectId=${saved.id}" async></script>`
    : null;

  if (saved) {
    return (
      <div className="space-y-6">
        {/* Success banner */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-5">
          <p className="text-emerald-400 font-semibold mb-1">
            ✓ &quot;{saved.name}&quot; is ready!
          </p>
          <p className="text-neutral-400 text-sm">
            Paste the snippet below into your app&apos;s HTML, right before the
            closing{" "}
            <code className="text-neutral-200 bg-neutral-800 px-1 rounded">
              &lt;/body&gt;
            </code>{" "}
            tag.
          </p>
        </div>

        {/* Snippet */}
        <div>
          <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wide mb-2">
            Your monitoring snippet
          </label>
          <div className="relative">
            <pre className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 text-sm font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap break-all">
              {snippetTag}
            </pre>
            <button
              onClick={() =>
                snippetTag && navigator.clipboard.writeText(snippetTag)
              }
              className="absolute top-3 right-3 text-xs bg-neutral-700 hover:bg-neutral-600 text-white px-2 py-1 rounded transition-colors"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-3">
          <p className="text-sm font-semibold text-white">What happens next?</p>
          <ol className="space-y-2 text-sm text-neutral-400">
            <li className="flex gap-2">
              <span className="text-neutral-600">1.</span>
              <span>
                Paste the snippet into your app and deploy.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-neutral-600">2.</span>
              <span>
                When an error occurs, PlainAlert captures it automatically.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-neutral-600">3.</span>
              <span>
                After <strong className="text-white">{threshold} occurrences</strong>, you get a plain-English alert via your chosen channel.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-neutral-600">4.</span>
              <span>
                View all errors on the{" "}
                <a href="/dashboard" className="text-blue-400 hover:underline">
                  Dashboard
                </a>
                .
              </span>
            </li>
          </ol>
        </div>

        <button
          onClick={() => setSaved(null)}
          className="text-sm text-neutral-500 hover:text-white transition-colors"
        >
          ← Edit settings
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* App name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-neutral-300 mb-1.5"
        >
          App name <span className="text-red-400">*</span>
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Stripe Shop"
          className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Alert threshold */}
      <div>
        <label
          htmlFor="threshold"
          className="block text-sm font-medium text-neutral-300 mb-1.5"
        >
          Alert me after how many occurrences?
        </label>
        <select
          id="threshold"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          className="bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="1">1 – Alert immediately</option>
          <option value="3">3 – Recommended</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      {/* Notification channels */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-neutral-300 mb-1">
          Where should we send alerts?{" "}
          <span className="text-neutral-500 font-normal">
            (at least one recommended)
          </span>
        </legend>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="flex items-center gap-2 text-xs text-neutral-500 mb-1"
          >
            <span className="text-base">✉️</span> Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Slack */}
        <div>
          <label
            htmlFor="slack"
            className="flex items-center gap-2 text-xs text-neutral-500 mb-1"
          >
            <span className="text-base">💬</span> Slack webhook URL
          </label>
          <input
            id="slack"
            type="url"
            value={slack}
            onChange={(e) => setSlack(e.target.value)}
            placeholder="https://hooks.slack.com/services/..."
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label
            htmlFor="whatsapp"
            className="flex items-center gap-2 text-xs text-neutral-500 mb-1"
          >
            <span className="text-base">📱</span> WhatsApp number (via Twilio)
          </label>
          <input
            id="whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+14155552671"
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </fieldset>

      {error && (
        <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-white text-neutral-950 py-2.5 rounded-lg font-semibold text-sm hover:bg-neutral-200 transition-colors disabled:opacity-50"
      >
        {loading
          ? "Saving…"
          : existing
          ? "Save changes"
          : "Create project & get snippet →"}
      </button>
    </form>
  );
}
