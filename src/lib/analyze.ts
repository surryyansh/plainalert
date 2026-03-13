import OpenAI from "openai";

let client: OpenAI | null = null;

function getClient(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  if (!client) client = new OpenAI({ apiKey: key });
  return client;
}

export async function analyzeError(
  errorMessage: string,
  errorStack: string | undefined,
  url: string
): Promise<string> {
  const ai = getClient();

  if (!ai) {
    // Fallback: produce a readable message without an API key
    return buildFallback(errorMessage, url);
  }

  const prompt = `You are an assistant that helps non-technical app founders understand errors in their web apps.

A user's app reported the following JavaScript error:
URL: ${url}
Error: ${errorMessage}
${errorStack ? `Stack trace:\n${errorStack}` : ""}

Write a 2-3 sentence plain-English explanation of:
1. What went wrong (no jargon)
2. Which feature is broken
3. The most likely fix or next step

Be specific, actionable, and empathetic. Do NOT use developer terms like "stack trace", "undefined", "null pointer", "runtime", etc. Write as if you're texting a friend who built the app.`;

  try {
    const response = await ai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200,
      temperature: 0.4,
    });
    return (
      response.choices[0]?.message?.content?.trim() ??
      buildFallback(errorMessage, url)
    );
  } catch {
    return buildFallback(errorMessage, url);
  }
}

function buildFallback(errorMessage: string, url: string): string {
  const page = url.split("/").pop() || url;

  if (/stripe|payment|checkout/i.test(errorMessage + url)) {
    return `Something went wrong with the payment system on the ${page} page. Customers may not be able to complete purchases. Check that your Stripe API keys are set correctly in your hosting dashboard.`;
  }
  if (/api.key|not found|invalid key/i.test(errorMessage)) {
    return `A required service key or password is missing in your app's settings. This is preventing a feature from working. Check your environment variables in your hosting dashboard.`;
  }
  if (/cannot read|undefined|null/i.test(errorMessage)) {
    return `A piece of information your app expected wasn't there when it was needed. This caused a feature on the ${page} page to stop working. This often happens after a recent update — try checking what changed recently.`;
  }
  return `An unexpected error occurred on the ${page} page that is preventing a feature from working correctly. You may want to check your recent changes or contact your developer.`;
}
