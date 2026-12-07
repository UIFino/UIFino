"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Check, CloudOff, Download, ListFilter, ReceiptText, RotateCw, Search, SearchX, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type InvoiceStatus = "paid" | "open" | "overdue" | "void";

export interface InvoiceRow {
  readonly id: string;
  readonly number: string;
  readonly customer: string;
  readonly status: InvoiceStatus;
  readonly dueDate: string;
  readonly amountCents: number;
}

export interface InvoiceLedgerLabels {
  readonly search: string;
  readonly clearSearch: string;
  readonly filter: string;
  readonly all: string;
  readonly paid: string;
  readonly open: string;
  readonly overdue: string;
  readonly voided: string;
  readonly export: string;
  readonly exportCsv: string;
  readonly exportedSuffix: string;
  readonly total: string;
  readonly colInvoice: string;
  readonly colStatus: string;
  readonly colDue: string;
  readonly colAmount: string;
  readonly selectAll: string;
  readonly selectRow: string;
  readonly selected: string;
  readonly clear: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly noMatchTitle: string;
  readonly noMatchDescription: string;
  readonly resetFilters: string;
  readonly errorTitle: string;
  readonly errorDescription: string;
  readonly retry: string;
}

export interface InvoiceLedgerTableProps {
  readonly title: string;
  readonly rows: readonly InvoiceRow[];
  readonly labels: InvoiceLedgerLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onExport?: (rows: readonly InvoiceRow[]) => void;
  readonly className?: string;
}

type StatusFilter = InvoiceStatus | "all";

const STATUS_DOT: Record<InvoiceStatus, string> = {
  paid: "bg-chart-2",
  open: "bg-chart-4",
  overdue: "bg-destructive",
  void: "bg-muted-foreground/40"
};

const EMPTY_ROWS: readonly InvoiceRow[] = [];
const LOADING_ROWS = [0, 1, 2, 3, 4] as const;
const USD = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatUsd = (cents: number) => USD.format(cents / 100);

