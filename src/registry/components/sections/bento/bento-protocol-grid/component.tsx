"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  FileSpreadsheet,
  FileText,
  GitBranch,
  LayoutGrid,
  Mail,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Workflow
} from "lucide-react";

export type BentoActivityTone = "blue" | "rose" | "amber" | "ink" | "violet";
export type BentoActivityStatusKind = "duration" | "failed" | "processing" | "verified";
export type BentoGuardrailTone = "blue" | "emerald" | "indigo" | "neutral" | "violet";

export interface BentoAuditEntry {
  readonly id: string;
  readonly label: string;
  readonly statusKind: BentoActivityStatusKind;
  readonly statusText: string;
  readonly summary: string;
  readonly iconTone: BentoActivityTone;
}

export interface BentoAccessMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly initials: string;
  readonly avatarUrl?: string;
}

export interface BentoOrbitalCard {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
}

export interface BentoGuardrailPreset {
  readonly id: string;
  readonly label: string;
  readonly tone: BentoGuardrailTone;
  readonly guidelineTitle: string;
  readonly ruleBody: string;
  readonly integrations: readonly string[];
}

export interface BentoProtocolGridProps {
  readonly auditTitle: string;
  readonly auditDescription: string;
  readonly auditPanelTitle?: string;
  readonly auditEntries: readonly BentoAuditEntry[];
  readonly accessTitle: string;
  readonly accessDescription: string;
  readonly accessMembers: readonly BentoAccessMember[];
  readonly orchestrationTitle: string;
  readonly orchestrationDescription: string;
  readonly orbitalCards: readonly [BentoOrbitalCard, BentoOrbitalCard];
  readonly guardrailTitle: string;
  readonly guardrailDescription: string;
  readonly guardrails: readonly BentoGuardrailPreset[];
  readonly compact?: boolean;
  readonly onGuardrailChange?: (presetId: string) => void;
  readonly className?: string;
}

const ACTIVITY_ICON_STYLE: Record<BentoActivityTone, { readonly bg: string; readonly fg: string }> = {
  blue: { bg: "#2563EB", fg: "#FFFFFF" },
  rose: { bg: "#E11D48", fg: "#FFFFFF" },
  amber: { bg: "#EA580C", fg: "#FFFFFF" },
  ink: { bg: "#18181B", fg: "#FFFFFF" },
  violet: { bg: "#6366F1", fg: "#FFFFFF" }
};

const GUARDRAIL_TONE_STYLE: Record<
  BentoGuardrailTone,
  {
    readonly bg: string;
    readonly border: string;
    readonly fg: string;
    readonly badgeBg: string;
  }
> = {
  blue: {
    bg: "rgba(59, 130, 246, 0.14)",
    border: "rgba(59, 130, 246, 0.34)",
    fg: "#3B82F6",
    badgeBg: "rgba(59, 130, 246, 0.18)"
  },
  emerald: {
    bg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(16, 185, 129, 0.34)",
    fg: "#10B981",
    badgeBg: "rgba(16, 185, 129, 0.18)"
  },
  indigo: {
    bg: "rgba(99, 102, 241, 0.14)",
    border: "rgba(99, 102, 241, 0.34)",
    fg: "#6366F1",
    badgeBg: "rgba(99, 102, 241, 0.18)"
  },
  neutral: {
    bg: "var(--ui-elevated, #F4F4F5)",
    border: "var(--ui-border, #D4D4D8)",
    fg: "var(--ui-ink, #171717)",
    badgeBg: "var(--ui-elevated, #F4F4F5)"
  },
  violet: {
    bg: "rgba(168, 85, 247, 0.15)",
    border: "rgba(168, 85, 247, 0.36)",
    fg: "#A855F7",
    badgeBg: "rgba(168, 85, 247, 0.20)"
  }
};

const INTEGRATION_DOTS = ["#2563EB", "#EA580C", "#10B981"];

function KovaPixelEmblem({ size = 26 }: { readonly size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="6.2" height="6.2" rx="1" fill="currentColor" />
      <rect x="15.8" y="2" width="6.2" height="6.2" rx="1" fill="currentColor" />
      <rect x="8.9" y="8.9" width="6.2" height="6.2" rx="1" fill="currentColor" />
      <rect x="2" y="15.8" width="6.2" height="6.2" rx="1" fill="currentColor" />
      <rect x="15.8" y="15.8" width="6.2" height="6.2" rx="1" fill="currentColor" />
    </svg>
  );
}

