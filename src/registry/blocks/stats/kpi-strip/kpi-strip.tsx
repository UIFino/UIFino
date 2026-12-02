"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChartNoAxesColumn, RotateCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface KpiPoint {
  readonly label: string;
  readonly value: number;
  readonly formatted: string;
}

export interface KpiItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly delta: string;
  readonly direction: "up" | "down";
  readonly good: boolean;
  readonly note: string;
  readonly series: readonly KpiPoint[];
}

export interface KpiRange {
  readonly id: string;
  readonly label: string;
  readonly items: readonly KpiItem[];
}

export interface KpiStripLabels {
  readonly range: string;
  readonly empty: string;
  readonly emptyHint: string;
  readonly error: string;
  readonly errorHint: string;
  readonly retry: string;
}

export interface KpiStripProps {
  readonly title: string;
  readonly ranges: readonly KpiRange[];
  readonly labels: KpiStripLabels;
  readonly defaultRangeId?: string;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onRetry?: () => void;
}

const WIDTH = 240;
const HEIGHT = 56;
const PAD = 4;

function toCoords(series: readonly KpiPoint[]) {
  const values = series.map((point) => point.value);
  const min = Math.min(...values);
  const span = Math.max(Math.max(...values) - min, 1e-6);
  return series.map((point, index) => ({
    x: (index / (series.length - 1)) * WIDTH,
    y: HEIGHT - PAD - ((point.value - min) / span) * (HEIGHT - PAD * 2)
  }));
}

function Sparkline({
  series,
  active,
  onActive
}: {
  readonly series: readonly KpiPoint[];
  readonly active: number | null;
  readonly onActive: (index: number | null) => void;
}) {
  if (series.length < 2) return null;
  const coords = toCoords(series);
  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
  const area = `${line} L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`;
  const marker = active === null ? null : coords[active];

  return (
    <div
      className="relative h-14 w-full cursor-crosshair touch-pan-y"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        const ratio = (event.clientX - box.left) / box.width;
        onActive(Math.min(series.length - 1, Math.max(0, Math.round(ratio * (series.length - 1)))));
      }}
      onPointerLeave={() => onActive(null)}
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="size-full text-chart-1" aria-hidden="true">
        <path d={area} fill="currentColor" fillOpacity={0.1} />
        <path d={line} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {marker && (
        <>
          <span className="absolute inset-y-0 w-px bg-border" style={{ left: `${(marker.x / WIDTH) * 100}%` }} />
          <span
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-1 ring-2 ring-card"
            style={{ left: `${(marker.x / WIDTH) * 100}%`, top: `${(marker.y / HEIGHT) * 100}%` }}
          />
        </>
      )}
    </div>
  );
}

function KpiCard({ item }: { readonly item: KpiItem }) {
  const [active, setActive] = useState<number | null>(null);
  const point = active === null ? null : item.series[active];
  const Arrow = item.direction === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="min-w-0 gap-4">
      <CardHeader>
        <CardDescription className="truncate">{item.label}</CardDescription>
        <CardTitle className="truncate text-2xl tabular-nums">{point ? point.formatted : item.value}</CardTitle>
        <CardAction>
          {point ? (
            <span className="text-xs tabular-nums text-muted-foreground">{point.label}</span>
          ) : (
            <Badge variant="outline" className={cn("tabular-nums", !item.good && "text-destructive")}>
              <Arrow />
              {item.delta}
            </Badge>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        <Sparkline series={item.series} active={active} onActive={setActive} />
      </CardContent>
      <CardFooter>
        <p className="truncate text-sm text-muted-foreground">{item.note}</p>
      </CardFooter>
    </Card>
  );
}

function KpiSkeleton() {
  return (
    <Card className="gap-4" aria-hidden="true">
      <CardHeader>
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-32" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-14 w-full" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-4 w-40" />
      </CardFooter>
    </Card>
  );
}

export function KpiStrip({ title, ranges, labels, defaultRangeId, status = "ready", onRetry }: KpiStripProps) {
  const [rangeId, setRangeId] = useState(defaultRangeId ?? ranges[0]?.id ?? "");
  const range = ranges.find((r) => r.id === rangeId) ?? ranges[0];
  const items = range?.items ?? [];

  return (
    <section className="@container w-full min-w-0 text-foreground">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-medium">{title}</h2>
        {ranges.length > 1 && (
          <Tabs value={range?.id} onValueChange={setRangeId}>
            <TabsList aria-label={labels.range}>
              {ranges.map((r) => (
                <TabsTrigger key={r.id} value={r.id} disabled={status === "loading"} className="text-foreground/80">
                  {r.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        )}
      </div>

      {status === "loading" ? (
        <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3" aria-busy="true">
          <KpiSkeleton />
          <KpiSkeleton />
          <KpiSkeleton />
        </div>
      ) : status === "error" ? (
        <Alert variant="destructive" className="flex flex-col items-start gap-3 @lg:flex-row @lg:items-center">
          <div className="min-w-0 flex-1">
            <AlertTitle>{labels.error}</AlertTitle>
            <AlertDescription>{labels.errorHint}</AlertDescription>
          </div>
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RotateCw />
            {labels.retry}
          </Button>
        </Alert>
      ) : status === "empty" || items.length === 0 ? (
        <Empty className="rounded-xl border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ChartNoAxesColumn />
            </EmptyMedia>
            <EmptyTitle>{labels.empty}</EmptyTitle>
            <EmptyDescription>{labels.emptyHint}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3">
          {items.map((item) => (
            <KpiCard key={`${range?.id}-${item.id}`} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
