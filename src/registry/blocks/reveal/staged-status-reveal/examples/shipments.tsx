"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { StagedStatusReveal } from "../staged-status-reveal";
import { releaseRollout } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = releaseRollout[lang];
  const initialId = t.releases[0]?.id ?? "v2-4-0";
  const [releaseId, setReleaseId] = useState<string>(initialId);
  const [hasSwitched, setHasSwitched] = useState(false);

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Tabs
        value={releaseId}
        onValueChange={(next) => {
          setHasSwitched(true);
          setReleaseId(next);
        }}
        className="@container w-full max-w-lg gap-3"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>

          <TabsList aria-label={t.groupLabel}>
            {t.releases.map((rel) => (
              <TabsTrigger
                key={rel.id}
                value={rel.id}
                className="font-mono text-xs text-muted-foreground data-[state=active]:text-foreground"
              >
                {rel.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {t.releases.map((rel) => (
          <TabsContent key={rel.id} value={rel.id} className="mt-0">
            <StagedStatusReveal
              items={rel.steps}
              trigger={hasSwitched ? "mount" : "manual"}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
