# Sophia for Agencies — Design System

> "Linear × Vercel × Stripe × Apple, but with Sophia's gold." Editorial restraint, technical credibility, jewelry-grade accents. Never busy. Never neon. Always whisper, never shout.

---

## 1. Brand voice (visual)

| Trait | Translates to |
|---|---|
| **Confident** | Negative space, large type, no decoration unless it earns its place. |
| **Editorial** | Serif italic flourishes used like a senior editor's pull-quote — sparingly. |
| **Technical** | Mono for code, exact pixel rhythm, perfect alignment. |
| **Luxurious** | Gold appears like jewelry: small surface area, high impact, never plated. |
| **Calm** | Motion is *slow*. Default 600ms entrances, 200ms hovers. No bouncing. |

---

## 2. Color — "Obsidian & Pearl"

### Surfaces (top → bottom in z-order)

| Token | Hex | Use |
|---|---|---|
| `--color-base` | `#0A0A0B` | Page background. The deepest layer. Slightly warm — never pure black. |
| `--color-elevated` | `#131316` | Cards, raised panels, the nav bar opaque state. |
| `--color-raised` | `#1A1A1F` | Pricing card background, the "highlighted" tier, code blocks. |
| `--bg-glass` | `rgba(255,255,255,0.04)` + `backdrop-blur(20px)` | Sticky nav, floating widgets, modals. |

### Ink

| Token | Hex | Use |
|---|---|---|
| `--color-ink-primary` | `#F4F2EE` | Display headlines, primary text. **Never** `#FFFFFF`. |
| `--color-ink-secondary` | `#A8A29E` | Body, subheads, secondary metadata. |
| `--color-ink-tertiary` | `#57534E` | Labels, captions, dividers when text. |

### Accents

| Token | Hex | Use |
|---|---|---|
| `--color-gold` | `#C9A961` | Primary CTA fill, "Most popular" pricing border, brand wordmark accent. |
| `--color-gold-glow` | `#E8C977` | Hover state of gold, focus rings, R3F emissive material. |
| `--color-gold-deep` | `#8A7341` | Pressed state, gold-on-gold borders, deep gradient stops. |
| `--color-violet` | `#6B5BFF` | Code syntax accent, integration logos hover, "tech" emphasis. |
| `--color-violet-deep` | `#2A1F7A` | Gradient mesh dark stops only. Never as solid fill. |

### Use-rules

- **The 5% rule**: if a section has more than ~5% gold by visual area, it's wrong. Gold is jewelry.
- **No pure white**. Pearl `#F4F2EE` always — pure white reads cheap on this palette.
- **No drop-shadow on text**. Use the gold-shine gradient instead for emphasis.
- **Contrast**: gold-on-base passes WCAG AA Large (≥18px or bold). Never put body copy in gold.

---

## 3. Typography

### Stack

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | Instrument Serif | 400, italic 400 | Editorial flourishes only. Always italic for the *flourish* word. |
| UI / Body | Geist | 400, 500, 600 | Tight tracking on display sizes. Never use 700 — feels heavy on dark. |
| Mono | Geist Mono | 400, 500 | Code, integration labels, version pills. |

### Scale (rem, base 16)

```
2xs  0.75    12  ─ pills, eyebrow labels (uppercase, +0.08em tracking)
xs   0.875   14  ─ captions, fine print
sm   1.000   16  ─ body small, table cells
base 1.125   18  ─ default body
md   1.250   20  ─ lead paragraph, large body
lg   1.500   24  ─ subheads, card titles
xl   2.000   32  ─ section eyebrows-as-titles
2xl  3.000   48  ─ section headlines, mobile hero
3xl  4.000   64  ─ desktop section headlines
4xl  6.000   96  ─ desktop hero
5xl  8.000  128  ─ HERO ONLY (and only desktop)
```

### Tracking & leading

- Display (≥48px): `letter-spacing: -0.035em`, `line-height: 0.95`.
- Headlines (24–32px): `letter-spacing: -0.025em`, `line-height: 1.1`.
- Body (16–20px): `letter-spacing: -0.01em`, `line-height: 1.55`.
- Mono: default tracking, `line-height: 1.6`.

### Editorial italic rule

