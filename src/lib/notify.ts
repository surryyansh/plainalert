import nodemailer from "nodemailer";
import { AlertRecord, ErrorEvent, NotificationChannel, ProjectConfig } from "./types";
import { addAlert } from "./store";

function makeId(): string {
  return `alert-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildMessage(error: ErrorEvent, projectName: string): string {
  const time = new Date(error.timestamp).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return [
    `🚨 *${projectName}* has an issue`,
    ``,
    error.plainEnglishSummary ??
      `An error was detected on ${error.url} that may be breaking a feature.`,
    ``,
    `📍 Page: ${error.url}`,
    `🔢 Occurrences: ${error.count}`,
    `🕐 First seen: ${time}`,
  ].join("\n");
}

// ---- Email ----
async function sendEmail(
  to: string,
  message: string,
  projectName: string
): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM ?? user;

  if (!host || !user || !pass) {
    console.warn("[notify] SMTP not configured – skipping email");
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const htmlBody = message
    .replace(/\n/g, "<br>")
    .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
    .replace(/🚨/g, "🚨")
    .replace(/📍/g, "📍");

  await transporter.sendMail({
    from,
    to,
    subject: `🚨 ${projectName} – Error Alert`,
    text: message,
    html: `<p style="font-family:sans-serif;line-height:1.6">${htmlBody}</p>`,
  });

  return true;
}

// ---- Slack ----
async function sendSlack(webhookUrl: string, message: string): Promise<boolean> {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: message }),
  });
  return res.ok;
}

// ---- WhatsApp (Twilio) ----
async function sendWhatsapp(to: string, message: string): Promise<boolean> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM ?? "whatsapp:+14155238886";

  if (!accountSid || !authToken) {
    console.warn("[notify] Twilio not configured – skipping WhatsApp");
    return false;
  }

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const body = new URLSearchParams({
    From: from,
    To: `whatsapp:${to}`,
    Body: message,
  });

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${accountSid}:${authToken}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  return res.ok;
}

// ---- Main dispatcher ----
export async function dispatchAlerts(
  error: ErrorEvent,
  project: ProjectConfig
): Promise<AlertRecord[]> {
  const message = buildMessage(error, project.name);
  const records: AlertRecord[] = [];

  async function attempt(channel: NotificationChannel, fn: () => Promise<boolean>) {
    let success = false;
    try {
      success = await fn();
    } catch (err) {
      console.error(`[notify] ${channel} failed:`, err);
    }
    const record = addAlert({
      id: makeId(),
      projectId: project.id,
      errorId: error.id,
      channel,
      message,
      sentAt: new Date().toISOString(),
      success,
    });
    records.push(record);
  }

  const tasks: Promise<void>[] = [];

  if (project.notifyEmail) {
    tasks.push(attempt("email", () => sendEmail(project.notifyEmail!, message, project.name)));
  }
  if (project.notifySlack) {
    tasks.push(attempt("slack", () => sendSlack(project.notifySlack!, message)));
  }
  if (project.notifyWhatsapp) {
    tasks.push(attempt("whatsapp", () => sendWhatsapp(project.notifyWhatsapp!, message)));
  }

  await Promise.allSettled(tasks);
  return records;
}
