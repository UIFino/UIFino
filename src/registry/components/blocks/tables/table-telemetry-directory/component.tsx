"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  RotateCcw,
  Search,
  SearchX,
  X
} from "lucide-react";

export type TelemetryServiceStatus = "healthy" | "degraded" | "paused";

export interface TelemetryServiceRow {
  readonly id: string;
  readonly name: string;
  readonly runtime: string;
  readonly region: string;
  readonly status: TelemetryServiceStatus;
  readonly p99Ms: number;
  readonly errorRatePct: number;
  readonly rpm: number;
  readonly release: string;
}

export interface TableTelemetryDirectoryProps {
  readonly title: string;
  readonly rows: readonly TelemetryServiceRow[];
  readonly status?: "ready" | "loading" | "error";
  readonly searchPlaceholder?: string;
  readonly statusLabels?: Readonly<Record<TelemetryServiceStatus | "all", string>>;
  readonly columnLabels?: {
    readonly service: string;
    readonly region: string;
    readonly status: string;
    readonly p99: string;
    readonly errorRate: string;
    readonly throughput: string;
  };
  readonly emptyTitle?: string;
  readonly resetFilterLabel?: string;
  readonly errorTitle?: string;
  readonly retryLabel?: string;
  readonly compact?: boolean;
  readonly onRowSelect?: (row: TelemetryServiceRow) => void;
  readonly onRetry?: () => void;
  readonly className?: string;
}

type SortKey = "p99Ms" | "errorRatePct" | "rpm";
type SortDir = "asc" | "desc";

const DEFAULT_STATUS_LABELS: Readonly<Record<TelemetryServiceStatus | "all", string>> = {
  all: "All",
  healthy: "Healthy",
  degraded: "Degraded",
  paused: "Paused"
};

const DEFAULT_COLUMN_LABELS = {
  service: "Service",
  region: "Region",
  status: "Status",
  p99: "P99",
  errorRate: "Err %",
  throughput: "Req/m"
};

const STATUS_DOT_COLOR: Record<TelemetryServiceStatus, string> = {
  healthy: "#22C55E",
  degraded: "#F59E0B",
  paused: "#71717A"
};

