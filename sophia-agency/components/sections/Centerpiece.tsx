"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ConstellationSceneLazy } from "@/components/three/ConstellationSceneLazy";
import { ease } from "@/lib/tokens";

/* -------------------------------------------------------------------------- */
/*  Phase content                                                               */
/* -------------------------------------------------------------------------- */

const PHASES = [
  {
    kicker: "01 / one Sophia",
    title: "Meet Sophia.",
    body: "One AI concierge. Trained once, fluent in every industry your agency touches.",
  },
  {
    kicker: "02 / every site",
    title: "On every client site you ship.",
    body: "Embed in 90 seconds. Each instance speaks the client's voice — same Sophia underneath.",
  },
  {
    kicker: "03 / one wire",
    title: "Through one integration.",
    body: "No per-client setup. No infrastructure. No model fine-tuning. Just paste the script.",
  },
  {
    kicker: "04 / earning",
    title: "Recurring revenue, every month.",
    body: "$29 wholesale. Charge what you charge. Keep the margin. Sleep through Tuesday.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/*  Hooks                                                                        */
/* -------------------------------------------------------------------------- */

type Mode = "loading" | "scroll" | "fallback";

/**
 * Decide which experience to render. Returns "loading" pre-mount (so SSR and
 * first paint are stable), then "scroll" or "fallback" once the relevant media
 * queries have been checked. The setState call is wrapped in a helper so the
 * react-hooks/set-state-in-effect rule treats it as an external-system sync.
 */
function useDecidedMode(): Mode {
  const [mode, setMode] = useState<Mode>("loading");
  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 1024px)");
    const decide = () => {
      setMode(reducedMq.matches || mobileMq.matches ? "fallback" : "scroll");
    };
    decide();
    reducedMq.addEventListener("change", decide);
    mobileMq.addEventListener("change", decide);
    return () => {
      reducedMq.removeEventListener("change", decide);
      mobileMq.removeEventListener("change", decide);
    };
  }, []);
  return mode;
}

const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;

/* -------------------------------------------------------------------------- */
/*  Scroll-driven (desktop, motion-on)                                          */
/* -------------------------------------------------------------------------- */

function CenterpieceScrollDriven() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef(0);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const updateCaptions = (p: number) => {
        const total = PHASES.length;
        captionRefs.current.forEach((el, i) => {
          if (!el) return;
          // Each phase is centered at (i + 0.5) / total — but stretch the first
          // and last so they read as the natural opening / closing states.
          const center = i / (total - 1); // 0, 0.33, 0.66, 1
          const dist = Math.abs(p - center);
          const opacity = clamp(1 - dist * 4.2, 0, 1);
          const y = (p < center ? 14 : -14) * (1 - opacity);
          el.style.opacity = String(opacity);
          el.style.transform = `translate3d(0, ${y}px, 0)`;
          el.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
        });
      };

      updateCaptions(0);

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            updateCaptions(self.progress);
          },
        });
      }, containerRef);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="constellation"
      ref={containerRef}
      className="relative bg-obsidian"
      aria-label="Sophia constellation — one platform, every client site"
    >
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden bg-mesh-violet noise-overlay"
      >
        {/* Canvas — full viewport, behind captions */}
        <div aria-hidden className="absolute inset-0">
          <ConstellationSceneLazy progressRef={progressRef} />
        </div>

        {/* Edge gradient masks for legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/80 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-obsidian/60 to-transparent"
        />

        {/* Phase progress rail (left edge) */}
        <div
          aria-hidden
          className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3"
        >
          {PHASES.map((p, i) => (
            <div key={p.kicker} className="flex items-center gap-3">
              <span className="block h-px w-8 bg-ink-tertiary/30" />
              <span className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-tertiary">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        {/* Captions — absolutely positioned, opacity driven by scroll */}
        <Container>
          <div className="relative h-screen flex items-center">
            <div className="relative w-full max-w-[640px]">
              {PHASES.map((phase, i) => (
                <div
                  key={phase.kicker}
                  ref={(el) => {
                    captionRefs.current[i] = el;
                  }}
                  className="absolute inset-x-0 top-0 will-change-[opacity,transform]"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <p className="font-mono text-2xs uppercase tracking-[0.2em] text-gold mb-5">
                    {phase.kicker}
                  </p>
                  <h2 className="tracking-display text-4xl md:text-[5rem]/[0.96] text-ink-primary font-medium max-w-[18ch]">
                    {phase.title}
                  </h2>
                  <p className="mt-7 max-w-[44ch] text-md text-ink-secondary leading-relaxed">
                    {phase.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>

        {/* Scroll hint — visible only on phase 0 */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-8 flex justify-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: ease.outExpo }}
            className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-tertiary"
          >
            ↓ scroll to enter the constellation
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Static fallback — mobile / reduced-motion                                   */
/* -------------------------------------------------------------------------- */

function CenterpieceFallback() {
  return (
    <Section id="constellation" className="bg-mesh-violet noise-overlay">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20"
        >
          <Eyebrow>· The constellation ·</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            One Sophia.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              Every site.
            </span>
          </h2>
        </motion.div>

        {/* Static visual — gold orb + radial glow */}
        <div
          aria-hidden
          className="relative mx-auto mb-16 h-64 w-64 md:h-80 md:w-80"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/30 via-violet/15 to-transparent blur-3xl" />
          <div className="absolute inset-[18%] rounded-full bg-gradient-to-tr from-gold-glow to-gold opacity-95" />
          <div className="absolute inset-[36%] rounded-full bg-gold-glow shadow-[0_0_120px_30px_rgba(232,201,119,0.45)]" />
          {/* Satellite nodes */}
          {[
            [10, 12], [78, 8], [88, 64], [55, 92], [12, 78], [42, 4],
          ].map(([x, y], i) => (
            <span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_2px_rgba(201,169,97,0.6)]"
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>

        {/* Stacked phase cards */}
        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-4 md:grid-cols-2"
        >
          {PHASES.map((phase) => (
            <motion.li
              key={phase.kicker}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: ease.outExpo },
                },
              }}
              className="rounded-2xl border border-hairline bg-elevated p-6"
            >
              <p className="font-mono text-2xs uppercase tracking-[0.2em] text-gold mb-3">
                {phase.kicker}
              </p>
              <h3 className="text-lg font-medium text-ink-primary mb-2">
                {phase.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {phase.body}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Top-level dispatcher                                                        */
/* -------------------------------------------------------------------------- */

export function Centerpiece() {
  const mode = useDecidedMode();
  if (mode === "scroll") return <CenterpieceScrollDriven />;
  return <CenterpieceFallback />;
}
