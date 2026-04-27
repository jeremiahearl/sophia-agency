"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ease } from "@/lib/tokens";

/* ─── Data ─────────────────────────────────────── */

const QUOTES = [
  {
    id: "marcus",
    quote:
      "Our clients think we built a custom AI. They have no idea it’s Sophia. That’s not a secret — that’s white-labeling done right.",
    name: "Marcus Chen",
    role: "Founder",
    agency: "Veritas Digital",
    initials: "MC",
    accent: "#7DB7C7",
  },
  {
    id: "priya",
    quote:
      "I added Sophia to twelve Webflow sites in one week. The revenue review that month was embarrassing in the best way.",
    name: "Priya Nair",
    role: "Creative Director",
    agency: "Bloom Studio",
    initials: "PN",
    accent: "#9F8FE8",
  },
  {
    id: "jordan",
    quote:
      "I finally stopped doing free ad-hoc client support. Sophia handles 80% of questions before they reach my inbox. That alone was worth it.",
    name: "Jordan Walsh",
    role: "Partner",
    agency: "Northshore Agency",
    initials: "JW",
    accent: "#C9A961",
  },
  {
    id: "alex",
    quote:
      "I charge $150/mo for “AI integration services.” Sophia costs me $29. The math is very good and I will not be elaborating further.",
    name: "Alex Rivera",
    role: "Independent Consultant",
    agency: "Self",
    initials: "AR",
    accent: "#8BBFA8",
  },
] as const;

/* ─── Quote card ─────────────────────────────────── */

function QuoteCard({
  quote,
  index,
}: {
  quote: (typeof QUOTES)[number];
  index: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: ease.outExpo, delay: index * 0.09 }}
      className="flex flex-col justify-between rounded-2xl border border-hairline bg-elevated p-7 transition-[border-color] duration-200 hover:border-hairline-strong min-w-[300px] md:min-w-0"
    >
      {/* Gold accent mark */}
      <span
        aria-hidden
        className="mb-5 block font-serif text-4xl leading-none text-gold/60"
      >
        &ldquo;
      </span>

      {/* Quote text */}
      <blockquote className="flex-1 text-sm text-ink-secondary leading-relaxed">
        <p>{quote.quote}</p>
      </blockquote>

      {/* Attribution */}
      <figcaption className="mt-7 flex items-center gap-3 border-t border-hairline pt-5">
        {/* CSS avatar */}
        <div
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-obsidian"
          style={{ background: quote.accent }}
          aria-hidden
        >
          {quote.initials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-primary truncate">
            {quote.name}
          </p>
          <p className="text-2xs text-ink-tertiary font-mono truncate">
            {quote.role}
            {quote.agency !== "Self" ? ` · ${quote.agency}` : ""}
          </p>
        </div>
      </figcaption>
    </motion.figure>
  );
}

/* ─── Section ────────────────────────────────────── */

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-mesh-gold noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20"
        >
          <Eyebrow>· From the field ·</Eyebrow>
          <h2 className="mt-6 max-w-[24ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Agencies who did the{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              math.
            </span>
          </h2>
        </motion.div>

        {/* Cards — horizontal scroll on mobile, grid on md+ */}
        <div className="-mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4 snap-x snap-mandatory md:snap-none">
            {QUOTES.map((q, i) => (
              <div key={q.id} className="snap-start shrink-0 w-[85vw] sm:w-[60vw] md:w-auto">
                <QuoteCard quote={q} index={i} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
