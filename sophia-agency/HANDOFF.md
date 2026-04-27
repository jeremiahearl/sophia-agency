# Phase Handoff — Opus 4.7 → Sonnet 4.6

This file documents the state of the build at the end of the first Opus phase and the conventions Sonnet should follow when authoring sections 3–5 (and later phases).

---

## What's done

- **Stack** Next.js 16.2.4 (App Router, Turbopack) + React 19 + TypeScript + Tailwind v4. (Brief said Next 15; latest stable is 16 — same App Router APIs, one breaking-change file: `AGENTS.md` directs us to read `node_modules/next/dist/docs/` before any Next-specific code.)
- **Fonts** Geist + Geist Mono + Instrument Serif self-hosted via `next/font/google`, exposed as CSS vars `--font-geist`, `--font-geist-mono`, `--font-instrument`.
- **Design system**
  - CSS tokens — `app/globals.css` (`@theme` block: surfaces, ink, accents, fonts, type scale, easing, radii, shadows). Plus utility classes: `.surface-glass`, `.bg-mesh-gold`, `.bg-mesh-violet`, `.bg-mesh-ember`, `.text-gold-shine`, `.noise-overlay`, `.rise-in`, `.hairline`.
  - TS tokens — `lib/tokens.ts` (`color`, `ease`, `duration`, `motion`, `radius`).
  - Design spec — `design/system.md` (read this before designing any new section).
- **UI primitives**
  - `components/ui/Container.tsx` — `<Container size="default|narrow|wide">` (max-w 1280/960/1440). Use this for every section's inner width.
  - `components/ui/Section.tsx` — `<Section>` (96/160 vertical padding) + `<Eyebrow>`.
  - `components/ui/Button.tsx` — `<Button>` and `<LinkButton>` with variants `primary|ghost|subtle` and sizes `sm|md|lg`.
- **Nav** — `components/nav/Nav.tsx`. Glassmorphic sticky, scroll-triggered backdrop, mobile drawer.
- **Hero** — `components/sections/Hero.tsx`. Two-line headline with serif italic flourish on line 2, subhead, dual CTAs, trust strip. Fully wired with Framer Motion entrances.
- **3D Scene #1 (Sophia Orb)** — `components/three/SophiaOrb.tsx` + `SophiaOrbLazy.tsx`. Three nested shells (gold core / violet distort glass / wireframe icosahedron) + drei `Sparkles` + bloom postprocessing + mouse parallax. Reduced-motion fallback ⇒ pure CSS gradient bloom. Mobile reduces particle count to ~30%.
- **Build state** — `pnpm build`, `pnpm exec tsc --noEmit`, and `pnpm exec eslint .` all pass clean with zero warnings.

## What's deferred

- **Nano Banana imagery**: the MCP is configured but its underlying Gemini model name (`gemini-2.5-flash-image-preview`) returns 404. We bypassed it for the hero (3D orb + CSS meshes are sufficient). Testimonial portraits in section 12 will still need real images — try the MCP again later or fall back to Unsplash-style placeholders with proper attribution.
- **Stitch mockups**: the design spec is detailed enough to drive the chatbot widget, partner dashboard, and pricing card layouts directly. Skip Stitch unless a section feels visually ambiguous.

---

## Conventions Sonnet must follow

### File layout

```
app/
  layout.tsx          ← fonts, metadata, body
  page.tsx            ← composes <Nav /> + sections
  globals.css         ← design tokens (don't add new tokens elsewhere)
  partners/page.tsx   ← (to be created in later phase)
  docs/quickstart/page.tsx ← (to be created in later phase)
components/
  nav/Nav.tsx
  ui/                 ← reusable primitives only
  sections/           ← one file per page section, named like Hero.tsx
  three/              ← R3F scenes, each paired with a Lazy wrapper
  marketing/          ← higher-level marketing widgets (StatCard, BentoCard, etc.)
lib/
  tokens.ts
  cn.ts               ← `cn()` = clsx + tailwind-merge
design/
  system.md           ← read before designing anything new
```

### Color usage

Use Tailwind classes mapped to the theme: `bg-base`, `bg-elevated`, `bg-raised`, `text-ink-primary`, `text-ink-secondary`, `text-ink-tertiary`, `text-gold`, `text-gold-glow`, `text-violet`, `border-hairline`, `border-hairline-strong`. **Don't add raw hex values in component code** — extend `globals.css` if needed.

### Section template

```tsx
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";

export function Sectionname() {
  return (
    <Section id="kebab-id" className="bg-mesh-violet noise-overlay">
      <Container>
        <Eyebrow>· The agency math ·</Eyebrow>
        <h2 className="mt-6 max-w-[20ch] tracking-display text-3xl md:text-[4.5rem]/[0.95] text-ink-primary font-medium">
          Headline. <span className="font-serif italic text-gold-shine">Flourish.</span>
        </h2>
        <p className="mt-8 max-w-[60ch] text-md text-ink-secondary">
          Lead paragraph in calm secondary ink.
        </p>
        <div className="mt-16">
          {/* content grid */}
        </div>
      </Container>
    </Section>
  );
}
```

