"use client";

import {
  resolveStyleSpecimenUniverse,
  type ResolvedStylePlaygroundPhysics,
  type UiStyleSpec
} from "@/core/styles";
import { KitchenSinkDataOverlaysSection } from "./section-data-overlays";
import { KitchenSinkFeedbackBadgesSection } from "./section-feedback-badges";
import { KitchenSinkFormsNavSection } from "./section-forms-nav";
import { KitchenSinkFoundationSection } from "./section-foundation";
import { buildKitchenSinkChrome, tLoc } from "./style-chrome";

export interface StyleKitchenSinkWallProps {
  readonly style: UiStyleSpec;
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}

export function StyleKitchenSinkWall({ style, physics: p, isZh }: StyleKitchenSinkWallProps) {
  const { palette } = p;
  const universe = resolveStyleSpecimenUniverse(style);
  const chrome = buildKitchenSinkChrome(style, p, universe);

  const jumpAnchors = isZh
    ? [
        { id: "ks-typography", label: "色阶排印" },
        { id: "ks-buttons", label: "按钮" },
        { id: "ks-forms", label: "表单" },
        { id: "ks-navigation", label: "导航徽章" },
        { id: "ks-table", label: "数据表格" },
        { id: "ks-overlays", label: "弹窗日历" },
        { id: "ks-feedback", label: "告警状态" }
      ]
    : [
        { id: "ks-typography", label: "Tokens & Type" },
        { id: "ks-buttons", label: "Buttons" },
        { id: "ks-forms", label: "Forms" },
        { id: "ks-navigation", label: "Nav & Badges" },
        { id: "ks-table", label: "Table" },
        { id: "ks-overlays", label: "Overlays" },
        { id: "ks-feedback", label: "Feedback" }
      ];

  const sectionProps = { style, physics: p, universe, chrome, isZh };

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-col"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Ambient Aurora Backdrop for Frosted Glass */}
      {p.hasAmbientOrbs ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 -left-16 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: palette.accent }}
          />
          <div
            className="absolute right-0 bottom-20 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: p.mode === "dark" ? "#6366F1" : "#38BDF8" }}
          />
        </div>
      ) : null}

      {/* Retro Terminal Subtle Scanlines */}
      {p.hasScanlines ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(34,197,94,0.14) 0px, rgba(34,197,94,0.14) 1px, transparent 1px, transparent 3px)"
          }}
        />
      ) : null}

      {/* Single-Column Full-Width One-Page UI Kit Flow */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-1 flex-col"
        style={
          chrome.collapsedGrid
            ? {
                borderLeft: `1px solid ${palette.border}`,
                borderRight: `1px solid ${palette.border}`,
                backgroundColor: palette.surface
              }
            : undefined
        }
      >
        {/* Top Page Title & Clean Jump Strip */}
        <header
          className="grid gap-4 px-6 py-7 @3xl:px-10"
          style={{
            borderBottom: chrome.isBrutal
              ? `2px solid ${palette.border}`
              : `1px solid ${palette.border}`
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em]"
                style={
                  chrome.isBrutal
                    ? {
                        backgroundColor: palette.ink,
                        color: palette.canvas,
                        borderRadius: `${p.ctrlRadiusPx}px`
                      }
                    : chrome.pillSignal
                }
              >
                {universe.brandMark}
              </span>
              <h2
                className="m-0 text-[20px] leading-tight font-semibold @3xl:text-[23px]"
                style={{ fontFamily: p.fontDisplayCss, letterSpacing: p.letterSpacing }}
              >
                {tLoc(universe.wallSubtitle, isZh)}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
              <span className="px-2 py-1" style={chrome.pillNeutral}>
                {p.mode.toUpperCase()} · {p.cardRadiusPx}px
              </span>
              <span className="px-2 py-1 font-semibold" style={chrome.pillSignal}>
                {style.fonts.display}
              </span>
            </div>
          </div>

          <nav
            aria-label={isZh ? "组件分类快捷定位" : "Component sections"}
            className="flex flex-wrap items-center gap-2"
          >
            {jumpAnchors.map((anc) => (
              <a
                key={anc.id}
                href={`#${anc.id}`}
                className="inline-flex h-7 items-center px-2.5 text-xs font-medium transition-opacity hover:opacity-80"
                style={chrome.pillNeutral}
              >
                {anc.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Architectural Hatched Divider Band for Hairline Grid */}
        {chrome.collapsedGrid ? (
          <div
            aria-hidden="true"
            className="h-3 w-full border-b"
            style={{
              borderColor: palette.border,
              backgroundImage: `repeating-linear-gradient(-45deg, ${chrome.hatchColor} 0px, ${chrome.hatchColor} 1px, transparent 1px, transparent 7px)`
            }}
          />
        ) : null}

        {/* Open Single-Column Vertical Bands (Zero Side-by-Side Box Cramping) */}
        <div className="grid gap-12 px-6 py-9 @3xl:px-10 @3xl:py-11">
          <KitchenSinkFoundationSection {...sectionProps} />
          <KitchenSinkFormsNavSection {...sectionProps} />
          <KitchenSinkDataOverlaysSection {...sectionProps} />
          <KitchenSinkFeedbackBadgesSection {...sectionProps} />
        </div>
      </div>
    </div>
  );
}
