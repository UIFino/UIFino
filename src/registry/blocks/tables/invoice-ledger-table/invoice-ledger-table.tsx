"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  CircleAlert,
  Download,
  ReceiptText,
  RotateCw,
  Search,
  SearchX,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyContent,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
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

export type InvoicePaymentStatus = "paid" | "open" | "overdue" | "void";

export interface InvoiceLedgerRow {
  readonly id: string;
  readonly invoiceNumber: string;
  readonly counterparty: string;
  readonly referenceNote: string;
  readonly cycle: string;
  readonly cycleLabel: string;
  readonly dueDate: string;
  readonly status: InvoicePaymentStatus;
  readonly amountMinor: number;
}

export interface InvoiceLedgerData {
  readonly title: string;
  readonly subtitle: string;
  readonly accountBadge: string;
  readonly locale: string;
  readonly currencyCode: string;
  readonly cycleOptions: readonly { readonly value: string; readonly label: string }[];
  readonly rows: readonly InvoiceLedgerRow[];
  readonly fallbackRows?: readonly InvoiceLedgerRow[];
  readonly fallbackCycle?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface InvoiceLedgerTableLabels {
  readonly searchPlaceholder: string;
  readonly clearSearch: string;
  readonly cycleAria: string;
  readonly statusAria: string;
  readonly statusAll: string;
  readonly statusPaid: string;
  readonly statusOpen: string;
  readonly statusOverdue: string;
  readonly statusVoid: string;
  readonly exportAll: string;
  readonly exportSelectedPrefix: string;
  readonly exportSuccessPrefix: string;
  readonly exportSuccessSuffix: string;
  readonly dismissNotice: string;
  readonly summaryBilled: string;
  readonly summarySettled: string;
  readonly summaryOverdue: string;
  readonly colInvoice: string;
  readonly colCycle: string;
  readonly colStatus: string;
  readonly colDue: string;
  readonly colAmount: string;
  readonly selectAll: string;
  readonly selectRow: string;
  readonly clearSelection: string;
  readonly selectedSuffix: string;
  readonly emptyCycleTitle: string;
  readonly emptyCycleDescription: string;
  readonly emptyCycleAction: string;
  readonly noMatchTitle: string;
  readonly noMatchDescription: string;
  readonly resetFilters: string;
  readonly retrySync: string;
}

export interface InvoiceLedgerTableProps {
  readonly ledger: InvoiceLedgerData;
  readonly labels: InvoiceLedgerTableLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onExport?: (rows: readonly InvoiceLedgerRow[]) => void;
  readonly onRetry?: () => void;
  readonly className?: string;
}

const STATUS_DOT_CLASS: Record<InvoicePaymentStatus, string> = {
  paid: "bg-chart-2",
  open: "bg-chart-4",
  overdue: "bg-destructive",
  void: "bg-muted-foreground/50"
};

const LOADING_SKELETON_ROWS = [0, 1, 2, 3, 4] as const;

export function InvoiceLedgerTable({
  ledger,
  labels,
  status = "ready",
  onExport,
  onRetry,
  className
}: InvoiceLedgerTableProps) {
  const [localStatus, setLocalStatus] = useState(status);
  const [rows, setRows] = useState<readonly InvoiceLedgerRow[]>(
    status === "empty" ? [] : ledger.rows
  );
  const [query, setQuery] = useState("");
  const [cycleFilter, setCycleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<InvoicePaymentStatus | "all">("all");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [exportCount, setExportCount] = useState<number | null>(null);

  useEffect(() => {
    setLocalStatus(status);
    setRows(status === "empty" ? [] : ledger.rows);
    setSelectedIds(new Set());
    setExportCount(null);
  }, [status, ledger]);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(ledger.locale, {
        style: "currency",
        currency: ledger.currencyCode,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }),
    [ledger.locale, ledger.currencyCode]
  );

  const formatMinor = (minor: number) => formatter.format(minor / 100);

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((row) => {
        if (cycleFilter !== "all" && row.cycle !== cycleFilter) return false;
        if (statusFilter !== "all" && row.status !== statusFilter) return false;
        if (!q) return true;
        return [row.invoiceNumber, row.counterparty, row.referenceNote].some((field) =>
          field.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortDir === "desc" ? b.amountMinor - a.amountMinor : a.amountMinor - b.amountMinor
      );
  }, [rows, query, cycleFilter, statusFilter, sortDir]);

  const summary = useMemo(() => {
    let billed = 0;
    let settled = 0;
    let overdue = 0;
    for (const row of visibleRows) {
      if (row.status !== "void") billed += row.amountMinor;
      if (row.status === "paid") settled += row.amountMinor;
      if (row.status === "overdue") overdue += row.amountMinor;
    }
    return { billed, settled, overdue };
  }, [visibleRows]);

  const isLoading = localStatus === "loading";
  const isEmptyLedger = localStatus === "empty" || (!isLoading && rows.length === 0);
  const hasFilters = query.trim() !== "" || cycleFilter !== "all" || statusFilter !== "all";
  const selectedVisibleRows = visibleRows.filter((r) => selectedIds.has(r.id));
  const allVisibleSelected =
    visibleRows.length > 0 && selectedVisibleRows.length === visibleRows.length;

  const statusTextMap: Record<InvoicePaymentStatus | "all", string> = {
    all: labels.statusAll,
    paid: labels.statusPaid,
    open: labels.statusOpen,
    overdue: labels.statusOverdue,
    void: labels.statusVoid
  };

  const toggleSelectAll = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const row of visibleRows) {
        if (checked) next.add(row.id);
        else next.delete(row.id);
      }
      return next;
    });
  };

  const toggleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleExport = () => {
    const targetRows = selectedVisibleRows.length > 0 ? selectedVisibleRows : visibleRows;
    if (targetRows.length === 0) return;
    onExport?.(targetRows);
    setExportCount(targetRows.length);
  };

  const resetAllFilters = () => {
    setQuery("");
    setCycleFilter("all");
    setStatusFilter("all");
    setSelectedIds(new Set());
  };

  const SortIcon = sortDir === "desc" ? ArrowDown : ArrowUp;

  return (
    <section
      className={cn(
        "@container w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs",
        className
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 @md:px-6">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="font-heading text-lg font-medium text-balance text-foreground @md:text-xl">
              {ledger.title}
            </h2>
            <Badge variant="secondary" className="text-xs tabular-nums">
              {ledger.accountBadge}
            </Badge>
          </div>
          <p className="text-sm text-pretty text-muted-foreground">{ledger.subtitle}</p>
        </div>

        {!isEmptyLedger ? (
          <Button
            type="button"
            size="sm"
            variant={selectedVisibleRows.length > 0 ? "default" : "outline"}
            disabled={isLoading || visibleRows.length === 0}
            onClick={handleExport}
          >
            <Download className="size-4" aria-hidden="true" />
            <span className="tabular-nums">
              {selectedVisibleRows.length > 0
                ? `${labels.exportSelectedPrefix} (${selectedVisibleRows.length})`
                : labels.exportAll}
            </span>
          </Button>
        ) : null}
      </header>

      {exportCount !== null ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-chart-2/10 px-4 py-2.5 text-xs @md:px-6"
        >
          <span className="inline-flex items-center gap-2 font-medium text-foreground tabular-nums">
            <Check className="size-3.5 shrink-0 text-chart-2" aria-hidden="true" />
            <span>
              {labels.exportSuccessPrefix}
              {exportCount}
              {labels.exportSuccessSuffix}
            </span>
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={() => setExportCount(null)}
          >
            {labels.dismissNotice}
          </Button>
        </div>
      ) : null}

      {localStatus === "error" && ledger.errorTitle ? (
        <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-6">
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-balance text-foreground">
                  {ledger.errorTitle}
                </p>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {ledger.errorDetail}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="bg-card"
                onClick={() => {
                  if (onRetry) onRetry();
                  else setLocalStatus("ready");
                }}
              >
                <RotateCw className="size-3.5" aria-hidden="true" />
                <span>{labels.retrySync}</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {!isEmptyLedger ? (
        <>
          <div className="grid grid-cols-1 divide-y divide-border border-b border-border bg-muted/20 @md:grid-cols-3 @md:divide-x @md:divide-y-0">
            <div className="px-4 py-3 @md:px-6">
              <div className="text-xs text-muted-foreground">{labels.summaryBilled}</div>
              {isLoading ? (
                <Skeleton className="mt-1.5 h-6 w-28 rounded-md" />
              ) : (
                <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-foreground @md:text-xl">
                  {formatMinor(summary.billed)}
                </div>
              )}
            </div>
            <div className="px-4 py-3 @md:px-6">
              <div className="text-xs text-muted-foreground">{labels.summarySettled}</div>
              {isLoading ? (
                <Skeleton className="mt-1.5 h-6 w-28 rounded-md" />
              ) : (
                <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-foreground @md:text-xl">
                  {formatMinor(summary.settled)}
                </div>
              )}
            </div>
            <div className="px-4 py-3 @md:px-6">
              <div className="text-xs text-muted-foreground">{labels.summaryOverdue}</div>
              {isLoading ? (
                <Skeleton className="mt-1.5 h-6 w-24 rounded-md" />
              ) : (
                <div
                  className={cn(
                    "mt-1 font-mono text-lg font-semibold tabular-nums @md:text-xl",
                    summary.overdue > 0 ? "text-destructive" : "text-foreground"
                  )}
                >
                  {formatMinor(summary.overdue)}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 border-b border-border px-4 py-3 @md:px-6 @xl:flex-row @xl:items-center @xl:justify-between">
            <InputGroup className="w-full @xl:max-w-xs">
              <InputGroupAddon>
                <Search aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                disabled={isLoading}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIds(new Set());
                }}
                placeholder={labels.searchPlaceholder}
                aria-label={labels.searchPlaceholder}
              />
              {query ? (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={labels.clearSearch}
                    onClick={() => {
                      setQuery("");
                      setSelectedIds(new Set());
                    }}
                  >
                    <X />
                  </InputGroupButton>
                </InputGroupAddon>
              ) : null}
            </InputGroup>

            <div className="grid grid-cols-2 gap-2 @xl:flex @xl:items-center">
              <Select
                value={cycleFilter}
                onValueChange={(v) => {
                  setCycleFilter(v);
                  setSelectedIds(new Set());
                }}
                disabled={isLoading}
              >
                <SelectTrigger aria-label={labels.cycleAria} className="w-full @xl:w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ledger.cycleOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={statusFilter}
                onValueChange={(v) => {
                  setStatusFilter(v as InvoicePaymentStatus | "all");
                  setSelectedIds(new Set());
                }}
                disabled={isLoading}
              >
                <SelectTrigger aria-label={labels.statusAria} className="w-full @xl:w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["all", "paid", "open", "overdue", "void"] as const).map((stKey) => (
                    <SelectItem key={stKey} value={stKey}>
                      {statusTextMap[stKey]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </>
      ) : null}

      {isLoading ? (
        <div>
          <div className="hidden @2xl:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10 pl-6">
                    <Skeleton className="size-4 rounded-md" />
                  </TableHead>
                  <TableHead className="w-[42%] text-xs">{labels.colInvoice}</TableHead>
                  <TableHead className="w-[12%] text-xs">{labels.colCycle}</TableHead>
                  <TableHead className="w-[15%] text-xs">{labels.colStatus}</TableHead>
                  <TableHead className="w-[14%] text-xs">{labels.colDue}</TableHead>
                  <TableHead className="w-[17%] pr-6 text-right text-xs">
                    {labels.colAmount}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {LOADING_SKELETON_ROWS.map((idx) => (
                  <TableRow key={idx} className="hover:bg-transparent">
                    <TableCell className="py-3 pl-6">
                      <Skeleton className="size-4 rounded-md" />
                    </TableCell>
                    <TableCell className="py-3">
                      <Skeleton className="h-4 w-36 rounded-md" />
                      <Skeleton className="mt-1.5 h-3 w-56 max-w-full rounded-md" />
                    </TableCell>
                    <TableCell className="py-3">
                      <Skeleton className="h-4 w-16 rounded-md" />
                    </TableCell>
                    <TableCell className="py-3">
                      <Skeleton className="h-5 w-20 rounded-md" />
                    </TableCell>
                    <TableCell className="py-3">
                      <Skeleton className="h-4 w-20 rounded-md" />
                    </TableCell>
                    <TableCell className="py-3 pr-6 text-right">
                      <Skeleton className="ml-auto h-4 w-24 rounded-md" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="@2xl:hidden">
            <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/15 px-4 py-2">
              <div className="flex items-center gap-2.5">
                <Skeleton className="size-4 rounded-md" />
                <Skeleton className="h-3.5 w-24 rounded-md" />
              </div>
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
            <div className="divide-y divide-border">
              {LOADING_SKELETON_ROWS.map((idx) => (
                <div key={idx} className="space-y-2.5 px-4 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Skeleton className="size-4 rounded-md" />
                      <Skeleton className="h-4 w-28 rounded-md" />
                    </div>
                    <Skeleton className="h-5 w-16 rounded-md" />
                  </div>
                  <Skeleton className="h-3.5 w-48 rounded-md" />
                  <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-3.5 w-28 rounded-md" />
                    <Skeleton className="h-4 w-24 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : isEmptyLedger ? (
        <div className="px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ReceiptText className="size-4" aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyCycleTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">
                {labels.emptyCycleDescription}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  const seed = ledger.fallbackRows ?? ledger.rows;
                  setRows(seed);
                  setCycleFilter(ledger.fallbackCycle ?? "all");
                  setLocalStatus("ready");
                }}
              >
                {labels.emptyCycleAction}
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      ) : visibleRows.length === 0 ? (
        <div className="px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchX className="size-4" aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{labels.noMatchTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">
                {labels.noMatchDescription}
              </EmptyDescription>
            </EmptyHeader>
            {hasFilters ? (
              <EmptyContent>
                <Button type="button" variant="outline" size="sm" onClick={resetAllFilters}>
                  {labels.resetFilters}
                </Button>
              </EmptyContent>
            ) : null}
          </Empty>
        </div>
      ) : (
        <div>
          <div className="hidden @2xl:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10 pl-6">
                    <Checkbox
                      aria-label={labels.selectAll}
                      checked={
                        allVisibleSelected
                          ? true
                          : selectedVisibleRows.length > 0
                            ? "indeterminate"
                            : false
                      }
                      onCheckedChange={(v) => toggleSelectAll(v === true)}
                    />
                  </TableHead>
                  <TableHead className="w-[42%] text-xs">{labels.colInvoice}</TableHead>
                  <TableHead className="w-[12%] text-xs">{labels.colCycle}</TableHead>
                  <TableHead className="w-[15%] text-xs">{labels.colStatus}</TableHead>
                  <TableHead className="w-[14%] text-xs">{labels.colDue}</TableHead>
                  <TableHead
                    aria-sort={sortDir === "desc" ? "descending" : "ascending"}
                    className="w-[17%] pr-6 text-right text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
                      className="-mr-1.5 inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span>{labels.colAmount}</span>
                      <SortIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleRows.map((row) => {
                  const isChecked = selectedIds.has(row.id);
                  const isOverdue = row.status === "overdue";
                  const isVoid = row.status === "void";
                  return (
                    <TableRow key={row.id} data-state={isChecked ? "selected" : undefined}>
                      <TableCell className="py-3 pl-6">
                        <Checkbox
                          aria-label={`${labels.selectRow} ${row.invoiceNumber}`}
                          checked={isChecked}
                          onCheckedChange={(v) => toggleSelectOne(row.id, v === true)}
                        />
                      </TableCell>
                      <TableCell className="max-w-0 py-3">
                        <div className="truncate font-mono text-xs font-medium text-foreground">
                          {row.invoiceNumber}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">
                          {row.counterparty} · {row.referenceNote}
                        </div>
                      </TableCell>
                      <TableCell className="py-3 text-xs tabular-nums text-muted-foreground">
                        {row.cycleLabel}
                      </TableCell>
                      <TableCell className="py-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            "gap-1.5 font-normal",
                            isOverdue && "border-destructive/30 bg-destructive/10 text-destructive"
                          )}
                        >
                          <span
                            className={cn(
                              "size-1.5 shrink-0 rounded-full",
                              STATUS_DOT_CLASS[row.status]
                            )}
                            aria-hidden="true"
                          />
                          <span>{statusTextMap[row.status]}</span>
                        </Badge>
                      </TableCell>
                      <TableCell
                        className={cn(
                          "py-3 text-xs tabular-nums",
                          isOverdue ? "font-medium text-destructive" : "text-muted-foreground"
                        )}
                      >
                        {row.dueDate}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "py-3 pr-6 text-right font-mono text-sm font-medium tabular-nums",
                          isVoid ? "text-muted-foreground line-through" : "text-foreground"
                        )}
                      >
                        {formatMinor(row.amountMinor)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="@2xl:hidden">
            <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/15 px-4 py-2 text-xs text-muted-foreground">
              <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
                <Checkbox
                  aria-label={labels.selectAll}
                  checked={
                    allVisibleSelected
                      ? true
                      : selectedVisibleRows.length > 0
                        ? "indeterminate"
                        : false
                  }
                  onCheckedChange={(v) => toggleSelectAll(v === true)}
                />
                <span>{labels.selectAll}</span>
              </label>

              <button
                type="button"
                onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
                className="-mr-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span>{labels.colAmount}</span>
                <SortIcon className="size-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-border">
              {visibleRows.map((row) => {
                const isChecked = selectedIds.has(row.id);
                const isOverdue = row.status === "overdue";
                const isVoid = row.status === "void";
                return (
                  <div
                    key={row.id}
                    className={cn(
                      "space-y-2 px-4 py-3.5 transition-colors",
                      isChecked && "bg-muted/50"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="inline-flex min-w-0 cursor-pointer items-center gap-2.5">
                        <Checkbox
                          aria-label={`${labels.selectRow} ${row.invoiceNumber}`}
                          checked={isChecked}
                          onCheckedChange={(v) => toggleSelectOne(row.id, v === true)}
                        />
                        <span className="truncate font-mono text-xs font-medium text-foreground">
                          {row.invoiceNumber}
                        </span>
                      </label>
                      <Badge
                        variant="outline"
                        className={cn(
                          "shrink-0 gap-1.5 font-normal",
                          isOverdue && "border-destructive/30 bg-destructive/10 text-destructive"
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            STATUS_DOT_CLASS[row.status]
                          )}
                          aria-hidden="true"
                        />
                        <span>{statusTextMap[row.status]}</span>
                      </Badge>
                    </div>

                    <div className="truncate text-xs text-muted-foreground">
                      {row.counterparty} · {row.referenceNote}
                    </div>

                    <div className="flex items-baseline justify-between gap-2 pt-0.5">
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {row.cycleLabel} ·{" "}
                        <span className={cn(isOverdue && "font-medium text-destructive")}>
                          {row.dueDate}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "font-mono text-sm font-medium tabular-nums",
                          isVoid ? "text-muted-foreground line-through" : "text-foreground"
                        )}
                      >
                        {formatMinor(row.amountMinor)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedVisibleRows.length > 0 && !isLoading && !isEmptyLedger ? (
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/20 px-4 py-2.5 text-xs @md:px-6">
          <span className="tabular-nums text-muted-foreground">
            {selectedVisibleRows.length} {labels.selectedSuffix}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setSelectedIds(new Set())}
          >
            <span>{labels.clearSelection}</span>
          </Button>
        </footer>
      ) : null}
    </section>
  );
}
