/**
 * GET /api/snippet?projectId=xxx
 * Returns the JavaScript monitoring snippet for the given project.
 */
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const projectId = req.nextUrl.searchParams.get("projectId");
  if (!projectId) {
    return NextResponse.json({ error: "projectId is required" }, { status: 400 });
  }

  const host =
    process.env.NEXT_PUBLIC_APP_URL ??
    `${req.nextUrl.protocol}//${req.nextUrl.host}`;

  const snippet = buildSnippet(projectId, host);

  return new NextResponse(snippet, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript",
      "Cache-Control": "no-store",
    },
  });
}

function buildSnippet(projectId: string, host: string): string {
  return `/* PlainAlert monitoring snippet – auto-generated */
(function () {
  var PROJECT_ID = ${JSON.stringify(projectId)};
  var INGEST_URL = ${JSON.stringify(host + "/api/ingest")};

  function send(errorMessage, errorStack) {
    try {
      fetch(INGEST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: PROJECT_ID,
          errorMessage: errorMessage,
          errorStack: errorStack || "",
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
        keepalive: true,
      }).catch(function () {});
    } catch (e) {}
  }

  // Catch unhandled errors
  window.addEventListener("error", function (event) {
    var msg = event.message || String(event.error);
    var stack = event.error && event.error.stack ? event.error.stack : "";
    send(msg, stack);
  });

  // Catch unhandled promise rejections
  window.addEventListener("unhandledrejection", function (event) {
    var reason = event.reason;
    var msg =
      reason instanceof Error
        ? reason.message
        : typeof reason === "string"
        ? reason
        : JSON.stringify(reason);
    var stack = reason instanceof Error && reason.stack ? reason.stack : "";
    send(msg, stack);
  });

  // Patch fetch to catch API errors silently
  var _fetch = window.fetch;
  window.fetch = function () {
    return _fetch.apply(this, arguments).then(function (res) {
      if (!res.ok) {
        send(
          "Fetch failed: " + res.status + " " + res.statusText + " on " + (arguments[0] || "unknown URL"),
          ""
        );
      }
      return res;
    });
  };

  console.log("[PlainAlert] Monitoring active for project: " + PROJECT_ID);
})();
`;
}
