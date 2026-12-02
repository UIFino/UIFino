"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CloudOff,
  ListFilter,
  RotateCw,
  Search,
  SearchX,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type ServiceStatus = "healthy" | "degraded" | "paused";

export interface ServiceRow {
  readonly id: string;
  readonly name: string;
  readonly runtime: string;
  readonly release: string;
  readonly region: string;
  readonly status: ServiceStatus;
  readonly p99Ms: number;
  readonly errorRatePct: number;
  readonly rpm: number;
}

export interface ServiceDirectoryLabels {
  readonly search: string;
  readonly clearSearch: string;
  readonly filter: string;
  readonly all: string;
  readonly healthy: string;
  readonly degraded: string;
  readonly paused: string;
  readonly service: string;
  readonly region: string;
  readonly status: string;
  readonly p99: string;
  readonly errorRate: string;
  readonly throughput: string;
  readonly selectAll: string;
  readonly selectRow: string;
  readonly selected: string;
  readonly clearSelection: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly resetFilters: string;
  readonly errorTitle: string;
  readonly errorDescription: string;
  readonly retry: string;
  readonly unitMs: string;
  readonly noData: string;
}

export interface ServiceDirectoryProps {
  readonly title: string;
  readonly rows: readonly ServiceRow[];
  readonly labels: ServiceDirectoryLabels;
  readonly status?: "ready" | "loading" | "error";
  readonly defaultQuery?: string;
  readonly defaultSelectedIds?: readonly string[];
  readonly slowThresholdMs?: number;
  readonly onRetry?: () => void;
  readonly className?: string;
}

type SortKey = "p99Ms" | "errorRatePct" | "rpm";
type SortDir = "asc" | "desc";
type StatusFilter = ServiceStatus | "all";

const STATUS_DOT: Record<ServiceStatus, string> = {
  healthy: "bg-chart-2",
  degraded: "bg-chart-4",
  paused: "bg-muted-foreground/40"
};

const LOADING_ROWS = [0, 1, 2, 3, 4];

