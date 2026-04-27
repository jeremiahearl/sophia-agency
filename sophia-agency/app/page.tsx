import { Nav } from "@/components/nav/Nav";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { AgencyMath } from "@/components/sections/AgencyMath";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SophiaDemo } from "@/components/sections/SophiaDemo";
import { PartnerPortal } from "@/components/sections/PartnerPortal";
import { Centerpiece } from "@/components/sections/Centerpiece";
import { VerticalProof } from "@/components/sections/VerticalProof";
import { Comparison } from "@/components/sections/Comparison";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Skip-to-content for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only fixed left-4 top-4 z-[100] rounded-full bg-gold px-4 py-2 text-sm text-obsidian"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" className="relative">
        {/* §1 Hero */}
        <Hero />

        {/* §3 Logo marquee */}
        <LogoMarquee />

        {/* §4 Agency math */}
        <AgencyMath />

        {/* §5 How it works */}
        <HowItWorks />

        {/* §6 Live demo */}
        <SophiaDemo />

        {/* §7 Partner portal bento */}
        <PartnerPortal />

        {/* §8 3D centerpiece — scroll-driven 4-phase constellation */}
        <Centerpiece />

        {/* §9 Vertical proof grid */}
        <VerticalProof />

        {/* §10 Comparison table */}
        <Comparison />

        {/* §11 Pricing */}
        <Pricing />

        {/* §12 Testimonials */}
        <Testimonials />

        {/* §13 FAQ */}
        <FAQ />

        {/* §14 Final CTA */}
        <FinalCTA />
      </main>

      {/* §15 Footer */}
      <Footer />
    </>
  );
}
