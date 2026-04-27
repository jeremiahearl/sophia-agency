"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { ease } from "@/lib/tokens";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-obsidian py-24 md:py-40"
      aria-labelledby="cta-heading"
    >
      {/* Ambient gold bloom — CSS only */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[60px]"
      />

      {/* Hairline ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-hairline"
      />

      <Container size="narrow">
        <div className="relative text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.6, ease: ease.outExpo }}
            className="font-mono text-2xs uppercase tracking-[0.22em] text-gold"
          >
            · Start today ·
          </motion.p>

          <motion.h2
            id="cta-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.08 }}
            className="mt-8 tracking-display text-4xl md:text-[5.5rem]/[0.94] text-ink-primary font-medium max-w-[18ch] mx-auto"
          >
            The next site you ship{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              should earn.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.16 }}
            className="mt-8 max-w-[48ch] mx-auto text-md text-ink-secondary leading-relaxed"
          >
            Embed Sophia in 90 seconds. Try it free on a real client site — no credit card, no commitment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.24 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-3"
          >
            <LinkButton href="#pricing" size="lg">
              Start free trial
              <span aria-hidden>→</span>
            </LinkButton>
            <LinkButton href="#partners" variant="ghost" size="lg">
              Become a partner
            </LinkButton>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-8 font-mono text-2xs text-ink-tertiary"
          >
            14-day free trial · No credit card · Cancel any time
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
