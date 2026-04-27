"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, BookOpen, Terminal, Workflow, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Code snippets ─────────────────────────────── */

const SNIPPETS = [
  {
    id: "html",
    label: "HTML",
    lang: "html",
    code: `<!-- Drop this anywhere in <head> or before </body> -->
<script
  async
  src="https://cdn.sophia.ai/widget.js"
  data-site="meridian-dental"
  data-theme="auto"
></script>`,
  },
  {
    id: "react",
    label: "React",
    lang: "tsx",
    code: `// app/layout.tsx
import { SophiaWidget } from "@sophia/react";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SophiaWidget site="meridian-dental" theme="auto" />
      </body>
    </html>
  );
}`,
  },
  {
    id: "wordpress",
    label: "WordPress",
    lang: "php",
    code: `// functions.php — paste into your theme or a code-snippets plugin.
add_action('wp_footer', function () {
  echo '<script async src="https://cdn.sophia.ai/widget.js"
          data-site="meridian-dental" data-theme="auto"></script>';
});`,
  },
] as const;

/* ─── Quickstart steps ─────────────────────────── */

const STEPS = [
  {
    n: "01",
    title: "Create a partner account",
    body: "Sign up at /partners. Approval is usually same-day. You'll get an API key and a partner dashboard.",
  },
  {
    n: "02",
    title: "Add a client site",
    body: "From the dashboard, click +Add site. Give it a slug (e.g. meridian-dental) and choose a domain.",
  },
  {
    n: "03",
    title: "Train Sophia",
    body: "Paste a URL — we crawl the site and build the knowledge base. Or upload PDFs / Word docs. Takes under 5 minutes.",
  },
  {
    n: "04",
    title: "Embed the widget",
    body: "Copy the snippet for your platform (HTML, React, WordPress, etc.) and paste into the client site. Done.",
  },
] as const;

const NEXT = [
  {
    Icon: BookOpen,
    title: "API reference",
    body: "Programmatic access for custom integrations. Webhooks, conversation export, knowledge-base sync.",
    href: "#",
  },
  {
    Icon: Terminal,
    title: "CLI",
    body: "Manage sites, deploy knowledge updates, and view live conversations from your terminal.",
    href: "#",
  },
  {
    Icon: Workflow,
    title: "Webhooks",
    body: "Forward conversations to your CRM, ticket system, or analytics pipeline in real-time.",
    href: "#",
  },
  {
    Icon: Zap,
    title: "Custom personas",
    body: "Define tone, knowledge boundaries, and fallback behavior per client. Inherit from a base persona.",
    href: "#",
  },
] as const;

/* ─── Copy-to-clipboard snippet card ────────────── */

function SnippetCard({ snippet }: { snippet: (typeof SNIPPETS)[number] }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-2xl border border-hairline bg-elevated overflow-hidden">
      <div className="flex items-center justify-between border-b border-hairline bg-obsidian/40 px-4 py-2.5">
        <span className="font-mono text-2xs uppercase tracking-[0.16em] text-ink-tertiary">
          {snippet.label}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated/60 px-3 py-1 text-2xs text-ink-secondary transition-colors duration-200 hover:border-hairline-strong hover:text-ink-primary"
        >
          {copied ? (
            <>
              <Check size={11} className="text-gold" /> Copied
            </>
          ) : (
            <>
              <Copy size={11} /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-xs font-mono text-ink-secondary leading-relaxed">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}

/* ─── Tabs ──────────────────────────────────────── */

type SnippetId = (typeof SNIPPETS)[number]["id"];

function SnippetTabs() {
  const [active, setActive] = useState<SnippetId>(SNIPPETS[0]!.id);
  const current = SNIPPETS.find((s) => s.id === active) ?? SNIPPETS[0]!;

  return (
    <div>
      <div role="tablist" aria-label="Choose a platform" className="mb-3 inline-flex flex-wrap gap-1 rounded-full border border-hairline bg-elevated/60 p-1">
        {SNIPPETS.map((s) => {
          const isActive = s.id === active;
          return (
            <button
              key={s.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActive(s.id)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200",
                isActive
                  ? "text-obsidian"
                  : "text-ink-secondary hover:text-ink-primary",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="snippet-tab"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ duration: 0.35, ease: ease.outExpo }}
                />
              )}
              <span className="relative">{s.label}</span>
            </button>
          );
        })}
      </div>
      <SnippetCard snippet={current} />
    </div>
  );
}

