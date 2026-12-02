"use client";

import { CommandPalette } from "../command-palette";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-start justify-center bg-muted/40 px-4 py-16 sm:py-24">
      <CommandPalette groups={c.groups} labels={c.labels} context={c.context} defaultQuery={c.missQuery} />
    </div>
  );
}
