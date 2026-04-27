/**
 * Sophia for Agencies — design tokens.
 * Mirrors CSS custom properties in app/globals.css. Use this file when a TS
 * value is needed (e.g. inside R3F materials, GSAP keyframes, Framer Motion
 * variants). Source-of-truth for colors stays in CSS — keep these in sync.
 */

export const color = {
  obsidian: "#0A0A0B",
  elevated: "#131316",
  raised: "#1A1A1F",

  inkPrimary: "#F4F2EE",
  inkSecondary: "#A8A29E",
  inkTertiary: "#57534E",

  gold: "#C9A961",
  goldGlow: "#E8C977",
  goldDeep: "#8A7341",
  violet: "#6B5BFF",
  violetDeep: "#2A1F7A",

  hairline: "rgba(255,255,255,0.08)",
  hairlineStrong: "rgba(255,255,255,0.14)",
} as const;

export const ease = {
  outExpo: [0.22, 1, 0.36, 1] as const,
  inOutExpo: [0.87, 0, 0.13, 1] as const,
  outQuart: [0.25, 1, 0.5, 1] as const,
} as const;

export const duration = {
  hover: 0.2,
  tap: 0.12,
  enter: 0.6,
  reveal: 0.8,
  scene: 1.2,
} as const;

export const motion = {
  riseIn: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: duration.reveal, ease: ease.outExpo },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: duration.enter, ease: ease.outExpo },
  },
} as const;

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;
