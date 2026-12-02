"use client";

import { StoreSettings } from "../store-settings";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-start justify-center bg-muted/40 px-4 py-10 sm:py-16">
      <StoreSettings
        values={c.values}
        currencies={c.currencies}
        processingOptions={c.processingOptions}
        labels={c.labels}
        defaultDraft={{ ...c.values, name: lang === "zh" ? "窑火陶舍 · 手作" : "Kiln & Clay Pottery Studio" }}
        status="saving"
      />
    </div>
  );
}
