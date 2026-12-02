"use client";

import { useId, useState } from "react";
import { AlertCircle, BarChart3, RotateCcw, TrendingDown, TrendingUp } from "lucide-react";

export interface KpiSeriesPoint {
  readonly label: string;
  readonly value: number;
  readonly formatted: string;
}

export interface KpiCardItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly delta: string;
  readonly trend: "up" | "down" | "neutral";
  readonly tone?: "positive" | "negative" | "neutral";
  readonly headlineInsight: string;
  readonly subtext: string;
  readonly series: readonly KpiSeriesPoint[];
}

export interface KpiTimeframePreset {
  readonly id: string;
  readonly label: string;
  readonly items: readonly KpiCardItem[];
}

export interface StatsKpiStripProps {
  readonly title?: string;
  readonly timeframes: readonly KpiTimeframePreset[];
  readonly defaultTimeframeId?: string;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly emptyTitle?: string;
  readonly emptySubtitle?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
  readonly retryLabel?: string;
  readonly dark?: boolean;
  readonly compact?: boolean;
  readonly onRetry?: () => void;
  readonly className?: string;
}

function buildSmoothSvgPath(points: readonly { x: number; y: number }[]): string {
  const first = points[0];
  if (!first) return "";
  if (points.length === 1) return `M ${first.x} ${first.y}`;

  let path = `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[Math.min(points.length - 1, i + 2)]!;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

function SmoothSparkline({
  series,
  strokeColor,
  dark,
  compact,
  activeIndex,
  onHoverIndex
}: {
  readonly series: readonly KpiSeriesPoint[];
  readonly strokeColor: string;
  readonly dark: boolean;
  readonly compact: boolean;
  readonly activeIndex: number | null;
  readonly onHoverIndex: (idx: number | null) => void;
}) {
  const gradId = useId();
  const width = 260;
  const height = compact ? 36 : 56;
  const padX = 4;
  const padY = 6;

  if (series.length < 2) return null;

  const values = series.map((pt) => pt.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(maxVal - minVal, 1e-6);

  const coords = series.map((pt, idx) => {
    const x = padX + (idx / (series.length - 1)) * (width - padX * 2);
    const norm = (pt.value - minVal) / span;
    const y = height - padY - norm * (height - padY * 2);
    return { x, y };
  });

  const linePath = buildSmoothSvgPath(coords);
  const firstCoord = coords[0]!;
  const lastCoord = coords[coords.length - 1]!;
  const areaPath = `${linePath} L ${lastCoord.x.toFixed(2)} ${height} L ${firstCoord.x.toFixed(2)} ${height} Z`;

  const activeCoord =
    activeIndex !== null && coords[activeIndex] ? coords[activeIndex]! : null;

  return (
    <div
      className="relative w-full select-none"
      onMouseLeave={() => onHoverIndex(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full overflow-visible"
        style={{ height: `${height}px` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity={dark ? 0.24 : 0.18} />
            <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
          </linearGradient>
        </defs>

        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {activeCoord && !compact ? (
          <>
            <line
              x1={activeCoord.x}
              y1={2}
              x2={activeCoord.x}
              y2={height}
              stroke={strokeColor}
              strokeOpacity={0.32}
              strokeDasharray="2 3"
              strokeWidth={1}
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r={4.5}
              fill={strokeColor}
              fillOpacity={0.2}
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r={2.5}
              fill={strokeColor}
              stroke="var(--ui-surface, #111113)"
              strokeWidth={1.5}
            />
          </>
        ) : null}
      </svg>

      {/* Invisible interactive scrub columns */}
      {!compact ? (
        <div className="absolute inset-0 flex">
          {series.map((pt, idx) => (
            <button
              key={`${pt.label}-${idx}`}
              type="button"
              aria-label={`${pt.label}: ${pt.formatted}`}
              onMouseEnter={() => onHoverIndex(idx)}
              onFocus={() => onHoverIndex(idx)}
              className="h-full flex-1 cursor-crosshair bg-transparent focus:outline-none"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function StatsKpiStrip({
  title,
  timeframes,
  defaultTimeframeId,
  status = "ready",
  emptyTitle = "No metrics recorded for this range",
  emptySubtitle = "Connect a live revenue or product analytics stream to populate KPI trends.",
  errorTitle = "Analytics sync temporarily unavailable",
  errorDetail = "Last snapshot was captured 4 minutes ago. Try refreshing the range.",
  retryLabel = "Retry sync",
  dark = true,
  compact = false,
  onRetry,
  className = ""
}: StatsKpiStripProps) {
  const [activeTfId, setActiveTfId] = useState<string>(
    defaultTimeframeId ?? timeframes[0]?.id ?? ""
  );
  const [hoveredMap, setHoveredMap] = useState<Record<string, number | null>>({});

  const activeTimeframe =
    timeframes.find((tf) => tf.id === activeTfId) ?? timeframes[0] ?? null;
  const items = activeTimeframe?.items ?? [];

  const subtleBorder = "color-mix(in srgb, var(--ui-ink, #FAFAFA) 10%, transparent)";
  const trackBg = "color-mix(in srgb, var(--ui-ink, #FAFAFA) 6%, transparent)";
  const cardSurfaceGradient = dark
    ? "linear-gradient(180deg, color-mix(in srgb, var(--ui-ink, #FAFAFA) 3%, var(--ui-surface, #111113)) 0%, var(--ui-surface, #111113) 100%)"
    : "linear-gradient(180deg, var(--ui-surface, #FFFFFF) 0%, color-mix(in srgb, var(--ui-ink, #09090B) 1.5%, var(--ui-surface, #FFFFFF)) 100%)";
  const cardShadow = dark
    ? "0 12px 32px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
    : "0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 20px -12px rgba(0, 0, 0, 0.06)";
  const pillShadow = dark
    ? "0 1px 2px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
    : "0 1px 2px rgba(0, 0, 0, 0.08)";

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#09090B)] text-[var(--ui-ink,#FAFAFA)] antialiased ${className}`}
      style={{
        padding: compact ? "14px" : "clamp(20px, 4vw, 36px) clamp(16px, 3vw, 28px)"
      }}
    >
      <div className="mx-auto w-full max-w-[1040px]">
        {/* Header Bar with Timeframe Pill Switch */}
        {!compact && (title || timeframes.length > 1) ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            {title ? (
              <h2
                className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ui-ink,#FAFAFA)]"
                style={{ fontFamily: "var(--ui-font-display, inherit)" }}
              >
                {title}
              </h2>
            ) : (
              <span />
            )}

            {timeframes.length > 1 ? (
              <div
                role="tablist"
                aria-label="Timeframe"
                className="inline-flex items-center p-0.5"
                style={{
                  backgroundColor: trackBg,
                  borderRadius: "var(--ui-radius-ctrl, 8px)",
                  border: `1px solid ${subtleBorder}`
                }}
              >
                {timeframes.map((tf) => {
                  const selected = tf.id === activeTimeframe?.id;
                  return (
                    <button
                      key={tf.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTfId(tf.id);
                        setHoveredMap({});
                      }}
                      className="cursor-pointer px-3 py-1 text-[12px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)]"
                      style={{
                        borderRadius: "calc(var(--ui-radius-ctrl, 8px) - 2px)",
                        backgroundColor: selected ? "var(--ui-surface, #111113)" : "transparent",
                        color: selected ? "var(--ui-ink, #FAFAFA)" : "var(--ui-muted, #A1A1AA)",
                        boxShadow: selected ? pillShadow : "none"
                      }}
                    >
                      {tf.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* State Branching */}
        {status === "loading" ? (
          <div className="grid grid-cols-1 gap-4 @md:grid-cols-3" aria-busy="true">
            {[0, 1, 2].map((idx) => (
              <div
                key={`kpi-skeleton-${idx}`}
                className="flex flex-col justify-between gap-5 p-5"
                style={{
                  borderRadius: "calc(var(--ui-radius-card, 10px) + 2px)",
                  background: cardSurfaceGradient,
                  border: `1px solid ${subtleBorder}`,
                  boxShadow: cardShadow
                }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="h-3.5 w-24 animate-pulse rounded"
                    style={{ backgroundColor: trackBg }}
                  />
                  <div
                    className="h-5 w-14 animate-pulse rounded-full"
                    style={{ backgroundColor: trackBg }}
                  />
                </div>
                <div
                  className="h-8 w-32 animate-pulse rounded"
                  style={{ backgroundColor: trackBg }}
                />
                <div
                  className="h-12 w-full animate-pulse rounded"
                  style={{ backgroundColor: trackBg }}
                />
                <div className="space-y-1.5">
                  <div
                    className="h-3 w-36 animate-pulse rounded"
                    style={{ backgroundColor: trackBg }}
                  />
                  <div
                    className="h-3 w-28 animate-pulse rounded"
                    style={{ backgroundColor: trackBg }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : status === "error" ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 p-5 @sm:flex-row @sm:items-center"
            style={{
              borderRadius: "calc(var(--ui-radius-card, 10px) + 2px)",
              background: cardSurfaceGradient,
              border: "1px solid rgba(239, 68, 68, 0.35)",
              boxShadow: cardShadow
            }}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EF4444]/12 text-[#EF4444]">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[14px] font-medium text-[var(--ui-ink,#FAFAFA)]">
                  {errorTitle}
                </div>
                <p className="mt-0.5 text-[12.5px] text-[var(--ui-muted,#A1A1AA)]">
                  {errorDetail}
                </p>
              </div>
            </div>
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 px-3.5 text-[12.5px] font-medium text-[var(--ui-ink,#FAFAFA)] transition-colors hover:bg-[var(--ui-elevated,#1C1C1F)]"
                style={{
                  borderRadius: "var(--ui-radius-ctrl, 8px)",
                  backgroundColor: trackBg,
                  border: `1px solid ${subtleBorder}`
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{retryLabel}</span>
              </button>
            ) : null}
          </div>
        ) : status === "empty" || items.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center px-6 py-12 text-center"
            style={{
              borderRadius: "calc(var(--ui-radius-card, 10px) + 2px)",
              background: cardSurfaceGradient,
              border: `1px dashed ${subtleBorder}`
            }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--ui-muted,#A1A1AA)]"
              style={{ backgroundColor: trackBg }}
            >
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="mt-3 text-[14px] font-medium text-[var(--ui-ink,#FAFAFA)]">
              {emptyTitle}
            </div>
            <p className="mt-1 max-w-[460px] text-balance text-[12.5px] leading-[1.55] text-[var(--ui-muted,#A1A1AA)]">
              {emptySubtitle}
            </p>
          </div>
        ) : (
          <div
            className={`grid ${
              compact ? "grid-cols-3 gap-2" : "grid-cols-1 gap-4 @md:grid-cols-3"
            }`}
          >
            {items.map((card) => {
              const hoveredIdx = hoveredMap[card.id] ?? null;
              const activePoint =
                hoveredIdx !== null && card.series[hoveredIdx]
                  ? card.series[hoveredIdx]!
                  : null;

              const isUp = card.trend === "up";
              const isDown = card.trend === "down";
              const tone = card.tone ?? (isUp ? "positive" : isDown ? "negative" : "neutral");
              const trendColor =
                tone === "positive"
                  ? dark
                    ? "#34D399"
                    : "#059669"
                  : tone === "negative"
                    ? dark
                      ? "#F87171"
                      : "#DC2626"
                    : "var(--ui-muted, #A1A1AA)";
              const trendBg =
                tone === "positive"
                  ? dark
                    ? "rgba(16, 185, 129, 0.14)"
                    : "rgba(16, 185, 129, 0.10)"
                  : tone === "negative"
                    ? dark
                      ? "rgba(239, 68, 68, 0.14)"
                      : "rgba(239, 68, 68, 0.10)"
                    : trackBg;

              const strokeColor =
                tone === "negative"
                  ? dark
                    ? "#F87171"
                    : "#DC2626"
                  : "var(--ui-accent, #5E6AD2)";

              return (
                <article
                  key={card.id}
                  className="flex min-w-0 flex-col justify-between transition-colors"
                  style={{
                    padding: compact ? "10px" : "20px 20px 18px",
                    borderRadius: "calc(var(--ui-radius-card, 10px) + 2px)",
                    background: cardSurfaceGradient,
                    border: `1px solid ${subtleBorder}`,
                    boxShadow: cardShadow
                  }}
                >
                  {/* Top Row: Label & Soft Delta Capsule */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate font-medium text-[var(--ui-muted,#A1A1AA)] ${
                        compact ? "text-[10px]" : "text-[13px]"
                      }`}
                    >
                      {card.label}
                    </span>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 font-medium tabular-nums ${
                        compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[11.5px]"
                      }`}
                      style={{
                        borderRadius: "9999px",
                        backgroundColor: trendBg,
                        color: trendColor
                      }}
                    >
                      {isUp ? (
                        <TrendingUp className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} aria-hidden="true" />
                      ) : isDown ? (
                        <TrendingDown className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} aria-hidden="true" />
                      ) : null}
                      <span>{card.delta}</span>
                    </span>
                  </div>

                  {/* Primary Figure + Hover Scrub Indicator */}
                  <div className={compact ? "mt-1.5" : "mt-2.5 flex items-baseline justify-between gap-2"}>
                    <div
                      className={`truncate font-semibold tracking-[-0.03em] tabular-nums text-[var(--ui-ink,#FAFAFA)] ${
                        compact ? "text-[15px]" : "text-[28px] leading-[1.15] @lg:text-[30px]"
                      }`}
                      style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                    >
                      {activePoint ? activePoint.formatted : card.value}
                    </div>
                    {activePoint && !compact ? (
                      <span className="shrink-0 text-[11.5px] tabular-nums text-[var(--ui-muted,#A1A1AA)]">
                        {activePoint.label}
                      </span>
                    ) : null}
                  </div>

                  {/* Smooth Area Trend Curve */}
                  <div className={compact ? "mt-2" : "mt-3.5"}>
                    <SmoothSparkline
                      series={card.series}
                      strokeColor={strokeColor}
                      dark={dark}
                      compact={compact}
                      activeIndex={hoveredIdx}
                      onHoverIndex={(idx) =>
                        setHoveredMap((prev) => ({ ...prev, [card.id]: idx }))
                      }
                    />
                  </div>

                  {/* Two-line Executive Insight Footer (shadcn dashboard-01 rhythm) */}
                  {!compact ? (
                    <div
                      className="mt-3.5 pt-3"
                      style={{ borderTop: `1px solid ${subtleBorder}` }}
                    >
                      <div className="flex items-center gap-1.5 truncate text-[12.5px] font-medium text-[var(--ui-ink,#FAFAFA)]">
                        <span className="truncate">{card.headlineInsight}</span>
                        {isUp ? (
                          <TrendingUp className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                        ) : isDown ? (
                          <TrendingDown className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                        ) : null}
                      </div>
                      <div className="mt-0.5 truncate text-[12px] tabular-nums text-[var(--ui-muted,#A1A1AA)]">
                        {card.subtext}
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
