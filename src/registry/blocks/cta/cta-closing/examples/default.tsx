"use client";

import { CtaClosing } from "../cta-closing";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <CtaClosing {...content[lang]} />;
}
