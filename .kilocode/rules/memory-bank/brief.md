# Project Brief: PlainAlert

## Purpose

PlainAlert is a lightweight error monitoring tool designed for non-technical founders who build apps with AI coding assistants. When their app breaks, they get a plain-English explanation — not a confusing stack trace — via WhatsApp, Slack, or email.

## Target Users

- Non-technical founders who built their app with AI (Cursor, Lovable, Bolt, etc.)
- Solo builders who don't have a developer to interpret errors
- Small teams where the founder is the only one watching the app

## Core Use Case

User pastes a single `<script>` tag into their app. PlainAlert:
1. Captures JavaScript errors automatically
2. Uses GPT-4o-mini to translate them into plain English
3. Sends an alert via email, Slack, or WhatsApp when errors cross a threshold
4. Shows all errors on a dashboard with plain-English explanations

## Key Requirements

### Must Have

- Single-line installation (one `<script>` tag)
- Plain-English error explanations (no developer jargon)
- Multi-channel alerts: email, Slack, WhatsApp
- Dashboard showing errors grouped by project
- Setup flow: create project → get snippet

### Nice to Have

- Alert thresholds (don't alert on every error, only after N occurrences)
- Grouping of identical errors by signature
- Demo data seeded for first-time visitors

## Success Metrics

- Non-technical user can set up monitoring in under 2 minutes
- Alerts are readable without any technical knowledge
- Clean, zero-error TypeScript setup

## Constraints

- Minimal dependencies
- Framework: Next.js 16 + React 19 + Tailwind CSS 4
- Package manager: Bun
- Storage: in-memory (upgrade to database via recipe when needed)
