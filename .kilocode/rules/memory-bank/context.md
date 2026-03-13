# Active Context: PlainAlert

## Current State

**App Status**: ✅ Fully functional — PlainAlert monitoring app built

PlainAlert is a lightweight error monitoring tool for non-technical founders. It captures JavaScript errors from any web app via a single `<script>` tag, uses GPT-4o-mini to translate stack traces into plain English, and sends alerts via email, Slack, or WhatsApp.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] **PlainAlert full application built:**
  - [x] `src/lib/types.ts` — shared TypeScript types (ErrorEvent, ProjectConfig, AlertRecord)
  - [x] `src/lib/store.ts` — in-memory store with seeded demo data
  - [x] `src/lib/analyze.ts` — OpenAI GPT-4o-mini error analysis with fallback
  - [x] `src/lib/notify.ts` — email (nodemailer), Slack (webhook), WhatsApp (Twilio) dispatchers
  - [x] `src/app/api/ingest/route.ts` — POST endpoint for the monitoring snippet
  - [x] `src/app/api/errors/route.ts` — GET errors by project
  - [x] `src/app/api/projects/route.ts` — GET/POST projects
  - [x] `src/app/api/alerts/route.ts` — GET alerts history
  - [x] `src/app/api/snippet/route.ts` — serves the JS monitoring snippet
  - [x] `src/app/page.tsx` — landing page with hero, before/after, how-it-works
  - [x] `src/app/dashboard/page.tsx` — error dashboard grouped by project
  - [x] `src/app/setup/page.tsx` — server wrapper for setup page
  - [x] `src/app/setup/SetupForm.tsx` — client form (create project → get snippet)
  - [x] `src/components/ui/Badge.tsx` — badge component
  - [x] `src/components/ui/Card.tsx` — card component

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Landing page | ✅ Ready |
| `src/app/layout.tsx` | Root layout | ✅ Ready |
| `src/app/dashboard/page.tsx` | Error dashboard | ✅ Ready |
| `src/app/setup/page.tsx` | Project setup | ✅ Ready |
| `src/app/setup/SetupForm.tsx` | Setup client form | ✅ Ready |
| `src/app/api/ingest/route.ts` | Error ingestion + LLM | ✅ Ready |
| `src/app/api/errors/route.ts` | List errors | ✅ Ready |
| `src/app/api/projects/route.ts` | CRUD projects | ✅ Ready |
| `src/app/api/alerts/route.ts` | Alert history | ✅ Ready |
| `src/app/api/snippet/route.ts` | JS snippet server | ✅ Ready |
| `src/lib/types.ts` | Shared types | ✅ Ready |
| `src/lib/store.ts` | In-memory store + demo seed | ✅ Ready |
| `src/lib/analyze.ts` | LLM error analysis | ✅ Ready |
| `src/lib/notify.ts` | Notification dispatchers | ✅ Ready |
| `src/components/ui/` | Shared UI | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Required Environment Variables

| Variable | Purpose |
|----------|---------|
| `OPENAI_API_KEY` | GPT-4o-mini error analysis (optional – fallback used if missing) |
| `SMTP_HOST` | Email SMTP server |
| `SMTP_PORT` | Email SMTP port (default 587) |
| `SMTP_USER` | Email SMTP username |
| `SMTP_PASS` | Email SMTP password |
| `SMTP_FROM` | From address for emails |
| `TWILIO_ACCOUNT_SID` | Twilio for WhatsApp alerts |
| `TWILIO_AUTH_TOKEN` | Twilio auth |
| `TWILIO_WHATSAPP_FROM` | Twilio WhatsApp sender number |
| `NEXT_PUBLIC_APP_URL` | Public URL for snippet generation |

## User Flow

1. Visit `/` — landing page explains the product
2. Click "Get started" → `/setup` — enter app name + notification preferences
3. Receive snippet: `<script src="/api/snippet?projectId=xxx" async></script>`
4. Paste into app's HTML before `</body>`
5. Errors auto-captured → LLM analysis → alert sent when threshold crossed
6. View all errors at `/dashboard`

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-03-13 | Built full PlainAlert application — error monitoring, LLM analysis, multi-channel notifications, dashboard, landing page |
