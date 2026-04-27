"use client";

import dynamic from "next/dynamic";

export const SophiaOrbLazy = dynamic(
  () => import("./SophiaOrb").then((m) => m.SophiaOrb),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="h-72 w-72 rounded-full bg-gradient-to-br from-gold/30 via-violet/10 to-transparent blur-3xl" />
      </div>
    ),
  },
);
