"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smile,
  Scale,
  Home,
  Sparkles,
  Wrench,
  Building2,
  Activity,
  Car,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Data ────────────────────────────────────── */

const VERTICALS = [
  {
    id: "dental",
    label: "Dental Practices",
    Icon: Smile,
    accent: "#7DB7C7",
    prompt: "Do you take Delta Dental?",
    reply:
      "Yes — we're in-network with Delta Dental, Cigna, and MetLife. Want me to check your specific plan's coverage before your visit?",
  },
  {
    id: "legal",
    label: "Law Firms",
    Icon: Scale,
    accent: "#9F8FE8",
    prompt: "What does a free consultation cover?",
    reply:
      "We offer a complimentary 30-minute case review for personal injury, family law, and estate matters. I can book you in as early as Thursday.",
  },
  {
    id: "real-estate",
    label: "Real Estate",
    Icon: Home,
    accent: "#C9A961",
    prompt: "What's the price range in Maplewood Heights?",
    reply:
      "Homes in Maplewood Heights run $480k–$1.2M right now. Three new listings came in this week — want the details sent to you?",
  },
  {
    id: "med-spa",
    label: "Med Spas",
    Icon: Sparkles,
    accent: "#E8A5C4",
    prompt: "How many Botox units do I need?",
    reply:
      "Forehead and crow's feet typically take 30–40 units. I can book a complimentary consultation with Dr. Chen so you get an exact quote.",
  },
  {
    id: "home-services",
    label: "Home Services",
    Icon: Wrench,
    accent: "#D4956A",
    prompt: "How soon can you fix an emergency leak?",
    reply:
      "We have a crew available today — earliest slot is 2 PM. Emergency service is $89 plus parts. Want me to lock that in?",
  },
  {
    id: "hotels",
    label: "Boutique Hotels",
    Icon: Building2,
    accent: "#8BBFA8",
    prompt: "Is the rooftop pool open in November?",
    reply:
      "Open year-round, heated to 84°F. Towels and a welcome drink are included for all guests. Shall I check availability for your dates?",
  },
  {
    id: "fitness",
    label: "Fitness Studios",
    Icon: Activity,
    accent: "#E8B26B",
    prompt: "Best class for a complete beginner?",
    reply:
      "Foundation Flow on Tuesday and Thursday mornings — 45 minutes, small group, and the first class is on us. Want me to grab you a spot?",
  },
  {
    id: "auto",
    label: "Auto Dealers",
    Icon: Car,
    accent: "#A8B8C8",
    prompt: "Is the 2024 Highlander still available?",
    reply:
      "Two in stock — XLE in Midnight Black and Limited in Wind Chill Pearl. Want to schedule a test drive this weekend?",
  },
] as const;

/* ─── Card ────────────────────────────────────── */

function VerticalCard({
  vertical,
}: {
  vertical: (typeof VERTICALS)[number];
}) {
  const [hovered, setHovered] = useState(false);
  const { label, Icon, accent, prompt, reply } = vertical;

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      role="button"
      aria-label={`${label} — hover to see a sample conversation`}
      className={cn(
        "group relative flex flex-col rounded-2xl border bg-elevated overflow-hidden cursor-default outline-none",
        "transition-[border-color,box-shadow] duration-200",
        hovered
          ? "border-hairline-strong shadow-glass"
          : "border-hairline",
      )}
      style={
        hovered
          ? { boxShadow: `0 0 0 1px ${accent}22, 0 8px 32px -8px ${accent}33` }
          : undefined
      }
    >
      {/* Default state */}
      <div className="flex flex-col gap-4 p-6">
        <div
          className="grid h-10 w-10 place-items-center rounded-xl transition-colors duration-200"
          style={{
            background: hovered ? `${accent}22` : "rgba(255,255,255,0.04)",
            color: hovered ? accent : "var(--color-ink-tertiary)",
          }}
        >
          <Icon size={18} />
        </div>
        <p className="text-sm font-medium text-ink-primary">{label}</p>
      </div>

      {/* Hover reveal: Q&A exchange */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: ease.outExpo }}
            className="border-t border-hairline bg-obsidian/60 px-4 pb-4 pt-3"
          >
            {/* User question */}
            <div className="mb-2.5 flex justify-end">
              <span
                className="max-w-[80%] rounded-2xl px-3 py-2 text-2xs leading-relaxed text-obsidian font-medium"
                style={{
                  background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                }}
              >
                {prompt}
              </span>
            </div>
            {/* Sophia reply */}
            <div className="flex items-start gap-2">
              <div
                className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                style={{ background: `${accent}33`, color: accent }}
                aria-hidden
              >
                <span className="text-[9px] font-bold">S</span>
              </div>
              <p className="text-2xs text-ink-secondary leading-relaxed">{reply}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: ease.outExpo } },
};

export function VerticalProof() {
  return (
    <Section id="verticals" className="noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-14 md:mb-20"
        >
          <Eyebrow>· Every vertical ·</Eyebrow>
          <h2 className="mt-6 max-w-[24ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Every client site, covered.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              Out of the box.
            </span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-md text-ink-secondary leading-relaxed">
            Sophia already speaks every industry. Hover any card to see a real exchange — the knowledge base is pre-trained, you just add your client&apos;s specifics.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {VERTICALS.map((v) => (
            <motion.div key={v.id} variants={cardVariants}>
              <VerticalCard vertical={v} />
            </motion.div>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-center text-2xs font-mono text-ink-tertiary"
        >
          Hover any card · Sample conversations only · No real client data
        </motion.p>
      </Container>
    </Section>
  );
}
