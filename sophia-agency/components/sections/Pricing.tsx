"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* ─── Data ─────────────────────────────────────── */

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For freelancers getting started.",
    monthlyPrice: 19,
    annualPrice: 15,
    unit: "/mo",
    features: [
      "Up to 5 client sites",
      "90-second embed",
      "Standard analytics",
      "Email support",
      "Shared Sophia subdomain",
    ],
    cta: "Start free trial",
    href: "#",
    featured: false,
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For agencies building recurring revenue.",
    monthlyPrice: 29,
    annualPrice: 23,
    unit: "/site/mo",
    badge: "Most popular",
    features: [
      "Unlimited client sites",
      "Partner dashboard",
      "Per-client analytics",
      "White-label branding",
      "Custom domains",
      "Priority support",
      "Revenue reporting",
    ],
    cta: "Become a partner",
    href: "#partners",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For agencies operating at scale.",
    price: "Custom",
    unit: "",
    features: [
      "Everything in Agency",
      "Custom AI model training",
      "Dedicated success manager",
      "99.9% SLA guarantee",
      "SSO + SAML",
      "Custom integrations",
      "White-glove onboarding",
    ],
    cta: "Talk to us",
    href: "#",
    featured: false,
  },
] as const;

/* ─── Billing toggle ────────────────────────────── */

function BillingToggle({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(false)}
        aria-pressed={!annual}
        className={cn(
          "text-sm transition-colors duration-200",
          !annual ? "text-ink-primary" : "text-ink-tertiary hover:text-ink-secondary",
        )}
      >
        Monthly
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={annual}
        aria-label="Toggle annual billing"
        onClick={() => onChange(!annual)}
        className="relative h-7 w-12 rounded-full border border-hairline bg-elevated transition-colors duration-200"
      >
        <motion.span
          layout
          aria-hidden
          className="absolute top-1 left-1 h-5 w-5 rounded-full bg-gold shadow-sm"
          animate={{ x: annual ? 20 : 0 }}
          transition={{ duration: 0.25, ease: ease.outExpo }}
        />
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        aria-pressed={annual}
        className={cn(
          "flex items-center gap-1.5 text-sm transition-colors duration-200",
          annual ? "text-ink-primary" : "text-ink-tertiary hover:text-ink-secondary",
        )}
      >
        Annual
        <span className="rounded-full bg-gold/15 px-2 py-0.5 text-2xs font-mono text-gold">
          Save 20%
        </span>
      </button>
    </div>
  );
}

/* ─── Plan card ─────────────────────────────────── */

function PlanCard({
  plan,
  annual,
  index,
}: {
  plan: (typeof PLANS)[number];
  annual: boolean;
  index: number;
}) {
  const { featured } = plan;
  const price =
    "price" in plan
      ? plan.price
      : annual
        ? plan.annualPrice
        : plan.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: ease.outExpo, delay: index * 0.1 }}
      className={cn(
        "relative flex flex-col rounded-2xl border p-8 transition-[border-color,box-shadow] duration-200",
        featured
          ? "border-gold/40 bg-elevated shadow-gold"
          : "border-hairline bg-elevated hover:border-hairline-strong",
      )}
    >
      {/* Featured glow */}
      {featured && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/5 to-transparent"
        />
      )}

      {/* Badge */}
      {"badge" in plan && plan.badge && (
        <p className="mb-4 font-mono text-2xs uppercase tracking-[0.16em] text-gold">
          · {plan.badge} ·
        </p>
      )}

      {/* Plan name */}
      <p
        className={cn(
          "text-xl font-medium",
          featured ? "text-ink-primary" : "text-ink-primary",
        )}
      >
        {plan.name}
      </p>
      <p className="mt-1.5 text-sm text-ink-tertiary">{plan.tagline}</p>

      {/* Price */}
      <div className="mt-8 flex items-end gap-1">
        {typeof price === "number" ? (
          <>
            <motion.span
              key={String(price)}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: ease.outExpo }}
              className="text-4xl font-medium text-ink-primary tabular-nums"
            >
              ${price}
            </motion.span>
            <span className="mb-1.5 text-sm text-ink-tertiary">
              {"unit" in plan ? plan.unit : ""}
            </span>
          </>
        ) : (
          <span className="text-4xl font-medium text-ink-primary">
            {price}
          </span>
        )}
      </div>

      {/* CTA */}
      <div className="mt-8">
        <LinkButton
          href={plan.href}
          variant={featured ? "primary" : "ghost"}
          size="md"
          className="w-full justify-center"
        >
          {plan.cta}
        </LinkButton>
      </div>

      {/* Feature list */}
      <ul className="mt-8 flex flex-col gap-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              size={14}
              className={cn(
                "mt-0.5 shrink-0",
                featured ? "text-gold" : "text-ink-tertiary",
              )}
            />
            <span className="text-sm text-ink-secondary">{f}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────── */

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <Section id="pricing" className="noise-overlay">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mb-4 md:mb-6"
        >
          <Eyebrow>· Pricing ·</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
            Wholesale rates.{" "}
            <span className="font-serif italic font-normal text-gold-shine">
              Retail margins.
            </span>
          </h2>
          <p className="mt-6 max-w-[56ch] text-md text-ink-secondary leading-relaxed">
            Pay once per site. Charge your client whatever makes sense for your market. No usage fees, no per-message billing, no surprises.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6, ease: ease.outExpo, delay: 0.1 }}
          className="mb-12 md:mb-16"
        >
          <BillingToggle annual={annual} onChange={setAnnual} />
        </motion.div>

        {/* Cards */}
        <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} annual={annual} index={i} />
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center text-2xs font-mono text-ink-tertiary"
        >
          All plans include a 14-day free trial · No credit card required to start
        </motion.p>
      </Container>
    </Section>
  );
}
