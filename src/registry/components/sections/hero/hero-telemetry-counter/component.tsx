"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowRight, Globe, Terminal } from "lucide-react";

export interface HeroTelemetryMetric {
  readonly id: string;
  readonly value: number;
  readonly decimals?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly label: string;
  readonly delta?: string;
}

export interface HeroTelemetryLogEntry {
  readonly id: string;
  readonly status: number;
  readonly method: string;
  readonly path: string;
  readonly latencyMs: number;
}

export interface HeroTelemetryRegion {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly p50: string;
  readonly p95: string;
  readonly p99: string;
  readonly throughput: string;
  readonly bars: readonly number[];
  readonly logs: readonly HeroTelemetryLogEntry[];
}

export interface HeroTelemetryCounterProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly primaryLabel: string;
  readonly secondaryLabel?: string;
  readonly metrics: readonly HeroTelemetryMetric[];
  readonly regions?: readonly HeroTelemetryRegion[];
  readonly latencyTitle?: string;
  readonly tracesTitle?: string;
  readonly compact?: boolean;
  readonly replayKey?: number;
  readonly onPrimaryAction?: () => void;
  readonly onSecondaryAction?: () => void;
  readonly className?: string;
}

function CountUpValue({
  value,
  decimals = 0,
  replayKey = 0,
  disabled = false
}: {
  readonly value: number;
  readonly decimals?: number;
  readonly replayKey?: number;
  readonly disabled?: boolean;
}) {
  const format = (num: number) =>
    decimals > 0 ? num.toFixed(decimals) : Math.round(num).toLocaleString("en-US");

  const [display, setDisplay] = useState(() => format(value));

  useEffect(() => {
    if (
      disabled ||
      typeof window === "undefined" ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      setDisplay(format(value));
      return;
    }

    const start = performance.now();
    const duration = 640;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(format(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals, replayKey, disabled]);

  return <span className="tabular-nums">{display}</span>;
}

export function HeroTelemetryCounter({
  eyebrow,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  metrics,
  regions = [],
  latencyTitle = "Latency Window (12m)",
  tracesTitle = "Recent Traces",
  compact = false,
  replayKey = 0,
  onPrimaryAction,
  onSecondaryAction,
  className = ""
}: HeroTelemetryCounterProps) {
  const [activeRegionId, setActiveRegionId] = useState<string>(regions[0]?.id ?? "");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const activeRegion =
    regions.find((region) => region.id === activeRegionId) ?? regions[0] ?? null;

  const maxBarValue = activeRegion
    ? Math.max(...activeRegion.bars, 1)
    : 1;

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] ${className}`}
      style={{ padding: "var(--ui-pad-stage, 32px)" }}
    >
      <div className="mx-auto flex w-full max-w-[920px] flex-col items-center">
        {/* Eyebrow */}
        {eyebrow ? (
          <div
            className="inline-flex max-w-full items-center gap-2 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2.5 py-1 font-mono text-[var(--ui-muted,#A0A0A8)]"
            style={{
              borderRadius: "var(--ui-radius-badge, 4px)",
              fontSize: compact ? "10px" : "11px"
            }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ui-accent,#CEFF00)]"
              aria-hidden="true"
            />
            <span className="truncate">{eyebrow}</span>
          </div>
        ) : null}

        {/* Headline */}
        <h2
          className={`w-full text-center font-bold tracking-[-0.03em] text-balance text-[var(--ui-ink,#ECECEE)] ${
            compact
              ? "mt-2 max-w-[440px] text-[17px] leading-[1.12] @sm:text-[20px]"
              : "mt-4 max-w-[660px] text-[24px] leading-[1.06] @sm:text-[32px] @md:text-[40px]"
          }`}
          style={{ fontFamily: "var(--ui-font-display, inherit)" }}
        >
          {title}
        </h2>

        {/* Description */}
        {description && !compact ? (
          <p className="mt-3 max-w-[540px] text-center text-[13.5px] leading-[1.6] text-[var(--ui-muted,#A0A0A8)] @sm:text-[14.5px]">
            {description}
          </p>
        ) : null}

        {/* Actions */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2.5 ${
            compact ? "mt-2.5" : "mt-5"
          }`}
        >
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-[var(--ui-accent,#CEFF00)] px-4 font-semibold text-[var(--ui-accent-fg,#111113)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
            style={{
              height: compact ? "28px" : "var(--ui-btn-h, 36px)",
              borderRadius: "var(--ui-radius-ctrl, 6px)",
              fontSize: compact ? "11px" : "13px"
            }}
          >
            <span>{primaryLabel}</span>
            <ArrowRight className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
          </button>

          {secondaryLabel ? (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-4 font-medium text-[var(--ui-ink,#ECECEE)] transition-colors hover:bg-[var(--ui-elevated,#26262A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
              style={{
                height: compact ? "28px" : "var(--ui-btn-h, 36px)",
                borderRadius: "var(--ui-radius-ctrl, 6px)",
                fontSize: compact ? "11px" : "13px"
              }}
            >
              <Terminal className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
              <span>{secondaryLabel}</span>
            </button>
          ) : null}
        </div>

        {/* 4-Column Hairline Telemetry Metric Strip (2x2 below @md, 4 columns at @md+) */}
        {metrics.length > 0 ? (
          <div
            className={`w-full overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-border,#29292E)] ${
              compact ? "mt-3" : "mt-6"
            }`}
            style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
          >
            <div className="grid grid-cols-2 gap-px @md:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="flex min-w-0 flex-col justify-between bg-[var(--ui-surface,#1D1D20)] text-left"
                  style={{ padding: compact ? "9px 10px" : "var(--ui-pad-card, 18px)" }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div
                      className={`font-mono font-bold tracking-[-0.02em] tabular-nums text-[var(--ui-ink,#ECECEE)] ${
                        compact ? "text-[14px]" : "text-[22px] @md:text-[24px]"
                      }`}
                    >
                      {metric.prefix ? (
                        <span className="text-[var(--ui-muted,#A0A0A8)]">{metric.prefix}</span>
                      ) : null}
                      <CountUpValue
                        value={metric.value}
                        decimals={metric.decimals}
                        replayKey={replayKey}
                        disabled={compact}
                      />
                      {metric.suffix ? (
                        <span className="ml-0.5 text-[var(--ui-accent,#CEFF00)]">
                          {metric.suffix}
                        </span>
                      ) : null}
                    </div>
                    {metric.delta && !compact ? (
                      <span
                        className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--ui-muted,#A0A0A8)]"
                        style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                      >
                        {metric.delta}
                      </span>
                    ) : null}
                  </div>

                  <div
                    className={`truncate text-[var(--ui-muted,#A0A0A8)] ${
                      compact ? "mt-0.5 text-[9.5px]" : "mt-1.5 text-[11.5px]"
                    }`}
                  >
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Interactive Product Telemetry Frame (hidden in compact thumbnail mode) */}
        {!compact && activeRegion ? (
          <div
            className="mt-4 w-full overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
            style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
          >
            {/* Window Header & Region Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-[var(--ui-muted,#A0A0A8)]">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
                <span className="truncate font-semibold text-[var(--ui-ink,#ECECEE)]">
                  {activeRegion.code}
                </span>
                <span aria-hidden="true">/</span>
                <span className="truncate tabular-nums">{activeRegion.throughput}</span>
              </div>

              <div
                role="tablist"
                aria-label="Edge regions"
                className="flex flex-wrap items-center gap-1"
              >
                {regions.map((region) => {
                  const selected = region.id === activeRegion.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveRegionId(region.id);
                        setHoveredBar(null);
                      }}
                      className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)] ${
                        selected
                          ? "border-[var(--ui-accent,#CEFF00)] bg-[var(--ui-elevated,#26262A)] font-semibold text-[var(--ui-ink,#ECECEE)]"
                          : "border-transparent bg-transparent text-[var(--ui-muted,#A0A0A8)] hover:border-[var(--ui-border,#29292E)] hover:text-[var(--ui-ink,#ECECEE)]"
                      }`}
                      style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                    >
                      {region.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body Grid: Latency Histogram + Percentile Readouts & Trace Feed */}
            <div className="grid grid-cols-1 gap-px bg-[var(--ui-border,#29292E)] @md:grid-cols-[1.2fr_0.8fr]">
              {/* Left: Latency Distribution */}
              <div
                className="flex min-w-0 flex-col justify-between bg-[var(--ui-surface,#1D1D20)]"
                style={{ padding: "var(--ui-pad-card, 18px)" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase text-[var(--ui-muted,#A0A0A8)]">
                    <Activity className="h-3.5 w-3.5 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
                    <span>{latencyTitle}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--ui-ink,#ECECEE)]">
                    {hoveredBar !== null && activeRegion.bars[hoveredBar] !== undefined
                      ? `T-${12 - hoveredBar}m · ${activeRegion.bars[hoveredBar]}ms`
                      : `P99 ${activeRegion.p99}`}
                  </span>
                </div>

                <div
                  className="mt-4 flex h-[96px] items-end gap-1.5"
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {activeRegion.bars.map((val, idx) => {
                    const heightPct = Math.max(14, Math.round((val / maxBarValue) * 100));
                    const isPeak = val === maxBarValue;
                    const isActive = hoveredBar === idx;
                    return (
                      <button
                        key={`${activeRegion.id}-bar-${idx}`}
                        type="button"
                        aria-label={`T-${12 - idx}m latency ${val}ms`}
                        onMouseEnter={() => setHoveredBar(idx)}
                        onFocus={() => setHoveredBar(idx)}
                        className="group flex h-full flex-1 cursor-pointer items-end focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                      >
                        <span
                          className="block w-full transition-all duration-200 motion-reduce:transition-none"
                          style={{
                            height: `${heightPct}%`,
                            borderRadius: "var(--ui-radius-badge, 4px)",
                            backgroundColor:
                              isActive || isPeak
                                ? "var(--ui-accent, #CEFF00)"
                                : "color-mix(in srgb, var(--ui-accent, #CEFF00) 24%, var(--ui-elevated, #26262A))"
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[var(--ui-border,#29292E)] pt-3 font-mono">
                  {(
                    [
                      ["P50", activeRegion.p50],
                      ["P95", activeRegion.p95],
                      ["P99", activeRegion.p99]
                    ] as const
                  ).map(([pct, val]) => (
                    <div key={pct} className="min-w-0">
                      <div className="text-[10px] text-[var(--ui-muted,#A0A0A8)]">{pct}</div>
                      <div className="mt-0.5 truncate text-[13px] font-semibold tabular-nums text-[var(--ui-ink,#ECECEE)]">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Recent Edge Request Trace Rows */}
              <div
                className="flex min-w-0 flex-col bg-[var(--ui-surface,#1D1D20)]"
                style={{ padding: "var(--ui-pad-card, 18px)" }}
              >
                <div className="font-mono text-[11px] tracking-wider uppercase text-[var(--ui-muted,#A0A0A8)]">
                  {tracesTitle}
                </div>
                <div className="mt-3 flex flex-col divide-y divide-[var(--ui-border,#29292E)] border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)]"
                  style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                >
                  {activeRegion.logs.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex min-w-0 items-center justify-between gap-2 px-3 py-2 font-mono text-[11px]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="shrink-0 font-semibold tabular-nums"
                          style={{
                            color:
                              entry.status >= 400
                                ? "#F59E0B"
                                : "var(--ui-accent, #CEFF00)"
                          }}
                        >
                          {entry.status}
                        </span>
                        <span className="shrink-0 text-[var(--ui-muted,#A0A0A8)]">
                          {entry.method}
                        </span>
                        <span className="truncate text-[var(--ui-ink,#ECECEE)]">
                          {entry.path}
                        </span>
                      </div>
                      <span className="shrink-0 tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                        {entry.latencyMs}ms
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
