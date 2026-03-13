export type NotificationChannel = "email" | "slack" | "whatsapp";

export interface ErrorEvent {
  id: string;
  projectId: string;
  timestamp: string;
  // Raw error info from the snippet
  errorMessage: string;
  errorStack?: string;
  url: string;
  userAgent?: string;
  // LLM-generated plain-English explanation
  plainEnglishSummary?: string;
  // Grouped occurrence count
  count: number;
  // Whether an alert has been sent
  alerted: boolean;
}

export interface ProjectConfig {
  id: string;
  name: string;
  // Notification settings
  notifyEmail?: string;
  notifySlack?: string; // Slack webhook URL
  notifyWhatsapp?: string; // Twilio-style phone number
  // Alert threshold: number of occurrences before alerting
  alertThreshold: number;
  createdAt: string;
}

export interface AlertRecord {
  id: string;
  projectId: string;
  errorId: string;
  channel: NotificationChannel;
  message: string;
  sentAt: string;
  success: boolean;
}
