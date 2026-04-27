"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import {
  EmbedSceneLazy,
  TrainSceneLazy,
  EarnSceneLazy,
} from "@/components/three/HowItWorksScenesLazy";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";

/* -------------------------------------------------------------------------- */
/*  Code snippets                                                               */
/* -------------------------------------------------------------------------- */

type TabKey = "HTML" | "React" | "Webflow" | "WordPress" | "Framer" | "Shopify";

const SNIPPETS: Record<TabKey, string> = {
  HTML: `<!-- Add Sophia to any HTML page -->
<script
  src="https://cdn.sophia.ai/embed.js"
  data-client-id="YOUR_CLIENT_ID"
  async
></script>`,

  React: `// Install: npm install @sophia-ai/react
import { SophiaChat } from "@sophia-ai/react";

export default function App() {
  return (
    <>
      <YourApp />
      <SophiaChat clientId="YOUR_CLIENT_ID" />
    </>
  );
}`,

  Webflow: `<!-- Paste into Site Settings → Custom Code → Footer -->
<script
  src="https://cdn.sophia.ai/embed.js"
  data-client-id="YOUR_CLIENT_ID"
  async
></script>

<!-- That's it. Sophia auto-initializes on DOMContentLoaded. -->`,

  WordPress: `<?php
// Add to functions.php — or use the Sophia WordPress plugin
function sophia_embed_script() {
  wp_enqueue_script(
    'sophia-ai',
    'https://cdn.sophia.ai/embed.js',
    [],
    null,
    true
  );
  wp_script_add_data(
    'sophia-ai',
    'data-client-id',
    'YOUR_CLIENT_ID'
  );
}
add_action( 'wp_enqueue_scripts', 'sophia_embed_script' );`,

  Framer: `// Framer → Site → Custom Code → End of <body>
// (Framer Code Components also supported — see docs)

<script
  src="https://cdn.sophia.ai/embed.js"
  data-client-id="YOUR_CLIENT_ID"
  async
></script>`,

  Shopify: `{% comment %}
  Add to theme.liquid before closing </body> tag.
  Replace YOUR_CLIENT_ID with your Sophia partner key.
{% endcomment %}

<script
  src="https://cdn.sophia.ai/embed.js"
  data-client-id="{{ shop.metafields.sophia.client_id | default: 'YOUR_CLIENT_ID' }}"
  async
></script>`,
};

const TABS: TabKey[] = ["HTML", "React", "Webflow", "WordPress", "Framer", "Shopify"];

function CodeTabs() {
  const [active, setActive] = useState<TabKey>("HTML");
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(SNIPPETS[active]).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="rounded-xl border border-hairline bg-raised overflow-hidden">
      {/* Tab strip */}
      <div className="flex items-center gap-0 overflow-x-auto border-b border-hairline bg-elevated/60 scrollbar-none">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={cn(
              "relative shrink-0 px-4 py-3 text-xs font-medium transition-colors duration-150",
              active === tab
                ? "text-ink-primary"
                : "text-ink-tertiary hover:text-ink-secondary",
            )}
          >
            {tab}
            {active === tab && (
              <motion.span
                layoutId="code-tab-indicator"
                className="absolute inset-x-0 bottom-0 h-px bg-gold"
                transition={{ duration: 0.2, ease: ease.outExpo }}
              />
            )}
          </button>
        ))}
        {/* Copy button */}
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code"
          className="ml-auto mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-hairline text-ink-tertiary hover:border-hairline-strong hover:text-ink-secondary transition-colors duration-150"
        >
          {copied ? (
            <Check size={13} className="text-gold" />
          ) : (
            <Copy size={13} />
          )}
        </button>
      </div>

      {/* Code area */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: ease.outExpo }}
            className="overflow-x-auto p-5 text-xs leading-relaxed text-ink-secondary font-mono scrollbar-none"
          >
            <code
              dangerouslySetInnerHTML={{
                __html: syntaxColor(SNIPPETS[active]),
              }}
            />
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Minimal syntax coloriser — no runtime dependency.
 * Colors comments (tertiary) and strings (gold), keywords (violet).
 */
function syntaxColor(code: string): string {
  return code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|{%[\s\S]*?%}|&lt;!--[\s\S]*?--&gt;)/g,
      '<span style="color:var(--color-ink-tertiary)">$1</span>',
    )
    .replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
      '<span style="color:var(--color-gold)">$1</span>',
    )
    .replace(
      /\b(import|export|from|const|let|var|return|default|function|async|null|undefined|true|false)\b/g,
      '<span style="color:var(--color-violet)">$1</span>',
    );
}

/* -------------------------------------------------------------------------- */
/*  Steps                                                                       */
/* -------------------------------------------------------------------------- */

type Step = {
  number: string;
  title: string;
  description: string;
  scene: React.ReactNode;
};

/* -------------------------------------------------------------------------- */
/*  Main section                                                                */
/* -------------------------------------------------------------------------- */

export function HowItWorks() {
  const STEPS: Step[] = [
    {
      number: "01",
      title: "Embed.",
      description:
        "Paste one script tag — or use our npm package. Sophia is live on your client's site before you finish your next coffee.",
      scene: (
        <div aria-hidden className="relative h-[200px] w-full">
          <EmbedSceneLazy />
        </div>
      ),
    },
    {
      number: "02",
      title: "Train.",
      description:
        "Upload your client's content — FAQs, service pages, any PDF. Sophia reads it, learns their voice, and speaks their language.",
      scene: (
        <div aria-hidden className="relative h-[200px] w-full">
          <TrainSceneLazy />
        </div>
      ),
    },
    {
      number: "03",
      title: "Earn.",
      description:
        "White-label it, set your price, and bill your client. We invoice you at wholesale. You keep the margin and the relationship.",
      scene: (
        <div aria-hidden className="relative h-[200px] w-full">
          <EarnSceneLazy />
        </div>
      ),
    },
  ];

  return (
    <Section id="how-it-works" className="bg-mesh-gold noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-16 md:mb-20"
        >
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] tracking-display text-3xl md:text-[3.5rem]/[1.02] text-ink-primary font-medium">
            Up and running in{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              three steps.
            </span>
          </h2>
        </motion.div>

        {/* Steps grid */}
        <div className="grid gap-4 md:grid-cols-3 mb-16 md:mb-20">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease: ease.outExpo, delay: i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-hairline bg-elevated/80 p-8 hover:border-hairline-strong hover:-translate-y-0.5 transition-[border-color,transform] duration-300"
            >
              {/* Step number */}
              <span className="mb-4 font-mono text-2xs tracking-[0.18em] text-ink-tertiary">
                {step.number}
              </span>

              {/* 3D scene */}
              {step.scene}

              {/* Title */}
              <h3 className="mt-6 text-xl font-medium tracking-tight text-ink-primary">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                {step.description}
              </p>

              {/* Subtle border accent on hover */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>

        {/* Code tabs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: ease.outExpo }}
        >
          <p className="mb-4 text-sm font-medium text-ink-secondary">
            Works with every platform you already use:
          </p>
          <CodeTabs />
        </motion.div>
      </Container>
    </Section>
  );
}
