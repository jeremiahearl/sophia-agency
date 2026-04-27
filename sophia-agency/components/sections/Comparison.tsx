"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Data ────────────────────────────────────── */

type CellValue = boolean | string;

const ROWS: { label: string; sophia: CellValue; diy: CellValue; generic: CellValue }[] = [
  {
    label: "Time to first live chat",
    sophia: "90 seconds",
    diy: "3–6 months",
    generic: "2–4 weeks",
  },
  {
    label: "Monthly cost per site",
    sophia: "$29/mo",
    diy: "$2,000–$8,000/mo",
    generic: "$500–$1,500/mo",
  },
  {
    label: "White-label branding",
    sophia: true,
    diy: true,
    generic: false,
  },
  {
    label: "Per-client analytics",
    sophia: true,
    diy: "Custom build",
    generic: false,
  },
  {
    label: "Wholesale pricing",
    sophia: true,
    diy: false,
    generic: false,
  },
  {
    label: "Ongoing maintenance",
    sophia: "Included",
    diy: "Yours to own",
    generic: "Vendor's roadmap",
  },
  {
    label: "Revenue share for you",
    sophia: true,
    diy: false,
    generic: false,
  },
  {
    label: "Custom domain support",
    sophia: true,
    diy: true,
    generic: false,
  },
  {
    label: "Onboarding time",
    sophia: "Minutes",
    diy: "Weeks",
    generic: "Hours",
  },
  {
    label: "Multi-client dashboard",
    sophia: true,
    diy: "Custom build",
    generic: false,
  },
];

const COLUMNS = [
  { key: "sophia", label: "Sophia", sub: "for Agencies", highlight: true },
  { key: "diy", label: "Build it yourself", sub: "eng + infra + time", highlight: false },
  { key: "generic", label: "Generic chatbot", sub: "Intercom / Drift", highlight: false },
] as const;

/* ─── Cell renderer ───────────────────────────── */

function Cell({
  value,
  highlight,
}: {
  value: CellValue;
  highlight: boolean;
}) {
  if (typeof value === "boolean") {
    if (value) {
      return (
        <span className="inline-flex items-center justify-center">
          <Check
            size={16}
            strokeWidth={2.5}
            className={highlight ? "text-gold" : "text-ink-tertiary/50"}
          />
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center">
        <Minus size={16} strokeWidth={2} className="text-ink-tertiary/30" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "text-sm",
        highlight ? "font-medium text-ink-primary" : "text-ink-tertiary",
      )}
    >
      {value}
    </span>
  );
}

/* ─── Desktop table ───────────────────────────── */

function DesktopTable() {
  return (
    <div className="hidden md:block overflow-hidden rounded-2xl border border-hairline">
      {/* Column headers */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-hairline">
        <div className="px-6 py-5" />
        {COLUMNS.map((col) => (
          <div
            key={col.key}
            className={cn(
              "px-6 py-5 border-l border-hairline",
              col.highlight && "bg-gold/[0.04]",
            )}
          >
            <p
              className={cn(
                "text-sm font-medium",
                col.highlight ? "text-ink-primary" : "text-ink-secondary",
              )}
            >
              {col.label}
            </p>
            <p className="mt-0.5 text-2xs font-mono text-ink-tertiary">
              {col.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Rows */}
      {ROWS.map((row, i) => (
        <motion.div
          key={row.label}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: ease.outExpo, delay: i * 0.04 }}
          className={cn(
            "grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-hairline last:border-b-0",
            "transition-colors duration-150 hover:bg-elevated/60",
          )}
        >
          {/* Row label */}
          <div className="flex items-center px-6 py-4">
            <p className="text-sm text-ink-secondary">{row.label}</p>
          </div>

          {/* Cells */}
          {COLUMNS.map((col) => (
            <div
              key={col.key}
              className={cn(
                "flex items-center px-6 py-4 border-l border-hairline",
                col.highlight && "bg-gold/[0.04]",
              )}
            >
              <Cell value={row[col.key]} highlight={col.highlight} />
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Mobile cards ────────────────────────────── */

function MobileCards() {
  return (
    <div className="md:hidden space-y-3">
      {ROWS.map((row, i) => (
        <motion.div
          key={row.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: ease.outExpo, delay: i * 0.04 }}
          className="rounded-xl border border-hairline bg-elevated overflow-hidden"
        >
          {/* Row label */}
          <div className="border-b border-hairline px-4 py-3">
            <p className="text-xs font-medium text-ink-secondary">{row.label}</p>
          </div>

          {/* Three values */}
          <div className="divide-y divide-hairline">
            {COLUMNS.map((col) => (
              <div
                key={col.key}
                className={cn(
                  "flex items-center justify-between px-4 py-3",
                  col.highlight && "bg-gold/[0.04]",
                )}
              >
                <p
                  className={cn(
                    "text-2xs font-mono",
                    col.highlight ? "text-gold" : "text-ink-tertiary",
                  )}
                >
                  {col.label}
                </p>
                <Cell value={row[col.key]} highlight={col.highlight} />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Section ─────────────────────────────────── */

export function Comparison() {
  return (
    <Section id="compare" className="bg-mesh-gold noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20"
        >
          <Eyebrow>· The honest comparison ·</Eyebrow>
          <h2 className="mt-6 max-w-[24ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Why not just build it{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              yourself?
            </span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-md text-ink-secondary leading-relaxed">
            We asked the same question. Here&apos;s what we found after talking to 200 agencies who tried.
          </p>
        </motion.div>

        {/* Table */}
        <DesktopTable />
        <MobileCards />

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center text-2xs font-mono text-ink-tertiary"
        >
          Estimates based on agency surveys · Individual results vary
        </motion.p>
      </Container>
    </Section>
  );
}
