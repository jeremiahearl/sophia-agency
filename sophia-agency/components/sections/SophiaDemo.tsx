"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ChatWidget } from "@/components/marketing/ChatWidget";
import { PERSONAS } from "@/lib/personas";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

export function SophiaDemo() {
  const [personaId, setPersonaId] = useState(PERSONAS[0]!.id);
  const persona = PERSONAS.find((p) => p.id === personaId) ?? PERSONAS[0]!;

  return (
    <Section id="demo" className="bg-mesh-ember noise-overlay overflow-hidden">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-10 md:mb-16"
        >
          <Eyebrow>Try Sophia right now</Eyebrow>
          <h2 className="mt-6 max-w-[26ch] tracking-display text-3xl md:text-[3.5rem]/[1.02] text-ink-primary font-medium">
            Talk to her.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              On three different sites.
            </span>
          </h2>
          <p className="mt-6 max-w-[60ch] text-md text-ink-secondary leading-relaxed">
            Switch personas to see how Sophia adapts her voice, knowledge, and
            tone for each client. Same Sophia. Three completely different jobs.
          </p>
        </motion.div>

        {/* Persona switcher */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: ease.outExpo, delay: 0.1 }}
          className="mb-8"
        >
          <div
            role="tablist"
            aria-label="Choose a demo persona"
            className="inline-flex flex-wrap gap-1 rounded-full border border-hairline bg-elevated/60 p-1 backdrop-blur-md"
          >
            {PERSONAS.map((p) => {
              const active = p.id === persona.id;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setPersonaId(p.id)}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200",
                    active
                      ? "text-obsidian"
                      : "text-ink-secondary hover:text-ink-primary",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="persona-pill"
                      className="absolute inset-0 rounded-full bg-gold"
                      transition={{ duration: 0.4, ease: ease.outExpo }}
                    />
                  )}
                  <span className="relative">{p.brand}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Demo frame: faux browser + faint site context + chat widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: ease.outExpo, delay: 0.18 }}
          className="relative rounded-2xl border border-hairline bg-elevated/60 backdrop-blur-md shadow-glass overflow-hidden"
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-hairline bg-obsidian/60 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-tertiary/40" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-tertiary/40" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-tertiary/40" aria-hidden />
            </div>
            <div className="flex-1 mx-4 flex items-center gap-2 rounded-full border border-hairline bg-obsidian/80 px-3 py-1">
              <Globe size={11} className="text-ink-tertiary" />
              <span className="text-2xs font-mono text-ink-tertiary truncate">
                {persona.domain}
              </span>
            </div>
            <span className="hidden sm:block text-2xs text-ink-tertiary font-mono">
              ⌘K
            </span>
          </div>

          {/* Site context (faded) + widget overlay */}
          <div className="relative grid lg:grid-cols-[1fr_420px]">
            {/* Faux client website hero */}
            <div className="relative px-6 py-12 md:px-12 md:py-20 min-h-[420px] hidden lg:block">
              {/* Watermark accent ring */}
              <div
                aria-hidden
                className="absolute right-12 top-12 h-32 w-32 rounded-full opacity-30 blur-3xl"
                style={{ background: persona.accent }}
              />
              <motion.div
                key={persona.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: ease.outExpo }}
                className="max-w-[40ch]"
              >
                <p
                  className="mb-4 text-2xs uppercase tracking-[0.18em]"
                  style={{ color: persona.accent }}
                >
                  {persona.siteHero.kicker}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-ink-primary leading-[1.05] mb-5">
                  {persona.siteHero.headline}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed max-w-[44ch]">
                  {persona.siteHero.subhead}
                </p>

                {/* faux nav bar */}
                <div className="mt-10 flex items-center gap-6 border-t border-hairline pt-5">
                  {["About", "Services", "Pricing", "Book"].map((l) => (
                    <span
                      key={l}
                      className="text-xs text-ink-tertiary"
                      aria-hidden
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </motion.div>

              <p
                className="absolute bottom-6 left-12 text-2xs font-mono text-ink-tertiary"
                aria-hidden
              >
                Powered by Sophia · embedded in 90 seconds
              </p>
            </div>

            {/* Chat widget */}
            <div className="p-4 md:p-6 lg:p-8 lg:border-l lg:border-hairline bg-obsidian/40">
              <ChatWidget key={persona.id} persona={persona} />
            </div>
          </div>
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-2xs font-mono text-ink-tertiary text-center"
        >
          Demo data only · No PHI, PII, or real client information shown.
        </motion.p>
      </Container>
    </Section>
  );
}
