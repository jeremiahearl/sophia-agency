import type { Metadata } from "next";
import { Nav } from "@/components/nav/Nav";
import { Footer } from "@/components/sections/Footer";
import { PartnersPageContent } from "./PartnersPageContent";

export const metadata: Metadata = {
  title: "Partner Program — Sophia for Agencies",
  description:
    "Earn recurring revenue on every site you ship. Wholesale rates, white-label branding, and a partner dashboard for managing every client.",
};

export default function PartnersPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only fixed left-4 top-4 z-[100] rounded-full bg-gold px-4 py-2 text-sm text-obsidian"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="relative">
        <PartnersPageContent />
      </main>
      <Footer />
    </>
  );
}
