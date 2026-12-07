"use client";

import { InlineDisclosureList } from "../inline-disclosure-list";
import { systemChecks } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = systemChecks[lang];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="@container w-full max-w-lg space-y-3">
        <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>

        <InlineDisclosureList
          items={t.items}
          defaultOpenIds={["webhook-queue"]}
        />
      </div>
    </div>
  );
}
