import type { Metadata } from "next";
import { Nav } from "@/components/nav/Nav";
import { Footer } from "@/components/sections/Footer";
import { QuickstartContent } from "./QuickstartContent";

export const metadata: Metadata = {
  title: "Quickstart — Sophia Docs",
  description:
    "Embed Sophia on a client site in 90 seconds. Drop-in script for HTML, React, Webflow, WordPress, Framer, and Shopify.",
};

export default function QuickstartPage() {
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
        <QuickstartContent />
      </main>
      <Footer />
    </>
  );
}
