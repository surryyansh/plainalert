import Link from "next/link";

const BEFORE_AFTER = [
  {
    before:
      "TypeError: Cannot read properties of undefined (reading 'id') at checkout.js:42",
    after:
      "Your checkout button is crashing because the customer's cart is empty when the page loads. Customers cannot complete purchases. Check your cart loading logic.",
  },
  {
    before:
      "Error: Stripe API key not found – sk_live_xxx is invalid at stripe.js:18",
    after:
      "Your Stripe payment system can't connect because the API key is wrong. Go to your hosting dashboard → Environment Variables and fix STRIPE_SECRET_KEY.",
  },
  {
    before:
      "ReferenceError: emailjs is not defined at sendConfirmation (order-confirm.js:9)",
    after:
      "The order confirmation email can't be sent because a required tool didn't load. Customers are buying but NOT getting confirmation emails.",
  },
];

const STEPS = [
  {
    number: "1",
    title: "Create a project",
    description:
      "Enter your app name and where you want to receive alerts — email, Slack, or WhatsApp.",
  },
  {
    number: "2",
    title: "Paste one line of code",
    description:
      'Add a single <script> tag to your app\'s HTML. That\'s it. No SDK, no config files.',
  },
  {
    number: "3",
    title: "Get plain-English alerts",
    description:
      'When something breaks, you\'ll get a message like "Your checkout button has been failing for 14 visitors because of an API key error."',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <nav className="border-b border-neutral-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-red-500 flex items-center justify-center text-sm font-bold text-white">
              !
            </div>
            <span className="font-semibold text-white">PlainAlert</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/setup"
              className="text-sm bg-white text-neutral-950 px-3 py-1.5 rounded-lg font-medium hover:bg-neutral-200 transition-colors"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Built for non-technical founders
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
            Your app breaks.
            <br />
            <span className="text-red-400">You find out from a customer.</span>
          </h1>

          <p className="text-lg text-neutral-400 leading-relaxed mb-8 max-w-xl mx-auto">
            PlainAlert watches your app for errors and sends you a plain-English
            explanation — not a confusing stack trace — via WhatsApp, Slack, or
            email.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/setup"
              className="bg-white text-neutral-950 px-6 py-3 rounded-xl font-semibold hover:bg-neutral-200 transition-colors"
            >
              Set up monitoring — free →
            </Link>
            <Link
              href="/dashboard"
              className="border border-neutral-700 text-neutral-300 px-6 py-3 rounded-xl font-medium hover:border-neutral-500 hover:text-white transition-colors"
            >
              View demo dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="px-6 py-16 border-t border-neutral-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-3">
            Stop reading stack traces
          </h2>
          <p className="text-neutral-400 text-center text-sm mb-10">
            We translate developer jargon into something you can actually act on.
          </p>

          <div className="space-y-4">
            {BEFORE_AFTER.map((item, i) => (
              <div
                key={i}
                className="grid md:grid-cols-2 gap-px bg-neutral-800 rounded-xl overflow-hidden"
              >
                <div className="bg-neutral-950 p-5">
                  <p className="text-xs font-medium text-red-400 uppercase tracking-wide mb-2">
                    What your app reports
                  </p>
                  <code className="text-xs text-neutral-500 leading-relaxed block font-mono">
                    {item.before}
                  </code>
                </div>
                <div className="bg-neutral-900 p-5">
                  <p className="text-xs font-medium text-emerald-400 uppercase tracking-wide mb-2">
                    What PlainAlert sends you
                  </p>
                  <p className="text-sm text-neutral-200 leading-relaxed">
                    {item.after}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 border-t border-neutral-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-10">
            How it works
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-6"
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-sm font-bold text-white mb-4">
                  {step.number}
                </div>
                <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Snippet preview */}
      <section className="px-6 py-16 border-t border-neutral-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            One line of code. That&apos;s it.
          </h2>
          <p className="text-neutral-400 text-sm mb-8">
            No SDK to install. No config files. Just paste this before your
            closing{" "}
            <code className="bg-neutral-800 text-neutral-200 px-1 rounded">
              &lt;/body&gt;
            </code>{" "}
            tag.
          </p>
          <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-5 text-left">
            <pre className="text-sm font-mono text-emerald-300 overflow-x-auto">
              {`<script
  src="https://your-app.vercel.app/api/snippet?projectId=my-shop"
  async>
</script>`}
            </pre>
          </div>
        </div>
      </section>

      {/* Notification channels */}
      <section className="px-6 py-16 border-t border-neutral-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-3">
            Get alerts where you already are
          </h2>
          <p className="text-neutral-400 text-center text-sm mb-10">
            No new app to check. Alerts come straight to you.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: "📱", label: "WhatsApp", desc: "Instant message to your phone" },
              { icon: "💬", label: "Slack", desc: "Alert in your team's channel" },
              { icon: "✉️", label: "Email", desc: "Straight to your inbox" },
            ].map((ch) => (
              <div
                key={ch.label}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 text-center"
              >
                <div className="text-3xl mb-3">{ch.icon}</div>
                <p className="font-semibold text-white text-sm mb-1">{ch.label}</p>
                <p className="text-xs text-neutral-500">{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 border-t border-neutral-800 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stop finding out from customers.
          </h2>
          <p className="text-neutral-400 mb-8">
            Set up in 2 minutes. No credit card. No developer needed.
          </p>
          <Link
            href="/setup"
            className="inline-block bg-white text-neutral-950 px-8 py-3.5 rounded-xl font-bold text-base hover:bg-neutral-200 transition-colors"
          >
            Start monitoring your app →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 px-6 py-6 text-center text-xs text-neutral-600">
        PlainAlert — Plain-English error monitoring for non-technical founders
      </footer>
    </div>
  );
}
