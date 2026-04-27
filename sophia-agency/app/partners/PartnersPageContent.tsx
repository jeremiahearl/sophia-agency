"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wallet, Palette, Repeat, MessageCircle, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button, LinkButton } from "@/components/ui/Button";
import { ease } from "@/lib/tokens";
import { cn } from "@/lib/cn";

const BENEFITS = [
  {
    Icon: Wallet,
    title: "Wholesale rates",
    body: "$29 per site. Charge what you charge. Keep every dollar of margin — no revenue share, no usage fees, no surprises on the invoice.",
  },
  {
    Icon: Palette,
    title: "Fully white-labeled",
    body: "Your client sees your logo, your colors, your domain. Sophia stays invisible — even in support emails and admin UI.",
  },
  {
    Icon: Repeat,
    title: "Recurring by default",
    body: "Bill monthly or annual, manage every client from one dashboard. Upgrade, downgrade, or cancel any single seat without touching the others.",
  },
  {
    Icon: MessageCircle,
    title: "Real partner support",
    body: "Priority email + Slack channel for active partners. Most setup questions answered within an hour during business hours.",
  },
] as const;

const STEPS = [
  {
    n: "01",
    title: "Apply in 2 minutes",
    body: "Tell us about your agency — vertical, size, the platforms you build on. We approve most applications same-day.",
  },
  {
    n: "02",
    title: "Embed on a real site",
    body: "Drop the script tag on a client site, train Sophia on their content, and go live. The 14-day trial starts here, no card needed.",
  },
  {
    n: "03",
    title: "Earn from month one",
    body: "When the trial converts, you keep the margin. Add Sophia to every site you ship. The math compounds quickly.",
  },
] as const;

const ELIGIBILITY = [
  "You build websites for paying clients (freelancer or agency)",
  "You ship at least one new site per quarter",
  "You can configure DNS / add a script tag to client sites",
  "You're comfortable training a knowledge base from a URL or doc upload",
];

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: ease.outExpo }}
        className="rounded-2xl border border-gold/40 bg-elevated p-8 text-center shadow-gold"
      >
        <div className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
          <Check size={18} />
        </div>
        <p className="text-lg font-medium text-ink-primary">Application received.</p>
        <p className="mt-2 text-sm text-ink-secondary">
          We&rsquo;ll review and reply within one business day. Check your inbox for
          next steps.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-hairline bg-elevated p-6 md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="name" type="text" required />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Agency or studio" name="agency" type="text" required />
        <Field label="Website" name="website" type="url" placeholder="https://" />
      </div>
      <div className="mt-4">
        <label
          htmlFor="vertical"
          className="mb-2 block text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary"
        >
          Primary vertical
        </label>
        <select
          id="vertical"
          name="vertical"
          className="w-full rounded-lg border border-hairline bg-obsidian/60 px-3 py-2.5 text-sm text-ink-primary focus:border-hairline-strong focus:outline-none"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Choose one
          </option>
          {[
            "Dental",
            "Legal",
            "Real estate",
            "Med spa / wellness",
            "Home services",
            "Hospitality",
            "Fitness",
            "Auto",
            "Mixed / other",
          ].map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4">
        <label
          htmlFor="message"
          className="mb-2 block text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary"
        >
          Tell us about your client base (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full rounded-lg border border-hairline bg-obsidian/60 px-3 py-2.5 text-sm text-ink-primary placeholder:text-ink-tertiary focus:border-hairline-strong focus:outline-none"
          placeholder="How many sites do you ship in a typical year? What platforms do you build on?"
        />
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-2xs font-mono text-ink-tertiary">
          We reply within one business day · No spam, ever
        </p>
        <Button type="submit" size="md">
          Submit application
          <ArrowRight size={14} aria-hidden />
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary"
      >
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-hairline bg-obsidian/60 px-3 py-2.5 text-sm text-ink-primary placeholder:text-ink-tertiary focus:border-hairline-strong focus:outline-none"
      />
    </div>
  );
}

