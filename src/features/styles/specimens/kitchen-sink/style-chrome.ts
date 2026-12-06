import type { CSSProperties } from "react";
import type { ResolvedStylePlaygroundPhysics, StyleSpecimenUniverse, UiStyleSpec } from "@/core/styles";

export interface KitchenSinkChrome {
  readonly collapsedGrid: boolean;
  readonly isBrutal: boolean;
  readonly isDark: boolean;
  readonly card: CSSProperties;
  readonly btnPrimary: CSSProperties;
  readonly btnSecondary: CSSProperties;
  readonly btnOutline: CSSProperties;
  readonly btnGhost: CSSProperties;
  readonly btnDanger: CSSProperties;
  readonly input: CSSProperties;
  readonly pillSignal: CSSProperties;
  readonly pillNeutral: CSSProperties;
  readonly pillSoft: CSSProperties;
  readonly hatchColor: string;
  readonly crosshairColor: string;
  readonly posterTints: readonly [string, string, string, string];
  readonly semantic: {
    readonly infoBg: string;
    readonly infoBorder: string;
    readonly infoText: string;
    readonly successBg: string;
    readonly successBorder: string;
    readonly successText: string;
    readonly warnBg: string;
    readonly warnBorder: string;
    readonly warnText: string;
    readonly dangerBg: string;
    readonly dangerBorder: string;
    readonly dangerText: string;
  };
}

export function buildKitchenSinkChrome(
  style: UiStyleSpec,
  p: ResolvedStylePlaygroundPhysics,
  universe: StyleSpecimenUniverse
): KitchenSinkChrome {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const isBrutal = style.surfaceEffect === "brutalist-offset";
  const isTactileLip = style.surfaceEffect === "tactile-lip";
  const collapsedGrid = p.isHairlineGrid && p.cardRadiusPx === 0;

  const card: CSSProperties = collapsedGrid
    ? {
        backgroundColor: p.surfaceAlphaBg
      }
    : {
        backgroundColor: p.surfaceAlphaBg,
        borderColor: palette.border,
        borderStyle: "solid",
        borderWidth: `${p.borderWidthPx}px`,
        borderRadius: `${p.cardRadiusPx}px`,
        boxShadow: p.cardShadow,
        backdropFilter: p.backdropFilter,
        WebkitBackdropFilter: p.backdropFilter
      };

  const btnPrimary: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderColor: isBrutal ? palette.border : p.actionBg,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const btnSecondary: CSSProperties = {
    backgroundColor: p.elevatedAlphaBg,
    color: palette.ink,
    borderColor: palette.border,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: isBrutal ? p.buttonShadow : isTactileLip ? `0 3px 0px ${palette.border}` : "none"
  };

  const btnOutline: CSSProperties = {
    backgroundColor: p.surfaceAlphaBg,
    color: palette.ink,
    borderColor: palette.border,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: isTactileLip ? `0 3px 0px ${palette.border}` : "none"
  };

  const btnGhost: CSSProperties = {
    backgroundColor: "transparent",
    color: palette.ink,
    borderColor: "transparent",
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const dangerSolid = isDark ? "#EF4444" : "#DC2626";
  const btnDanger: CSSProperties = {
    backgroundColor: dangerSolid,
    color: "#FFFFFF",
    borderColor: isBrutal ? palette.border : dangerSolid,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: isBrutal ? p.buttonShadow : isTactileLip ? `0 3px 0px ${palette.border}` : "none"
  };

  const input: CSSProperties = {
    backgroundColor: isBrutal ? p.surfaceAlphaBg : p.elevatedAlphaBg,
    color: palette.ink,
    borderColor: palette.border,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.inputInsetShadow
  };

  const pillSignal: CSSProperties = {
    backgroundColor: p.signalBg,
    color: p.signalFg,
    border: `${p.borderWidthPx}px solid ${isBrutal ? palette.border : p.accentBorder}`,
    borderRadius: `${p.badgeRadiusPx}px`
  };

  const pillNeutral: CSSProperties = {
    backgroundColor: p.elevatedAlphaBg,
    color: isBrutal ? palette.ink : palette.muted,
    border: `${p.borderWidthPx}px solid ${palette.border}`,
    borderRadius: `${p.badgeRadiusPx}px`
  };

  const pillSoft: CSSProperties = isBrutal
    ? {
        backgroundColor: isDark ? "#2D2A1F" : "#FEF3C7",
        color: palette.ink,
        border: `2px solid ${palette.border}`,
        borderRadius: `${p.badgeRadiusPx}px`
      }
    : {
        backgroundColor: p.accentSoft,
        color: p.accentText,
        border: `1px solid ${p.accentBorder}`,
        borderRadius: `${p.badgeRadiusPx}px`
      };

  const posterTints: readonly [string, string, string, string] = universe.posterTints ?? [
    "#FFD600",
    "#7DD3FC",
    "#D9F99D",
    "#DDD6FE"
  ];

  const semantic = isBrutal
    ? {
        infoBg: isDark ? "#1E3A5F" : "#DBEAFE",
        infoBorder: palette.border,
        infoText: isDark ? "#DBEAFE" : "#111111",
        successBg: isDark ? "#14532D" : "#DCFCE7",
        successBorder: palette.border,
        successText: isDark ? "#DCFCE7" : "#111111",
        warnBg: isDark ? "#713F12" : "#FEF08A",
        warnBorder: palette.border,
        warnText: isDark ? "#FEF08A" : "#111111",
        dangerBg: isDark ? "#7F1D1D" : "#FEE2E2",
        dangerBorder: palette.border,
        dangerText: isDark ? "#FEE2E2" : "#111111"
      }
    : isDark
      ? {
          infoBg: "rgba(56, 189, 248, 0.10)",
          infoBorder: "rgba(56, 189, 248, 0.30)",
          infoText: "#7DD3FC",
          successBg: "rgba(34, 197, 94, 0.10)",
          successBorder: "rgba(34, 197, 94, 0.30)",
          successText: "#86EFAC",
          warnBg: "rgba(245, 158, 11, 0.11)",
          warnBorder: "rgba(245, 158, 11, 0.34)",
          warnText: "#FCD34D",
          dangerBg: "rgba(239, 68, 68, 0.11)",
          dangerBorder: "rgba(239, 68, 68, 0.34)",
          dangerText: "#FCA5A5"
        }
      : {
          infoBg: "#EFF6FF",
          infoBorder: "#BFDBFE",
          infoText: "#1D4ED8",
          successBg: "#F0FDF4",
          successBorder: "#BBF7D0",
          successText: "#15803D",
          warnBg: "#FFFBEB",
          warnBorder: "#FDE68A",
          warnText: "#B45309",
          dangerBg: "#FEF2F2",
          dangerBorder: "#FECACA",
          dangerText: "#B91C1C"
        };

  return {
    collapsedGrid,
    isBrutal,
    isDark,
    card,
    btnPrimary,
    btnSecondary,
    btnOutline,
    btnGhost,
    btnDanger,
    input,
    pillSignal,
    pillNeutral,
    pillSoft,
    hatchColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(9, 9, 11, 0.06)",
    crosshairColor: isDark ? "#525866" : "#9CA3AF",
    posterTints,
    semantic
  };
}

export function tLoc(
  text: string | { readonly zh: string; readonly en: string },
  isZh: boolean
): string {
  if (typeof text === "string") return text;
  return isZh ? text.zh : text.en;
}