export function TableTelemetryDirectory({
  title,
  rows,
  status = "ready",
  searchPlaceholder = "Filter by service, region, or runtime…",
  statusLabels = DEFAULT_STATUS_LABELS,
  columnLabels = DEFAULT_COLUMN_LABELS,
  emptyTitle = "No matching services",
  resetFilterLabel = "Reset filters",
  errorTitle = "Unable to query telemetry index",
  retryLabel = "Retry",
  compact = false,
  onRowSelect,
  onRetry,
  className = ""
}: TableTelemetryDirectoryProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TelemetryServiceStatus | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("p99Ms");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const out = { all: rows.length, healthy: 0, degraded: 0, paused: 0 };
    for (const row of rows) {
      out[row.status] += 1;
    }
    return out;
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = rows.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.region.toLowerCase().includes(q) ||
        row.runtime.toLowerCase().includes(q)
      );
    });

    return [...matched].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? diff : -diff;
    });
  }, [rows, query, statusFilter, sortKey, sortDir]);

  const visibleRows = compact ? filteredRows.slice(0, 3) : filteredRows;
  const selectedRow = filteredRows.find((r) => r.id === selectedId) ?? null;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3 w-3 opacity-50" aria-hidden="true" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3 w-3 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
    );
  };

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] ${className}`}
      style={{ padding: "var(--ui-pad-stage, 32px)" }}
    >
      <div
        className="mx-auto w-full max-w-[920px] overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
        style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
      >
        {/* Top Toolbar (Hidden in compact thumbnail mode) */}
        {!compact ? (
          <div className="flex flex-col gap-3 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-4 py-3 @md:flex-row @md:items-center @md:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <h3
                className="truncate text-[13.5px] font-semibold text-[var(--ui-ink,#ECECEE)]"
                style={{ fontFamily: "var(--ui-font-display, inherit)" }}
              >
                {title}
              </h3>
              <span
                className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--ui-muted,#A0A0A8)]"
                style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
              >
                {filteredRows.length}/{rows.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Search Box */}
              <div
                className="flex h-8 min-w-[190px] flex-1 items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2.5 focus-within:border-[var(--ui-accent,#CEFF00)] @md:flex-initial"
                style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-[var(--ui-muted,#A0A0A8)]" aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  className="min-w-0 flex-1 bg-transparent text-[12px] text-[var(--ui-ink,#ECECEE)] placeholder:text-[var(--ui-muted,#A0A0A8)] focus:outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="cursor-pointer text-[var(--ui-muted,#A0A0A8)] hover:text-[var(--ui-ink,#ECECEE)]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              {/* Status Filter Pills */}
              <div
                role="group"
                aria-label="Status filter"
                className="inline-flex flex-wrap items-center gap-1"
              >
                {(["all", "healthy", "degraded", "paused"] as const).map((key) => {
                  const active = statusFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatusFilter(key)}
                      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-[11.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)] ${
                        active
                          ? "border-[var(--ui-accent,#CEFF00)] bg-[var(--ui-elevated,#26262A)] font-semibold text-[var(--ui-ink,#ECECEE)]"
                          : "border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] text-[var(--ui-muted,#A0A0A8)] hover:text-[var(--ui-ink,#ECECEE)]"
                      }`}
                      style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                    >
                      <span>{statusLabels[key]}</span>
                      <span className="font-mono text-[10px] tabular-nums opacity-75">
                        {counts[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        {/* Scrollable Table Container */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] font-mono text-[10.5px] tracking-wider uppercase text-[var(--ui-muted,#A0A0A8)]">
                <th className={compact ? "px-3 py-2 font-medium" : "px-4 py-2.5 font-medium"}>
                  {columnLabels.service}
                </th>
                {!compact ? (
                  <th className="px-3 py-2.5 font-medium">{columnLabels.region}</th>
                ) : null}
                <th className={compact ? "px-2.5 py-2 font-medium" : "px-3 py-2.5 font-medium"}>
                  {columnLabels.status}
                </th>
                <th
                  aria-sort={
                    sortKey === "p99Ms"
                      ? sortDir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                  className={compact ? "px-3 py-2 text-right font-medium" : "px-3 py-2.5 text-right font-medium"}
                >
                  <button
                    type="button"
                    onClick={() => handleSort("p99Ms")}
                    className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                  >
                    <span>{columnLabels.p99}</span>
                    {!compact ? renderSortIcon("p99Ms") : null}
                  </button>
                </th>
                {!compact ? (
                  <>
                    <th
                      aria-sort={
                        sortKey === "errorRatePct"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                      className="px-3 py-2.5 text-right font-medium"
                    >
                      <button
                        type="button"
                        onClick={() => handleSort("errorRatePct")}
                        className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                      >
                        <span>{columnLabels.errorRate}</span>
                        {renderSortIcon("errorRatePct")}
                      </button>
                    </th>
                    <th
                      aria-sort={
                        sortKey === "rpm"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                      className="px-4 py-2.5 text-right font-medium"
                    >
                      <button
                        type="button"
                        onClick={() => handleSort("rpm")}
                        className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                      >
                        <span>{columnLabels.throughput}</span>
                        {renderSortIcon("rpm")}
                      </button>
                    </th>
                  </>
                ) : null}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--ui-border,#29292E)]">
              {status === "loading" ? (
                [0, 1, 2, 3].map((idx) => (
                  <tr key={`skeleton-${idx}`}>
                    <td className="px-4 py-3">
                      <div className="h-3.5 w-36 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                    </td>
                    {!compact ? (
                      <td className="px-3 py-3">
                        <div className="h-3 w-14 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                      </td>
                    ) : null}
                    <td className="px-3 py-3">
                      <div className="h-3 w-16 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                    </td>
                    <td className="px-3 py-3">
                      <div className="ml-auto h-3 w-12 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                    </td>
                    {!compact ? (
                      <>
                        <td className="px-3 py-3">
                          <div className="ml-auto h-3 w-10 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="ml-auto h-3 w-14 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                        </td>
                      </>
                    ) : null}
                  </tr>
                ))
              ) : status === "error" ? (
                <tr>
                  <td colSpan={compact ? 3 : 6} className="px-4 py-10 text-center">
                    <div className="mx-auto flex max-w-[320px] flex-col items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-[#EF4444]" aria-hidden="true" />
                      <div className="text-[13px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                        {errorTitle}
                      </div>
                      {onRetry ? (
                        <button
                          type="button"
                          onClick={onRetry}
                          className="mt-1 inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] px-3 py-1.5 text-[12px] font-medium text-[var(--ui-ink,#ECECEE)] hover:border-[var(--ui-accent,#CEFF00)]"
                          style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{retryLabel}</span>
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ) : visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={compact ? 3 : 6} className="px-4 py-10 text-center">
                    <div className="mx-auto flex max-w-[300px] flex-col items-center gap-2">
                      <SearchX
                        className="h-5 w-5 text-[var(--ui-muted,#A0A0A8)]"
                        aria-hidden="true"
                      />
                      <div className="text-[13px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                        {emptyTitle}
                      </div>
                      {query || statusFilter !== "all" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setQuery("");
                            setStatusFilter("all");
                          }}
                          className="mt-1 inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-3 py-1 text-[11.5px] font-medium text-[var(--ui-accent,#CEFF00)] hover:border-[var(--ui-accent,#CEFF00)]"
                          style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>{resetFilterLabel}</span>
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => {
                  const isSelected = !compact && selectedId === row.id;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        if (compact) return;
                        setSelectedId((prev) => (prev === row.id ? null : row.id));
                        onRowSelect?.(row);
                      }}
                      className={`transition-colors ${
                        compact
                          ? ""
                          : isSelected
                            ? "cursor-pointer bg-[var(--ui-elevated,#26262A)]"
                            : "cursor-pointer hover:bg-[var(--ui-canvas,#161618)]/70"
                      }`}
                    >
                      <td className={compact ? "px-3 py-2" : "px-4 py-2.5"}>
                        <div className="min-w-0">
                          <div
                            className={`truncate font-mono font-semibold text-[var(--ui-ink,#ECECEE)] ${
                              compact ? "text-[11px]" : "text-[12.5px]"
                            }`}
                          >
                            {row.name}
                          </div>
                          {!compact ? (
                            <div className="truncate text-[11px] text-[var(--ui-muted,#A0A0A8)]">
                              {row.runtime} · {row.release}
                            </div>
                          ) : null}
                        </div>
                      </td>

                      {!compact ? (
                        <td className="px-3 py-2.5 font-mono text-[11.5px] text-[var(--ui-muted,#A0A0A8)]">
                          {row.region}
                        </td>
                      ) : null}

                      <td className={compact ? "px-2.5 py-2" : "px-3 py-2.5"}>
                        <span
                          className="inline-flex items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2 py-0.5 text-[11px] text-[var(--ui-ink,#ECECEE)]"
                          style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: STATUS_DOT_COLOR[row.status] }}
                            aria-hidden="true"
                          />
                          <span>{statusLabels[row.status]}</span>
                        </span>
                      </td>

                      <td
                        className={`font-mono text-right tabular-nums ${
                          compact ? "px-3 py-2 text-[11px]" : "px-3 py-2.5 text-[12px]"
                        }`}
                      >
                        <span
                          className={
                            row.p99Ms >= 100
                              ? "font-semibold text-[#F59E0B]"
                              : "text-[var(--ui-ink,#ECECEE)]"
                          }
                        >
                          {row.p99Ms.toFixed(1)}ms
                        </span>
                      </td>

                      {!compact ? (
                        <>
                          <td className="px-3 py-2.5 text-right font-mono text-[12px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                            {row.errorRatePct.toFixed(2)}%
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-[12px] tabular-nums text-[var(--ui-ink,#ECECEE)]">
                            {row.rpm.toLocaleString("en-US")}
                          </td>
                        </>
                      ) : null}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Selected Row Inspector Bar */}
        {selectedRow && !compact ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-4 py-2.5 font-mono text-[11.5px]">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="font-semibold text-[var(--ui-accent,#CEFF00)]">
                {selectedRow.name}
              </span>
              <span className="text-[var(--ui-muted,#A0A0A8)]">
                {selectedRow.region} · {selectedRow.release} · P99 {selectedRow.p99Ms.toFixed(1)}ms
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="cursor-pointer text-[11px] text-[var(--ui-muted,#A0A0A8)] hover:text-[var(--ui-ink,#ECECEE)]"
            >
              ×
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
