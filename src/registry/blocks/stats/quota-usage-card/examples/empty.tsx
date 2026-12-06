"use client";

import { useState } from "react";
import { QuotaUsageCard } from "../quota-usage-card";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  const [status, setStatus] = useState<"empty" | "ready">("empty");
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <QuotaUsageCard
        cycle={c.ready}
        labels={c.labels}
        status={status}
        onEmptyAction={() => setStatus("ready")}
      />
    </div>
  );
}
