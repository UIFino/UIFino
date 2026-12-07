"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { InlineDisclosureList } from "../inline-disclosure-list";
import { transactionsData } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = transactionsData[lang];
  const [openIds, setOpenIds] = useState<string[]>(["tx-stripe"]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const allOpen = openIds.length === t.items.length;
  const items = t.items.map((item) => ({
    id: item.id,
    title: item.title,
    trailing: item.trailing,
    trailingTone: item.trailingTone,
    badge: item.badge,
    badgeTone: item.badgeTone,
    details: item.details,
    action: {
      label: item.actionLabel,
      onClick: () => setFeedback(item.feedbackText)
    }
  }));

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="@container w-full max-w-lg space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-foreground">{t.heading}</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpenIds(allOpen ? [] : t.items.map((entry) => entry.id))}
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
