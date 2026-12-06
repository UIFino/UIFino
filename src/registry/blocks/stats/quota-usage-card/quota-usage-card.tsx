"use client";

import { type FormEvent, useEffect, useId, useState } from "react";
import {
  CircleAlert,
  Gauge,
  HardDrive,
  RotateCw,
  SlidersHorizontal
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface QuotaStorageSegment {
  readonly id: string;
  readonly label: string;
  readonly usedText: string;
  readonly percent: number;
  readonly slot: 1 | 2 | 3;
}

export interface QuotaMeterRow {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly usedText: string;
  readonly limitText: string;
  readonly percent: number;
  readonly statusLabel: string;
  readonly tone: "normal" | "warning" | "critical";
}

export interface QuotaCycleData {
  readonly title: string;
  readonly planBadge: string;
  readonly cycleWindow: string;
  readonly currentBill: string;
  readonly billBreakdown: string;
  readonly storageTitle: string;
  readonly storageSummary: string;
  readonly segments: readonly QuotaStorageSegment[];
  readonly meters: readonly QuotaMeterRow[];
  readonly capOptions: readonly { readonly value: string; readonly label: string }[];
  readonly defaultCapValue: string;
  readonly defaultHardStop?: boolean;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface QuotaUsageLabels {
  readonly manageCap: string;
  readonly capActiveBadge: string;
  readonly capDialogTitle: string;
  readonly capDialogDescription: string;
  readonly capBudgetLabel: string;
  readonly hardStopTitle: string;
  readonly hardStopHint: string;
  readonly cancel: string;
  readonly saveCap: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly emptyAction: string;
  readonly retryAction: string;
}

export interface QuotaUsageCardProps {
  readonly cycle: QuotaCycleData;
  readonly labels: QuotaUsageLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onUpdateCap?: (payload: { readonly capValue: string; readonly hardStop: boolean }) => void;
  readonly onRetry?: () => void;
  readonly onEmptyAction?: () => void;
}

const SEGMENT_CLASSES: Readonly<Record<1 | 2 | 3, string>> = {
  1: "bg-chart-1",
  2: "bg-chart-2",
  3: "bg-chart-3"
};

export function QuotaUsageCard({
  cycle,
  labels,
  status = "ready",
  onUpdateCap,
  onRetry,
  onEmptyAction
}: QuotaUsageCardProps) {
  const capSelectId = useId();
  const [capDialogOpen, setCapDialogOpen] = useState(false);
  const [capValue, setCapValue] = useState(cycle.defaultCapValue);
  const [hardStop, setHardStop] = useState(Boolean(cycle.defaultHardStop));
  const [draftCapValue, setDraftCapValue] = useState(cycle.defaultCapValue);
  const [draftHardStop, setDraftHardStop] = useState(Boolean(cycle.defaultHardStop));

  useEffect(() => {
    setCapValue(cycle.defaultCapValue);
    setHardStop(Boolean(cycle.defaultHardStop));
    setDraftCapValue(cycle.defaultCapValue);
    setDraftHardStop(Boolean(cycle.defaultHardStop));
  }, [cycle.defaultCapValue, cycle.defaultHardStop]);

  const activeCapLabel =
    cycle.capOptions.find((o) => o.value === capValue)?.label ?? capValue;

  const handleDialogOpenChange = (open: boolean) => {
    if (open) {
      setDraftCapValue(capValue);
      setDraftHardStop(hardStop);
    }
    setCapDialogOpen(open);
  };

  const handleSaveCap = (event: FormEvent) => {
    event.preventDefault();
    setCapValue(draftCapValue);
    setHardStop(draftHardStop);
    onUpdateCap?.({ capValue: draftCapValue, hardStop: draftHardStop });
    setCapDialogOpen(false);
  };

  const showBillSummary = status === "ready" || status === "error";

  return (
    <section className="@container w-full max-w-4xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs">
      <header className="flex flex-col gap-3 border-b border-border px-4 py-4 @xl:flex-row @xl:items-start @xl:justify-between @md:px-6">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-lg font-medium text-balance text-foreground @md:text-xl">
              {cycle.title}
            </h2>
            {status === "loading" ? (
              <Skeleton className="h-5 w-24 rounded-md" />
            ) : (
              <>
                <Badge variant="secondary" className="text-xs">
                  {cycle.planBadge}
                </Badge>
                {hardStop && status !== "empty" ? (
                  <Badge variant="outline" className="text-xs tabular-nums">
                    {labels.capActiveBadge} · {activeCapLabel}
                  </Badge>
                ) : null}
              </>
            )}
          </div>
          {status === "loading" ? (
            <Skeleton className="h-4 w-64 rounded-md" />
          ) : (
            <p className="text-sm text-pretty text-muted-foreground">{cycle.cycleWindow}</p>
          )}
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-3 @xl:w-auto @xl:justify-end">
          {status === "loading" ? (
            <div className="space-y-1.5 @xl:flex @xl:flex-col @xl:items-end">
              <Skeleton className="h-5 w-24 rounded-md" />
              <Skeleton className="h-3.5 w-36 rounded-md" />
            </div>
          ) : showBillSummary ? (
            <div className="text-left @xl:text-right">
              <div className="text-lg font-semibold tabular-nums text-foreground">
                {cycle.currentBill}
              </div>
              <div className="text-xs tabular-nums text-muted-foreground">{cycle.billBreakdown}</div>
            </div>
          ) : null}

          <Dialog open={capDialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={status === "loading"}
                className="ml-auto @xl:ml-0"
              >
                <SlidersHorizontal className="size-3.5" />
                <span>{labels.manageCap}</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <form onSubmit={handleSaveCap} className="space-y-4">
                <DialogHeader>
                  <DialogTitle>{labels.capDialogTitle}</DialogTitle>
                  <DialogDescription>{labels.capDialogDescription}</DialogDescription>
                </DialogHeader>

                <div className="space-y-1.5">
                  <Label htmlFor={capSelectId}>{labels.capBudgetLabel}</Label>
                  <Select value={draftCapValue} onValueChange={setDraftCapValue}>
                    <SelectTrigger id={capSelectId} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cycle.capOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <label className="flex cursor-pointer items-start justify-between gap-3 rounded-lg border border-border p-3.5 select-none">
                  <div className="space-y-0.5">
                    <div className="text-sm font-medium text-foreground">{labels.hardStopTitle}</div>
                    <div className="text-xs text-muted-foreground">{labels.hardStopHint}</div>
                  </div>
                  <Switch checked={draftHardStop} onCheckedChange={setDraftHardStop} />
                </label>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setCapDialogOpen(false)}>
                    {labels.cancel}
                  </Button>
                  <Button type="submit">{labels.saveCap}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {status === "error" && cycle.errorTitle ? (
        <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-6">
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <div className="text-sm font-medium text-foreground">{cycle.errorTitle}</div>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {cycle.errorDetail}
                </p>
              </div>
              {onRetry ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="bg-card"
                  onClick={onRetry}
                >
                  <RotateCw className="size-3.5" />
                  {labels.retryAction}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {status === "loading" ? (
        <div className="divide-y divide-border">
          <div className="space-y-3 bg-muted/20 px-4 py-4 @md:px-6">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-4 w-44 rounded-md" />
              <Skeleton className="h-4 w-28 rounded-md" />
            </div>
            <Skeleton className="h-3.5 w-full rounded-md" />
            <div className="flex flex-wrap gap-6 pt-0.5">
              <Skeleton className="h-4 w-36 rounded-md" />
              <Skeleton className="h-4 w-32 rounded-md" />
              <Skeleton className="h-4 w-32 rounded-md" />
            </div>
          </div>

          {[0, 1, 2].map((idx) => (
            <div key={idx} className="space-y-2.5 px-4 py-4 @md:px-6">
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-4 w-48 rounded-md" />
                <Skeleton className="h-4 w-24 rounded-md" />
              </div>
              <Skeleton className="h-3.5 w-3/4 rounded-md" />
              <Skeleton className="h-3.5 w-full rounded-md" />
            </div>
          ))}
        </div>
      ) : status === "empty" ? (
        <div className="px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Gauge className="size-4" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">{labels.emptyDescription}</EmptyDescription>
            </EmptyHeader>
            {onEmptyAction ? (
              <EmptyContent>
                <Button type="button" size="sm" variant="outline" onClick={onEmptyAction}>
                  {labels.emptyAction}
                </Button>
              </EmptyContent>
            ) : null}
          </Empty>
        </div>
      ) : (
        <div className="divide-y divide-border">
          <div className="space-y-3.5 bg-muted/20 px-4 py-4 @md:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <HardDrive className="size-4 text-muted-foreground" />
                <span>{cycle.storageTitle}</span>
              </div>
              <span className="text-xs font-medium tabular-nums text-foreground">
                {cycle.storageSummary}
              </span>
            </div>

            <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
              {cycle.segments.map((seg) => (
                <div
                  key={seg.id}
                  style={{ width: `${seg.percent}%` }}
                  className={cn("h-full transition-opacity", SEGMENT_CLASSES[seg.slot])}
                />
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-0.5 @md:flex-row @md:flex-wrap @md:items-center @md:gap-x-6 @md:gap-y-2">
              {cycle.segments.map((seg) => (
                <div
                  key={seg.id}
                  className="flex items-center justify-between gap-2 text-xs @md:justify-start"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_CLASSES[seg.slot])} />
                    <span className="truncate text-foreground">{seg.label}</span>
                  </div>
                  <span className="shrink-0 font-medium tabular-nums text-muted-foreground">
                    {seg.usedText}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {cycle.meters.map((meter) => (
            <div key={meter.id} className="space-y-2 px-4 py-4 @md:px-6">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-sm font-medium text-pretty text-foreground @md:truncate">{meter.title}</span>
                  <Badge
                    variant="secondary"
                    className="hidden shrink-0 gap-1.5 font-normal text-foreground @md:inline-flex"
                  >
                    <span
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        meter.tone === "warning" && "bg-chart-4",
                        meter.tone === "critical" && "bg-destructive",
                        meter.tone === "normal" && "bg-chart-2"
                      )}
                    />
                    {meter.statusLabel}
                  </Badge>
                </div>

                <div className="shrink-0 text-xs tabular-nums text-foreground">
                  <span className="font-semibold">{meter.usedText}</span>
                  <span className="text-muted-foreground"> / {meter.limitText}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Badge
                  variant="secondary"
                  className="shrink-0 gap-1.5 font-normal text-foreground @md:hidden"
                >
                  <span
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      meter.tone === "warning" && "bg-chart-4",
                      meter.tone === "critical" && "bg-destructive",
                      meter.tone === "normal" && "bg-chart-2"
                    )}
                  />
                  {meter.statusLabel}
                </Badge>
                <p className="text-xs text-pretty text-muted-foreground">{meter.detail}</p>
              </div>

              <Progress
                aria-label={meter.title}
                value={Math.min(meter.percent, 100)}
                className={cn(
                  "h-2 bg-muted",
                  meter.tone === "warning" && "*:data-[slot=progress-indicator]:bg-chart-4",
                  meter.tone === "critical" && "*:data-[slot=progress-indicator]:bg-destructive",
                  meter.tone === "normal" && "*:data-[slot=progress-indicator]:bg-chart-2"
                )}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
