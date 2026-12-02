"use client";

import { HeroTiltedPanels } from "../hero-tilted-panels";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <HeroTiltedPanels {...content[lang]} />;
}
