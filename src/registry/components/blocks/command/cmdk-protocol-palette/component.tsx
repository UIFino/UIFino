"use client";

import { type KeyboardEvent, useId, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  CornerDownLeft,
  Download,
  FilePlus2,
  GitPullRequest,
  Palette,
  RotateCcw,
  Search,
  SearchX,
  User,
  X
} from "lucide-react";

export type CommandItemIconKind =
  | "navigate"
  | "create"
  | "review"
  | "theme"
  | "export"
  | "member";

export interface CommandPaletteItem {
  readonly id: string;
  readonly groupId: string;
  readonly label: string;
  readonly description?: string;
  readonly shortcut?: readonly string[];
  readonly keywords?: readonly string[];
  readonly icon: CommandItemIconKind;
  readonly badge?: string;
}

export interface CommandPaletteGroup {
  readonly id: string;
  readonly label: string;
}

export interface CmdkProtocolPaletteProps {
  readonly workspaceLabel: string;
  readonly groups: readonly CommandPaletteGroup[];
  readonly items: readonly CommandPaletteItem[];
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly placeholder?: string;
  readonly allGroupsLabel?: string;
  readonly loadingLabel?: string;
  readonly emptyTitle?: string;
  readonly emptySubtitle?: string;
  readonly resetLabel?: string;
  readonly errorTitle?: string;
  readonly errorSubtitle?: string;
  readonly retryLabel?: string;
  readonly executedPrefix?: string;
  readonly footerHints?: {
    readonly navigate: string;
    readonly execute: string;
    readonly clear: string;
  };
  readonly compact?: boolean;
  readonly onSelectItem?: (item: CommandPaletteItem) => void;
  readonly onRetry?: () => void;
  readonly className?: string;
}

const DEFAULT_FOOTER_HINTS = {
  navigate: "Navigate",
  execute: "Run",
  clear: "Clear"
};

