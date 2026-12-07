"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { StagedStatusReveal } from "../staged-status-reveal";
import { buildChecks } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = buildChecks[lang];
  const [runCount, setRunCount] = useState(0);

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="@container w-full max-w-lg space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setRunCount((n) => n + 1)}
          >
            <RotateCw />
            <span>{t.replay}</span>
          </Button>
        </div>

        <StagedStatusReveal items={t.items} replayKey={runCount} />
      </div>
    </div>
  );
}
