"use client";

import { useEffect, useState } from "react";
import { Code2, Layers, Lock, Play } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";

import { SlidingPillNav } from "../sliding-pill-nav";
import { canvasToolbar } from "./content";

const ICONS = {
  design: <Layers className="hidden @sm:block" />,
  prototype: <Play className="hidden @sm:block" />,
  code: <Code2 className="hidden @sm:block" />
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = canvasToolbar[lang];
  const [modeId, setModeId] = useState<string>("design");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      const hit = t.modes.find((m) => m.key === event.key);
      if (hit) setModeId(hit.id);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [t.modes]);

  const current = t.modes.find((m) => m.id === modeId) ?? t.modes[0];
  if (!current) return null;

  const navItems = [
    ...t.modes.map((m) => ({
      id: m.id,
      label: m.label,
      icon: ICONS[m.id as keyof typeof ICONS]
    })),
    {
      id: t.disabledItem.id,
      label: t.disabledItem.label,
      icon: <Lock className="hidden @sm:block" />,
      disabled: true
    }
  ];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="@container w-full max-w-md gap-0 rounded-xl">
        <CardHeader className="gap-3.5 border-b border-border px-4 pb-4 @sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="font-heading text-base font-semibold">{t.title}</CardTitle>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>{t.shortcutHint}</span>
              <Kbd>{current.key}</Kbd>
            </span>
          </div>
          <SlidingPillNav
            ariaLabel={t.navLabel}
            items={navItems}
            value={modeId}
            onValueChange={setModeId}
          />
        </CardHeader>

        <CardContent className="grid grid-cols-2 gap-3 px-4 pt-4 @sm:grid-cols-4 @sm:px-5">
          {current.specs.map((spec) => (
            <div key={spec.label} className="space-y-0.5">
              <p className="text-xs text-muted-foreground">{spec.label}</p>
              <p className="font-mono text-xs font-medium text-foreground tabular-nums">
                {spec.value}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
