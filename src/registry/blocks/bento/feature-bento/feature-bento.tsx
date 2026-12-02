"use client";

import { useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface FeatureBentoProps {
  readonly title: string;
  readonly description: string;
  readonly retention: {
    readonly title: string;
    readonly description: string;
    readonly metric: string;
    readonly value: string;
    readonly delta: string;
    readonly series: readonly { readonly label: string; readonly points: readonly number[] }[];
  };
  readonly query: {
    readonly title: string;
    readonly description: string;
    readonly prompt: string;
    readonly sql: string;
    readonly rows: readonly { readonly label: string; readonly value: string }[];
    readonly run: string;
  };
  readonly funnel: {
    readonly title: string;
    readonly description: string;
    readonly steps: readonly { readonly label: string; readonly count: string; readonly share: number }[];
  };
  readonly alerts: {
    readonly title: string;
    readonly description: string;
    readonly rules: readonly { readonly label: string; readonly on: boolean }[];
  };
  readonly cohorts: {
    readonly title: string;
    readonly description: string;
    readonly items: readonly {
      readonly name: string;
      readonly detail: string;
      readonly size: string;
      readonly owner: string;
    }[];
  };
}

const CHART_W = 400;
const CHART_H = 120;
const seriesColors = ["text-chart-1", "text-chart-3"] as const;

function toPath(points: readonly number[]) {
  return points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * CHART_W;
      const y = CHART_H - 6 - (p / 100) * (CHART_H - 12);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function Tile({
  title,
  description,
  className,
  children
}: {
  readonly title: string;
  readonly description: string;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  return (
    <article className={cn("flex min-w-0 flex-col bg-card", className)}>
      <div className="min-h-56 flex-1 overflow-hidden p-4 @3xl:p-6">{children}</div>
      <div className="border-t p-4 @3xl:min-h-32 @3xl:p-6">
        <h3 className="text-base font-medium">{title}</h3>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}

function RetentionTile({ retention }: { readonly retention: FeatureBentoProps["retention"] }) {
  return (
    <Tile title={retention.title} description={retention.description} className="@3xl:col-span-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{retention.metric}</p>
          <p className="mt-1 text-3xl font-medium tracking-tight tabular-nums">{retention.value}</p>
        </div>
        <Badge variant="secondary" className="shrink-0 text-chart-2">
          {retention.delta}
        </Badge>
      </div>
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        preserveAspectRatio="none"
        className="mt-6 h-32 w-full"
        role="img"
        aria-label={retention.metric}
      >
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={0}
            x2={CHART_W}
            y1={6 + (i * (CHART_H - 12)) / 3}
            y2={6 + (i * (CHART_H - 12)) / 3}
            className="stroke-border"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {retention.series.map((s, i) => (
          <path
            key={s.label}
            d={toPath(s.points)}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className={seriesColors[i % seriesColors.length]}
          />
        ))}
      </svg>
      <ul className="mt-3 flex gap-4 text-sm text-muted-foreground">
        {retention.series.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className={cn("h-0.5 w-3 rounded-full bg-current", seriesColors[i % seriesColors.length])} />
            {s.label}
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function QueryTile({ query }: { readonly query: FeatureBentoProps["query"] }) {
  return (
    <Tile title={query.title} description={query.description} className="@3xl:col-span-2">
      <div className="flex items-start gap-3">
        <p className="min-w-0 flex-1 pt-1 text-sm text-pretty">{query.prompt}</p>
        <Button size="sm" className="shrink-0">
          <Play />
          {query.run}
        </Button>
      </div>
      <p className="mt-4 rounded-md bg-muted p-3 font-mono text-sm text-pretty break-words text-muted-foreground">{query.sql}</p>
      <dl className="mt-3 flex flex-col gap-1.5 text-sm">
        {query.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="font-medium tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}

function FunnelTile({ funnel }: { readonly funnel: FeatureBentoProps["funnel"] }) {
  return (
    <Tile title={funnel.title} description={funnel.description} className="@3xl:col-span-2">
      <ul className="flex flex-col gap-4">
        {funnel.steps.map((step) => (
          <li key={step.label}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="truncate">{step.label}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">{step.count}</span>
            </div>
            <Progress value={step.share} className="mt-2 h-1.5" />
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function AlertsTile({ alerts }: { readonly alerts: FeatureBentoProps["alerts"] }) {
  const [enabled, setEnabled] = useState(() => alerts.rules.map((rule) => rule.on));
  return (
    <Tile title={alerts.title} description={alerts.description} className="@3xl:col-span-2">
      <ul className="flex flex-col divide-y border-y">
        {alerts.rules.map((rule, i) => (
          <li key={rule.label} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0 text-sm">{rule.label}</span>
            <Switch
              checked={enabled[i]}
              onCheckedChange={(next) => setEnabled((prev) => prev.map((v, j) => (j === i ? next : v)))}
              aria-label={rule.label}
            />
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function CohortsTile({ cohorts }: { readonly cohorts: FeatureBentoProps["cohorts"] }) {
  return (
    <Tile title={cohorts.title} description={cohorts.description} className="@3xl:col-span-2">
      <ul className="flex flex-col gap-4">
        {cohorts.items.map((item) => (
          <li key={item.name} className="flex items-center gap-3">
            <Avatar className="size-8 shrink-0">
              <AvatarFallback className="text-sm">{initials(item.owner)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.name}</p>
              <p className="truncate text-sm text-muted-foreground">{item.detail}</p>
            </div>
            <Badge variant="secondary" className="shrink-0 tabular-nums">
              {item.size}
            </Badge>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

export function FeatureBento({ title, description, retention, query, funnel, alerts, cohorts }: FeatureBentoProps) {
  return (
    <section className="@container bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 @3xl:px-8 @3xl:py-24">
        <h2 className="font-heading max-w-2xl text-3xl font-medium tracking-tight text-balance @3xl:text-5xl">{title}</h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground @3xl:text-lg">{description}</p>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border bg-border @3xl:mt-16 @3xl:grid-cols-6">
          <RetentionTile retention={retention} />
          <QueryTile query={query} />
          <FunnelTile funnel={funnel} />
          <AlertsTile alerts={alerts} />
          <CohortsTile cohorts={cohorts} />
        </div>
      </div>
    </section>
  );
}