Flourish words only — one per headline. Examples:
- "Every site you ship. Now with an AI *concierge*."
- "Ship smarter. Earn more. *Sleep better*."

The italic word is always the noun-of-feeling, never a verb or article.

---

## 4. Spatial system

- **Base unit**: 4px. All spacing must be a multiple.
- **Section padding (vertical)**: 96px mobile / 160px desktop.
- **Section gutter (horizontal)**: 24px mobile / 48px tablet / 64px desktop.
- **Max content width**: 1280px. Reading column max-width: 64ch.
- **Card inner padding**: 24px small, 32px medium, 48px featured.
- **Stack rhythm inside a card**: 12 / 16 / 24 — never arbitrary.

---

## 5. Radii

| Token | Px | Use |
|---|---|---|
| `xs` | 4 | Inline pills, code chips, focus rings. |
| `sm` | 8 | Inputs, small buttons. |
| `md` | 12 | Default cards, tags. |
| `lg` | 20 | Large cards, demo widget container. |
| `xl` | 28 | Featured pricing card, hero panel. |
| `pill` | 999 | All CTAs (large rounded), avatar, status dots. |

**Never mix** more than two radii in a single composition.

---

## 6. Borders & dividers

- Default border: `1px solid rgba(255,255,255,0.08)` (`--color-hairline`).
- Strong border (focus, hover, active): `1px solid rgba(255,255,255,0.14)`.
- Gold accent border: `1px solid rgba(201,169,97,0.35)` + outer glow (use `--shadow-gold`).
- **Never** use `border: 2px`. Use stacking shadows for visual weight.

---

## 7. Shadows / glows

| Token | Use |
|---|---|
| `--shadow-soft` | Generic raised cards. |
| `--shadow-glass` | Glass surfaces (nav, modals). |
| `--shadow-gold` | Gold CTAs at rest, the "Most popular" pricing card. |

No Material-style elevation system. Each shadow has a *purpose*.

---

## 8. Motion

### Easing
- **Default**: `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out). Use for almost everything.
- **Bidirectional** (e.g. nav hide-on-scroll): `cubic-bezier(0.87, 0, 0.13, 1)` (expo in-out).
- **Never** use `ease`, `linear`, or spring with bounce > 0.

### Durations
- Hover / focus: 200ms.
- Tap / press: 120ms.
- Section entrance: 600ms.
- Reveal sequences: 800ms with 80–120ms stagger.
- 3D scene transitions: 1200ms.

### Section entrance
Every section fades + lifts 24px on scroll-in (Framer `whileInView` with `once: true`, `margin: "-15%"`).

### Microinteractions
- CTA gold button: gold-glow at hover, scale `0.98` on press, gold-shine sweeps on first viewport entry only.
- Cards: `translateY(-2px)` + hairline-strong border on hover.
- Nav links: `text-ink-secondary → text-ink-primary` on hover, 200ms.

### Reduced motion
All animations respect `prefers-reduced-motion: reduce` (set in globals.css). 3D scenes fall back to a static hero image (Nano Banana atmospheric).

---

## 9. Components — anatomy reference

### Button (CTA)
```
┌───────────────────────────────────────┐
│  [icon?]   Become a Partner   →       │  ← 56px tall (lg), pill radius
└───────────────────────────────────────┘
```
- **Primary (gold)**: bg `--color-gold`, text `--color-base`, shadow `--shadow-gold`.
- **Ghost**: bg `transparent`, border `--color-hairline`, text `--color-ink-primary`. On hover: bg `var(--bg-glass)`, border `--color-hairline-strong`.
- **Sizes**: sm (40px) / md (48px) / lg (56px). 24px horizontal padding ratio fixed.

### Eyebrow
12px uppercase Geist 500, `+0.12em` tracking, `--color-gold` color.
Pattern: `· PARTNER PROGRAM ·` or `THE AGENCY MATH`.

### Card (default)
- Bg: `--color-elevated`.
- Border: hairline.
- Radius: `lg` (20px).
- Padding: 32px.
- Hover: lift 2px, border → hairline-strong, optional gold-glow inset shadow if interactive.

### Badge / pill
- 24px tall, 12px horizontal padding.
- Mono 12px, `--color-ink-secondary`.
- Border hairline. Optional dot (gold for "live", green for "ok", red for "down").

---

## 10. Section architecture

Each section follows:

```
┌─ Section ─────────────────────────────────┐
│                                           │
│  [eyebrow]                                │
│                                           │
│  [Headline.] Optional *italic flourish.*  │
│                                           │
│  [Optional 64ch lead paragraph]           │
│                                           │
│  [Content grid / cards / 3D]              │
│                                           │
└───────────────────────────────────────────┘
```

- Eyebrow → headline gap: 24px.
- Headline → lead gap: 32px.
- Lead → content gap: 64px (mobile 48px).
- Section vertical padding: 96px mobile, 160px desktop.

---

## 11. 3D scene rules

1. **Lazy-load every Canvas**: `dynamic(() => import('./Scene'), { ssr: false })`.
2. **Reduced motion fallback**: every scene must export a `static` image alternative.
3. **Mobile particle count** ≤ 30% of desktop count.
4. **DPR cap**: `[1, 1.5]` — never 2 — to keep mobile budget healthy.
5. **Bloom** is the only postprocess on the hero. Centerpiece may add chromatic aberration at scroll-end peak only.
6. **Camera FOV**: 45° default. 60° only for dramatic flythroughs (Scene #3 Phase 1).
7. **Materials**: prefer `MeshPhysicalMaterial` with low metalness + high clearcoat for the orb. `MeshStandardMaterial` for everything else.

---

## 12. Accessibility floor

- WCAG AA on all text. AAA on body where reachable.
- All interactive elements ≥ 44×44px hit target.
- Focus visible: gold-glow 2px outline, 2px offset.
- Skip-to-content link at top of page.
- All 3D Canvases get `aria-hidden="true"` (decorative) and a static image fallback for screen readers / reduced motion.
- Forms: every input has a visible label. Inline errors use red `#E5484D` only — never gold.

