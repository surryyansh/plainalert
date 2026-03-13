/**
 * In-memory store for error events, project configs, and alert records.
 * In production you'd replace this with a database (Drizzle + SQLite, etc.).
 */

import { AlertRecord, ErrorEvent, ProjectConfig } from "./types";

// Singleton maps keyed by id
const errors = new Map<string, ErrorEvent>();
const projects = new Map<string, ProjectConfig>();
const alerts = new Map<string, AlertRecord>();

// ------- Projects -------

export function getProject(id: string): ProjectConfig | undefined {
  return projects.get(id);
}

export function getAllProjects(): ProjectConfig[] {
  return Array.from(projects.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function upsertProject(project: ProjectConfig): ProjectConfig {
  projects.set(project.id, project);
  return project;
}

// Seed a demo project so the dashboard isn't empty on first load
function seedDemo() {
  const demoId = "demo-project";
  if (!projects.has(demoId)) {
    upsertProject({
      id: demoId,
      name: "My Stripe Shop",
      notifyEmail: "founder@example.com",
      alertThreshold: 3,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    });
  }

  const demoErrors: ErrorEvent[] = [
    {
      id: "err-001",
      projectId: demoId,
      timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
      errorMessage: "TypeError: Cannot read properties of undefined (reading 'id')",
      errorStack:
        "TypeError: Cannot read properties of undefined (reading 'id')\n    at checkout (checkout.js:42)\n    at HTMLButtonElement.onclick",
      url: "https://my-shop.vercel.app/checkout",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)",
      plainEnglishSummary:
        "Your checkout button is crashing because the customer's cart data is empty when the page loads. This is likely caused by a timing issue where the cart hasn't finished loading before the checkout process starts.",
      count: 14,
      alerted: true,
    },
    {
      id: "err-002",
      projectId: demoId,
      timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
      errorMessage: "Error: Stripe API key not found – sk_live_xxx is invalid",
      errorStack:
        "Error: Stripe API key not found\n    at createPaymentIntent (stripe.js:18)\n    at async POST /api/checkout",
      url: "https://my-shop.vercel.app/api/checkout",
      userAgent: "node/20.0",
      plainEnglishSummary:
        "Your Stripe payment system can't connect because the API key is missing or incorrect. Go to your Vercel dashboard → Settings → Environment Variables and make sure STRIPE_SECRET_KEY is set correctly.",
      count: 6,
      alerted: true,
    },
    {
      id: "err-003",
      projectId: demoId,
      timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      errorMessage: "ReferenceError: emailjs is not defined",
      errorStack:
        "ReferenceError: emailjs is not defined\n    at sendConfirmation (order-confirm.js:9)",
      url: "https://my-shop.vercel.app/order-complete",
      userAgent: "Mozilla/5.0 (Windows NT 10.0)",
      plainEnglishSummary:
        "The order confirmation email can't be sent because the EmailJS library failed to load. This is often caused by an ad blocker or a missing script tag. Customers are completing purchases but NOT receiving confirmation emails.",
      count: 2,
      alerted: false,
    },
  ];

  for (const e of demoErrors) {
    if (!errors.has(e.id)) errors.set(e.id, e);
  }
}

seedDemo();

// ------- Errors -------

export function getError(id: string): ErrorEvent | undefined {
  return errors.get(id);
}

export function getErrorsForProject(projectId: string): ErrorEvent[] {
  return Array.from(errors.values())
    .filter((e) => e.projectId === projectId)
    .sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
}

export function getAllErrors(): ErrorEvent[] {
  return Array.from(errors.values()).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export function upsertError(event: ErrorEvent): ErrorEvent {
  errors.set(event.id, event);
  return event;
}

// ------- Alerts -------

export function addAlert(alert: AlertRecord): AlertRecord {
  alerts.set(alert.id, alert);
  return alert;
}

export function getAlertsForProject(projectId: string): AlertRecord[] {
  return Array.from(alerts.values())
    .filter((a) => a.projectId === projectId)
    .sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
}

export function getAllAlerts(): AlertRecord[] {
  return Array.from(alerts.values()).sort(
    (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
  );
}
