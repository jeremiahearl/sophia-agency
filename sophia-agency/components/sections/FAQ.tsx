"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Data ─────────────────────────────────────── */

const ITEMS = [
  {
    id: "trial",
    q: "How long does the free trial last?",
    a: "14 days, no credit card required. You can add Sophia to real client sites during the trial — your clients can interact with it and you can see live analytics before deciding.",
  },
  {
    id: "whitelabel",
    q: "Can I white-label it completely?",
    a: "Yes. On the Agency plan, Sophia shows your client's logo, colors, and domain. Nothing says \"Sophia\" in the widget, the support emails, or the documentation your clients see. You can even name the product something entirely different.",
  },
  {
    id: "unknown",
    q: "What happens when a client asks something Sophia doesn't know?",
    a: "Sophia gracefully acknowledges the gap and offers alternatives — booking a call, sending an email, or suggesting a page on the site. You set the fallback behavior during onboarding. She never invents answers.",
  },
  {
    id: "platforms",
    q: "Does it work with any website platform?",
    a: "Yes. One script tag works on any HTML page: Webflow, WordPress, Framer, Shopify, custom-built sites — anything that can render a script tag. We also have a React component for Next.js and Gatsby projects.",
  },
  {
    id: "training",
    q: "How do I train Sophia on a client's specific content?",
    a: "Paste in a URL and we crawl it, or upload documents directly. Training takes under five minutes. You can add Q&A pairs, set the persona's tone, and test responses — all from the partner dashboard before going live.",
  },
  {
    id: "contract",
    q: "Is there a contract or minimum commitment?",
    a: "No contracts. Monthly plans cancel any time, annual plans are refunded pro-rata if you leave. There's no minimum number of sites and no penalty for downgrading. We'd rather earn your business every month.",
  },
  {
    id: "data",
    q: "What data does Sophia collect from visitor conversations?",
    a: "Conversation transcripts are stored on your partner dashboard for analytics. No PII is sold or shared. You and your client own the conversation data and can export or delete it at any time. We're GDPR-ready with data residency options for EU clients.",
  },
  {
    id: "support",
    q: "What if I need help setting up a complex integration?",
    a: "Agency plan includes priority email support with a 4-hour response time during business hours. Enterprise plan includes a dedicated success manager who can join a setup call for any client. Most integrations take under 15 minutes.",
  },
] as const;

/* ─── Accordion item ─────────────────────────────── */

function AccordionItem({
  item,
  open,
  onToggle,
  index,
}: {
  item: (typeof ITEMS)[number];
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.55, ease: ease.outExpo, delay: index * 0.04 }}
      className={cn(
        "border-b border-hairline transition-colors duration-150",
        open && "border-hairline-strong",
      )}
    >
      <button
        type="button"
        id={`faq-trigger-${item.id}`}
        aria-expanded={open}
        aria-controls={`faq-panel-${item.id}`}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-6 py-5 text-left"
      >
        <span
          className={cn(
            "text-base font-medium transition-colors duration-200",
            open ? "text-ink-primary" : "text-ink-secondary",
          )}
        >
          {item.q}
        </span>
        <span
          aria-hidden
          className={cn(
            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all duration-300",
            open
              ? "border-gold/40 bg-gold/10 text-gold rotate-45"
              : "border-hairline bg-elevated text-ink-tertiary",
          )}
        >
          <Plus size={13} strokeWidth={2} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            id={`faq-panel-${item.id}`}
            role="region"
            aria-labelledby={`faq-trigger-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: ease.outExpo }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-sm text-ink-secondary leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────── */

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(ITEMS[0]!.id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq" className="noise-overlay">
      <Container size="narrow">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20 text-center"
        >
          <Eyebrow>· Common questions ·</Eyebrow>
          <h2 className="mt-6 tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Good questions.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              Straight answers.
            </span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="border-t border-hairline">
          {ITEMS.map((item, i) => (
            <AccordionItem
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => toggle(item.id)}
              index={i}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
