"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { SlidingPillNav } from "../sliding-pill-nav";
import { projectNav } from "./content";

type TabKey = keyof (typeof projectNav)["en"]["rows"];

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = projectNav[lang];
  const reduceMotion = useReducedMotion();
  const [tab, setTab] = useState<TabKey>("deployments");

  const items = t.rows[tab];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="@container w-full max-w-lg gap-0 rounded-xl">
        <CardHeader className="gap-3.5 border-b border-border px-4 pb-4 @sm:px-5">
          <div className="flex items-baseline justify-between gap-3">
            <CardTitle className="font-heading text-lg font-semibold">{t.project}</CardTitle>
            <CardDescription className="font-mono text-xs">{t.domain}</CardDescription>
          </div>
          <SlidingPillNav
            ariaLabel={t.navLabel}
            items={t.tabs}
            value={tab}
            onValueChange={(next) => setTab(next as TabKey)}
          />
        </CardHeader>

        <CardContent className="px-4 pt-3.5 @sm:px-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={tab}
              initial={reduceMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-border"
            >
              {items.map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-mono text-xs font-medium text-foreground">
                      {row.primary}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">· {row.secondary}</span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                    <span>{row.time}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        row.tone === "ok" ? "bg-chart-2" : "bg-chart-4"
                      )}
                    />
                  </span>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
