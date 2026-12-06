"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { SlidingPillNav } from "../sliding-pill-nav";
import { editorialDesk } from "./content";

type StageKey = keyof (typeof editorialDesk)["en"]["manuscripts"];

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = editorialDesk[lang];
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<StageKey>("inbox");
  const [openedTitle, setOpenedTitle] = useState<string | null>(null);

  const items = t.manuscripts[stage];
  const activeStage = t.stages.find((s) => s.id === stage) ?? t.stages[0];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="@container w-full max-w-2xl gap-0 rounded-xl">
        <CardHeader className="gap-4 border-b border-border px-4 pb-5 @sm:px-6">
          <div className="flex flex-col gap-1 @md:flex-row @md:items-baseline @md:justify-between">
            <CardTitle className="font-heading text-2xl tracking-tight">{t.heading}</CardTitle>
            <CardDescription className="text-xs tabular-nums">{t.issue}</CardDescription>
          </div>
          <SlidingPillNav
            ariaLabel={t.navLabel}
            items={t.stages}
            value={stage}
            onValueChange={(next) => {
              setStage(next as StageKey);
              setOpenedTitle(null);
            }}
          />
        </CardHeader>

        <CardContent className="px-4 pt-4 @sm:px-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={stage}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-border"
            >
              {items.map((ms) => (
                <li
                  key={ms.id}
                  className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 @md:flex-row @md:items-center @md:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="font-medium text-pretty text-foreground">{ms.title}</p>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span>{ms.author}</span>
                      <span>
                        {t.editorPrefix} {ms.editor}
                      </span>
                      <span className="tabular-nums">
                        {ms.words} {t.wordsUnit}
                      </span>
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 @md:justify-end">
                    <span className="text-xs text-muted-foreground tabular-nums">{ms.due}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setOpenedTitle(ms.title)}
                    >
                      {t.openAction}
                    </Button>
                  </div>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground tabular-nums">
            <span>
              {activeStage
                ? t.showingFooter(items.length, activeStage.count, activeStage.label)
                : null}
            </span>
            {openedTitle ? (
              <span role="status" aria-live="polite" className="text-foreground">
                {t.openedNote(openedTitle)}
              </span>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
