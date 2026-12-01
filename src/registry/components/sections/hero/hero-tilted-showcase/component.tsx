"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleDashed,
  CircleDot,
  Clock3,
  FolderKanban,
  Inbox,
  Layers,
  ListFilter,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  SquarePen
} from "lucide-react";

export type HeroBoardTone = "blue" | "emerald" | "amber" | "rose" | "violet" | "neutral";

export interface HeroBoardTask {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly tag: string;
  readonly tagTone: HeroBoardTone;
  readonly assigneeInitials: string;
  readonly assigneeTone: HeroBoardTone;
  readonly priority?: "high" | "medium" | "low";
}

export interface HeroBoardColumn {
  readonly id: string;
  readonly title: string;
  readonly count: number;
  readonly statusKind: "backlog" | "todo" | "progress" | "done";
  readonly tasks: readonly HeroBoardTask[];
}

export interface HeroShowcaseScene {
  readonly id: string;
  readonly label: string;
  readonly breadcrumb: string;
  readonly teamName: string;
  readonly tabs: readonly string[];
  readonly filterLabel: string;
  readonly hiddenTitle: string;
  readonly hiddenItems: readonly string[];
  readonly columns: readonly HeroBoardColumn[];
}

export interface HeroTiltedShowcaseProps {
  readonly headlinePrimary: string;
  readonly headlineSecondary: string;
  readonly subtitle: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
  readonly brandName: string;
  readonly inboxLabel?: string;
  readonly inboxCount?: number;
  readonly myIssuesLabel?: string;
  readonly workspaceSectionLabel?: string;
  readonly teamsSectionLabel?: string;
  readonly navItems?: readonly [string, string, string];
  readonly scenes: readonly HeroShowcaseScene[];
  readonly compact?: boolean;
  readonly onPrimaryAction?: () => void;
  readonly className?: string;
}

const MATRIX_3D_HERO =
  "matrix3d(0.80783, -0.262003, -0.527982, 0, 0.527982, 0.719846, 0.450618, 0, 0.262003, -0.642788, 0.719846, 0, 0, 0, 0, 1)";

const PRIMARY_BTN_SHADOW =
  "var(--ui-highlight, inset 0 1px 0 rgba(255,255,255,0.14)), -3px 2px 9px 0px rgba(0, 0, 0, 0.29), -13px 9px 16px 0px rgba(0, 0, 0, 0.25), -29px 19px 21px 0px rgba(0, 0, 0, 0.15), -52px 35px 25px 0px rgba(0, 0, 0, 0.04), -82px 54px 27px 0px rgba(0, 0, 0, 0.01)";

const TONE_DOT_COLORS: Record<HeroBoardTone, string> = {
  blue: "#3B82F6",
  emerald: "#10B981",
  amber: "#F59E0B",
  rose: "#F43F5E",
  violet: "#8B5CF6",
  neutral: "#71717A"
};

const TONE_AVATAR_BG: Record<HeroBoardTone, { readonly bg: string; readonly fg: string }> = {
  blue: { bg: "rgba(59, 130, 246, 0.16)", fg: "#2563EB" },
  emerald: { bg: "rgba(16, 185, 129, 0.16)", fg: "#059669" },
  amber: { bg: "rgba(245, 158, 11, 0.16)", fg: "#D97706" },
  rose: { bg: "rgba(244, 63, 94, 0.16)", fg: "#E11D48" },
  violet: { bg: "rgba(139, 92, 246, 0.16)", fg: "#7C3AED" },
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525B" }
};

function KovaBrandGlyph({ size = 14 }: { readonly size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="10.5" y="1.5" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="6" y="6" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="1.5" y="10.5" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="10.5" y="10.5" width="4" height="4" rx="0.8" fill="currentColor" />
    </svg>
  );
}

function StatusGlyph({ kind }: { readonly kind: HeroBoardColumn["statusKind"] }) {
  if (kind === "backlog") {
    return <CircleDashed className="h-3 w-3 shrink-0 text-[var(--ui-muted,#737373)]" aria-hidden="true" />;
  }
  if (kind === "progress") {
    return <CircleDot className="h-3 w-3 shrink-0 text-amber-500" aria-hidden="true" />;
  }
  if (kind === "done") {
    return <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />;
  }
  return <Circle className="h-3 w-3 shrink-0 text-[var(--ui-muted,#737373)]" aria-hidden="true" />;
}

