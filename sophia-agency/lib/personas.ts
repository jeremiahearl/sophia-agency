/**
 * Demo personas for the Section 6 live widget.
 *
 * Each persona simulates a different client website Sophia is embedded on.
 * Switching personas swaps Sophia's voice, knowledge base, and the surrounding
 * brand frame — demonstrating Sophia's vertical-agnostic versatility without
 * a live LLM call.
 */

export type QA = {
  /** Surfaced as a clickable suggestion when the conversation is empty. */
  prompt: string;
  /** Lowercase keywords used for fuzzy-matching free-text input. */
  keywords: string[];
  /** Sophia's response. Markdown not used — keep as plain string. */
  reply: string;
};

export type Persona = {
  id: string;
  /** Client business name. */
  brand: string;
  /** Mock URL shown in the address bar. */
  domain: string;
  /** Sophia's tagline / role on this site. */
  role: string;
  /** Persona's brand accent color (CSS hex). Used as the chat header tint. */
  accent: string;
  /** Mock site hero copy — shown faintly behind the widget. */
  siteHero: { kicker: string; headline: string; subhead: string };
  /** Greeting message Sophia sends first. */
  greeting: string;
  /** Suggested questions shown when the conversation is empty. */
  qa: QA[];
  /** Fallback used when free-text input doesn't match any keywords. */
  fallback: string;
};