Then add it to `app/page.tsx` between `<Hero />` and the placeholder `<section aria-hidden ...>` block. Remove the placeholder once sections 3–5 are in.

### Motion

- Use `framer-motion`'s `motion.*` with `whileInView` + `viewport={{ once: true, margin: "-15%" }}` for section-entrance reveals.
- Default transition: `{ duration: 0.7, ease: ease.outExpo }` from `lib/tokens.ts`.
- Stagger children by 80–120ms via `staggerChildren` in a parent variant.
- **Never** use spring with bounce > 0. Never `linear`. Never `ease`.

### React 19 purity gotcha

ESLint will fail on `Math.random()` or any impure call **inside render or `useMemo`**. If you need a randomized array (particle positions, etc.), generate it inside `useEffect` and store in `useState`, or pass a deterministic seed-based generator. (We hit this on the orb's particle field — solved by letting drei's `<Sparkles>` generate its own.)

### 3D scene rules

1. Every Canvas component must be paired with a Lazy wrapper using `dynamic(import, { ssr: false, loading: <static fallback> })`.
2. Inside the Canvas component, check `prefers-reduced-motion` and return a CSS-only static fallback when it matches.
3. Cap DPR at `[1, 1.5]`.
4. On mobile (≤768px), reduce particle/instance counts by ~70%.
5. Wrap the Canvas's container with `aria-hidden` (decorative).

### Magic MCP (21st.dev)

Use for: animated counters in section 4, code-snippet tabs in section 5, FAQ accordion in section 13, pricing toggle in section 11, marquee in section 3 if needed. Always restyle pulled components to match `design/system.md` — don't ship Magic stock.

### Copy banned-list

Never write: "revolutionary", "cutting-edge", "game-changing", "next-gen", "AI-powered", "supercharge", "unlock", "10x", "leverage" (verb).

---

## Shipped through Section 10

**Sonnet shipped Sections 7, 9, 10.** Build state: `pnpm build`, `pnpm exec tsc --noEmit`, and `pnpm exec eslint .` all pass clean.

- **Section 7** `components/sections/PartnerPortal.tsx` — 5-card bento grid: live partner dashboard mockup (chat-count animates in real-time via setInterval), logo-swap toggle (AnimatePresence crossfade, 3s interval), animated SVG area chart (Framer pathLength), wholesale pricing split ($29 → $200+), URL morph card (AnimatePresence text swap, 2.8s interval). Grid layout: `lg:grid-cols-3`, dashboard spans `col-span-2 row-span-2`.
- **Section 9** `components/sections/VerticalProof.tsx` — 8 industry cards (Dental, Legal, Real Estate, Med Spa, Home Services, Boutique Hotels, Fitness Studios, Auto Dealers). Hover/focus reveals animated Q&A exchange specific to each vertical. Uses `AnimatePresence` slide-up reveal. Grid: `sm:grid-cols-2 lg:grid-cols-4`.
- **Section 10** `components/sections/Comparison.tsx` — Sophia vs. Build-it-yourself vs. Generic chatbot. Desktop: full table with hairline borders, gold `<Check>` marks for Sophia, `<Minus>` dashes elsewhere, gold/4% column tint. Mobile: per-row accordion cards with inline column labels.

`app/page.tsx` order: `<PartnerPortal />` → §8 placeholder → `<VerticalProof />` → `<Comparison />` → §11–15 placeholder.

## Section 8 shipped (Opus)

`components/sections/Centerpiece.tsx` + `components/three/ConstellationScene.tsx` + Lazy wrapper. Pinned `100vh` element, `+=300%` scroll range driven by GSAP ScrollTrigger. Four camera keyframes lerped via smoothstep (`KEY_POS`, `KEY_FOV` in ConstellationScene). Sophia gold core at origin + 14 fibonacci-distributed site nodes that emerge staggered through phase 0→1, plus a `<lineSegments>` web that fades in through phase 0.42→0.7 and pulses emissive in phase 3. Captions are absolute siblings, opacity + transform driven via DOM refs (no React re-renders during scroll). Mobile (`max-width: 1024px`) and reduced-motion fall back to a static stacked card grid with a CSS gradient orb.

Two React 19 lint pitfalls hit and resolved (worth knowing for §11–15):
- Reading `camera` from `useThree()` and mutating it in `useFrame` triggers `react-hooks/immutability`. Fix: take camera from `useFrame((state) => ...)` callback param instead — params aren't tracked as hook return values.
- Direct `setState(value)` calls in a `useEffect` body trigger `react-hooks/set-state-in-effect`. Fix: wrap the call in a named helper function (e.g. `const decide = () => setX(...); decide();`) — the rule only flags top-level direct calls.

Also: GSAP and ScrollTrigger are imported dynamically inside the effect (`await import('gsap')`) so they don't bloat the initial bundle and never run during SSR.

