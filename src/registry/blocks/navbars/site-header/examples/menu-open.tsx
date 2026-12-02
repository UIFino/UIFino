"use client";

import { SiteHeader } from "../site-header";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return (
    <div className="@container min-h-svh bg-background">
      <SiteHeader {...content[lang]} defaultOpenMenu="destinations" defaultMobileOpen />
    </div>
  );
}
