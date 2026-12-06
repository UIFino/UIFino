"use client";

import { useState } from "react";
import { Activity, AudioWaveform, Disc3, Gauge, Radio, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import { HairlineSpotlightGrid } from "../hairline-spotlight-grid";
import { masteringChain } from "./content";

const DEFAULT_ACTIVE = ["tape", "mseq", "optocomp", "limiter"];

const MODULE_ICONS = {
  tape: <Disc3 />,
  mseq: <SlidersHorizontal />,
  transient: <Activity />,
  optocomp: <Gauge />,
  imager: <Radio />,
  limiter: <AudioWaveform />
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = masteringChain[lang];
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_ACTIVE);

  const isDefaultSelection =
    selectedIds.length === DEFAULT_ACTIVE.length &&
    DEFAULT_ACTIVE.every((id) => selectedIds.includes(id));

  const items = t.modules.map((m) => {
    const isEngaged = selectedIds.includes(m.id);
    return {
      ...m,
      statusLabel: isEngaged ? t.engaged : t.bypassed,
      icon: MODULE_ICONS[m.id as keyof typeof MODULE_ICONS]
    };
  });

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="@container w-full max-w-5xl space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-xs text-muted-foreground tabular-nums">{t.busLabel}</p>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              {t.heading}
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-3 @xl:w-auto @xl:justify-end">
            <span className="text-xs text-muted-foreground tabular-nums">
              {t.activeSummary(selectedIds.length, t.modules.length)}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={isDefaultSelection}
              onClick={() => setSelectedIds(DEFAULT_ACTIVE)}
            >
              {t.resetChain}
            </Button>
          </div>
        </div>

        <HairlineSpotlightGrid
          items={items}
          selectedIds={selectedIds}
          onSelectItem={(id, nextActive) => {
            setSelectedIds((prev) =>
              nextActive ? [...prev, id] : prev.filter((entry) => entry !== id)
            );
          }}
        />
      </div>
    </div>
  );
}