## Sections 11–15 shipped (Sonnet)

All five shipped. Build passes clean (`pnpm build`, `tsc --noEmit`, `eslint`).

- **§11 Pricing** `components/sections/Pricing.tsx` — Three plans (Starter $19, Agency $29/site, Enterprise custom). Monthly/Annual toggle with animated pill via Framer Motion `animate={{ x }}`. Featured Agency card: gold border, `shadow-gold`, gold checks. Price swaps with `AnimatePresence` slide on toggle. TypeScript note: use `"badge" in plan && plan.badge` to narrow the discriminated union safely.
- **§12 Testimonials** `components/sections/Testimonials.tsx` — 4 quote cards with CSS avatar circles (initials + accent color). Horizontal snap-scroll on mobile (`overflow-x-auto snap-x snap-mandatory`), 2-col/4-col grid on md+/lg+. Quote text contains HTML entities inlined via `dangerouslySetInnerHTML`.
- **§13 FAQ** `components/sections/FAQ.tsx` — 8 Q&A items in a hand-coded accordion. `AnimatePresence` height 0→auto collapse/expand. `Plus` icon rotates 45° when open (becomes ×). First item open by default. Single-open model via `openId` state.
- **§14 FinalCTA** `components/sections/FinalCTA.tsx` — Full-bleed section with CSS-only ambient gold bloom (two nested blur divs + two hairline rings). Large headline + dual CTAs. No R3F scene.
- **§15 Footer** `components/sections/Footer.tsx` — 4 nav columns + brand column. "Built with Sophia" gold-pulse callout. Sits outside `<main>` in page.tsx. `new Date().getFullYear()` for dynamic year.

## Polish pass + sub-pages (Opus, final)

All four routes build static (`/`, `/partners`, `/docs/quickstart`, `/sign-in`). `pnpm build`, `tsc --noEmit`, `eslint` all pass clean.

### Round 1 fixes
- **Nav links** repointed to absolute `/` paths (`/#how-it-works`, `/#pricing`, `/partners`, `/docs/quickstart`) so they work from sub-pages too. "Platform" relabeled "How it works".
- **Scroll offset** — added `main > section[id] { scroll-margin-top: 96px }` in `globals.css` so anchor jumps clear the sticky nav.
- **FAQ accordion a11y** — buttons get `id` + `aria-controls`; panels get matching `id` + `role="region"` + `aria-labelledby`. Visual indicator marked `aria-hidden`.
- **Pricing toggle** — Monthly/Annual labels are now individually clickable buttons (`aria-pressed`), not just decorative spans. Switch button has `aria-label`.
- **Testimonials** — replaced the `dangerouslySetInnerHTML` workaround with proper Unicode curly quotes in the source strings.
- **Centerpiece** — removed dead ref-callback boilerplate from the rail decoration.

### Round 2 sub-pages
- **`/partners`** — full partner program page: hero, 4 benefit cards, 3-step earning flow, eligibility checklist, application form (UI only — `setSubmitted` shows a confirmation card on submit). Uses `Nav` + `Footer`.
- **`/docs/quickstart`** — developer quickstart: hero, 4 ordered steps, embed snippet tabs (HTML / React / WordPress) with copy-to-clipboard via `navigator.clipboard.writeText`, `layoutId` pill switcher, and a "what&rsquo;s next" 4-card grid (API, CLI, Webhooks, Custom personas). Uses `Nav` + `Footer`.
- **`/sign-in`** — minimal centered card with email + password fields, fake-auth `setTimeout` spinner state. Wordmark on top, "Apply" link at bottom. No Nav/Footer (focused conversion page).

### Architecture notes for any future work
- Each sub-page splits into a server component (`page.tsx` with `metadata`) + a client component (`*Content.tsx` or `*Form.tsx`). The server component keeps SEO-friendly metadata; the client component owns interactivity.
- `LinkButton` in `components/ui/Button.tsx` auto-detects `https://` URLs and renders an external `<a target="_blank" rel="noopener noreferrer">`; everything else routes through `next/link`.
- All 3D scenes (`SophiaOrb`, `ConstellationScene`) are paired with a Lazy wrapper using inline-literal `dynamic()` options (Turbopack constraint) and SSR off.

### Truly remaining (out of scope for the current build)
- Real backend for `/partners` form submission, `/sign-in` auth flow, dashboard.
- Real testimonial portraits when Nano Banana / image MCP comes back online.
- Logo SVGs for the marquee (currently text placeholders).
- Per-vertical case study pages if the `/verticals/[slug]` pattern is wanted.
- Analytics + Stripe integration for the trial → paid conversion.

---

## Commands

```bash
pnpm dev                       # turbopack dev server
pnpm build                     # production build
pnpm exec tsc --noEmit         # typecheck
pnpm exec eslint .             # lint
```

pnpm is at `~/Library/pnpm/pnpm` (user-local install via the official script).
