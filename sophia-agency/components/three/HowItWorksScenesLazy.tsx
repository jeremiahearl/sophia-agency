"use client";

import dynamic from "next/dynamic";

const Fallback = () => (
  <div aria-hidden className="absolute inset-0 flex items-center justify-center">
    <div className="h-24 w-24 rounded-full bg-gold/15 blur-2xl" />
  </div>
);

export const EmbedSceneLazy = dynamic(
  () => import("./HowItWorksScenes").then((m) => m.EmbedScene),
  { ssr: false, loading: Fallback },
);

export const TrainSceneLazy = dynamic(
  () => import("./HowItWorksScenes").then((m) => m.TrainScene),
  { ssr: false, loading: Fallback },
);

export const EarnSceneLazy = dynamic(
  () => import("./HowItWorksScenes").then((m) => m.EarnScene),
  { ssr: false, loading: Fallback },
);