export function PartnersPageContent() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-mesh-gold noise-overlay overflow-hidden">
        <Container>
          <div className="relative pt-20 md:pt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: ease.outExpo }}
            >
              <Eyebrow>· Partner program ·</Eyebrow>
              <h1 className="mt-6 max-w-[20ch] tracking-display text-4xl md:text-[5.5rem]/[0.94] text-ink-primary font-medium">
                Add Sophia to every site you ship.{" "}
                <span className="font-serif italic font-normal text-gold-shine">
                  Earn forever.
                </span>
              </h1>
              <p className="mt-8 max-w-[58ch] text-md text-ink-secondary leading-relaxed">
                The Sophia partner program is built for agencies, freelancers, and studios
                that want recurring revenue from the work they&rsquo;re already doing.
                Wholesale rates, full white-label, no contracts.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <LinkButton href="#apply" size="lg">
                  Apply now
                  <ArrowRight size={16} aria-hidden />
                </LinkButton>
                <LinkButton href="/#pricing" variant="ghost" size="lg">
                  See pricing
                </LinkButton>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Benefits */}
      <Section className="noise-overlay">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo }}
            className="mb-14 md:mb-20"
          >
            <Eyebrow>· What you get ·</Eyebrow>
            <h2 className="mt-6 max-w-[20ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
              The economics{" "}
              <span className="font-serif italic font-normal text-gold-shine">
                actually work.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid gap-4 md:grid-cols-2"
          >
            {BENEFITS.map(({ Icon, title, body }) => (
              <motion.div
                key={title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: ease.outExpo } },
                }}
                className="rounded-2xl border border-hairline bg-elevated p-7 transition-[border-color] duration-200 hover:border-hairline-strong"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-medium text-ink-primary">{title}</h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* How partners earn */}
      <Section className="bg-mesh-violet noise-overlay">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: ease.outExpo }}
            className="mb-14 md:mb-20"
          >
            <Eyebrow>· How partners earn ·</Eyebrow>
            <h2 className="mt-6 max-w-[20ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
              Three steps,{" "}
              <span className="font-serif italic font-normal text-gold-shine">
                one Tuesday.
              </span>
            </h2>
          </motion.div>

          <ol className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, ease: ease.outExpo, delay: i * 0.08 }}
                className="rounded-2xl border border-hairline bg-elevated p-7"
              >
                <p className="font-mono text-2xs uppercase tracking-[0.18em] text-gold">
                  {step.n}
                </p>
                <h3 className="mt-4 text-xl font-medium text-ink-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Application + eligibility */}
      <Section id="apply" className="noise-overlay">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            {/* Left: eligibility */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.7, ease: ease.outExpo }}
            >
              <Eyebrow>· Apply ·</Eyebrow>
              <h2 className="mt-6 max-w-[20ch] tracking-display text-3xl md:text-[4rem]/[0.97] text-ink-primary font-medium">
                Who we&rsquo;re looking for.
              </h2>
              <p className="mt-6 max-w-[44ch] text-md text-ink-secondary leading-relaxed">
                We approve most applications same-day. The bar is honest work, not size.
              </p>
              <ul className="mt-8 space-y-3">
                {ELIGIBILITY.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <Check size={14} className="mt-1 shrink-0 text-gold" />
                    <span className="text-sm text-ink-secondary leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.08 }}
            >
              <ApplicationForm />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Footnote */}
      <div
        className={cn(
          "border-t border-hairline bg-obsidian py-10",
        )}
      >
        <Container>
          <p className="text-center text-2xs font-mono text-ink-tertiary">
            Already a partner?{" "}
            <a
              href="/sign-in"
              className="text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
            >
              Sign in to your dashboard →
            </a>
          </p>
        </Container>
      </div>
    </>
  );
}
