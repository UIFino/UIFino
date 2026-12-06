"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { InlineDisclosureList } from "../inline-disclosure-list";
import { bankLedger } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = bankLedger[lang];
  const [openIds, setOpenIds] = useState<string[]>(["tx-kanso"]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const allOpen = openIds.length === t.items.length;
  const items = t.items.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    trailing: item.trailing,
    trailingTone: item.trailingTone,
    badge: item.badge,
    badgeTone: item.badgeTone,
    details: item.details,
    note: item.note,
    action: {
      label: item.actionLabel,
      onClick: () => setFeedback(item.feedbackText)
    }
  }));

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="@container w-full max-w-2xl space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground tabular-nums">{t.account}</p>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {t.heading}
            </h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setOpenIds(allOpen ? [] : t.items.map((entry) => entry.id))
            }
          >
            {allOpen ? t.collapseAll : t.expandAll}
          </Button>
        </div>

        <InlineDisclosureList
          items={items}
          openIds={openIds}
          onOpenChange={setOpenIds}
          multiple
        />

        {feedback ? (
          <p role="status" aria-live="polite" className="text-xs text-muted-foreground">
            {feedback}
          </p>
        ) : null}
      </div>
    </div>
  );
}
