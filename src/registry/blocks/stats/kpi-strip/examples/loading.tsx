"use client";

import { KpiStrip } from "../kpi-strip";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-16">
      <div className="w-full max-w-4xl">
        <KpiStrip {...content[lang]} status="loading" />
      </div>
    </div>
  );
}
