"use client";

import dynamic from "next/dynamic";

export const ConstellationSceneLazy = dynamic(
  () => import("./ConstellationScene").then((m) => m.ConstellationScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="h-80 w-80 rounded-full bg-gradient-to-br from-gold/30 via-violet/10 to-transparent blur-3xl" />
      </div>
    ),
  },
);
