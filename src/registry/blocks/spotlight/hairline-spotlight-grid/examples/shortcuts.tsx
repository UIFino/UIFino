"use client";

import { useState } from "react";
import { Box, Compass, Cpu, ScanLine } from "lucide-react";

import { HairlineSpotlightGrid } from "../hairline-spotlight-grid";
import { cadShortcuts } from "./content";

const ACTION_ICONS = {
  "step-import": <Box />,
  "draft-angle": <Compass />,
  "wall-thickness": <ScanLine />,
  "cnc-export": <Cpu />
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = cadShortcuts[lang];
  const [lastTitle, setLastTitle] = useState<string | null>(null);

  const items = t.items.map((item) => ({
    ...item,
    icon: ACTION_ICONS[item.id as keyof typeof ACTION_ICONS]
  }));

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-2xl space-y-5">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
            {t.heading}
          </h2>
          <p className="text-sm text-muted-foreground">{t.subheading}</p>
        </div>

        <HairlineSpotlightGrid
          items={items}
          columns={2}
          onSelectItem={(id) => {
            const hit = t.items.find((entry) => entry.id === id);
            if (hit) setLastTitle(hit.title);
          }}
        />

        <p role="status" aria-live="polite" className="text-xs text-muted-foreground">
          {lastTitle ? t.lastTriggered(lastTitle) : t.idleHint}
        </p>
      </div>
    </div>
  );
}
