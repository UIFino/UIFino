"use client";

import { HeroLiveMetrics } from "../hero-live-metrics";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <HeroLiveMetrics {...content[lang]} />;
}