export const PERSONAS: Persona[] = [
  {
    id: "meridian-dental",
    brand: "Meridian Dental",
    domain: "meridiandental.com",
    role: "Front-desk concierge",
    accent: "#7DB7C7",
    siteHero: {
      kicker: "Greater Boston · Est. 2004",
      headline: "Honest dentistry. Beautiful results.",
      subhead:
        "A two-doctor practice serving Cambridge and Somerville with cosmetic, restorative, and family care.",
    },
    greeting:
      "Hi there — I'm Sophia, Meridian Dental's front desk. Ask me about appointments, insurance, or anything else.",
    qa: [
      {
        prompt: "Are you accepting new patients?",
        keywords: ["new", "accept", "patient", "taking"],
        reply:
          "Yes, we are! Dr. Chen has openings the next two weeks for new-patient consults — typically 90 minutes including X-rays and cleaning. Want me to grab a time for you?",
      },
      {
        prompt: "Do you take my insurance?",
        keywords: ["insurance", "ppo", "delta", "blue cross", "aetna", "metlife"],
        reply:
          "We're in-network with Delta Dental, Blue Cross PPO, MetLife, and Cigna. For other plans we'll bill out-of-network and most patients still get 70–80% covered. Tell me your provider and I'll confirm.",
      },
      {
        prompt: "What are your hours?",
        keywords: ["hours", "open", "hour", "weekend", "saturday"],
        reply:
          "Mon–Thu 8am–6pm, Fri 8am–2pm. Two Saturdays a month for cleanings only — the next one is the 13th.",
      },
      {
        prompt: "Do you offer Invisalign?",
        keywords: ["invisalign", "braces", "align", "orthodontic", "straighten"],
        reply:
          "We do — Dr. Ramos is a Diamond+ Invisalign provider with 1,200+ cases. The free consult is exactly that: free, no pressure. We'll show you a 3D simulation of your finished smile in the chair.",
      },
      {
        prompt: "How much does a cleaning cost?",
        keywords: ["cost", "price", "cleaning", "expensive", "fee"],
        reply:
          "Without insurance, a routine cleaning + exam is $175. With most PPOs you'd pay $0–$25. We're transparent — no hidden upsells.",
      },
    ],
    fallback:
      "Happy to help with that — for specifics I'd connect you to our team. Want me to put you in touch, or ask me about appointments, insurance, or hours?",
  },

  {
    id: "halcyon-law",
    brand: "Halcyon Law",
    domain: "halcyonlaw.com",
    role: "Intake specialist",
    accent: "#9F8FE8",
    siteHero: {
      kicker: "Civil litigation · Greater Chicago",
      headline: "Quietly relentless representation.",
      subhead:
        "A boutique firm specializing in commercial disputes, employment law, and complex contract litigation.",
    },
    greeting:
      "Hello — I'm Sophia, Halcyon Law's intake associate. I can help you understand your matter or get you in front of the right attorney.",
    qa: [
      {
        prompt: "Do you offer free consultations?",
        keywords: ["free", "consult", "consultation", "first meeting"],
        reply:
          "Yes — initial consults are 30 minutes, no fee, fully confidential. We'll listen first, give you our honest read, and tell you whether we can help (and whether you even need a lawyer).",
      },
      {
        prompt: "What's your retainer?",
        keywords: ["retainer", "fee", "cost", "expensive", "hourly", "rate"],
        reply:
          "Retainers range from $5K for small matters to $50K+ for complex litigation. Hourly rates are $375–$650 depending on the attorney. For some employment cases we work on contingency.",
      },
      {
        prompt: "How long do cases usually take?",
        keywords: ["long", "duration", "timeline", "quick", "fast", "time"],
        reply:
          "It depends on the matter — most contract disputes resolve in 4–8 months. Litigation that goes to trial can take 18–24 months. We'll give you a realistic timeline at the consult.",
      },
      {
        prompt: "Can I schedule a call?",
        keywords: ["schedule", "call", "appointment", "meet", "talk"],
        reply:
          "Of course. We have intake slots Tue–Thu, 9am–4pm CT. If your matter is urgent, an attorney can usually be on a call within 24 hours. Want me to start the booking?",
      },
      {
        prompt: "Do you handle employment cases?",
        keywords: ["employment", "discrimination", "wrongful", "terminated", "fired", "wage"],
        reply:
          "Yes — wrongful termination, discrimination, wage-and-hour, and severance negotiations are core practice areas. About 30% of our docket. We've recovered $14M+ for plaintiffs in the last five years.",
      },
    ],
    fallback:
      "I can answer general questions about our practice, fees, or process. For matter-specific advice we'd want to talk in person — I can set up a free consult.",
  },

  {
    id: "lumen-fitness",
    brand: "Lumen Fitness",
    domain: "lumenfit.studio",
    role: "Studio guide",
    accent: "#E8B26B",
    siteHero: {
      kicker: "Boutique strength · Brooklyn",
      headline: "Strong, in good company.",
      subhead:
        "Small-group strength training and recovery in a 4,000-square-foot studio in Williamsburg. Capped at 12 per class.",
    },
    greeting:
      "Hey! I'm Sophia from Lumen. Looking for class times, pricing, or curious whether we're a fit? I've got you.",
    qa: [
      {
        prompt: "How much is a membership?",
        keywords: ["membership", "price", "cost", "monthly", "expensive"],
        reply:
          "Three tiers: 4 classes/mo for $140, 8 classes/mo for $240, unlimited for $320. First class is free — most people start there.",
      },
      {
        prompt: "What's the first class like?",
        keywords: ["first", "beginner", "new", "intro", "trial"],
        reply:
          "We pair you with a coach 15 minutes before your first class to walk through movements, set your loads, and learn your goals. Then you join the regular class. Bring water, leave the ego at the door.",
      },
      {
        prompt: "When are classes?",
        keywords: ["schedule", "class", "times", "when", "morning", "evening"],
        reply:
          "6am, 7am, 12pm, 5:30pm, and 6:30pm Mon–Fri. Saturday 9am, 10:30am, and noon. Sunday 10am only — that's recovery + mobility, capped at 8.",
      },
      {
        prompt: "Do you have showers?",
        keywords: ["shower", "locker", "amenity", "towel", "change"],
        reply:
          "Two showers, full-size lockers, towel service, and Aesop products. Coffee bar opens at 5:45am — espresso is on us if you make the 6am.",
      },
      {
        prompt: "Can I freeze my membership?",
        keywords: ["freeze", "pause", "hold", "cancel", "vacation"],
        reply:
          "Yes — freeze for up to 60 days per year, no fee. Cancel anytime with 30 days' notice. Just message back here or text the studio.",
      },
    ],
    fallback:
      "Happy to help — try asking about pricing, class times, or what your first session looks like. Or if you want, I can book you in for a free intro.",
  },
];

/**
 * Find the persona QA entry whose keywords best match the user's input.
 * Returns null if no entry overlaps — caller should use the persona's fallback.
 */
export function matchQuery(input: string, persona: Persona): QA | null {
  const text = input.toLowerCase();
  let best: { qa: QA; score: number } | null = null;
  for (const qa of persona.qa) {
    const score = qa.keywords.reduce(
      (acc, kw) => acc + (text.includes(kw) ? 1 : 0),
      0,
    );
    if (score > 0 && (!best || score > best.score)) {
      best = { qa, score };
    }
  }
  return best ? best.qa : null;
}