export function InvoiceLedgerTable({ title, rows, labels, status = "ready", onExport, className }: InvoiceLedgerTableProps) {
  const [localStatus, setLocalStatus] = useState(status);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [exportedCount, setExportedCount] = useState<number | null>(null);

  useEffect(() => {
    setLocalStatus(status);
    setSelected(new Set());
    setExportedCount(null);
  }, [status, rows]);

  const activeRows = localStatus === "empty" ? EMPTY_ROWS : rows;
  const isLoading = localStatus === "loading";
  const isError = localStatus === "error";
  const isEmpty = !isLoading && !isError && activeRows.length === 0;
  const isReady = localStatus === "ready" && activeRows.length > 0;

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeRows
      .filter((row) => {
        if (statusFilter !== "all" && row.status !== statusFilter) return false;
        if (!q) return true;
        return [row.number, row.customer, row.dueDate].some((v) => v.toLowerCase().includes(q));
      })
      .sort((a, b) => (sortDir === "desc" ? b.amountCents - a.amountCents : a.amountCents - b.amountCents));
  }, [activeRows, query, statusFilter, sortDir]);

  const summary = useMemo(() => {
    let total = 0;
    let paid = 0;
    let overdue = 0;
    for (const row of visibleRows) {
      if (row.status !== "void") total += row.amountCents;
      if (row.status === "paid") paid += row.amountCents;
      if (row.status === "overdue") overdue += row.amountCents;
    }
    return { total, paid, overdue };
  }, [visibleRows]);

  const filtersActive = query.trim() !== "" || statusFilter !== "all";
  const selectedRows = visibleRows.filter((row) => selected.has(row.id));
  const allSelected = visibleRows.length > 0 && selectedRows.length === visibleRows.length;
  const statusText: Record<StatusFilter, string> = { all: labels.all, paid: labels.paid, open: labels.open, overdue: labels.overdue, void: labels.voided };

  const toggleAll = (checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      for (const row of visibleRows) { if (checked) next.add(row.id); else next.delete(row.id); }
      return next;
    });
  };

  const toggleRow = (id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id); else next.delete(id);
      return next;
    });
  };

  const handleExport = () => {
    const target = selectedRows.length > 0 ? selectedRows : visibleRows;
    if (target.length === 0) return;
    onExport?.(target);
    setExportedCount(target.length);
  };

  const SortIcon = sortDir === "desc" ? ArrowDown : ArrowUp;
  const summaryCells = [
    { key: "total", label: labels.total, value: summary.total, alert: false },
    { key: "paid", label: labels.paid, value: summary.paid, alert: false },
    { key: "overdue", label: labels.overdue, value: summary.overdue, alert: summary.overdue > 0 }
  ] as const;

  return (
    <section className={cn("@container w-full min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)}>
      <div className="flex flex-col gap-3 border-b border-border p-4 @xl:flex-row @xl:items-center @xl:justify-between">
        <div className="flex min-w-0 items-baseline gap-2">
          <h2 className="truncate text-base font-medium text-foreground">{title}</h2>
          <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
            {filtersActive ? `${visibleRows.length}/${activeRows.length}` : activeRows.length}
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <InputGroup className="min-w-0 flex-1 @xl:w-60 @xl:flex-none">
            <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
            <InputGroupInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder={labels.search} aria-label={labels.search} disabled={!isReady} />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label={labels.clearSearch} onClick={() => setQuery("")}><X /></InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>

          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)} disabled={!isReady}>
            <SelectTrigger aria-label={labels.filter} className="gap-1.5">
              <ListFilter className="size-4 text-muted-foreground" aria-hidden="true" />
              <span className="hidden @md:inline">{statusFilter === "all" ? labels.filter : <SelectValue />}</span>
            </SelectTrigger>
            <SelectContent align="end">
              {(["all", "paid", "open", "overdue", "void"] as const).map((key) => (
                <SelectItem key={key} value={key}>{statusText[key]}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button type="button" variant="outline" disabled={!isReady || visibleRows.length === 0} onClick={handleExport}>
            <Download aria-hidden="true" />
            <span>{labels.export}</span>
          </Button>
        </div>
      </div>

      {exportedCount !== null && (
        <div role="status" aria-live="polite" className="flex items-center justify-between gap-2 border-b border-border bg-chart-2/10 px-4 py-2 text-xs">
          <span className="flex items-center gap-1.5 font-medium tabular-nums text-foreground">
            <Check className="size-3.5 shrink-0 text-chart-2" aria-hidden="true" />
            <span>{exportedCount} {labels.exportedSuffix}</span>
          </span>
          <button type="button" onClick={() => setExportedCount(null)} className="text-muted-foreground transition-colors hover:text-foreground" aria-label={labels.clear}>
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {!isEmpty && !isError && (
        <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-muted/20">
          {summaryCells.map((cell) => (
            <div key={cell.key} className="min-w-0 px-3 py-2.5 @md:px-4 @md:py-3">
              <div className="truncate text-xs text-muted-foreground">{cell.label}</div>
              {isLoading ? (
                <Skeleton className="mt-1 h-5 w-16 rounded-md @md:w-24" />
              ) : (
                <div className={cn("mt-0.5 truncate font-mono text-sm font-semibold tabular-nums @md:text-base", cell.alert ? "text-destructive" : "text-foreground")}>
                  {formatUsd(cell.value)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {(isLoading || (isReady && visibleRows.length > 0)) && (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox
                  aria-label={labels.selectAll}
                  checked={allSelected ? true : selectedRows.length > 0 ? "indeterminate" : false}
                  onCheckedChange={(v) => toggleAll(v === true)}
                  disabled={!isReady || visibleRows.length === 0}
                />
              </TableHead>
              <TableHead>{labels.colInvoice}</TableHead>
              <TableHead><span className="max-@md:sr-only">{labels.colStatus}</span></TableHead>
              <TableHead className="hidden @lg:table-cell">{labels.colDue}</TableHead>
              <TableHead aria-sort={sortDir === "desc" ? "descending" : "ascending"} className="pr-4 text-right">
                <button
                  type="button"
                  disabled={!isReady}
                  onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
                  className="-mr-1.5 inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none"
                >
                  <span>{labels.colAmount}</span>
                  <SortIcon className="size-3.5" aria-hidden="true" />
                </button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading
              ? LOADING_ROWS.map((idx) => (
                  <TableRow key={idx} className="hover:bg-transparent">
                    <TableCell className="pl-4"><Skeleton className="size-4 rounded-md" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24 rounded-md" /><Skeleton className="mt-1.5 h-3 w-36 rounded-md" /></TableCell>
                    <TableCell><Skeleton className="size-2.5 rounded-xs @md:h-5 @md:w-16 @md:rounded-md" /></TableCell>
                    <TableCell className="hidden @lg:table-cell"><Skeleton className="h-4 w-14 rounded-md" /></TableCell>
                    <TableCell className="pr-4 text-right"><Skeleton className="ml-auto h-4 w-20 rounded-md" /></TableCell>
                  </TableRow>
                ))
              : visibleRows.map((row) => {
                  const checked = selected.has(row.id);
                  const overdue = row.status === "overdue";
                  const voided = row.status === "void";
                  return (
                    <TableRow key={row.id} data-state={checked ? "selected" : undefined}>
                      <TableCell className="pl-4">
                        <Checkbox aria-label={`${labels.selectRow} ${row.number}`} checked={checked} onCheckedChange={(v) => toggleRow(row.id, v === true)} />
                      </TableCell>
                      <TableCell className="max-w-0 min-w-36">
                        <div className="truncate font-mono text-xs font-medium text-foreground">{row.number}</div>
                        <div className="truncate text-xs text-muted-foreground">
                          {row.customer}
                          <span className="tabular-nums @lg:hidden"> · {row.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center @md:hidden">
                          <span className={cn("size-2 rounded-full", STATUS_DOT[row.status])} aria-hidden="true" />
                          <span className="sr-only">{statusText[row.status]}</span>
                        </span>
                        <Badge variant="outline" className={cn("hidden gap-1.5 font-normal @md:inline-flex", overdue && "border-destructive/30 text-destructive")}>
                          <span className={cn("size-1.5 rounded-full", STATUS_DOT[row.status])} aria-hidden="true" />
                          {statusText[row.status]}
                        </Badge>
                      </TableCell>
                      <TableCell className={cn("hidden text-xs tabular-nums @lg:table-cell", overdue ? "font-medium text-destructive" : "text-muted-foreground")}>
                        {row.dueDate}
                      </TableCell>
                      <TableCell className={cn("pr-4 text-right font-mono text-sm font-medium tabular-nums", voided ? "text-muted-foreground line-through" : "text-foreground")}>
                        {formatUsd(row.amountCents)}
                      </TableCell>
                    </TableRow>
                  );
                })}
          </TableBody>
        </Table>
      )}

      {isError && (
        <Empty className="rounded-none border-0 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon"><CloudOff /></EmptyMedia>
            <EmptyTitle>{labels.errorTitle}</EmptyTitle>
            <EmptyDescription>{labels.errorDescription}</EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" size="sm" onClick={() => setLocalStatus("ready")}><RotateCw aria-hidden="true" />{labels.retry}</Button>
        </Empty>
      )}

      {isEmpty && (
        <Empty className="rounded-none border-0 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon"><ReceiptText /></EmptyMedia>
            <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {isReady && visibleRows.length === 0 && (
        <Empty className="rounded-none border-0 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchX /></EmptyMedia>
            <EmptyTitle>{labels.noMatchTitle}</EmptyTitle>
            <EmptyDescription>{labels.noMatchDescription}</EmptyDescription>
          </EmptyHeader>
          {filtersActive && <Button variant="outline" size="sm" onClick={() => { setQuery(""); setStatusFilter("all"); }}>{labels.resetFilters}</Button>}
        </Empty>
      )}

      {selectedRows.length > 0 && isReady && (
        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2 text-sm">
          <span className="truncate tabular-nums text-muted-foreground">{selectedRows.length} {labels.selected}</span>
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" onClick={handleExport}>{labels.exportCsv}</Button>
            <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>{labels.clear}</Button>
          </div>
        </div>
      )}
    </section>
  );
}
