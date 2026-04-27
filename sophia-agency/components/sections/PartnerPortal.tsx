"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, TrendingUp, Palette, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Static data ─────────────────────────────── */

const CLIENTS = [
  { name: "Meridian Dental", chats: 2412, growth: 14, fee: 68, status: "active" },
  { name: "Halcyon Law", chats: 891, growth: 8, fee: 29, status: "active" },
  { name: "Lumen Fitness", chats: 1186, growth: 22, fee: 29, status: "live" },
  { name: "Pacific Realty", chats: 0, growth: 0, fee: 0, status: "setup" },
] as const;

const BRANDS = [
  { name: "Peak Dental Group", initials: "PD", color: "#7DB7C7" },
  { name: "Halcyon & Associates", initials: "HA", color: "#9F8FE8" },
];

const DOMAINS = [
  { text: "chat.sophia.ai/peakdental" },
  { text: "support.peakdental.com" },
];

/* ─── Sub-components ──────────────────────────── */

function LiveDot({ pulse = false }: { pulse?: boolean }) {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      {pulse && (
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
      )}
      <span
        className={cn(
          "relative inline-flex h-2 w-2 rounded-full",
          pulse ? "bg-emerald-400" : "bg-ink-tertiary/40",
        )}
      />
    </span>
  );
}

function DashboardCard() {
  const [liveCount, setLiveCount] = useState(1186);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setLiveCount((n) => n + 1);
    }, 4200);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-hairline bg-elevated overflow-hidden">
      {/* Card header */}
      <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
        <div>
          <p className="text-xs font-medium text-ink-primary">Partner Console</p>
          <p className="text-2xs text-ink-tertiary font-mono">12 active sites</p>
        </div>
        <button
          type="button"
          className="rounded-full border border-hairline bg-obsidian/60 px-3 py-1.5 text-2xs font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink-primary transition-colors duration-200"
          tabIndex={-1}
          aria-hidden
        >
          + Add site
        </button>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-hairline px-5 py-2.5">
        <p className="text-2xs uppercase tracking-[0.14em] text-ink-tertiary font-mono">Client</p>
        <p className="text-2xs uppercase tracking-[0.14em] text-ink-tertiary font-mono w-16 text-right">Chats</p>
        <p className="text-2xs uppercase tracking-[0.14em] text-ink-tertiary font-mono w-12 text-right">Growth</p>
        <p className="text-2xs uppercase tracking-[0.14em] text-ink-tertiary font-mono w-14 text-right">Earned</p>
      </div>

      {/* Rows */}
      <div className="flex-1 divide-y divide-hairline">
        {CLIENTS.map((c) => {
          const isLive = c.status === "live";
          const isSetup = c.status === "setup";
          const count = isLive ? liveCount : c.chats;

          return (
            <div
              key={c.name}
              className={cn(
                "grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 px-5 py-3 transition-colors duration-150",
                isLive && "bg-gold/[0.03]",
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <LiveDot pulse={isLive} />
                <span
                  className={cn(
                    "text-xs truncate",
                    isSetup ? "text-ink-tertiary" : "text-ink-primary",
                  )}
                >
                  {c.name}
                </span>
                {isLive && (
                  <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full border border-hairline bg-emerald-500/10 px-2 py-0.5 text-2xs font-mono text-emerald-400">
                    live
                  </span>
                )}
              </div>

              <div className="w-16 text-right">
                {isSetup ? (
                  <span className="text-xs text-ink-tertiary font-mono">—</span>
                ) : (
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={count}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25, ease: ease.outExpo }}
                      className="block text-xs font-mono text-ink-secondary tabular-nums"
                    >
                      {count.toLocaleString()}
                    </motion.span>
                  </AnimatePresence>
                )}
              </div>

              <div className="w-12 text-right">
                {isSetup ? (
                  <span className="text-2xs text-ink-tertiary font-mono">—</span>
                ) : (
                  <span className="text-2xs font-mono text-emerald-400">
                    ▲ {c.growth}%
                  </span>
                )}
              </div>

              <div className="w-14 text-right">
                {isSetup ? (
                  <span className="rounded-full border border-hairline bg-gold/10 px-2 py-0.5 text-2xs font-mono text-gold">
                    Setup
                  </span>
                ) : (
                  <span className="text-xs font-mono text-ink-secondary">
                    ${c.fee}/mo
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-hairline bg-obsidian/40 px-5 py-3">
        <p className="text-2xs text-ink-tertiary font-mono">This month</p>
        <p className="text-sm font-medium text-gold">$348 earned</p>
      </div>
    </div>
  );
}

function LogoSwapCard() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % BRANDS.length);
    }, 3000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const brand = BRANDS[idx]!;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-elevated p-6">
      <div className="flex items-center gap-2 text-ink-secondary">
        <Palette size={14} />
        <p className="text-xs font-medium">Your branding, not ours</p>
      </div>

      <div className="flex flex-col items-center gap-4 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -8 }}
            transition={{ duration: 0.4, ease: ease.outExpo }}
            className="flex flex-col items-center gap-3"
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-xl text-lg font-semibold text-obsidian"
              style={{ background: brand.color }}
            >
              {brand.initials}
            </div>
            <p className="text-sm font-medium text-ink-primary">{brand.name}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-1.5">
          {BRANDS.map((_, i) => (
            <span
              key={i}
              className={cn(
                "block h-1 rounded-full transition-all duration-300",
                i === idx ? "w-4 bg-gold" : "w-1.5 bg-ink-tertiary/40",
              )}
            />
          ))}
        </div>
      </div>

      <p className="text-2xs text-ink-tertiary leading-relaxed">
        Clients see your logo, your colors, your domain. Sophia stays invisible.
      </p>
    </div>
  );
}

function ChartCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-elevated p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-ink-secondary">
          <TrendingUp size={14} />
          <p className="text-xs font-medium">Per-client analytics</p>
        </div>
        <span className="text-2xs font-mono text-ink-tertiary">30d</span>
      </div>

      {/* SVG area chart */}
      <div className="relative mt-3 flex-1 min-h-[80px]" aria-hidden>
        <svg
          viewBox="0 0 200 80"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9A961" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#C9A961" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Area fill */}
          <motion.path
            d="M 0,72 C 12,65 18,60 40,52 C 58,46 62,40 80,34 C 98,28 102,22 120,18 C 138,14 152,10 200,6 L 200,80 L 0,80 Z"
            fill="url(#chart-fill)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, ease: ease.outExpo }}
          />
          {/* Line */}
          <motion.path
            d="M 0,72 C 12,65 18,60 40,52 C 58,46 62,40 80,34 C 98,28 102,22 120,18 C 138,14 152,10 200,6"
            fill="none"
            stroke="#C9A961"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.4, ease: ease.outExpo, delay: 0.1 }}
          />
          {/* End dot */}
          <motion.circle
            cx="200"
            cy="6"
            r="3"
            fill="#C9A961"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.4, ease: ease.outExpo, delay: 1.3 }}
          />
        </svg>
      </div>

      <div className="mt-3 flex items-end justify-between">
        <div>
          <p className="text-lg font-medium text-ink-primary tabular-nums">2,412</p>
          <p className="text-2xs text-ink-tertiary font-mono">conversations</p>
        </div>
        <p className="text-sm font-medium text-emerald-400">▲ 14%</p>
      </div>
    </div>
  );
}

function PricingCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-elevated p-6">
      <div className="flex items-center gap-2 text-ink-secondary">
        <Tag size={14} />
        <p className="text-xs font-medium">Wholesale pricing</p>
      </div>

      <div className="my-4 flex items-stretch gap-3">
        {/* Wholesale */}
        <div className="flex-1 rounded-xl border border-gold/25 bg-gold/5 p-4">
          <p className="text-2xs font-mono uppercase tracking-[0.12em] text-gold mb-2">Your cost</p>
          <p className="text-2xl font-medium text-ink-primary tabular-nums">$29</p>
          <p className="text-2xs text-ink-tertiary font-mono mt-0.5">/site/month</p>
        </div>

        <div className="flex items-center">
          <span className="text-ink-tertiary text-xs">→</span>
        </div>

        {/* Retail */}
        <div className="flex-1 rounded-xl border border-hairline bg-obsidian/60 p-4">
          <p className="text-2xs font-mono uppercase tracking-[0.12em] text-ink-tertiary mb-2">You charge</p>
          <p className="text-2xl font-medium text-ink-primary tabular-nums">$200<span className="text-sm text-ink-tertiary">+</span></p>
          <p className="text-2xs text-ink-tertiary font-mono mt-0.5">/site/month</p>
        </div>
      </div>

      <p className="text-2xs text-ink-tertiary leading-relaxed">
        Keep the margin. No revenue share, no usage fees, no surprises.
      </p>
    </div>
  );
}

function UrlMorphCard() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % DOMAINS.length);
    }, 2800);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const domain = DOMAINS[idx]!;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-elevated p-6">
      <div className="flex items-center gap-2 text-ink-secondary">
        <Globe size={14} />
        <p className="text-xs font-medium">Custom domains</p>
      </div>

      <div className="my-4 flex items-center gap-2 rounded-xl border border-hairline bg-obsidian/80 px-4 py-3">
        <Globe size={12} className="shrink-0 text-ink-tertiary" />
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.p
              key={domain.text}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: ease.outExpo }}
              className="truncate font-mono text-xs text-ink-primary"
            >
              {domain.text}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-2xs font-mono text-emerald-400">live</span>
        </div>
      </div>

      <p className="text-2xs text-ink-tertiary leading-relaxed">
        Deploy under your client&apos;s domain. The widget, the subdomain, the SSL — all theirs.
      </p>
    </div>
  );
}

/* ─── Main section ────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.outExpo } },
};

export function PartnerPortal() {
  return (
    <Section id="partners" className="bg-mesh-violet noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20"
        >
          <Eyebrow>· Partner program ·</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Your dashboard.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              Your margin.
            </span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-md text-ink-secondary leading-relaxed">
            One partner account manages every client site. White-label branding, wholesale rates, and per-client analytics — all in a single pane of glass.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid gap-4 md:gap-5 lg:grid-cols-3"
        >
          {/* Row 1: Dashboard (col-span-2) + Logo swap */}
          <motion.div
            variants={cardVariants}
            className="lg:col-span-2 lg:row-span-2 min-h-[380px] lg:min-h-0"
          >
            <DashboardCard />
          </motion.div>

          <motion.div variants={cardVariants} className="min-h-[200px]">
            <LogoSwapCard />
          </motion.div>

          {/* Row 2 right: Chart */}
          <motion.div variants={cardVariants} className="min-h-[200px]">
            <ChartCard />
          </motion.div>

          {/* Row 3: Pricing + URL morph */}
          <motion.div variants={cardVariants} className="min-h-[200px]">
            <PricingCard />
          </motion.div>

          <motion.div variants={cardVariants} className="lg:col-span-2 min-h-[200px]">
            <UrlMorphCard />
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
