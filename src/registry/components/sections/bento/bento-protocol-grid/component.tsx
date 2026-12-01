"use client";

import { useState } from "react";
import {
  Archive,
  Check,
  Command,
  GitBranch,
  GitPullRequest,
  ShieldCheck,
  SlidersHorizontal
} from "lucide-react";

export interface BentoReviewItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly owner: string;
  readonly ownerInitials: string;
  readonly statusLabel: string;
  readonly diffAdded: number;
  readonly diffRemoved: number;
  readonly note: string;
}

export interface BentoReviewStage {
  readonly id: string;
  readonly label: string;
  readonly items: readonly BentoReviewItem[];
}

export interface BentoGuardrailRule {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly defaultEnabled: boolean;
}

export interface BentoShortcutItem {
  readonly id: string;
  readonly keys: readonly string[];
  readonly label: string;
  readonly description: string;
}

export interface BentoDiffLine {
  readonly id: string;
  readonly kind: "context" | "add" | "remove";
  readonly content: string;
}

export interface BentoArchiveEntry {
  readonly id: string;
  readonly version: string;
  readonly title: string;
  readonly dateLabel: string;
  readonly countLabel: string;
}

export interface BentoProtocolGridProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly queueTitle: string;
  readonly queueDescription: string;
  readonly stages: readonly BentoReviewStage[];
  readonly guardrailsTitle: string;
  readonly guardrailsDescription: string;
  readonly guardrailsPassLabel?: string;
  readonly rules: readonly BentoGuardrailRule[];
  readonly shortcutsTitle: string;
  readonly shortcutsDescription: string;
  readonly shortcuts: readonly BentoShortcutItem[];
  readonly diffTitle: string;
  readonly diffDescription: string;
  readonly diffBranch: string;
  readonly diffSummary: string;
  readonly diffLines: readonly BentoDiffLine[];
  readonly archiveTitle: string;
  readonly archiveDescription: string;
  readonly archives: readonly BentoArchiveEntry[];
  readonly compact?: boolean;
  readonly onRuleToggle?: (ruleId: string, enabled: boolean) => void;
  readonly className?: string;
}