function CommandIcon({ kind }: { readonly kind: CommandItemIconKind }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  switch (kind) {
    case "create":
      return <FilePlus2 className={cls} aria-hidden="true" />;
    case "review":
      return <GitPullRequest className={cls} aria-hidden="true" />;
    case "theme":
      return <Palette className={cls} aria-hidden="true" />;
    case "export":
      return <Download className={cls} aria-hidden="true" />;
    case "member":
      return <User className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function CmdkProtocolPalette({
  workspaceLabel,
  groups,
  items,
  status = "ready",
  placeholder = "Search pages, actions, or team…",
  allGroupsLabel = "All",
  loadingLabel = "Syncing workspace command index…",
  emptyTitle = "No matching commands",
  emptySubtitle = "Try another keyword or clear active scope filters.",
  resetLabel = "Reset search",
  errorTitle = "Command index unavailable",
  errorSubtitle = "Unable to refresh shortcuts from the workspace directory.",
  retryLabel = "Retry sync",
  executedPrefix = "Executed",
  footerHints = DEFAULT_FOOTER_HINTS,
  compact = false,
  onSelectItem,
  onRetry,
  className = ""
}: CmdkProtocolPaletteProps) {
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [activeGroupId, setActiveGroupId] = useState<string>("all");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const [lastExecuted, setLastExecuted] = useState<{
    readonly label: string;
    readonly group: string;
  } | null>(null);

  const groupLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const g of groups) {
      map.set(g.id, g.label);
    }
    return map;
  }, [groups]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeGroupId !== "all" && item.groupId !== activeGroupId) return false;
      if (!q) return true;
      const groupName = groupLabelMap.get(item.groupId) ?? "";
      return [item.label, item.description ?? "", groupName, ...(item.keywords ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [items, query, activeGroupId, groupLabelMap]);

  const visibleGroups = useMemo(() => {
    const buckets: Array<{
      readonly id: string;
      readonly label: string;
      readonly entries: readonly { readonly item: CommandPaletteItem; readonly flatIndex: number }[];
    }> = [];
    let flatIndex = 0;

    for (const group of groups) {
      const matched = filteredItems.filter((it) => it.groupId === group.id);
      if (matched.length === 0) continue;
      const entries = matched.map((item) => ({ item, flatIndex: flatIndex++ }));
      buckets.push({ id: group.id, label: group.label, entries });
    }
    return buckets;
  }, [groups, filteredItems]);

  const safeHighlight =
    filteredItems.length > 0 ? Math.min(highlightedIndex, filteredItems.length - 1) : -1;
  const activeOption = safeHighlight >= 0 ? filteredItems[safeHighlight] : undefined;

  const triggerItem = (item: CommandPaletteItem) => {
    setLastExecuted({
      label: item.label,
      group: groupLabelMap.get(item.groupId) ?? workspaceLabel
    });
    onSelectItem?.(item);
  };

  const handleReset = () => {
    setQuery("");
    setActiveGroupId("all");
    setHighlightedIndex(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      if (query || activeGroupId !== "all") {
        handleReset();
      } else {
        setLastExecuted(null);
      }
      return;
    }

    if (status !== "ready" || filteredItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (event.key === "Enter" && activeOption) {
      event.preventDefault();
      triggerItem(activeOption);
    }
  };

  if (compact) {
    const previewItems = items.slice(0, 3);
    return (
      <section
        className={`@container flex w-full min-w-0 items-center justify-center bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] antialiased ${className}`}
        style={{ padding: "12px" }}
      >
        <div
          className="w-full max-w-[360px] overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
          style={{
            borderRadius: "var(--ui-radius-card, 8px)",
            boxShadow: "var(--ui-shadow-card, none)"
          }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-border,#29292E)] px-2.5 py-1.5">
            <div className="flex min-w-0 items-center gap-1.5 text-[10px] text-[var(--ui-muted,#A0A0A8)]">
              <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{placeholder}</span>
            </div>
            <kbd
              className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1 py-0.5 font-mono text-[8.5px] text-[var(--ui-muted,#A0A0A8)]"
              style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
            >
              ⌘K
            </kbd>
          </div>
          <div className="grid gap-1 p-1.5">
            {previewItems.map((it, idx) => (
              <div
                key={it.id}
                className="flex min-w-0 items-center justify-between gap-2 px-2 py-1 text-[10px]"
                style={{
                  borderRadius: "calc(var(--ui-radius-card, 8px) * 0.55)",
                  backgroundColor:
                    idx === 0 ? "var(--ui-elevated, #26262A)" : "transparent"
                }}
              >
                <span className="flex min-w-0 items-center gap-1.5 font-medium text-[var(--ui-ink,#ECECEE)]">
                  <CommandIcon kind={it.icon} />
                  <span className="truncate">{it.label}</span>
                </span>
                {it.shortcut ? (
                  <span className="flex shrink-0 items-center gap-0.5 font-mono text-[8.5px] text-[var(--ui-muted,#A0A0A8)]">
                    {it.shortcut.map((k) => (
                      <kbd
                        key={k}
                        className="border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1"
                        style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2.5 py-1 text-[8.5px] text-[var(--ui-muted,#A0A0A8)]">
            <span className="truncate font-medium text-[var(--ui-ink,#ECECEE)]">
              {workspaceLabel}
            </span>
            <span className="shrink-0 font-mono tabular-nums">{items.length}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`@container flex w-full min-w-0 items-center justify-center bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] antialiased ${className}`}
      style={{ padding: "var(--ui-pad-stage, 32px)" }}
    >
      <div
        className="w-full max-w-[640px] overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
        style={{
          borderRadius: "var(--ui-radius-card, 8px)",
          boxShadow: "var(--ui-shadow-card, none)"
        }}
      >
        {/* Top Command Search Input Bar */}
        <div
          className="flex items-center gap-2.5 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
          style={{
            paddingInline: "var(--ui-pad-card, 18px)",
            minHeight: "calc(var(--ui-btn-h, 36px) + 14px)",
            boxShadow: "var(--ui-highlight, none)"
          }}
        >
          <Search
            className="h-4 w-4 shrink-0 text-[var(--ui-muted,#A0A0A8)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={status === "ready" && filteredItems.length > 0}
            aria-controls={listboxId}
            aria-activedescendant={
              activeOption ? `${listboxId}-opt-${activeOption.id}` : undefined
            }
            aria-autocomplete="list"
            aria-label={placeholder}
            value={query}
            disabled={status === "loading"}
            onChange={(event) => {
              setQuery(event.target.value);
              setHighlightedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[var(--ui-ink,#ECECEE)] placeholder:text-[var(--ui-muted,#A0A0A8)] focus:outline-none disabled:opacity-50"
          />
          {query ? (
            <button
              type="button"
              onClick={handleReset}
              aria-label={resetLabel}
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-[var(--ui-muted,#A0A0A8)] transition-colors hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
              style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleReset}
            className="shrink-0 cursor-pointer border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--ui-muted,#A0A0A8)] transition-colors hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
            style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
          >
            ESC
          </button>
        </div>

        {/* Scope Filter Pills */}
        {groups.length > 1 ? (
          <div
            role="tablist"
            aria-label={workspaceLabel}
            className="flex flex-wrap items-center gap-1.5 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] py-2"
            style={{ paddingInline: "var(--ui-pad-card, 18px)" }}
          >
            {[
              { id: "all", label: allGroupsLabel },
              ...groups
            ].map((grp) => {
              const selected = activeGroupId === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  disabled={status === "loading"}
                  onClick={() => {
                    setActiveGroupId(grp.id);
                    setHighlightedIndex(0);
                  }}
                  className="cursor-pointer border px-2.5 py-0.5 text-[11.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)] disabled:opacity-50"
                  style={{
                    borderRadius: "var(--ui-radius-badge, 4px)",
                    borderColor: selected
                      ? "var(--ui-accent, #5E6AD2)"
                      : "var(--ui-border, #29292E)",
                    backgroundColor: selected
                      ? "var(--ui-accent, #5E6AD2)"
                      : "var(--ui-surface, #1D1D20)",
                    color: selected
                      ? "var(--ui-accent-fg, #FFFFFF)"
                      : "var(--ui-muted, #A0A0A8)"
                  }}
                >
                  {grp.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Palette Body: Ready / Loading / Empty / Error */}
        <div
          id={listboxId}
          role="listbox"
          aria-label={workspaceLabel}
          className="max-h-[368px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--ui-border,#29292E)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--ui-border,#29292E)]"
          style={{ padding: "var(--ui-pad-card, 14px)" }}
        >
          {status === "loading" ? (
            <div className="grid gap-3" aria-busy="true">
              <div className="flex items-center gap-2 text-[11.5px] text-[var(--ui-muted,#A0A0A8)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ui-accent,#5E6AD2)]" />
                <span>{loadingLabel}</span>
              </div>
              {[0, 1].map((grpIdx) => (
                <div key={`skel-grp-${grpIdx}`} className="grid gap-1.5">
                  <div className="h-2.5 w-16 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                  {[0, 1].map((rowIdx) => (
                    <div
                      key={`skel-row-${grpIdx}-${rowIdx}`}
                      className="flex items-center justify-between gap-3 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-3 py-2.5"
                      style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.55)" }}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-6 w-6 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                        <div className="grid gap-1">
                          <div className="h-3 w-36 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                          <div className="h-2.5 w-24 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                        </div>
                      </div>
                      <div className="h-4 w-10 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : status === "error" ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center border border-rose-500/40 bg-[var(--ui-canvas,#161618)] px-4 py-8 text-center"
              style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.65)" }}
            >
              <AlertCircle className="h-5 w-5 text-rose-500" aria-hidden="true" />
              <div className="mt-2.5 text-[13.5px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                {errorTitle}
              </div>
              <p className="mt-1 max-w-[360px] text-[12px] text-[var(--ui-muted,#A0A0A8)]">
                {errorSubtitle}
              </p>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 bg-[var(--ui-accent,#5E6AD2)] px-3.5 text-[12px] font-medium text-[var(--ui-accent-fg,#FFFFFF)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                  style={{
                    height: "var(--ui-btn-h, 34px)",
                    borderRadius: "var(--ui-radius-ctrl, 6px)"
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{retryLabel}</span>
                </button>
              ) : null}
            </div>
          ) : status === "empty" || visibleGroups.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center border border-dashed border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-4 py-8 text-center"
              style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.65)" }}
            >
              <SearchX className="h-5 w-5 text-[var(--ui-muted,#A0A0A8)]" aria-hidden="true" />
              <div className="mt-2.5 text-[13.5px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                {emptyTitle}
              </div>
              <p className="mt-1 max-w-[360px] text-balance text-[12px] text-[var(--ui-muted,#A0A0A8)]">
                {emptySubtitle}
              </p>
              {query || activeGroupId !== "all" || onRetry ? (
                <button
                  type="button"
                  onClick={query || activeGroupId !== "all" ? handleReset : onRetry}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-3 text-[12px] font-medium text-[var(--ui-ink,#ECECEE)] transition-colors hover:border-[var(--ui-accent,#5E6AD2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                  style={{
                    height: "var(--ui-btn-h, 34px)",
                    borderRadius: "var(--ui-radius-ctrl, 6px)"
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{resetLabel}</span>
                </button>
              ) : null}
            </div>
          ) : (
            <div className="grid" style={{ gap: "var(--ui-gap, 14px)" }}>
              {visibleGroups.map((grp) => (
                <div key={grp.id} className="grid gap-1">
                  <div className="px-2 text-[11px] font-medium text-[var(--ui-muted,#A0A0A8)]">
                    {grp.label}
                  </div>
                  <div className="grid gap-1">
                    {grp.entries.map(({ item, flatIndex }) => {
                      const active = flatIndex === safeHighlight;
                      return (
                        <button
                          key={item.id}
                          id={`${listboxId}-opt-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setHighlightedIndex(flatIndex)}
                          onClick={() => triggerItem(item)}
                          className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                          style={{
                            borderRadius: "calc(var(--ui-radius-card, 8px) * 0.55)",
                            borderColor: active
                              ? "var(--ui-border, #29292E)"
                              : "transparent",
                            backgroundColor: active
                              ? "var(--ui-elevated, #26262A)"
                              : "transparent"
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--ui-border,#29292E)]"
                              style={{
                                borderRadius: "calc(var(--ui-radius-card, 8px) * 0.45)",
                                backgroundColor: active
                                  ? "var(--ui-accent, #5E6AD2)"
                                  : "var(--ui-canvas, #161618)",
                                color: active
                                  ? "var(--ui-accent-fg, #FFFFFF)"
                                  : "var(--ui-muted, #A0A0A8)"
                              }}
                            >
                              <CommandIcon kind={item.icon} />
                            </span>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-[13px] font-medium text-[var(--ui-ink,#ECECEE)]">
                                  {item.label}
                                </span>
                                {item.badge ? (
                                  <span
                                    className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1.5 py-px text-[10px] text-[var(--ui-muted,#A0A0A8)]"
                                    style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                                  >
                                    {item.badge}
                                  </span>
                                ) : null}
                              </div>
                              {item.description ? (
                                <div className="truncate text-[11.5px] text-[var(--ui-muted,#A0A0A8)]">
                                  {item.description}
                                </div>
                              ) : null}
                            </div>
                          </div>

                          {item.shortcut && item.shortcut.length > 0 ? (
                            <span className="hidden shrink-0 items-center gap-1 @sm:flex">
                              {item.shortcut.map((keyCap) => (
                                <kbd
                                  key={`${item.id}-${keyCap}`}
                                  className="inline-flex min-w-[22px] items-center justify-center border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--ui-muted,#A0A0A8)]"
                                  style={{
                                    borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)"
                                  }}
                                >
                                  {keyCap}
                                </kbd>
                              ))}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Execution Feedback Toast Strip */}
        {lastExecuted && status === "ready" ? (
          <div
            aria-live="polite"
            className="flex items-center justify-between gap-2 border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] py-2 text-[12px]"
            style={{ paddingInline: "var(--ui-pad-card, 18px)" }}
          >
            <span className="flex min-w-0 items-center gap-2 text-[var(--ui-ink,#ECECEE)]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
              <span className="truncate">
                <span className="text-[var(--ui-muted,#A0A0A8)]">{executedPrefix}: </span>
                <strong className="font-medium">{lastExecuted.label}</strong>
                <span className="ml-1.5 text-[var(--ui-muted,#A0A0A8)]">
                  · {lastExecuted.group}
                </span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => setLastExecuted(null)}
              aria-label={footerHints.clear}
              className="shrink-0 cursor-pointer text-[var(--ui-muted,#A0A0A8)] hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {/* Raycast-style Keyboard Hint Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] py-2 text-[11px] text-[var(--ui-muted,#A0A0A8)]"
          style={{ paddingInline: "var(--ui-pad-card, 18px)" }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-medium text-[var(--ui-ink,#ECECEE)]">
              {workspaceLabel}
            </span>
            <span className="font-mono tabular-nums opacity-75">
              {status === "ready" ? `${filteredItems.length}/${items.length}` : "—"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd
                className="border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-1 font-mono text-[10px]"
                style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
              >
                ↑↓
              </kbd>
              <span>{footerHints.navigate}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd
                className="inline-flex items-center border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-1 py-0.5 font-mono text-[10px]"
                style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
              >
                <CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" />
              </kbd>
              <span>{footerHints.execute}</span>
            </span>
            <span className="hidden items-center gap-1 @sm:inline-flex">
              <kbd
                className="border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-1 font-mono text-[10px]"
                style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.35)" }}
              >
                ESC
              </kbd>
              <span>{footerHints.clear}</span>
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