function ActivityGlyph({ tone }: { readonly tone: BentoActivityTone }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  switch (tone) {
    case "blue":
      return <Mail className={cls} aria-hidden="true" />;
    case "rose":
      return <UserCheck className={cls} aria-hidden="true" />;
    case "amber":
      return <FileText className={cls} aria-hidden="true" />;
    case "ink":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

function GuardrailGlyph({ tone }: { readonly tone: BentoGuardrailTone }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  switch (tone) {
    case "blue":
      return <FileText className={cls} aria-hidden="true" />;
    case "emerald":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "indigo":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "neutral":
      return <Send className={cls} aria-hidden="true" />;
    default:
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
  }
}

function StripedEmptyTile({ compact = false }: { readonly compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={
        compact
          ? "h-8 w-8 border border-[var(--ui-border,#E5E5E5)]/80 bg-[var(--ui-surface,#FFFFFF)]"
          : "h-[48px] w-[48px] border border-[var(--ui-border,#E5E5E5)]/80 bg-[var(--ui-surface,#FFFFFF)] @[330px]:h-[56px] @[330px]:w-[56px] @[395px]:h-[66px] @[395px]:w-[66px] @[465px]:h-[76px] @[465px]:w-[76px]"
      }
      style={{
        borderRadius: compact
          ? "min(8px, calc(var(--ui-radius-card, 8px) * 0.9))"
          : "min(16px, calc(var(--ui-radius-card, 8px) * 1.5))",
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0px, transparent 5px, var(--ui-border, #E5E5E5) 5px, var(--ui-border, #E5E5E5) 6px)",
        opacity: 0.55
      }}
    />
  );
}

interface MemberAvatarTileProps {
  readonly member: BentoAccessMember;
  readonly active: boolean;
  readonly compact?: boolean;
  readonly onFocusMember?: () => void;
}

function MemberAvatarTile({
  member,
  active,
  compact = false,
  onFocusMember
}: MemberAvatarTileProps) {
  const [imgBroken, setImgBroken] = useState(false);
  const showImage = Boolean(member.avatarUrl) && !imgBroken;

  if (compact) {
    return (
      <div
        className="relative h-8 w-8 overflow-hidden border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)]"
        style={{ borderRadius: "min(8px, calc(var(--ui-radius-card, 8px) * 0.9))" }}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.avatarUrl}
            alt={member.name}
            onError={() => setImgBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-[9px] font-semibold text-[var(--ui-ink,#171717)]">
            {member.initials}
          </span>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onMouseEnter={onFocusMember}
      onFocus={onFocusMember}
      onClick={onFocusMember}
      aria-label={`${member.name} · ${member.role}`}
      className="group/tile relative h-[48px] w-[48px] cursor-pointer overflow-hidden border bg-[var(--ui-elevated,#F4F4F5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#171717)] motion-reduce:transition-none @[330px]:h-[56px] @[330px]:w-[56px] @[395px]:h-[66px] @[395px]:w-[66px] @[465px]:h-[76px] @[465px]:w-[76px]"
      style={{
        borderRadius: "min(16px, calc(var(--ui-radius-card, 8px) * 1.5))",
        borderColor: active ? "var(--ui-accent, #171717)" : "var(--ui-border, #E5E5E5)",
        boxShadow: active
          ? "0 10px 24px -8px rgba(0, 0, 0, 0.24)"
          : "0 6px 16px -10px rgba(0, 0, 0, 0.18)"
      }}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.avatarUrl}
          alt={member.name}
          onError={() => setImgBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-[15px] font-semibold text-[var(--ui-ink,#171717)]">
          {member.initials}
        </span>
      )}
    </button>
  );
}

export function BentoProtocolGrid({
  auditTitle,
  auditDescription,
  auditPanelTitle = "Recent Activity",
  auditEntries,
  accessTitle,
  accessDescription,
  accessMembers,
  orchestrationTitle,
  orchestrationDescription,
  orbitalCards,
  guardrailTitle,
  guardrailDescription,
  guardrails,
  compact = false,
  onGuardrailChange,
  className = ""
}: BentoProtocolGridProps) {
  const [selectedAuditId, setSelectedAuditId] = useState<string>(auditEntries[0]?.id ?? "");
  const [activeMemberIdx, setActiveMemberIdx] = useState<number>(0);
  const [activeGuardrailIdx, setActiveGuardrailIdx] = useState<number>(
    Math.min(4, Math.max(0, guardrails.length - 1))
  );
  const [guardrailPaused, setGuardrailPaused] = useState(false);

  useEffect(() => {
    if (compact || guardrailPaused || guardrails.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveGuardrailIdx((prev) => (prev + 1) % guardrails.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [compact, guardrailPaused, guardrails.length]);

  const activeGuardrail =
    guardrails[activeGuardrailIdx % Math.max(1, guardrails.length)] ?? guardrails[0];
  const activeMember = accessMembers[activeMemberIdx] ?? accessMembers[0];

  const outerBezelRadius = "min(20px, calc(var(--ui-radius-card, 8px) * 1.75))";
  const innerCardRadius = "min(14px, calc(var(--ui-radius-card, 8px) * 1.25))";

  if (compact) {
    const compactAudits = auditEntries.slice(0, 3);
    const compactMembers = accessMembers.slice(0, 4);
    const compactGuardrails = guardrails.slice(0, 3);

    return (
      <section
        className={`@container flex h-full w-full min-w-0 flex-col justify-center overflow-hidden bg-[var(--ui-canvas,#FFFFFF)] text-[var(--ui-ink,#171717)] antialiased ${className}`}
        style={{ padding: "10px" }}
      >
        <div className="grid h-full w-full grid-cols-2 border border-[var(--ui-border,#E5E5E5)]">
          {/* Mini Cell 1: Audit Double-Bezel */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-r border-[var(--ui-border,#E5E5E5)] p-2.5">
            <div className="truncate text-[10px] font-bold text-[var(--ui-ink,#171717)]">
              {auditTitle}
            </div>
            <div
              className="mt-1.5 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)] p-1"
              style={{ borderRadius: "min(10px, calc(var(--ui-radius-card, 8px) * 1.1))" }}
            >
              <div
                className="grid gap-1 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] p-1.5"
                style={{ borderRadius: "min(7px, calc(var(--ui-radius-card, 8px) * 0.85))" }}
              >
                {compactAudits.map((row) => (
                  <div key={row.id} className="flex items-center gap-1.5 text-[8px]">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
                      style={{ backgroundColor: ACTIVITY_ICON_STYLE[row.iconTone].bg }}
                    />
                    <span className="truncate font-medium text-[var(--ui-ink,#171717)]">
                      {row.label}
                    </span>
                    <span
                      className="ml-auto shrink-0 rounded-full px-1 py-px text-[7px] font-semibold"
                      style={{
                        backgroundColor:
                          row.statusKind === "failed"
                            ? "rgba(225, 29, 72, 0.14)"
                            : row.statusKind === "processing"
                              ? "rgba(234, 88, 12, 0.15)"
                              : "var(--ui-elevated, #F4F4F5)",
                        color:
                          row.statusKind === "failed"
                            ? "#E11D48"
                            : row.statusKind === "processing"
                              ? "#D97706"
                              : "var(--ui-muted, #737373)"
                      }}
                    >
                      {row.statusText}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mini Cell 2: Striped Avatar Matrix */}
          <div className="flex flex-col justify-between overflow-hidden border-b border-[var(--ui-border,#E5E5E5)] p-2.5">
            <div className="truncate text-[10px] font-bold text-[var(--ui-ink,#171717)]">
              {accessTitle}
            </div>
            <div className="mt-1 flex flex-col items-center gap-1">
              <div className="flex items-center gap-1">
                <StripedEmptyTile compact />
                {compactMembers[0] ? <MemberAvatarTile member={compactMembers[0]} active={false} compact /> : null}
                {compactMembers[1] ? <MemberAvatarTile member={compactMembers[1]} active={false} compact /> : null}
                <StripedEmptyTile compact />
              </div>
              <div className="flex items-center gap-1.5">
                {compactMembers[2] ? <MemberAvatarTile member={compactMembers[2]} active={false} compact /> : null}
                <div
                  className="flex h-8 w-8 items-center justify-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-[var(--ui-ink,#171717)] shadow-sm"
                  style={{ borderRadius: "min(8px, calc(var(--ui-radius-card, 8px) * 0.9))" }}
                >
                  <KovaPixelEmblem size={14} />
                </div>
                {compactMembers[3] ? <MemberAvatarTile member={compactMembers[3]} active={false} compact /> : null}
              </div>
            </div>
          </div>

          {/* Mini Cell 3: Orbital Rings + Tilted Card */}
          <div className="relative flex flex-col justify-between overflow-hidden border-r border-[var(--ui-border,#E5E5E5)] p-2.5">
            <div className="truncate text-[10px] font-bold text-[var(--ui-ink,#171717)]">
              {orchestrationTitle}
            </div>
            <div className="relative mt-1 flex h-[64px] items-center justify-center">
              <span className="h-[78px] w-[78px] rounded-full border border-[var(--ui-border,#E5E5E5)]/80" />
              <span className="absolute h-[52px] w-[52px] rounded-full border border-[var(--ui-border,#E5E5E5)]" />
              <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-[var(--ui-ink,#171717)] shadow-sm">
                <KovaPixelEmblem size={12} />
              </span>
              <div
                className="absolute right-1.5 top-3 flex items-center gap-1 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-2 py-1 text-[7.5px] font-semibold text-[var(--ui-ink,#171717)] shadow-md"
                style={{
                  borderRadius: "min(7px, calc(var(--ui-radius-card, 8px) * 0.85))",
                  transform: "rotate(-12deg)"
                }}
              >
                <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[var(--ui-muted,#737373)]" aria-hidden="true" />
                <span className="truncate max-w-[78px]">{orbitalCards[1].title}</span>
              </div>
            </div>
          </div>

          {/* Mini Cell 4: Guardrail Pastel Pills + Tray */}
          <div className="flex flex-col justify-between overflow-hidden p-2.5">
            <div className="truncate text-[10px] font-bold text-[var(--ui-ink,#171717)]">
              {guardrailTitle}
            </div>
            <div className="mt-1 flex flex-col items-center gap-1.5">
              <div className="flex flex-wrap justify-center gap-1">
                {compactGuardrails.map((g) => {
                  const st = GUARDRAIL_TONE_STYLE[g.tone];
                  return (
                    <span
                      key={g.id}
                      className="rounded-md border px-1.5 py-0.5 text-[7.5px] font-medium"
                      style={{
                        backgroundColor: st.bg,
                        borderColor: st.border,
                        color: st.fg
                      }}
                    >
                      {g.label}
                    </span>
                  );
                })}
              </div>
              <div
                className="w-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)] p-1"
                style={{ borderRadius: "min(9px, calc(var(--ui-radius-card, 8px) * 1.0))" }}
              >
                <div
                  className="truncate border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-2 py-1 text-[8px] font-semibold text-[var(--ui-ink,#171717)]"
                  style={{ borderRadius: "min(6px, calc(var(--ui-radius-card, 8px) * 0.75))" }}
                >
                  {activeGuardrail?.label ?? guardrailTitle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#FFFFFF)] text-[var(--ui-ink,#171717)] antialiased ${className}`}
      style={{
        paddingBlock: "var(--ui-pad-stage, 36px)",
        paddingInline: "var(--ui-pad-stage, 32px)"
      }}
    >
      <div className="mx-auto w-full max-w-[1160px] border-y border-[var(--ui-border,#E5E5E5)]">
        <div className="grid grid-cols-1 @2xl:grid-cols-2">
          {/* ================================================================
              CELL 1 (Top-Left): Audit Trail — Double-Bezel Activity Stream
             ================================================================ */}
          <article
            className="flex min-w-0 flex-col overflow-hidden border-b border-[var(--ui-border,#E5E5E5)] @2xl:border-r"
            style={{ padding: "calc(var(--ui-pad-card, 20px) * 1.45)" }}
          >
            <h3
              className="text-[18px] font-bold leading-[1.45] tracking-[-0.015em] text-[var(--ui-ink,#171717)]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {auditTitle}
            </h3>
            <p className="mt-1.5 max-w-[380px] text-[14px] leading-[1.6] text-[var(--ui-muted,#737373)]">
              {auditDescription}
            </p>

            {/* Double-Bezel Activity Visual Stage with Right & Bottom Dissolve */}
            <div className="relative mt-7 h-[296px] w-full overflow-hidden @md:h-[312px]">
              <div
                className="w-[118%] border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)] p-2.5"
                style={{
                  borderRadius: outerBezelRadius,
                  boxShadow: "var(--ui-highlight, none)"
                }}
              >
                <div
                  className="overflow-hidden border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)]"
                  style={{
                    borderRadius: innerCardRadius,
                    boxShadow: "var(--ui-shadow-card, 0 2px 8px rgba(0, 0, 0, 0.04))"
                  }}
                >
                  {/* Activity Card Header */}
                  <div className="flex items-center gap-2 border-b border-[var(--ui-border,#E5E5E5)]/80 px-4 py-3 text-[13px] font-semibold text-[var(--ui-ink,#171717)]">
                    <LayoutGrid
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ui-ink,#171717)] opacity-80"
                      aria-hidden="true"
                    />
                    <span>{auditPanelTitle}</span>
                  </div>

                  {/* 5 Crisp Semantic Audit Rows */}
                  <div className="divide-y divide-[var(--ui-border,#E5E5E5)]/60">
                    {auditEntries.map((entry) => {
                      const iconColors = ACTIVITY_ICON_STYLE[entry.iconTone];
                      const isSelected = entry.id === selectedAuditId;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => setSelectedAuditId(entry.id)}
                          className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--ui-elevated,#F4F4F5)]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent,#171717)]"
                          style={{
                            backgroundColor: isSelected
                              ? "var(--ui-elevated, #F4F4F5)"
                              : "transparent"
                          }}
                        >
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                            style={{
                              borderRadius: "min(8px, calc(var(--ui-radius-card, 8px) * 0.9))",
                              backgroundColor: iconColors.bg,
                              color: iconColors.fg
                            }}
                          >
                            <ActivityGlyph tone={entry.iconTone} />
                          </span>

                          <span className="w-[82px] shrink-0 text-[12px] font-medium leading-[1.25] text-[var(--ui-ink,#171717)]">
                            {entry.label}
                          </span>

                          {entry.statusKind === "duration" ? (
                            <span
                              className="inline-flex shrink-0 items-center gap-1 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-canvas,#FFFFFF)] px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums text-[var(--ui-muted,#737373)]"
                              style={{ borderRadius: "var(--ui-radius-badge, 6px)" }}
                            >
                              <Clock3 className="h-2.5 w-2.5 shrink-0 opacity-75" aria-hidden="true" />
                              <span>{entry.statusText}</span>
                            </span>
                          ) : entry.statusKind === "failed" ? (
                            <span
                              className="inline-flex shrink-0 items-center border border-rose-500/30 bg-rose-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.02em] text-rose-500"
                              style={{ borderRadius: "var(--ui-radius-badge, 6px)" }}
                            >
                              {entry.statusText}
                            </span>
                          ) : entry.statusKind === "processing" ? (
                            <span
                              className="inline-flex shrink-0 items-center border border-amber-500/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.02em] text-amber-500"
                              style={{ borderRadius: "var(--ui-radius-badge, 6px)" }}
                            >
                              {entry.statusText}
                            </span>
                          ) : (
                            <span
                              className="inline-flex shrink-0 items-center border border-emerald-500/30 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.02em] text-emerald-500"
                              style={{ borderRadius: "var(--ui-radius-badge, 6px)" }}
                            >
                              {entry.statusText}
                            </span>
                          )}

                          <span className="truncate text-[12px] text-[var(--ui-muted,#737373)]">
                            {entry.summary}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Seamless Right & Bottom Canvas Dissolve Veils */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-24"
                style={{
                  background:
                    "linear-gradient(to left, var(--ui-canvas, #FFFFFF) 12%, transparent 100%)"
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    "linear-gradient(to top, var(--ui-canvas, #FFFFFF) 18%, transparent 100%)"
                }}
              />
            </div>
          </article>

          {/* ================================================================
              CELL 2 (Top-Right): Role-Based Access — 4-5-4 Striped Avatar Grid
             ================================================================ */}
          <article
            className="flex min-w-0 flex-col overflow-hidden border-b border-[var(--ui-border,#E5E5E5)]"
            style={{ padding: "calc(var(--ui-pad-card, 20px) * 1.45)" }}
          >
            <h3
              className="text-[18px] font-bold leading-[1.45] tracking-[-0.015em] text-[var(--ui-ink,#171717)]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {accessTitle}
            </h3>
            <p className="mt-1.5 max-w-[380px] text-[14px] leading-[1.6] text-[var(--ui-muted,#737373)]">
              {accessDescription}
            </p>

            {/* 4-5-4 Staggered Square Tile Matrix with 45-deg Hatched Empties */}
            <div className="@container relative mt-7 flex h-[296px] w-full flex-col items-center justify-center overflow-hidden @md:h-[312px]">
              <div className="flex flex-col items-center gap-2 @[395px]:gap-2.5 @[465px]:gap-3">
                {/* Row 1: 4 tiles [empty, member 0, member 1, empty] */}
                <div className="flex items-center gap-2 @[395px]:gap-2.5 @[465px]:gap-3">
                  <StripedEmptyTile />
                  {accessMembers[0] ? (
                    <MemberAvatarTile
                      member={accessMembers[0]}
                      active={activeMemberIdx === 0}
                      onFocusMember={() => setActiveMemberIdx(0)}
                    />
                  ) : null}
                  {accessMembers[1] ? (
                    <MemberAvatarTile
                      member={accessMembers[1]}
                      active={activeMemberIdx === 1}
                      onFocusMember={() => setActiveMemberIdx(1)}
                    />
                  ) : null}
                  <StripedEmptyTile />
                </div>

                {/* Row 2: 5 tiles [empty, member 2, CENTER KOVA TILE, member 3, empty] */}
                <div className="flex items-center gap-2 @[395px]:gap-2.5 @[465px]:gap-3">
                  <StripedEmptyTile />
                  {accessMembers[2] ? (
                    <MemberAvatarTile
                      member={accessMembers[2]}
                      active={activeMemberIdx === 2}
                      onFocusMember={() => setActiveMemberIdx(2)}
                    />
                  ) : null}

                  <div
                    className="flex h-[48px] w-[48px] shrink-0 items-center justify-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-[var(--ui-ink,#171717)] @[330px]:h-[56px] @[330px]:w-[56px] @[395px]:h-[66px] @[395px]:w-[66px] @[465px]:h-[76px] @[465px]:w-[76px]"
                    style={{
                      borderRadius: "min(16px, calc(var(--ui-radius-card, 8px) * 1.5))",
                      boxShadow:
                        "0 12px 30px -10px rgba(0, 0, 0, 0.14), var(--ui-highlight, inset 0 1px 0 rgba(255,255,255,0.9))"
                    }}
                  >
                    <KovaPixelEmblem size={26} />
                  </div>

                  {accessMembers[3] ? (
                    <MemberAvatarTile
                      member={accessMembers[3]}
                      active={activeMemberIdx === 3}
                      onFocusMember={() => setActiveMemberIdx(3)}
                    />
                  ) : null}
                  <StripedEmptyTile />
                </div>

                {/* Row 3: 4 tiles [empty, member 4, member 5, empty] */}
                <div className="flex items-center gap-2 @[395px]:gap-2.5 @[465px]:gap-3">
                  <StripedEmptyTile />
                  {accessMembers[4] ? (
                    <MemberAvatarTile
                      member={accessMembers[4]}
                      active={activeMemberIdx === 4}
                      onFocusMember={() => setActiveMemberIdx(4)}
                    />
                  ) : null}
                  {accessMembers[5] ? (
                    <MemberAvatarTile
                      member={accessMembers[5]}
                      active={activeMemberIdx === 5}
                      onFocusMember={() => setActiveMemberIdx(5)}
                    />
                  ) : null}
                  <StripedEmptyTile />
                </div>
              </div>

              {/* Subtle Active Member Role Pill */}
              {activeMember ? (
                <div
                  aria-live="polite"
                  className="mt-4 inline-flex items-center gap-2 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-3 py-1 text-[11.5px] text-[var(--ui-muted,#737373)] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]"
                  style={{ borderRadius: "var(--ui-radius-badge, 999px)" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="font-semibold text-[var(--ui-ink,#171717)]">
                    {activeMember.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMember.role}</span>
                </div>
              ) : null}
            </div>
          </article>

          {/* ================================================================
              CELL 3 (Bottom-Left): Multi-Workflow Orchestration — Concentric Orbit + Tilted Cards
             ================================================================ */}
          <article
            className="group/orbit flex min-w-0 flex-col overflow-hidden border-b border-[var(--ui-border,#E5E5E5)] @2xl:border-b-0 @2xl:border-r"
            style={{ padding: "calc(var(--ui-pad-card, 20px) * 1.45)" }}
          >
            <h3
              className="text-[18px] font-bold leading-[1.45] tracking-[-0.015em] text-[var(--ui-ink,#171717)]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {orchestrationTitle}
            </h3>
            <p className="mt-1.5 max-w-[380px] text-[14px] leading-[1.6] text-[var(--ui-muted,#737373)]">
              {orchestrationDescription}
            </p>

            {/* Concentric Orbital Rings + Floating Badges + Dual 3D Tilted Workflow Cards */}
            <div className="relative mt-7 flex h-[296px] w-full items-center justify-center overflow-hidden @md:h-[312px]">
              {/* Radial Masked Concentric Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(circle at 46% 52%, black 38%, transparent 76%)",
                  maskImage:
                    "radial-gradient(circle at 46% 52%, black 38%, transparent 76%)"
                }}
              >
                <div className="relative -translate-x-4 flex items-center justify-center">
                  <div className="h-[360px] w-[360px] rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)]/25" />
                  <div className="absolute h-[284px] w-[284px] rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)]/35" />
                  <div className="absolute h-[212px] w-[212px] rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)]/45" />
                  <div className="absolute h-[144px] w-[144px] rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)]/55" />
                </div>
              </div>

              {/* Center Floating Disc */}
              <div
                className="relative -translate-x-5 flex h-[112px] w-[112px] items-center justify-center rounded-full border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-[var(--ui-ink,#171717)]"
                style={{
                  boxShadow:
                    "0 16px 38px -12px rgba(0, 0, 0, 0.14), var(--ui-highlight, inset 0 1px 0 rgba(255,255,255,0.9))"
                }}
              >
                <span className="opacity-70">
                  <KovaPixelEmblem size={30} />
                </span>
              </div>

              {/* Floating Tilted Tool Badges on Orbit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[34px] left-[22%] flex h-11 w-11 items-center justify-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-emerald-600 transition-transform duration-300 group-hover/orbit:-translate-y-1 motion-reduce:transition-none"
                style={{
                  borderRadius: "min(12px, calc(var(--ui-radius-card, 8px) * 1.2))",
                  transform: "rotate(-12deg)",
                  boxShadow: "0 10px 24px -8px rgba(0, 0, 0, 0.14)"
                }}
              >
                <FileSpreadsheet className="h-5 w-5" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[24%] top-[44px] flex h-9 w-9 items-center justify-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-blue-600 transition-transform duration-300 group-hover/orbit:translate-y-1 motion-reduce:transition-none"
                style={{
                  borderRadius: "min(10px, calc(var(--ui-radius-card, 8px) * 1.1))",
                  transform: "rotate(9deg)",
                  boxShadow: "0 8px 20px -8px rgba(0, 0, 0, 0.12)"
                }}
              >
                <GitBranch className="h-4 w-4" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[20%] top-[42px] flex h-9 w-9 items-center justify-center border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] text-amber-600 transition-transform duration-300 group-hover/orbit:-translate-y-1 motion-reduce:transition-none"
                style={{
                  borderRadius: "min(10px, calc(var(--ui-radius-card, 8px) * 1.1))",
                  transform: "rotate(-8deg)",
                  boxShadow: "0 8px 20px -8px rgba(0, 0, 0, 0.12)"
                }}
              >
                <Workflow className="h-4 w-4" />
              </div>

              {/* Dual Overlapping 3D-Tilted Floating Workflow Cards */}
              <div
                className="pointer-events-none absolute left-[43%] top-[34%] w-[184px] border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-4 py-3.5 transition-transform duration-300 group-hover/orbit:-translate-y-1 motion-reduce:transition-none @sm:w-[216px]"
                style={{
                  borderRadius: innerCardRadius,
                  transform: "perspective(900px) rotateZ(-17deg) rotateY(-10deg) rotateX(8deg)",
                  boxShadow:
                    "0 18px 36px -14px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.04)"
                }}
              >
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[var(--ui-ink,#171717)]">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ui-muted,#737373)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{orbitalCards[0].title}</span>
                </div>
                <p className="mt-1 truncate text-[11px] text-[var(--ui-muted,#737373)]">
                  {orbitalCards[0].subtitle}
                </p>
              </div>

              <div
                className="pointer-events-none absolute left-[46%] top-[51%] w-[188px] border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-4 py-3.5 transition-transform duration-300 group-hover/orbit:-translate-y-2 group-hover/orbit:translate-x-1 motion-reduce:transition-none @sm:w-[222px]"
                style={{
                  borderRadius: innerCardRadius,
                  transform: "perspective(900px) rotateZ(-17deg) rotateY(-10deg) rotateX(8deg)",
                  boxShadow:
                    "0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 10px -2px rgba(0, 0, 0, 0.06)"
                }}
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--ui-ink,#171717)]">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ui-ink,#171717)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{orbitalCards[1].title}</span>
                </div>
                <p className="mt-1 truncate text-[11px] text-[var(--ui-muted,#737373)]">
                  {orbitalCards[1].subtitle}
                </p>
              </div>
            </div>
          </article>

          {/* ================================================================
              CELL 4 (Bottom-Right): Guardrail Engine — Pastel Pills + Double-Bezel Card
             ================================================================ */}
          <article
            className="flex min-w-0 flex-col overflow-hidden"
            style={{ padding: "calc(var(--ui-pad-card, 20px) * 1.45)" }}
            onMouseEnter={() => setGuardrailPaused(true)}
            onMouseLeave={() => setGuardrailPaused(false)}
          >
            <h3
              className="text-[18px] font-bold leading-[1.45] tracking-[-0.015em] text-[var(--ui-ink,#171717)]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {guardrailTitle}
            </h3>
            <p className="mt-1.5 max-w-[380px] text-[14px] leading-[1.6] text-[var(--ui-muted,#737373)]">
              {guardrailDescription}
            </p>

            {/* Interactive Pastel Guardrail Pills + Double-Bezel Rule Card */}
            <div className="relative mt-6 flex h-[296px] w-full flex-col items-center overflow-hidden @md:h-[312px]">
              {/* 5 Pastel Micro-Icon Pills */}
              <div
                role="tablist"
                aria-label={guardrailTitle}
                className="flex max-w-[410px] flex-wrap items-center justify-center gap-2"
              >
                {guardrails.map((preset, idx) => {
                  const selected = idx === activeGuardrailIdx % Math.max(1, guardrails.length);
                  const st = GUARDRAIL_TONE_STYLE[preset.tone];
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveGuardrailIdx(idx);
                        onGuardrailChange?.(preset.id);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11.5px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#171717)] motion-reduce:transition-none"
                      style={{
                        borderRadius: "var(--ui-radius-badge, 8px)",
                        backgroundColor: st.bg,
                        borderColor: selected ? st.fg : st.border,
                        color: st.fg,
                        opacity: selected ? 1 : 0.72,
                        boxShadow: selected
                          ? "0 4px 12px -4px rgba(0, 0, 0, 0.14)"
                          : "none"
                      }}
                    >
                      <GuardrailGlyph tone={preset.tone} />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Double-Bezel Active Guardrail Preview Card */}
              {activeGuardrail ? (
                <div
                  className="mt-4 w-full max-w-[336px] border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-elevated,#F4F4F5)] p-2.5"
                  style={{
                    borderRadius: outerBezelRadius,
                    boxShadow: "var(--ui-highlight, none)"
                  }}
                >
                  <div
                    className="border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] p-4"
                    style={{
                      borderRadius: innerCardRadius,
                      boxShadow: "var(--ui-shadow-card, 0 2px 10px rgba(0, 0, 0, 0.04))"
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: GUARDRAIL_TONE_STYLE[activeGuardrail.tone].badgeBg,
                          color: GUARDRAIL_TONE_STYLE[activeGuardrail.tone].fg
                        }}
                      >
                        <GuardrailGlyph tone={activeGuardrail.tone} />
                      </span>
                      <span className="truncate text-[14.5px] font-bold tracking-[-0.01em] text-[var(--ui-ink,#171717)]">
                        {activeGuardrail.label}
                      </span>
                    </div>

                    <div className="mt-3 text-[12.5px] font-medium text-[var(--ui-ink,#171717)]">
                      {activeGuardrail.guidelineTitle}
                    </div>

                    <div
                      className="mt-2 border border-dashed border-[var(--ui-border,#D4D4D8)] bg-[var(--ui-canvas,#FAFAFA)]/70 px-3 py-2.5 text-[12px] leading-[1.5] text-[var(--ui-muted,#737373)]"
                      style={{ borderRadius: "min(10px, calc(var(--ui-radius-card, 8px) * 0.9))" }}
                    >
                      {activeGuardrail.ruleBody}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {activeGuardrail.integrations.map((tool, iIdx) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-1.5 border border-[var(--ui-border,#E5E5E5)] bg-[var(--ui-surface,#FFFFFF)] px-2 py-0.5 text-[11px] font-medium text-[var(--ui-ink,#171717)]"
                          style={{ borderRadius: "var(--ui-radius-badge, 6px)" }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: INTEGRATION_DOTS[iIdx % INTEGRATION_DOTS.length]
                            }}
                            aria-hidden="true"
                          />
                          <span>{tool}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Seamless Bottom Dissolve Veil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                style={{
                  background:
                    "linear-gradient(to top, var(--ui-canvas, #FFFFFF) 18%, transparent 100%)"
                }}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
