import Link from "next/link";
import { Container } from "@/components/ui/Container";

/* ─── Data ─────────────────────────────────────── */

const NAV = [
  {
    heading: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Live demo", href: "#demo" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "For Agencies",
    links: [
      { label: "Partner program", href: "#partners" },
      { label: "Analytics", href: "#partners" },
      { label: "White-label", href: "#partners" },
      { label: "Custom domains", href: "#partners" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "/docs/quickstart" },
      { label: "Quickstart", href: "/docs/quickstart" },
      { label: "API reference", href: "/docs/quickstart" },
      { label: "System status", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
] as const;

/* ─── Footer ─────────────────────────────────────── */

export function Footer() {
  return (
    <footer
      className="border-t border-hairline bg-obsidian"
      aria-label="Site footer"
    >
      <Container size="wide">
        {/* Top grid */}
        <div className="grid gap-10 py-16 md:py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Sophia for Agencies — home"
              className="group inline-flex items-baseline gap-1.5 w-fit"
            >
              <span className="font-serif italic text-md tracking-tight text-ink-primary">
                Sophia
              </span>
              <span className="text-2xs uppercase tracking-[0.2em] text-ink-tertiary group-hover:text-ink-secondary transition-colors duration-200">
                for agencies
              </span>
            </Link>
            <p className="max-w-[28ch] text-sm text-ink-tertiary leading-relaxed">
              White-label AI for the sites you build. Embed once, earn every month.
            </p>

            {/* "Built with Sophia" callout */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated/60 px-3 py-1.5 w-fit">
              <span
                aria-hidden
                className="block h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(201,169,97,0.7)]"
              />
              <span className="font-mono text-2xs text-ink-tertiary">
                Built with Sophia
              </span>
            </div>
          </div>

          {/* Nav columns */}
          {NAV.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 font-mono text-2xs uppercase tracking-[0.16em] text-ink-tertiary">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline py-6 text-2xs text-ink-tertiary font-mono">
          <p>© {new Date().getFullYear()} Sophia AI, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy", href: "#" },
              { label: "Terms", href: "#" },
              { label: "Security", href: "#" },
              { label: "Cookies", href: "#" },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="transition-colors duration-150 hover:text-ink-secondary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
