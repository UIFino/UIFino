"use client";

import { FeatureBento } from "../feature-bento";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <FeatureBento {...content[lang]} />;
}
