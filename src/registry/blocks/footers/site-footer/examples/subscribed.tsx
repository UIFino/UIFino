"use client";

import { SiteFooter } from "../site-footer";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <SiteFooter {...content[lang]} initialStatus="subscribed" initialEmail="mara@haldenstudio.org" />;
}
