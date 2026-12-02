"use client";

import { HeroProductPanel } from "../hero-product-panel";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <HeroProductPanel {...content[lang]} />;
}
