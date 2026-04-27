import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign in — Sophia for Agencies",
  description:
    "Sign in to your Sophia partner dashboard to manage client sites, train new personas, and view per-client analytics.",
};

export default function SignInPage() {
  return (
    <main
      id="main"
      className="relative min-h-dvh bg-obsidian noise-overlay overflow-hidden"
    >
      {/* Ambient gold bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/8 blur-[120px]"
      />

      <div className="relative grid min-h-dvh place-items-center px-6 py-16">
        <div className="w-full max-w-md">
          {/* Wordmark */}
          <div className="mb-12 text-center">
            <Link
              href="/"
              aria-label="Sophia for Agencies — home"
              className="inline-flex items-baseline gap-1.5"
            >
              <span className="font-serif italic text-md tracking-tight text-ink-primary">
                Sophia
              </span>
              <span className="text-2xs uppercase tracking-[0.2em] text-ink-tertiary">
                for agencies
              </span>
            </Link>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-hairline bg-elevated p-8 shadow-glass">
            <h1 className="text-2xl font-medium text-ink-primary">
              Welcome back.
            </h1>
            <p className="mt-2 text-sm text-ink-tertiary">
              Sign in to your partner dashboard.
            </p>

            <div className="mt-8">
              <SignInForm />
            </div>

            <p className="mt-8 border-t border-hairline pt-6 text-center text-xs text-ink-tertiary">
              No partner account yet?{" "}
              <Link
                href="/partners"
                className="text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
              >
                Apply to the partner program →
              </Link>
            </p>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-2xs font-mono text-ink-tertiary">
            <Link href="/" className="hover:text-ink-secondary transition-colors">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
