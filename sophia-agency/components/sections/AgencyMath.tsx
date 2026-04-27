"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";

/* -------------------------------------------------------------------------- */
/*  Animated number hook (Framer Spring)                                       */
/* -------------------------------------------------------------------------- */

function useCountUp(target: number, inView: boolean, decimals = 0) {
  const spring = useSpring(0, { damping: 55, stiffness: 180, mass: 1 });
  const display = useTransform(spring, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (inView) spring.set(target);
  }, [inView, spring, target]);

  return display;
}

/* -------------------------------------------------------------------------- */
/*  Stat cards data                                                             */
/* -------------------------------------------------------------------------- */

type Stat = {
  prefix?: string;
  suffix?: string;
  value: number;
  decimals?: number;
  rangeSuffix?: string;
  label: string;
  detail: string;
  badge?: string;
};

const STATS: Stat[] = [
  {
    prefix: "$",
    value: 200,
    rangeSuffix: "–$500/mo",
    label: "recurring per client site",
    detail:
      "Wholesale rates start at $29/mo per site. Charge your clients whatever your market will bear.",
    badge: "Your margin",
  },
  {
    value: 90,
    suffix: " sec",
    label: "average integration time",
    detail:
      "One script tag. Or paste our npm package. Sophia is live on your client's site before your next sip of coffee.",
    badge: "That's it",
  },
  {
    value: 0,
    label: "AI infrastructure to manage",
    detail:
      "No models to fine-tune. No GPUs to provision. No on-call rotation for AI failures. That's our problem.",
    badge: "Zero",
  },
];

/* -------------------------------------------------------------------------- */
/*  Single card                                                                 */
/* -------------------------------------------------------------------------- */

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12%" });
  const count = useCountUp(stat.value, inView, stat.decimals ?? 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: ease.outExpo, delay: index * 0.12 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-elevated p-8 md:p-10",
        "transition-[border-color,box-shadow] duration-300",
        "hover:border-hairline-strong hover:-translate-y-0.5",
      )}
    >
      {/* Top: badge */}
      <span className="mb-6 inline-flex h-6 items-center rounded-full border border-gold/20 bg-gold/[0.07] px-3 text-2xs uppercase tracking-[0.15em] text-gold">
        {stat.badge}
      </span>

      {/* Animated number */}
      <div
        className="flex items-baseline gap-1 leading-none tracking-display"
        aria-live="polite"
      >
        {stat.prefix && (
          <span className="text-3xl font-medium text-ink-secondary">
            {stat.prefix}
          </span>
        )}
        <motion.span className="font-medium text-ink-primary text-[5rem] md:text-[6rem]">
          {count}
        </motion.span>
        {stat.suffix && (
          <span className="text-2xl font-medium text-ink-secondary">
            {stat.suffix}
          </span>
        )}
        {stat.rangeSuffix && (
          <span className="text-2xl font-medium text-ink-secondary">
            {stat.rangeSuffix}
          </span>
        )}
      </div>

      {/* Label */}
      <p className="mt-3 text-md font-medium text-ink-primary">{stat.label}</p>

      {/* Detail */}
      <p className="mt-4 text-sm text-ink-secondary leading-relaxed border-t border-hairline pt-4">
        {stat.detail}
      </p>

      {/* Gold corner accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-[100%] bg-gradient-to-bl from-gold/[0.07] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function AgencyMath() {
  return (
    <Section id="platform" className="bg-mesh-violet">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-16 md:mb-20 max-w-[40ch]"
        >
          <Eyebrow>The agency math</Eyebrow>
          <h2 className="mt-6 tracking-display text-3xl md:text-[3.5rem]/[1.02] text-ink-primary font-medium">
            Numbers that make sense for{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              every agency.
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
