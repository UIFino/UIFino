"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { StagedStatusReveal } from "../staged-status-reveal";
import { printPreflight } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = printPreflight[lang];
  const [runCount, setRunCount] = useState(0);

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="@container w-full max-w-2xl space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">{t.edition}</p>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {t.heading}
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-3 @lg:w-auto @lg:justify-end">
            <span className="text-xs text-muted-foreground tabular-nums">{t.summary}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRunCount((n) => n + 1)}
            >
              <RotateCw />
              <span>{t.rerun}</span>
            </Button>
          </div>
        </div>

        <StagedStatusReveal items={t.items} replayKey={runCount} />
      </div>
    </div>
  );
}
