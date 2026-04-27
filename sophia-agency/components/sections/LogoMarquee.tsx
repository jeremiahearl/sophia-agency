"use client";

import { cn } from "@/lib/cn";

const AGENCIES = [
  "NORTH&CO",
  "Studio Mercer",
  "Halcyon Digital",
  "Ferro Studio",
  "Bright Lab",
  "Meridian Creative",
  "Vantage Studio",
  "Crestwood Digital",
  "Onyx Agency",
  "Parallel Works",
  "Flint & Oak",
  "Summit Creative",
];

function LogoItem({ name }: { name: string }) {
  return (
    <li
      className="flex h-10 shrink-0 items-center px-10"
      aria-label={name}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-tertiary opacity-70">
        {name}
      </span>
    </li>
  );
}

function MarqueeTrack({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      aria-hidden={reverse}
      className="flex w-max select-none"
      style={{
        animation: `marquee ${reverse ? "38s" : "32s"} linear infinite ${reverse ? "reverse" : ""}`,
      }}
    >
      {[...AGENCIES, ...AGENCIES].map((name, i) => (
        <LogoItem key={`${name}-${i}`} name={name} />
      ))}
    </div>
  );
}

export function LogoMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-hairline bg-elevated/50 py-6",
        className,
      )}
    >
      {/* Edge fade masks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-elevated/50 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-elevated/50 to-transparent"
      />

      <ul
        className="flex overflow-hidden"
        role="list"
        aria-label="Agencies using Sophia"
      >
        <MarqueeTrack />
        <MarqueeTrack reverse />
      </ul>
    </div>
  );
}