export function ServiceDirectory({
  title,
  rows,
  labels,
  status = "ready",
  defaultQuery = "",
  defaultSelectedIds = [],
  slowThresholdMs = 100,
  onRetry,
  className
}: ServiceDirectoryProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("p99Ms");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(defaultSelectedIds));

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((row) => {
        if (statusFilter !== "all" && row.status !== statusFilter) return false;
        if (!q) return true;
        return [row.name, row.region, row.runtime].some((value) => value.toLowerCase().includes(q));
      })
      .sort((a, b) => (sortDir === "asc" ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]));
  }, [rows, query, statusFilter, sortKey, sortDir]);

  const ready = status === "ready";
  const selectedVisible = visibleRows.filter((row) => selected.has(row.id)).length;
  const allSelected = visibleRows.length > 0 && selectedVisible === visibleRows.length;
  const filtersActive = query.trim() !== "" || statusFilter !== "all";

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir("desc");
  };

  const toggleRow = (id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const toggleAll = (checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      for (const row of visibleRows) {
        if (checked) next.add(row.id);
        else next.delete(row.id);
      }
      return next;
    });
  };

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
  };

  const statusText: Record<StatusFilter, string> = {
    all: labels.all,
    healthy: labels.healthy,
    degraded: labels.degraded,
    paused: labels.paused
  };

  const sortHead = (key: SortKey, label: string, className?: string) => {
    const active = sortKey === key;
    const Icon = !active ? ArrowUpDown : sortDir === "asc" ? ArrowUp : ArrowDown;
    return (
      <TableHead
        aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
        className={cn("text-right", className)}
      >
        <button
          type="button"
          onClick={() => toggleSort(key)}
          className="hover:text-foreground focus-visible:ring-ring/50 -mr-1.5 inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
        >
          {label}
          <Icon className={cn("size-3.5", !active && "opacity-50")} aria-hidden="true" />
        </button>
      </TableHead>
    );
  };

  return (
    <section
      className={cn(
        "bg-card text-card-foreground @container w-full min-w-0 overflow-hidden rounded-xl border",
        className
      )}
    >
      <div className="flex flex-col gap-3 border-b p-4 @xl:flex-row @xl:items-center @xl:justify-between">
        <div className="flex min-w-0 items-baseline gap-2">
          <h2 className="truncate text-base font-medium">{title}</h2>
          <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
            {filtersActive ? `${visibleRows.length}/${rows.length}` : rows.length}
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <InputGroup className="min-w-0 flex-1 @xl:w-64 @xl:flex-none">
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.search}
              aria-label={labels.search}
              disabled={!ready}
            />
            {query ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  aria-label={labels.clearSearch}
                  onClick={() => setQuery("")}
                >
                  <X />
                </InputGroupButton>
              </InputGroupAddon>
            ) : null}
          </InputGroup>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={!ready} aria-label={labels.filter}>
                <ListFilter aria-hidden="true" />
                <span className="hidden @md:inline">
                  {statusFilter === "all" ? labels.filter : statusText[statusFilter]}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup
                value={statusFilter}
                onValueChange={(value) => setStatusFilter(value as StatusFilter)}
              >
                {(["all", "healthy", "degraded", "paused"] as const).map((key) => (
                  <DropdownMenuRadioItem key={key} value={key}>
                    {statusText[key]}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-10 pl-4">
              <Checkbox
                aria-label={labels.selectAll}
                checked={allSelected ? true : selectedVisible > 0 ? "indeterminate" : false}
                onCheckedChange={(value) => toggleAll(value === true)}
                disabled={!ready || visibleRows.length === 0}
              />
            </TableHead>
            <TableHead>{labels.service}</TableHead>
            <TableHead className="hidden @2xl:table-cell">{labels.region}</TableHead>
            <TableHead>
              <span className="max-@xl:sr-only">{labels.status}</span>
            </TableHead>
            {sortHead("p99Ms", labels.p99, "hidden @xl:table-cell")}
            {sortHead("errorRatePct", labels.errorRate, "hidden @xl:table-cell")}
            {sortHead("rpm", labels.throughput, "hidden pr-4 @xl:table-cell")}
          </TableRow>
        </TableHeader>
        <TableBody>
          {status === "loading"
            ? LOADING_ROWS.map((index) => (
                <TableRow key={index} className="hover:bg-transparent">
                  <TableCell className="pl-4">
                    <Skeleton className="size-4" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="mt-1.5 h-3 w-24" />
                  </TableCell>
                  <TableCell className="hidden @2xl:table-cell">
                    <Skeleton className="h-4 w-12" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-12 @xl:h-5 @xl:w-20" />
                  </TableCell>
                  <TableCell className="hidden @xl:table-cell">
                    <Skeleton className="ml-auto h-4 w-14" />
                  </TableCell>
                  <TableCell className="hidden @xl:table-cell">
                    <Skeleton className="ml-auto h-4 w-10" />
                  </TableCell>
                  <TableCell className="hidden pr-4 @xl:table-cell">
                    <Skeleton className="ml-auto h-4 w-14" />
                  </TableCell>
                </TableRow>
              ))
            : status === "error"
              ? null
              : visibleRows.map((row) => {
                  const paused = row.status === "paused";
                  const slow = row.p99Ms >= slowThresholdMs;
                  const noData = (
                    <>
                      <span aria-hidden="true">–</span>
                      <span className="sr-only">{labels.noData}</span>
                    </>
                  );
                  return (
                    <TableRow
                      key={row.id}
                      data-state={selected.has(row.id) ? "selected" : undefined}
                    >
                      <TableCell className="pl-4">
                        <Checkbox
                          aria-label={`${labels.selectRow} ${row.name}`}
                          checked={selected.has(row.id)}
                          onCheckedChange={(value) => toggleRow(row.id, value === true)}
                        />
                      </TableCell>
                      <TableCell className="max-w-0 min-w-40">
                        <div className="truncate font-medium">{row.name}</div>
                        <div className="text-muted-foreground truncate text-xs">
                          {row.runtime} · {row.release}
                        </div>
                        {paused ? null : (
                          <div className="text-muted-foreground truncate text-xs tabular-nums @xl:hidden">
                            <span className={cn(slow && "text-destructive font-medium")}>
                              {row.p99Ms.toFixed(1)} {labels.unitMs}
                            </span>
                            {" · "}
                            {row.rpm.toLocaleString("en-US")} {labels.throughput}
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground hidden @2xl:table-cell">
                        {row.region}
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center @xl:hidden">
                          <span
                            className={cn("size-2 rounded-full", STATUS_DOT[row.status])}
                            aria-hidden="true"
                          />
                          <span className="sr-only">{statusText[row.status]}</span>
                        </span>
                        <Badge
                          variant="outline"
                          className="hidden gap-1.5 font-normal @xl:inline-flex"
                        >
                          <span
                            className={cn("size-1.5 rounded-full", STATUS_DOT[row.status])}
                            aria-hidden="true"
                          />
                          {statusText[row.status]}
                        </Badge>
                      </TableCell>
                      <TableCell
                        className={cn(
                          "hidden text-right tabular-nums @xl:table-cell",
                          slow && !paused && "text-destructive font-medium"
                        )}
                      >
                        {paused ? noData : `${row.p99Ms.toFixed(1)} ${labels.unitMs}`}
                      </TableCell>
                      <TableCell className="text-muted-foreground hidden text-right tabular-nums @xl:table-cell">
                        {paused ? noData : `${row.errorRatePct.toFixed(2)}%`}
                      </TableCell>
                      <TableCell className="hidden pr-4 text-right tabular-nums @xl:table-cell">
                        {paused ? noData : row.rpm.toLocaleString("en-US")}
                      </TableCell>
                    </TableRow>
                  );
                })}
        </TableBody>
      </Table>

      {status === "error" ? (
        <Empty className="rounded-none border-x-0 border-t border-b-0 border-solid py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CloudOff />
            </EmptyMedia>
            <EmptyTitle>{labels.errorTitle}</EmptyTitle>
            <EmptyDescription>{labels.errorDescription}</EmptyDescription>
          </EmptyHeader>
          {onRetry ? (
            <Button variant="outline" size="sm" onClick={onRetry}>
              <RotateCw aria-hidden="true" />
              {labels.retry}
            </Button>
          ) : null}
        </Empty>
      ) : null}

      {ready && visibleRows.length === 0 ? (
        <Empty className="rounded-none border-x-0 border-t border-b-0 border-solid py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
          </EmptyHeader>
          {filtersActive ? (
            <Button variant="outline" size="sm" onClick={resetFilters}>
              {labels.resetFilters}
            </Button>
          ) : null}
        </Empty>
      ) : null}

      {selected.size > 0 && ready ? (
        <div className="flex items-center justify-between gap-3 border-t px-4 py-2 text-sm">
          <span className="text-muted-foreground truncate tabular-nums">
            {selected.size} {labels.selected}
          </span>
          <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
            {labels.clearSelection}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
