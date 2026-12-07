"use client";

import { useState } from "react";
import { Database, GitBranch, Layers, Link2, MessageSquare, ShieldAlert } from "lucide-react";

import { HairlineSpotlightGrid } from "../hairline-spotlight-grid";
import { integrationsGrid } from "./content";

const DEFAULT_ACTIVE = ["github", "slack", "linear", "postgres"];

const ICONS = {
  github: <GitBranch />,
  slack: <MessageSquare />,
  linear: <Layers />,
  sentry: <ShieldAlert />,
  postgres: <Database />,
  webhooks: <Link2 />
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = integrationsGrid[lang];
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_ACTIVE);

  const items = t.items.map((item) => ({
    ...item,
    statusLabel: selectedIds.includes(item.id) ? t.active : t.off,
    icon: ICONS[item.id as keyof typeof ICONS]
  }));

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="@container w-full max-w-3xl space-y-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>
          <span className="text-xs text-muted-foreground tabular-nums">
            {t.activeSummary(selectedIds.length, t.items.length)}
          </span>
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
