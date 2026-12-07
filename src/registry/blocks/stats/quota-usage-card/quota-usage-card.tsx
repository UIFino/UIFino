"use client";

import { type FormEvent, useId, useState } from "react";
import { CircleAlert, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export type QuotaUsageStatus = "ready" | "loading" | "empty" | "error";

export interface QuotaStorageSegment { readonly id: string; readonly label: string; readonly used: string; readonly percent: number; readonly slot: 1 | 2 | 3 }
export interface QuotaMeterItem { readonly id: string; readonly label: string; readonly used: string; readonly limit: string; readonly percent: number; readonly overage?: boolean }
export interface QuotaLimitOption { readonly value: string; readonly label: string }

export interface QuotaCycleData {
  readonly title: string;
  readonly plan: string;
  readonly period: string;
  readonly currentSpend: string;
  readonly storageLabel: string;
  readonly storageSummary: string;
  readonly segments: readonly QuotaStorageSegment[];
  readonly meters: readonly QuotaMeterItem[];
  readonly limitOptions: readonly QuotaLimitOption[];
  readonly defaultLimitValue?: string;
  readonly defaultPauseOnLimit?: boolean;
  readonly errorMessage?: string;
}

export interface QuotaUsageLabels {
  readonly spendLimit: string;
  readonly dialogTitle: string;
  readonly amountLabel: string;
  readonly pauseLabel: string;
  readonly cancel: string;
  readonly save: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly emptyAction: string;
  readonly retry: string;
}

export interface QuotaUsageCardProps {
  readonly cycle: QuotaCycleData;
  readonly status?: QuotaUsageStatus;
  readonly labels: QuotaUsageLabels;
  readonly onSaveLimit?: (limit: { readonly amount: string; readonly pauseOnLimit: boolean }) => void;
  readonly onRetry?: () => void;
  readonly className?: string;
}

const SLOT_BG: Record<1 | 2 | 3, string> = { 1: "bg-chart-1", 2: "bg-chart-2", 3: "bg-chart-3" };

export function QuotaUsageCard({ cycle, status = "ready", labels, onSaveLimit, onRetry, className }: QuotaUsageCardProps) {
  const baseId = useId();
  const [limitOpen, setLimitOpen] = useState(false);
  const [limitVal, setLimitVal] = useState(cycle.defaultLimitValue ?? cycle.limitOptions[0]?.value ?? "");
  const [pauseOnLimit, setPauseOnLimit] = useState(cycle.defaultPauseOnLimit ?? true);
  const [savedLabel, setSavedLabel] = useState<string | null>(null);
  const [activated, setActivated] = useState(false);
  const [errorCleared, setErrorCleared] = useState(false);

  const isLoading = status === "loading";
  const isEmpty = status === "empty" && !activated;
  const showError = status === "error" && !errorCleared && Boolean(cycle.errorMessage);

  const handleSaveLimit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const matched = cycle.limitOptions.find((opt) => opt.value === limitVal);
    setSavedLabel(matched?.label ?? limitVal);
    setLimitOpen(false);
    onSaveLimit?.({ amount: limitVal, pauseOnLimit });
  };

  return (
    <section className={cn("@container mx-auto w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{cycle.title}</h2>
          <Badge variant="secondary" className="font-normal">{cycle.plan}</Badge>
          <span className="text-xs text-muted-foreground">{cycle.period}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {!isLoading && !isEmpty && <span className="text-sm font-semibold tabular-nums text-foreground">{cycle.currentSpend}</span>}
          <Button type="button" variant="outline" size="xs" disabled={isLoading || isEmpty} onClick={() => setLimitOpen(true)}>
            {savedLabel ? `${labels.spendLimit} · ${savedLabel}` : labels.spendLimit}
          </Button>
        </div>
      </div>

      {showError && cycle.errorMessage && (
        <div role="alert" className="flex items-center justify-between gap-2 border-b border-destructive/20 bg-destructive/10 px-5 py-2 text-xs text-destructive">
          <span className="flex min-w-0 items-center gap-1.5">
            <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{cycle.errorMessage}</span>
          </span>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => {
              setErrorCleared(true);
              onRetry?.();
            }}
            className="shrink-0 text-foreground"
          >
            {labels.retry}
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="divide-y divide-border">
          <div className="space-y-2.5 px-5 py-4">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-2 w-full rounded-xs" />
            <Skeleton className="h-3 w-3/5" />
          </div>
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="space-y-2 px-5 py-3.5">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-xs" />
            </div>
          ))}
        </div>
      ) : isEmpty ? (
        <Empty className="border-0 py-10">
          <EmptyHeader>
            <EmptyMedia variant="icon"><Gauge className="size-5" aria-hidden="true" /></EmptyMedia>
            <EmptyTitle className="text-base">{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" variant="outline" size="sm" onClick={() => setActivated(true)}>{labels.emptyAction}</Button>
          </EmptyContent>
        </Empty>
      ) : (
        <>
          <div className="border-b border-border px-5 py-4">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-foreground">{cycle.storageLabel}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{cycle.storageSummary}</span>
            </div>

            <div role="img" aria-label={`${cycle.storageLabel}: ${cycle.storageSummary}`} className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-muted">
              {cycle.segments.map((seg) => (
                <div key={seg.id} style={{ width: `${Math.min(100, Math.max(0, seg.percent))}%` }} className={cn("h-full", SLOT_BG[seg.slot])} />
              ))}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {cycle.segments.map((seg) => (
                <span key={seg.id} className="inline-flex items-center gap-1.5">
                  <span className={cn("size-2 shrink-0 rounded-full", SLOT_BG[seg.slot])} aria-hidden="true" />
                  <span>{seg.label}</span>
                  <span className="tabular-nums text-foreground">{seg.used}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border">
            {cycle.meters.map((meter) => {
              const labelId = `${baseId}-${meter.id}`;
              return (
                <div key={meter.id} className="px-5 py-3.5">
                  <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
                    <span id={labelId} className="font-medium text-foreground">{meter.label}</span>
                    <span className={cn("inline-flex shrink-0 items-center gap-1.5 text-xs tabular-nums", meter.overage ? "font-semibold text-foreground" : "text-muted-foreground")}>
                      {meter.overage && <span className="size-1.5 rounded-full bg-chart-4" aria-hidden="true" />}
                      <span>{meter.used} / {meter.limit}</span>
                    </span>
                  </div>
                  <Progress
                    value={Math.min(100, Math.max(0, meter.percent))}
                    aria-labelledby={labelId}
                    className={cn("h-1.5 bg-muted", meter.overage && "*:data-[slot=progress-indicator]:bg-chart-4")}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      <Dialog open={limitOpen} onOpenChange={setLimitOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base">{labels.dialogTitle}</DialogTitle>
            <DialogDescription className="sr-only">{labels.dialogTitle}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveLimit} className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor={`${baseId}-limit`}>{labels.amountLabel}</Label>
              <Select value={limitVal} onValueChange={setLimitVal}>
                <SelectTrigger id={`${baseId}-limit`} className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {cycle.limitOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
              <Label htmlFor={`${baseId}-pause`} className="cursor-pointer text-sm font-normal">{labels.pauseLabel}</Label>
              <Switch id={`${baseId}-pause`} checked={pauseOnLimit} onCheckedChange={setPauseOnLimit} />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setLimitOpen(false)}>{labels.cancel}</Button>
              <Button type="submit">{labels.save}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