interface WorkspacePlaneProps {
  readonly brandName: string;
  readonly scene: HeroShowcaseScene;
  readonly inboxLabel: string;
  readonly inboxCount: number;
  readonly myIssuesLabel: string;
  readonly workspaceSectionLabel: string;
  readonly teamsSectionLabel: string;
  readonly navItems: readonly [string, string, string];
}

function WorkspacePlane({
  brandName,
  scene,
  inboxLabel,
  inboxCount,
  myIssuesLabel,
  workspaceSectionLabel,
  teamsSectionLabel,
  navItems
}: WorkspacePlaneProps) {
  return (
    <div
      className="flex h-[540px] w-[1040px] select-none overflow-hidden border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-[var(--ui-ink,#0A0A0A)]"
      style={{
        borderRadius: "var(--ui-radius-card, 10px)",
        boxShadow:
          "0 24px 64px -20px rgba(0, 0, 0, 0.16), 0 4px 16px -4px rgba(0, 0, 0, 0.08)"
      }}
    >
      {/* Left Workspace Sidebar */}
      <aside className="flex w-[184px] shrink-0 flex-col border-r border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F6F6F7)] px-3 py-3 text-[11px]">
        <div className="flex items-center justify-between gap-2 pb-2.5">
          <div className="flex min-w-0 items-center gap-1.5 font-semibold text-[var(--ui-ink,#0A0A0A)]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[var(--ui-ink,#0A0A0A)] text-[var(--ui-canvas,#FFFFFF)]">
              <KovaBrandGlyph size={11} />
            </span>
            <span className="truncate">{brandName}</span>
            <ChevronDown className="h-3 w-3 shrink-0 opacity-50" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-1.5 text-[var(--ui-muted,#737373)]">
            <Search className="h-3 w-3" aria-hidden="true" />
            <SquarePen className="h-3 w-3" aria-hidden="true" />
          </div>
        </div>

        <div className="grid gap-0.5 text-[var(--ui-muted,#737373)]">
          <div className="flex items-center justify-between rounded-md bg-[var(--ui-surface,#FFFFFF)] px-2 py-1.5 font-medium text-[var(--ui-ink,#0A0A0A)] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <span className="flex items-center gap-2">
              <Inbox className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              <span>{inboxLabel}</span>
            </span>
            <span className="font-mono text-[10px] tabular-nums opacity-65">{inboxCount}</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Layers className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
            <span>{myIssuesLabel}</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="px-2 pb-1 text-[10px] font-medium text-[var(--ui-muted,#737373)] opacity-75">
            {workspaceSectionLabel}
          </div>
          <div className="grid gap-0.5 text-[var(--ui-muted,#737373)]">
            <div className="flex items-center gap-2 px-2 py-1">
              <FolderKanban className="h-3 w-3 opacity-65" aria-hidden="true" />
              <span>{navItems[0]}</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1">
              <Layers className="h-3 w-3 opacity-65" aria-hidden="true" />
              <span>{navItems[1]}</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1">
              <MoreHorizontal className="h-3 w-3 opacity-65" aria-hidden="true" />
              <span>{navItems[2]}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="px-2 pb-1 text-[10px] font-medium text-[var(--ui-muted,#737373)] opacity-75">
            {teamsSectionLabel}
          </div>
          <div className="grid gap-0.5 text-[var(--ui-muted,#737373)]">
            <div className="flex items-center gap-1.5 px-2 py-1 font-medium text-[var(--ui-ink,#0A0A0A)]">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-emerald-500/15 text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{scene.teamName}</span>
            </div>
            <div className="ml-4 grid gap-0.5 border-l border-[var(--ui-border,#E5E5E5)] pl-2.5">
              <div className="rounded px-1.5 py-1 font-medium text-[var(--ui-ink,#0A0A0A)]">
                {scene.tabs[0] ?? navItems[0]}
              </div>
              <div className="px-1.5 py-1">{navItems[0]}</div>
              <div className="px-1.5 py-1">{navItems[1]}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Board Area */}
      <div className="flex min-w-0 flex-1 flex-col bg-[var(--ui-surface,#FFFFFF)]">
        {/* Top Window Chrome Bar */}
        <div className="flex h-9 items-center justify-between border-b border-[var(--ui-border,#E5E5E5)] px-3.5 text-[11px]">
          <div className="flex items-center gap-2 text-[var(--ui-muted,#737373)]">
            <ChevronLeft className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <ChevronRight className="h-3.5 w-3.5 opacity-40" aria-hidden="true" />
            <Clock3 className="h-3 w-3 opacity-50" aria-hidden="true" />
            <div className="ml-1 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-medium text-[var(--ui-ink,#0A0A0A)]">{scene.teamName}</span>
            </div>
            <div className="ml-2 flex items-center gap-1">
              {scene.tabs.map((tab, idx) => (
                <span
                  key={tab}
                  className="border px-2 py-0.5 text-[10px]"
                  style={{
                    borderRadius: "calc(var(--ui-radius-card, 8px) * 0.5)",
                    borderColor:
                      idx === 0 ? "var(--ui-border, #E5E5E5)" : "transparent",
                    backgroundColor:
                      idx === 0 ? "var(--ui-elevated, #F6F6F7)" : "transparent",
                    color:
                      idx === 0
                        ? "var(--ui-ink, #0A0A0A)"
                        : "var(--ui-muted, #737373)"
                  }}
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[var(--ui-muted,#737373)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{scene.breadcrumb}</span>
          </div>
        </div>

        {/* Sub-Filter Toolbar */}
        <div className="flex h-8 items-center justify-between border-b border-[var(--ui-border,#E5E5E5)] px-3.5 text-[10.5px] text-[var(--ui-muted,#737373)]">
          <span className="inline-flex items-center gap-1.5">
            <ListFilter className="h-3 w-3" aria-hidden="true" />
            <span>{scene.filterLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F6F6F7)] px-2 py-0.5 rounded">
            <SlidersHorizontal className="h-2.5 w-2.5" aria-hidden="true" />
            <span>{scene.label}</span>
          </span>
        </div>

        {/* 4-Column Kanban Grid */}
        <div className="grid flex-1 grid-cols-12 gap-3 p-3.5">
          {scene.columns.slice(0, 3).map((col) => (
            <div
              key={col.id}
              className="col-span-3 flex flex-col gap-2 rounded-lg bg-[var(--ui-elevated,#F7F7F8)]/70 p-2"
            >
              <div className="flex items-center justify-between px-1 py-0.5 text-[11px]">
                <span className="flex items-center gap-1.5 font-semibold text-[var(--ui-ink,#0A0A0A)]">
                  <StatusGlyph kind={col.statusKind} />
                  <span className="truncate">{col.title}</span>
                  <span className="font-mono text-[10px] font-normal tabular-nums text-[var(--ui-muted,#737373)]">
                    {col.count}
                  </span>
                </span>
                <span className="flex items-center gap-1 text-[var(--ui-muted,#737373)] opacity-60">
                  <MoreHorizontal className="h-3 w-3" aria-hidden="true" />
                  <Plus className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>

              <div className="grid gap-2">
                {col.tasks.map((task) => {
                  const avatarPalette = TONE_AVATAR_BG[task.assigneeTone];
                  return (
                    <div
                      key={task.id}
                      className="border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                      style={{ borderRadius: "calc(var(--ui-radius-card, 8px) * 0.75)" }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9.5px] tabular-nums text-[var(--ui-muted,#737373)]">
                          {task.code}
                        </span>
                        <span
                          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold"
                          style={{
                            backgroundColor: avatarPalette.bg,
                            color: avatarPalette.fg
                          }}
                        >
                          {task.assigneeInitials}
                        </span>
                      </div>

                      <div className="mt-1 flex items-start gap-1.5">
                        <span className="mt-0.5 shrink-0">
                          <StatusGlyph kind={col.statusKind} />
                        </span>
                        <span className="line-clamp-2 text-[11px] font-medium leading-[1.35] text-[var(--ui-ink,#0A0A0A)]">
                          {task.title}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5">
                        <span
                          className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F6F6F7)] text-[8px] font-bold"
                          style={{ color: TONE_DOT_COLORS[task.tagTone] }}
                        >
                          !
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-1.5 py-px text-[9px] text-[var(--ui-muted,#737373)]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: TONE_DOT_COLORS[task.tagTone] }}
                          />
                          <span className="truncate">{task.tag}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* 4th Column: Hidden / Muted Status Rail fading right */}
          <div className="col-span-3 flex flex-col gap-2 px-1 py-1 text-[10.5px] text-[var(--ui-muted,#737373)]">
            <div className="font-medium opacity-75">{scene.hiddenTitle}</div>
            <div className="grid gap-2 pt-1">
              {scene.hiddenItems.map((hItem, idx) => (
                <div key={hItem} className="flex items-center gap-2 opacity-75">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        idx === 0 ? "#3B82F6" : idx === 1 ? "#A1A1AA" : "#D4D4D8"
                    }}
                  />
                  <span>{hItem}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroTiltedShowcase({
  headlinePrimary,
  headlineSecondary,
  subtitle,
  primaryCtaLabel,
  secondaryCtaLabel,
  brandName,
  inboxLabel = "Inbox",
  inboxCount = 30,
  myIssuesLabel = "My issues",
  workspaceSectionLabel = "Workspace",
  teamsSectionLabel = "Your teams",
  navItems = ["Projects", "Views", "More"],
  scenes,
  compact = false,
  onPrimaryAction,
  className = ""
}: HeroTiltedShowcaseProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [ctaConfirmed, setCtaConfirmed] = useState(false);

  const activeScene = scenes[sceneIdx % Math.max(1, scenes.length)] ?? scenes[0];
  if (!activeScene) return null;

  const backScene =
    scenes[(sceneIdx + 1) % Math.max(1, scenes.length)] ?? activeScene;

  const handlePrimaryClick = () => {
    setCtaConfirmed(true);
    onPrimaryAction?.();
    window.setTimeout(() => setCtaConfirmed(false), 1800);
  };

  const handleSecondaryClick = () => {
    if (scenes.length > 1) {
      setSceneIdx((prev) => (prev + 1) % scenes.length);
    }
  };

  if (compact) {
    return (
      <section
        className={`@container relative h-full min-h-[275px] w-full min-w-0 overflow-hidden bg-[var(--ui-canvas,#FFFFFF)] text-[var(--ui-ink,#0A0A0A)] antialiased ${className}`}
        style={{ padding: "20px 22px" }}
      >
        <div className="relative z-20 max-w-[76%]">
          <h2
            className="text-[19px] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ui-ink,#0A0A0A)]"
            style={{ fontFamily: "var(--ui-font-display, inherit)" }}
          >
            <span className="block truncate">{headlinePrimary}</span>
            <span className="block truncate">{headlineSecondary}</span>
          </h2>
          <p className="mt-1.5 line-clamp-1 text-[10.5px] leading-[1.4] text-[var(--ui-muted,#737373)]">
            {subtitle}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span
              className="inline-flex h-6 items-center bg-[var(--ui-accent,#141414)] px-2.5 text-[9.5px] font-semibold text-[var(--ui-accent-fg,#FFFFFF)]"
              style={{
                borderRadius: "var(--ui-radius-ctrl, 6px)",
                boxShadow:
                  "-2px 2px 6px rgba(0,0,0,0.26), -10px 7px 14px rgba(0,0,0,0.18), -20px 14px 18px rgba(0,0,0,0.08)"
              }}
            >
              {primaryCtaLabel}
            </span>
            <span className="text-[9.5px] font-semibold text-[var(--ui-ink,#0A0A0A)] opacity-80">
              {secondaryCtaLabel}
            </span>
          </div>
        </div>

        {/* Miniature 3D Tilted Dual-Plane Product Silhouette (Zero Top Flat Clip) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <div
            className="absolute left-[4px] top-[202px] origin-top-left"
            style={{ transform: "scale(0.48)" }}
          >
            <div
              className="opacity-70"
              style={{
                transform: MATRIX_3D_HERO,
                transformOrigin: "0 0",
                WebkitMaskImage:
                  "linear-gradient(to right, black 34%, transparent 88%), linear-gradient(to bottom, black 36%, transparent 90%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, black 34%, transparent 88%), linear-gradient(to bottom, black 36%, transparent 90%)",
                maskComposite: "intersect"
              }}
            >
              <WorkspacePlane
                brandName={brandName}
                scene={backScene}
                inboxLabel={inboxLabel}
                inboxCount={inboxCount}
                myIssuesLabel={myIssuesLabel}
                workspaceSectionLabel={workspaceSectionLabel}
                teamsSectionLabel={teamsSectionLabel}
                navItems={navItems}
              />
            </div>
          </div>

          <div
            className="absolute left-[34px] top-[168px] origin-top-left"
            style={{ transform: "scale(0.48)" }}
          >
            <div
              style={{
                transform: MATRIX_3D_HERO,
                transformOrigin: "0 0",
                WebkitMaskImage:
                  "linear-gradient(to right, black 58%, transparent 96%), linear-gradient(to bottom, black 54%, transparent 96%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, black 58%, transparent 96%), linear-gradient(to bottom, black 54%, transparent 96%)",
                maskComposite: "intersect"
              }}
            >
              <WorkspacePlane
                brandName={brandName}
                scene={activeScene}
                inboxLabel={inboxLabel}
                inboxCount={inboxCount}
                myIssuesLabel={myIssuesLabel}
                workspaceSectionLabel={workspaceSectionLabel}
                teamsSectionLabel={teamsSectionLabel}
                navItems={navItems}
              />
            </div>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{
              background: "linear-gradient(to top, var(--ui-canvas, #FFFFFF) 18%, transparent 100%)"
            }}
          />
          <div
            className="absolute inset-y-0 right-0 w-16"
            style={{
              background: "linear-gradient(to left, var(--ui-canvas, #FFFFFF) 14%, transparent 100%)"
            }}
          />
        </div>
      </section>
    );
  }

  return (
    <section
      className={`@container relative w-full min-w-0 overflow-hidden bg-[var(--ui-canvas,#FFFFFF)] text-[var(--ui-ink,#0A0A0A)] antialiased ${className}`}
      style={{
        paddingInline: "var(--ui-pad-stage, 32px)",
        paddingTop: "calc(var(--ui-pad-stage, 32px) * 1.55)",
        paddingBottom: "calc(var(--ui-pad-stage, 32px) * 0.25)"
      }}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Architectural Left-Aligned Editorial Hero Header */}
        <div className="relative z-20 max-w-[780px]">
          <h1
            className="text-[30px] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--ui-ink,#0A0A0A)] @md:text-[42px] @xl:text-[52px] @2xl:text-[60px] @2xl:leading-[1.0]"
            style={{ fontFamily: "var(--ui-font-display, inherit)" }}
          >
            <span className="block">{headlinePrimary}</span>
            <span className="block">{headlineSecondary}</span>
          </h1>

          <p className="mt-5 max-w-[540px] text-[15px] leading-[1.6] text-[var(--ui-muted,#737373)] @md:text-[17px]">
            {subtitle}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center"
            style={{ gap: "calc(var(--ui-gap, 16px) * 1.4)" }}
          >
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="inline-flex cursor-pointer items-center justify-center bg-[var(--ui-accent,#141414)] px-5 text-[13.5px] font-semibold text-[var(--ui-accent-fg,#FFFFFF)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--ui-accent,#141414)] motion-reduce:transition-none"
              style={{
                height: "var(--ui-btn-h, 40px)",
                borderRadius: "var(--ui-radius-ctrl, 6px)",
                boxShadow: PRIMARY_BTN_SHADOW
              }}
            >
              {ctaConfirmed ? (
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{primaryCtaLabel}</span>
                </span>
              ) : (
                primaryCtaLabel
              )}
            </button>

            <button
              type="button"
              onClick={handleSecondaryClick}
              aria-pressed={sceneIdx > 0}
              className="inline-flex cursor-pointer items-center gap-2 px-1 py-1.5 text-[13.5px] font-semibold text-[var(--ui-ink,#0A0A0A)] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--ui-accent,#141414)]"
            >
              <span>{secondaryCtaLabel}</span>
              {scenes.length > 1 ? (
                <span
                  className="inline-flex items-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-2 py-0.5 text-[11px] font-medium text-[var(--ui-muted,#737373)]"
                  style={{ borderRadius: "var(--ui-radius-badge, 999px)" }}
                >
                  {activeScene.label}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* 3D Isometric Dual-Layer Overlapping Product Showcase */}
        <div
          className="group relative -mt-12 h-[320px] w-full overflow-hidden @sm:-mt-20 @sm:h-[400px] @md:-mt-28 @md:h-[480px] @2xl:-mt-36 @2xl:h-[550px]"
          style={{ perspective: "1800px" }}
        >
          {/* Back Peeking Tilted Board (Lower-Left Depth Layer) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-20px] top-[196px] origin-top-left scale-[0.42] @sm:left-[-12px] @sm:top-[252px] @sm:scale-[0.56] @md:left-[6px] @md:top-[308px] @md:scale-[0.72] @2xl:left-[24px] @2xl:top-[366px] @2xl:scale-[0.98]"
          >
            <div
              className="opacity-75 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:translate-y-1 motion-reduce:transition-none"
              style={{
                transform: MATRIX_3D_HERO,
                transformOrigin: "0 0",
                WebkitMaskImage:
                  "linear-gradient(to right, black 22%, transparent 86%), linear-gradient(to bottom, black 25%, transparent 88%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, black 22%, transparent 86%), linear-gradient(to bottom, black 25%, transparent 88%)",
                maskComposite: "intersect"
              }}
            >
              <WorkspacePlane
                brandName={brandName}
                scene={backScene}
                inboxLabel={inboxLabel}
                inboxCount={inboxCount}
                myIssuesLabel={myIssuesLabel}
                workspaceSectionLabel={workspaceSectionLabel}
                teamsSectionLabel={teamsSectionLabel}
                navItems={navItems}
              />
            </div>
          </div>

          {/* Foreground Sharp Tilted Product Board (Hero Centerpiece) */}
          <div className="pointer-events-none absolute left-[10px] top-[148px] origin-top-left scale-[0.42] @sm:left-[22px] @sm:top-[194px] @sm:scale-[0.56] @md:left-[48px] @md:top-[244px] @md:scale-[0.72] @2xl:left-[72px] @2xl:top-[288px] @2xl:scale-[0.98]">
            <div
              className="transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:translate-x-1.5 motion-reduce:transition-none"
              style={{
                transform: MATRIX_3D_HERO,
                transformOrigin: "0 0",
                WebkitMaskImage:
                  "linear-gradient(to right, black 52%, transparent 98%), linear-gradient(to bottom, black 54%, transparent 98%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, black 52%, transparent 98%), linear-gradient(to bottom, black 54%, transparent 98%)",
                maskComposite: "intersect"
              }}
            >
              <WorkspacePlane
                brandName={brandName}
                scene={activeScene}
                inboxLabel={inboxLabel}
                inboxCount={inboxCount}
                myIssuesLabel={myIssuesLabel}
                workspaceSectionLabel={workspaceSectionLabel}
                teamsSectionLabel={teamsSectionLabel}
                navItems={navItems}
              />
            </div>
          </div>

          {/* Seamless Bottom Canvas Dissolve Veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 @md:h-48 @2xl:h-56"
            style={{
              background:
                "linear-gradient(to top, var(--ui-canvas, #FFFFFF) 14%, transparent 100%)"
            }}
          />

          {/* Seamless Right-Edge Canvas Dissolve Veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 @md:w-44"
            style={{
              background:
                "linear-gradient(to left, var(--ui-canvas, #FFFFFF) 12%, transparent 100%)"
            }}
          />
        </div>
      </div>
    </section>
  );
}