---

## 13. Copy banned-list

Never write: "revolutionary," "cutting-edge," "game-changing," "next-gen," "AI-powered" (we *are* AI — no need to say it), "supercharge," "unlock," "10x," "leverage" (as a verb).

Use instead: "ship", "earn", "embed", "train", "speak the client's language", "save you a Tuesday".

---

## 14. Component coverage map

| Section | Components used | Source |
|---|---|---|
| Nav | `Container`, `NavLink`, `Button`, glass `surface-glass` | hand-coded |
| Hero | `Container`, `Eyebrow`, `Headline`, `Button`, `TrustStrip`, `Scene1Orb` | hand-coded + R3F |
| Logo marquee | `Marquee`, `LogoMark` | Magic primitive base |
| Stats | `StatCard` (animated counter) | Magic |
| How it works | `StepCard`, `CodeTabs` (HTML/React/Webflow/...) | Magic + custom |
| Demo widget | `ChatWidget` (streaming, persona switcher) | hand-coded, ref Stitch |
| Partner bento | `BentoCard` (varied sizes) | Magic |
| Centerpiece 3D | `Scene3Constellation` | hand-coded R3F + GSAP |
| Vertical proof | `VerticalCard` (hover-reveal exchange) | hand-coded |
| Comparison | `ComparisonTable` | hand-coded |
| Pricing | `PricingCard`, `BillingToggle` | hand-coded, ref Stitch |
| Testimonials | `QuoteCard` (portrait) | hand-coded |
| FAQ | `Accordion` | Magic |
| Final CTA | `Section`, `Button`, `Scene4Ambient` | hand-coded |
| Footer | `Footer`, `Sitemap` | hand-coded |

---

## 15. The "is this Sophia-grade?" checklist

Before shipping any section, ask:

1. ☐ Would this look at home next to linear.app or vercel.com/customers?
2. ☐ Is there at most one gold accent in the visible viewport?
3. ☐ Is every margin a multiple of 4px?
4. ☐ Did the headline earn its italic flourish?
5. ☐ Does motion feel slow and confident, never jittery?
6. ☐ Does the 3D respect reduced-motion and have a static fallback?
7. ☐ Can a keyboard-only user reach every interactive element?
8. ☐ Is there any banned word in the copy?

If any answer is no, fix before moving on.
