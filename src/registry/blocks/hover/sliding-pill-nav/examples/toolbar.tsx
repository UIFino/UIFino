"use client";

import { useEffect, useState } from "react";
import { Building2, Columns3, Layers, Lock, TableProperties } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";

import { SlidingPillNav } from "../sliding-pill-nav";
import { drawingToolbar } from "./content";

const ICONS = {
  plan: <Layers className="hidden @sm:block" />,
  section: <Columns3 className="hidden @sm:block" />,
  elevation: <Building2 className="hidden @sm:block" />,
  schedule: <TableProperties className="hidden @sm:block" />
} as const;

function ProjectionCanvas({ modeId }: { readonly modeId: string }) {
  return (
    <svg
      viewBox="0 0 400 112"
      aria-hidden="true"
      className="h-28 w-full rounded-lg border border-border/80 bg-muted/45 text-foreground"
    >
      {modeId === "plan" ? (
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="44" y="16" width="312" height="80" strokeOpacity="0.55" />
          <rect x="136" y="30" width="128" height="52" strokeDasharray="3 3" strokeOpacity="0.45" />
          <line x1="104" y1="16" x2="104" y2="96" strokeOpacity="0.25" />
          <line x1="296" y1="16" x2="296" y2="96" strokeOpacity="0.25" />
          <circle cx="104" cy="30" r="2.5" fill="currentColor" fillOpacity="0.5" />
          <circle cx="296" cy="30" r="2.5" fill="currentColor" fillOpacity="0.5" />
          <circle cx="104" cy="82" r="2.5" fill="currentColor" fillOpacity="0.5" />
          <circle cx="296" cy="82" r="2.5" fill="currentColor" fillOpacity="0.5" />
        </g>
      ) : modeId === "section" ? (
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <line x1="28" y1="92" x2="372" y2="92" strokeOpacity="0.5" />
          <polyline points="48,92 48,48 164,22 164,92" strokeOpacity="0.65" />
          <polyline points="236,92 236,38 352,54 352,92" strokeOpacity="0.65" />
          <line x1="164" y1="54" x2="236" y2="54" strokeDasharray="3 3" strokeOpacity="0.35" />
        </g>
      ) : modeId === "elevation" ? (
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <line x1="28" y1="92" x2="372" y2="92" strokeOpacity="0.45" />
          <rect x="52" y="32" width="296" height="60" strokeOpacity="0.6" />
          <line x1="38" y1="32" x2="362" y2="32" strokeOpacity="0.7" />
          {[96, 144, 192, 240, 288].map((x) => (
            <line key={x} x1={x} y1="32" x2={x} y2="92" strokeOpacity="0.3" />
          ))}
        </g>
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          {[52, 134, 216, 298].map((x) => (
            <g key={x}>
              <rect x={x} y="24" width="54" height="64" strokeOpacity="0.6" />
              <line x1={x + 27} y1="24" x2={x + 27} y2="88" strokeOpacity="0.3" />
              <line x1={x} y1="68" x2={x + 54} y2="68" strokeOpacity="0.3" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = drawingToolbar[lang];
  const [modeId, setModeId] = useState<string>("plan");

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
      icon: <Lock />,
      disabled: true
    }
  ];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="@container w-full max-w-xl gap-0 rounded-xl">
        <CardHeader className="gap-4 border-b border-border px-4 pb-5 @sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <CardTitle className="font-heading text-xl tracking-tight text-balance">
              {t.sheetCode}
            </CardTitle>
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

        <CardContent className="space-y-4 px-4 pt-5 @sm:px-6">
          <div className="space-y-2">
            <ProjectionCanvas modeId={modeId} />
            <p className="text-xs text-muted-foreground tabular-nums">{current.axisNote}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.labels.scale}</p>
              <p className="text-sm font-medium text-foreground tabular-nums">{current.scale}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.labels.datum}</p>
              <p className="text-sm font-medium text-foreground tabular-nums">{current.datum}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.labels.structure}</p>
              <p className="text-sm font-medium text-foreground tabular-nums">{current.span}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.labels.coverage}</p>
              <p className="text-sm font-medium text-foreground tabular-nums">{current.area}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