/* ─── Page ──────────────────────────────────────── */

export function QuickstartContent() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-mesh-gold noise-overlay">
        <Container size="narrow">
          <div className="pt-20 md:pt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: ease.outExpo }}
            >
              <Eyebrow>· Docs · Quickstart ·</Eyebrow>
              <h1 className="mt-6 max-w-[18ch] tracking-display text-4xl md:text-[4.5rem]/[0.96] text-ink-primary font-medium">
                Sophia, embedded.{" "}
                <span className="font-serif italic font-normal text-gold-shine">
                  In 90 seconds.
                </span>
              </h1>
              <p className="mt-8 max-w-[60ch] text-md text-ink-secondary leading-relaxed">
                A drop-in script tag, a React component, or a WordPress hook — pick your
                platform. The widget styles itself to the site, and Sophia loads with the
                knowledge base you trained.
              </p>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Steps */}
      <Section className="noise-overlay">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo }}
            className="mb-12 md:mb-16"
          >
            <Eyebrow>· The full path ·</Eyebrow>
            <h2 className="mt-6 tracking-display text-3xl md:text-[3.5rem]/[1] text-ink-primary font-medium">
              Account to live widget,{" "}
              <span className="font-serif italic font-normal text-gold-shine">
                in four steps.
              </span>
            </h2>
          </motion.div>

          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.55, ease: ease.outExpo, delay: i * 0.06 }}
                className="grid gap-4 sm:grid-cols-[64px_1fr] rounded-2xl border border-hairline bg-elevated p-6"
              >
                <p className="font-mono text-2xs uppercase tracking-[0.18em] text-gold sm:pt-1">
                  {step.n}
                </p>
                <div>
                  <h3 className="text-lg font-medium text-ink-primary">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Embed snippet */}
      <Section className="bg-mesh-violet noise-overlay">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo }}
            className="mb-10"
          >
            <Eyebrow>· The embed ·</Eyebrow>
            <h2 className="mt-6 tracking-display text-3xl md:text-[3.5rem]/[1] text-ink-primary font-medium max-w-[24ch]">
              One snippet.{" "}
              <span className="font-serif italic font-normal text-gold-shine">
                Any platform.
              </span>
            </h2>
            <p className="mt-6 max-w-[60ch] text-md text-ink-secondary leading-relaxed">
              The widget is a single async script. It works in any HTML page, framework, or CMS
              without bundler config or build steps.
            </p>
          </motion.div>

          <SnippetTabs />

          <div className="mt-6 grid gap-2 text-2xs font-mono text-ink-tertiary sm:grid-cols-2">
            <p>
              <span className="text-gold">data-site</span> — the slug of the site you created
              in the dashboard.
            </p>
            <p>
              <span className="text-gold">data-theme</span> — <code>auto | light | dark</code>;
              auto reads the host page&rsquo;s <code>color-scheme</code>.
            </p>
          </div>
        </Container>
      </Section>

      {/* Next steps */}
      <Section className="noise-overlay">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo }}
            className="mb-12"
          >
            <Eyebrow>· What&rsquo;s next ·</Eyebrow>
            <h2 className="mt-6 tracking-display text-3xl md:text-[3.5rem]/[1] text-ink-primary font-medium">
              Beyond the snippet.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2">
            {NEXT.map(({ Icon, title, body, href }) => (
              <a
                key={title}
                href={href}
                className="group flex flex-col rounded-2xl border border-hairline bg-elevated p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-hairline-strong"
              >
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
                  <Icon size={16} />
                </div>
                <h3 className="text-base font-medium text-ink-primary">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">{body}</p>
                <span
                  aria-hidden
                  className="mt-4 inline-flex items-center gap-1 text-2xs font-mono text-ink-tertiary group-hover:text-gold transition-colors duration-200"
                >
                  Read the docs →
                </span>
              </a>
            ))}
          </div>

          <div className="mt-12 text-center">
            <LinkButton href="/partners" size="lg" variant="ghost">
              Don&rsquo;t have a partner account? Apply →
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