export function BentoProtocolGrid({
  eyebrow,
  title,
  subtitle,
  queueTitle,
  queueDescription,
  stages,
  guardrailsTitle,
  guardrailsDescription,
  guardrailsPassLabel = "Checks Active",
  rules,
  shortcutsTitle,
  shortcutsDescription,
  shortcuts,
  diffTitle,
  diffDescription,
  diffBranch,
  diffSummary,
  diffLines,
  archiveTitle,
  archiveDescription,
  archives,
  compact = false,
  onRuleToggle,
  className = ""
}: BentoProtocolGridProps) {
  const [activeStageId, setActiveStageId] = useState<string>(stages[0]?.id ?? "");
  const [selectedReviewId, setSelectedReviewId] = useState<string>(
    stages[0]?.items[0]?.id ?? ""
  );
  const [enabledRules, setEnabledRules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const rule of rules) {
      initial[rule.id] = rule.defaultEnabled;
    }
    return initial;
  });
  const [activeShortcutId, setActiveShortcutId] = useState<string>(shortcuts[0]?.id ?? "");

  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0] ?? null;
  const activeReview =
    activeStage?.items.find((it) => it.id === selectedReviewId) ??
    activeStage?.items[0] ??
    null;

  const enabledCount = rules.filter((r) => enabledRules[r.id]).length;
  const enabledRatio = rules.length > 0 ? Math.round((enabledCount / rules.length) * 100) : 0;

  const activeShortcut =
    shortcuts.find((s) => s.id === activeShortcutId) ?? shortcuts[0] ?? null;

  const handleToggleRule = (ruleId: string) => {
    setEnabledRules((prev) => {
      const nextVal = !prev[ruleId];
      onRuleToggle?.(ruleId, nextVal);
      return { ...prev, [ruleId]: nextVal };
    });
  };

  if (compact) {
    const compactReviews = (activeStage?.items ?? []).slice(0, 2);
    const compactRules = rules.slice(0, 2);

    return (
      <section
        className={`@container w-full min-w-0 bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] antialiased ${className}`}
        style={{ padding: "12px" }}
      >
        <div className="mx-auto grid w-full grid-cols-12 gap-2">
          <div
            className="col-span-7 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] p-2.5"
            style={{
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[10.5px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                {queueTitle}
              </span>
              <span
                className="shrink-0 bg-[var(--ui-accent,#5E6AD2)] px-1.5 py-0.5 text-[8.5px] font-semibold text-[var(--ui-accent-fg,#FFFFFF)]"
                style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
              >
                {activeStage?.label ?? ""}
              </span>
            </div>
            <div className="mt-2 grid gap-1.5">
              {compactReviews.map((item) => (
                <div
                  key={item.id}
                  className="flex min-w-0 items-center justify-between gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2 py-1 text-[9.5px]"
                  style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.55)" }}
                >
                  <span className="truncate font-medium text-[var(--ui-ink,#ECECEE)]">
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-[8.5px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                    +{item.diffAdded}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="col-span-5 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] p-2.5"
            style={{
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[10.5px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                {guardrailsTitle}
              </span>
              <span className="shrink-0 font-mono text-[9px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                {enabledCount}/{rules.length}
              </span>
            </div>
            <div className="mt-2 grid gap-1.5">
              {compactRules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex min-w-0 items-center justify-between gap-1 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2 py-1 text-[9px]"
                  style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.55)" }}
                >
                  <span className="truncate text-[var(--ui-muted,#A0A0A8)]">{rule.label}</span>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: enabledRules[rule.id]
                        ? "var(--ui-accent, #5E6AD2)"
                        : "var(--ui-border, #29292E)"
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            className="col-span-6 flex min-w-0 items-center justify-between gap-2 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2.5 py-2"
            style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
          >
            <span className="truncate text-[9.5px] font-medium text-[var(--ui-ink,#ECECEE)]">
              {shortcutsTitle}
            </span>
            <div className="flex shrink-0 items-center gap-1">
              {(activeShortcut?.keys ?? ["⌘", "K"]).map((k) => (
                <kbd
                  key={k}
                  className="border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-1.5 py-0.5 font-mono text-[8.5px] text-[var(--ui-ink,#ECECEE)]"
                  style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.4)" }}
                >
                  {k}
                </kbd>
              ))}
            </div>
          </div>

          <div
            className="col-span-6 flex min-w-0 items-center justify-between gap-2 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2.5 py-2"
            style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
          >
            <span className="truncate text-[9.5px] font-medium text-[var(--ui-ink,#ECECEE)]">
              {archiveTitle}
            </span>
            <span className="shrink-0 font-mono text-[9px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
              {archives[0]?.version ?? "v3.8"}
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] antialiased ${className}`}
      style={{ padding: "var(--ui-pad-stage, 32px)" }}
    >
      <div className="mx-auto w-full max-w-[1080px]">
        {/* Section Header */}
        <header className="mb-6 flex flex-col gap-2 @md:flex-row @md:items-end @md:justify-between">
          <div className="min-w-0 max-w-[560px]">
            {eyebrow ? (
              <div className="mb-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--ui-muted,#A0A0A8)]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ui-accent,#5E6AD2)]"
                  aria-hidden="true"
                />
                <span className="truncate">{eyebrow}</span>
              </div>
            ) : null}
            <h2
              className="text-[22px] font-semibold tracking-[-0.028em] leading-[1.18] text-balance text-[var(--ui-ink,#ECECEE)] @md:text-[28px]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-[380px] text-[13.5px] leading-[1.55] text-[var(--ui-muted,#A0A0A8)]">
              {subtitle}
            </p>
          ) : null}
        </header>

        {/* Asymmetric 5-Tile Bento Grid (12-col at @md+, single column on mobile) */}
        <div
          className="grid grid-cols-1 @md:grid-cols-12"
          style={{ gap: "var(--ui-gap, 16px)" }}
        >
          {/* Tile 1 (Large 7-col): Interactive Review Queue */}
          <article
            className="flex min-w-0 flex-col gap-4 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] @md:col-span-7"
            style={{
              padding: "var(--ui-pad-card, 20px)",
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <GitPullRequest
                    className="h-4 w-4 shrink-0 text-[var(--ui-accent,#5E6AD2)]"
                    aria-hidden="true"
                  />
                  <h3
                    className="truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--ui-ink,#ECECEE)]"
                    style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                  >
                    {queueTitle}
                  </h3>
                </div>

                {/* Interactive Stage Switcher */}
                <div
                  role="tablist"
                  aria-label={queueTitle}
                  className="inline-flex shrink-0 flex-wrap items-center gap-1 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] p-0.5"
                  style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                >
                  {stages.map((stage) => {
                    const selected = stage.id === activeStage?.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setActiveStageId(stage.id);
                          setSelectedReviewId(stage.items[0]?.id ?? "");
                        }}
                        className="cursor-pointer px-2.5 py-1 text-[11.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                        style={{
                          borderRadius: "var(--ui-radius-badge, 4px)",
                          backgroundColor: selected
                            ? "var(--ui-accent, #5E6AD2)"
                            : "transparent",
                          color: selected
                            ? "var(--ui-accent-fg, #FFFFFF)"
                            : "var(--ui-muted, #A0A0A8)"
                        }}
                      >
                        {stage.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-1.5 text-[13px] leading-[1.5] text-[var(--ui-muted,#A0A0A8)]">
                {queueDescription}
              </p>
            </div>

            {/* Embedded Product Queue List + Selected Detail Strip */}
            <div
              className="flex flex-1 flex-col justify-between overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)]"
              style={{
                borderRadius: "calc(var(--ui-radius-card, 8px) * 0.65)",
                boxShadow: "var(--ui-highlight, none)"
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-3.5 py-2 text-[11px] text-[var(--ui-muted,#A0A0A8)]">
                  <span className="font-medium text-[var(--ui-ink,#ECECEE)]">
                    {activeStage?.label ?? ""} · {(activeStage?.items ?? []).length}
                  </span>
                  <span className="font-mono tabular-nums">
                    <span className="text-emerald-500">
                      +
                      {(activeStage?.items ?? []).reduce(
                        (sum, it) => sum + it.diffAdded,
                        0
                      )}
                    </span>{" "}
                    <span className="text-rose-500">
                      -
                      {(activeStage?.items ?? []).reduce(
                        (sum, it) => sum + it.diffRemoved,
                        0
                      )}
                    </span>
                  </span>
                </div>

                <div className="divide-y divide-[var(--ui-border,#29292E)]">
                  {(activeStage?.items ?? []).map((item) => {
                    const isSelected = item.id === activeReview?.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedReviewId(item.id)}
                        className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                        style={{
                          backgroundColor: isSelected
                            ? "var(--ui-elevated, #26262A)"
                            : "transparent"
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] text-[10px] font-semibold text-[var(--ui-ink,#ECECEE)]"
                            style={{
                              borderRadius: "calc(var(--ui-radius-card, 8px) * 0.45)"
                            }}
                          >
                            {item.ownerInitials}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                                {item.code}
                              </span>
                              <span className="truncate text-[13px] font-medium text-[var(--ui-ink,#ECECEE)]">
                                {item.title}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="hidden font-mono text-[11px] tabular-nums @sm:inline">
                            <span className="text-emerald-500">+{item.diffAdded}</span>{" "}
                            <span className="text-rose-500">-{item.diffRemoved}</span>
                          </span>
                          <span
                            className="border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--ui-muted,#A0A0A8)]"
                            style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                          >
                            {item.statusLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeReview ? (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-3.5 py-2.5 text-[12px]">
                  <span className="min-w-0 flex-1 leading-[1.45] text-[var(--ui-muted,#A0A0A8)]">
                    <strong className="font-medium text-[var(--ui-ink,#ECECEE)]">
                      {activeReview.owner}
                    </strong>{" "}
                    · {activeReview.note}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--ui-accent,#5E6AD2)]">
                    {activeReview.code}
                  </span>
                </div>
              ) : null}
            </div>
          </article>

          {/* Tile 2 (Medium 5-col): Interactive Guardrail Rule Toggles */}
          <article
            className="flex min-w-0 flex-col justify-between overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] @md:col-span-5"
            style={{
              padding: "var(--ui-pad-card, 20px)",
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[var(--ui-accent,#5E6AD2)]"
                      aria-hidden="true"
                    />
                    <h3
                      className="truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--ui-ink,#ECECEE)]"
                      style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                    >
                      {guardrailsTitle}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[var(--ui-muted,#A0A0A8)]">
                    {guardrailsDescription}
                  </p>
                </div>

                <span
                  className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--ui-ink,#ECECEE)]"
                  style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                >
                  {enabledCount}/{rules.length}
                </span>
              </div>

              <div className="mt-4 grid gap-2">
                {rules.map((rule) => {
                  const isOn = Boolean(enabledRules[rule.id]);
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      role="switch"
                      aria-checked={isOn}
                      onClick={() => handleToggleRule(rule.id)}
                      className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-3 py-2 text-left transition-colors hover:bg-[var(--ui-elevated,#26262A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                      style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.6)" }}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-medium text-[var(--ui-ink,#ECECEE)]">
                          {rule.label}
                        </div>
                        <div className="truncate text-[11px] text-[var(--ui-muted,#A0A0A8)]">
                          {rule.detail}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 transition-colors"
                        style={{
                          borderRadius: "9999px",
                          backgroundColor: isOn
                            ? "var(--ui-accent, #5E6AD2)"
                            : "var(--ui-border, #29292E)"
                        }}
                      >
                        <span
                          className="block h-4 w-4 rounded-full transition-transform motion-reduce:transition-none"
                          style={{
                            backgroundColor: isOn
                              ? "var(--ui-accent-fg, #FFFFFF)"
                              : "var(--ui-surface, #1D1D20)",
                            transform: isOn ? "translateX(16px)" : "translateX(0px)"
                          }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Active Coverage Bar */}
            <div className="mt-4 pt-3 border-t border-[var(--ui-border,#29292E)]">
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="text-[var(--ui-muted,#A0A0A8)]">{guardrailsPassLabel}</span>
                <span className="font-mono font-semibold tabular-nums text-[var(--ui-ink,#ECECEE)]">
                  {enabledRatio}%
                </span>
              </div>
              <div
                className="mt-1.5 h-1.5 w-full overflow-hidden bg-[var(--ui-canvas,#161618)]"
                style={{ borderRadius: "9999px" }}
              >
                <div
                  className="h-full bg-[var(--ui-accent,#5E6AD2)] transition-all duration-200 motion-reduce:transition-none"
                  style={{ width: `${enabledRatio}%`, borderRadius: "9999px" }}
                />
              </div>
            </div>
          </article>

          {/* Tile 3 (4-col): Interactive Keyboard Workflow */}
          <article
            className="flex min-w-0 flex-col justify-between overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] @md:col-span-4"
            style={{
              padding: "var(--ui-pad-card, 20px)",
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <Command
                  className="h-4 w-4 shrink-0 text-[var(--ui-accent,#5E6AD2)]"
                  aria-hidden="true"
                />
                <h3
                  className="truncate text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ui-ink,#ECECEE)]"
                  style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                >
                  {shortcutsTitle}
                </h3>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--ui-muted,#A0A0A8)]">
                {shortcutsDescription}
              </p>

              <div className="mt-4 grid gap-2">
                {shortcuts.map((sc) => {
                  const selected = sc.id === activeShortcut?.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setActiveShortcutId(sc.id)}
                      className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#5E6AD2)]"
                      style={{
                        borderRadius: "calc(var(--ui-radius-card, 8px) * 0.6)",
                        borderColor: selected
                          ? "var(--ui-accent, #5E6AD2)"
                          : "var(--ui-border, #29292E)",
                        backgroundColor: selected
                          ? "var(--ui-elevated, #26262A)"
                          : "var(--ui-canvas, #161618)"
                      }}
                    >
                      <span className="truncate text-[12.5px] font-medium text-[var(--ui-ink,#ECECEE)]">
                        {sc.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-1">
                        {sc.keys.map((keyCap) => (
                          <kbd
                            key={`${sc.id}-${keyCap}`}
                            className="inline-flex min-w-[22px] items-center justify-center border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ui-ink,#ECECEE)]"
                            style={{
                              borderRadius: "calc(var(--ui-radius-card, 8px) * 0.4)",
                              boxShadow: "var(--ui-highlight, none)"
                            }}
                          >
                            {keyCap}
                          </kbd>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeShortcut ? (
              <div className="mt-3.5 border-t border-[var(--ui-border,#29292E)] pt-2.5 text-[11.5px] text-[var(--ui-muted,#A0A0A8)]">
                {activeShortcut.description}
              </div>
            ) : null}
          </article>

          {/* Tile 4 (4-col): Visual Token & Spec Diff */}
          <article
            className="flex min-w-0 flex-col justify-between overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] @md:col-span-4"
            style={{
              padding: "var(--ui-pad-card, 20px)",
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="h-4 w-4 shrink-0 text-[var(--ui-accent,#5E6AD2)]"
                  aria-hidden="true"
                />
                <h3
                  className="truncate text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ui-ink,#ECECEE)]"
                  style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                >
                  {diffTitle}
                </h3>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--ui-muted,#A0A0A8)]">
                {diffDescription}
              </p>

              <div
                className="mt-4 overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] font-mono text-[11px]"
                style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.65)" }}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] px-3 py-1.5 text-[10.5px]">
                  <span className="flex min-w-0 items-center gap-1.5 text-[var(--ui-ink,#ECECEE)]">
                    <GitBranch className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
                    <span className="truncate">{diffBranch}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                    {diffSummary}
                  </span>
                </div>
                <div className="divide-y divide-[var(--ui-border,#29292E)]/50">
                  {diffLines.map((line) => (
                    <div
                      key={line.id}
                      className="flex min-w-0 items-center gap-2 px-3 py-1.5"
                      style={{
                        backgroundColor:
                          line.kind === "add"
                            ? "rgba(16, 185, 129, 0.10)"
                            : line.kind === "remove"
                              ? "rgba(244, 63, 94, 0.10)"
                              : "transparent"
                      }}
                    >
                      <span
                        className="w-3 shrink-0 font-semibold select-none"
                        style={{
                          color:
                            line.kind === "add"
                              ? "#10B981"
                              : line.kind === "remove"
                                ? "#F43F5E"
                                : "var(--ui-muted, #A0A0A8)"
                        }}
                      >
                        {line.kind === "add" ? "+" : line.kind === "remove" ? "-" : " "}
                      </span>
                      <span className="truncate text-[var(--ui-ink,#ECECEE)]">
                        {line.content}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Tile 5 (4-col): Automated Release Archive */}
          <article
            className="flex min-w-0 flex-col justify-between overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] @md:col-span-4"
            style={{
              padding: "var(--ui-pad-card, 20px)",
              borderRadius: "var(--ui-radius-card, 8px)",
              boxShadow: "var(--ui-shadow-card, none)"
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <Archive
                  className="h-4 w-4 shrink-0 text-[var(--ui-accent,#5E6AD2)]"
                  aria-hidden="true"
                />
                <h3
                  className="truncate text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ui-ink,#ECECEE)]"
                  style={{ fontFamily: "var(--ui-font-display, inherit)" }}
                >
                  {archiveTitle}
                </h3>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--ui-muted,#A0A0A8)]">
                {archiveDescription}
              </p>

              <div className="mt-4 grid gap-2">
                {archives.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="flex min-w-0 items-center justify-between gap-2.5 border border-[var(--ui-border,#29292E)] px-3 py-2"
                    style={{
                      borderRadius: "calc(var(--ui-radius-card, 8px) * 0.6)",
                      backgroundColor:
                        idx === 0
                          ? "var(--ui-elevated, #26262A)"
                          : "var(--ui-canvas, #161618)"
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor:
                            idx === 0
                              ? "var(--ui-accent, #5E6AD2)"
                              : "var(--ui-surface, #1D1D20)",
                          color:
                            idx === 0
                              ? "var(--ui-accent-fg, #FFFFFF)"
                              : "var(--ui-muted, #A0A0A8)"
                        }}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[var(--ui-ink,#ECECEE)]">
                            {entry.version}
                          </span>
                          <span className="truncate text-[12px] text-[var(--ui-muted,#A0A0A8)]">
                            {entry.title}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 text-right font-mono text-[10.5px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                      <div>{entry.countLabel}</div>
                      <div className="opacity-70">{entry.dateLabel}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
