"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "For Agencies", href: "/partners" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Docs", href: "/docs/quickstart" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "bg-obsidian/70 backdrop-blur-xl backdrop-saturate-150 border-b border-hairline"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <Container size="wide">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Sophia for Agencies — home"
            className="group inline-flex items-baseline gap-1.5"
          >
            <span className="font-serif italic text-md tracking-tight text-ink-primary">
              Sophia
            </span>
            <span className="text-2xs uppercase tracking-[0.2em] text-ink-tertiary group-hover:text-ink-secondary transition-colors duration-200">
              for agencies
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            <Link
              href="/sign-in"
              className="hidden md:inline-block px-3 py-2 text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200"
            >
              Sign in
            </Link>
            <LinkButton href="/partners" size="sm" className="hidden sm:inline-flex">
              Become a Partner
              <span aria-hidden>→</span>
            </LinkButton>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="md:hidden grid place-items-center h-10 w-10 rounded-full border border-hairline text-ink-primary hover:border-hairline-strong transition-colors"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          id="mobile-nav"
          hidden={!open}
          className="md:hidden border-t border-hairline pb-4"
        >
          <ul className="flex flex-col gap-1 pt-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-3 text-base text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className="block px-3 py-3 text-base text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Sign in
              </Link>
            </li>
            <li className="pt-3 px-3">
              <LinkButton href="/partners" size="md" className="w-full">
                Become a Partner →
              </LinkButton>
            </li>
          </ul>
        </div>
      </Container>
    </header>
  );
}
