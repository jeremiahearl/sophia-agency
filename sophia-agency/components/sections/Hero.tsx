"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { SophiaOrbLazy } from "@/components/three/SophiaOrbLazy";
import { ease } from "@/lib/tokens";

const TRUST = [
  "Trusted by 400+ agencies",
  "Powering 12,000+ websites",
  "99.99% uptime",
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden noise-overlay"
    >
      {/* Atmospheric mesh */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-mesh-gold"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh] bg-gradient-to-b from-violet/[0.06] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent"
      />

      {/* 3D orb (full-bleed behind content on mobile, right-anchored on desktop) */}
      <div
        aria-hidden
        className="
          absolute inset-0 -z-10
          md:left-auto md:right-[-8%] md:top-[-4%] md:h-[120%] md:w-[60%]
          opacity-90
        "
      >
        <SophiaOrbLazy />
      </div>

      <Container size="wide">
        <div className="relative pt-32 pb-24 md:pt-40 md:pb-40 lg:pt-44 lg:pb-48">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ease.outExpo, delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-3 text-2xs uppercase tracking-[0.22em] text-ink-secondary"
          >
            <span className="block h-px w-8 bg-gold" aria-hidden />
            <span>Sophia · for agencies</span>
          </motion.p>

          {/* Headline */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: ease.outExpo, delay: 0.18 }}
            className="
              max-w-[14ch] tracking-display
              text-[3rem]/[1.02] sm:text-[4rem]/[1] md:text-[5.5rem]/[0.96] lg:text-[7rem]/[0.95] xl:text-[8rem]/[0.94]
              text-ink-primary font-medium
            "
          >
            Every site you ship.
            <br />
            <span className="font-serif italic font-normal text-gold-shine">
              Now with an AI concierge.
            </span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.outExpo, delay: 0.45 }}
            className="mt-10 max-w-[52ch] text-md text-ink-secondary leading-relaxed"
          >
            Sophia is the white-label AI chatbot built for agencies. Drop her
            into any client site in 90 seconds. Charge what you want. Keep the
            relationship.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#partners" variant="primary" size="lg">
              Start free partner trial
              <span aria-hidden>→</span>
            </LinkButton>
            <LinkButton href="#demo" variant="ghost" size="lg">
              See the live demo
            </LinkButton>
          </motion.div>

          {/* Trust strip */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: ease.outExpo, delay: 0.85 }}
            className="
              mt-16 flex flex-wrap items-center gap-x-8 gap-y-3
              text-xs text-ink-tertiary
            "
            aria-label="Platform metrics"
          >
            {TRUST.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                {i > 0 && (
                  <span
                    className="h-1 w-1 rounded-full bg-ink-tertiary/70"
                    aria-hidden
                  />
                )}
                <span className="tracking-wide">{t}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
