"use client";

import { HeroProductPanel } from "../hero-product-panel";
import { buildingContent, content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const base = content[lang];
  return (
    <HeroProductPanel
      {...base}
      deployment={{ ...base.deployment, ...buildingContent[lang] }}
    />
  );
}
