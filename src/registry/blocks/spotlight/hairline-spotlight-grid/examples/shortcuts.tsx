"use client";

import { useState } from "react";
import { FolderPlus, GitPullRequest, Rocket, UserPlus } from "lucide-react";

import { HairlineSpotlightGrid } from "../hairline-spotlight-grid";
import { quickActions } from "./content";

const ACTION_ICONS = {
  "new-project": <FolderPlus />,
  "import-repo": <GitPullRequest />,
  "deploy-preview": <Rocket />,
  "invite-member": <UserPlus />
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = quickActions[lang];
  const [lastTitle, setLastTitle] = useState<string | null>(null);

  const items = t.items.map((item) => ({
    ...item,
    icon: ACTION_ICONS[item.id as keyof typeof ACTION_ICONS]
  }));

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="@container w-full max-w-xl space-y-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>
          {lastTitle ? (
            <span role="status" aria-live="polite" className="text-xs text-muted-foreground">
              {t.triggered(lastTitle)}
            </span>
          ) : null}
        </div>

        <HairlineSpotlightGrid
          items={items}
          columns={2}
          onSelectItem={(id) => {
            const hit = t.items.find((entry) => entry.id === id);
            if (hit) setLastTitle(hit.title);
          }}
        />
      </div>
    </div>
  );
}
