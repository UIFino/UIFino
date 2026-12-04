"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { StagedStatusReveal } from "../staged-status-reveal";
import { customsTrace } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = customsTrace[lang];
  const initialId = t.shipments[0]?.id ?? "lisbon";
  const [shipmentId, setShipmentId] = useState<string>(initialId);
  const [hasSwitched, setHasSwitched] = useState(false);

  const active = t.shipments.find((s) => s.id === shipmentId) ?? t.shipments[0];
  if (!active) return null;

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Tabs
        value={shipmentId}
        onValueChange={(next) => {
          setHasSwitched(true);
          setShipmentId(next);
        }}
        className="@container w-full max-w-2xl gap-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground tabular-nums">
              <span className="font-mono">{active.waybillCode}</span>
              <span> · {active.waybillVolume}</span>
            </p>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {t.heading}
            </h2>
          </div>

          <TabsList aria-label={t.groupLabel} className="w-full @md:w-fit">
            {t.shipments.map((s) => (
              <TabsTrigger
                key={s.id}
                value={s.id}
                className="flex-1 text-xs text-muted-foreground data-[state=active]:text-foreground @md:flex-initial"
              >
                {s.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {t.shipments.map((s) => (
          <TabsContent key={s.id} value={s.id} className="mt-0">
            <StagedStatusReveal
              items={s.steps}
              trigger={hasSwitched ? "mount" : "manual"}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
