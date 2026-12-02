"use client";

import { CtaClosing } from "../cta-closing";
import { compactContent } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <CtaClosing {...compactContent[lang]} variant="compact" />;
}
