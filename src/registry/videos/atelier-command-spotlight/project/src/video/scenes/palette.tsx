import { AtelierMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./workspace";

interface PalettePresetRow {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly metaZh: string;
  readonly metaEn: string;
  readonly shortcut: string;
}

const PRESET_ROWS: readonly PalettePresetRow[] = [
  {
    id: "obsidian",
    labelZh: "曜黑猩红默认",
    labelEn: "Obsidian Crimson",
    metaZh: "10px 圆角 · 当前生效",
    metaEn: "10px radius · Active",
    shortcut: "⌘1"
  },
  {
    id: "hairline",
    labelZh: "建筑网格主题",
    labelEn: "Hairline Grid Theme",
    metaZh: "2px 锐角 · 1px 细线 · AA 12.4:1",
    metaEn: "2px sharp · 1px rule · AA 12.4:1",
    shortcut: "↵"
  },
  {
    id: "parchment",
    labelZh: "暖陶羊皮纸衬线",
    labelEn: "Warm Parchment Serif",
    metaZh: "8px 温润圆角 · 社论排印",
    metaEn: "8px soft · Editorial serif",
    shortcut: "⌘3"
  },
  {
    id: "mono",
    labelZh: "极简零圆角黑白",
    labelEn: "Monochrome Zero-Radius",
    metaZh: "0px 直角 · 瑞士网格",
    metaEn: "0px orthogonal · Swiss grid",
    shortcut: "⌘4"
  }
];

export function PaletteScene({
  localFrame,
  durationInFrames,
  fps,
  width,
  height,
  aspect,
  isZh,
  slots
}: SceneCommonProps) {
  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";
  const padX = Math.round(width * 0.065);
  const padY = Math.round(height * 0.065);

  const brandName = readSlot(slots, "brandName", isZh);
  const shortcutHint = readSlot(slots, "shortcutHint", isZh);
  const searchQuery = readSlot(slots, "searchQuery", isZh);

  const modalP = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 195 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Deterministic typing of searchQuery [16..96], focus moves to row #1 (hairline) at F108, applied at F158
  const typedLen = Math.floor(
    interpolate(localFrame, [16, 96], [0, searchQuery.length], { easing: Easing.linear })
  );
  const visibleQuery = searchQuery.slice(0, typedLen);
  const caretOpacity = Math.floor(localFrame / 15) % 2 === 0 ? 1 : 0.14;
  const activeIdx = localFrame >= 104 ? 1 : 0;
  const isApplied = localFrame >= 158;
  const applyFlash = localFrame >= 154 && localFrame <= 170 ? 0.96 : 1;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isVertical ? 28 : 22,
        opacity: (0.42 + 0.58 * modalP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top quiet indicator */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 17 : 14,
          color: "var(--vid-muted)"
        }}
      >
        <AtelierMark size={24} />
        <span style={{ color: "var(--vid-ink)", fontWeight: 700 }}>{brandName}</span>
        <span>·</span>
        <span>{isZh ? "全局指令面板已唤醒" : "COMMAND PALETTE ACTIVE"}</span>
      </div>

      {/* Centered Raycast-Inspired Command Palette Modal */}
      <div
        style={{
          width: isVertical ? "100%" : isSquare ? 880 : 1040,
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          overflow: "hidden",
          transform: `translateY(${(1 - modalP) * 20}px) scale(${(0.95 + 0.05 * modalP) * applyFlash})`,
          boxSizing: "border-box"
        }}
      >
        {/* Top 1px specular accent rule */}
        <div
          style={{
            height: 2,
            width: "100%",
            backgroundColor: isApplied ? "var(--vid-ok)" : "var(--vid-accent)"
          }}
        />

        {/* Search Input Row */}
        <div
          style={{
            padding: isVertical ? "24px 24px" : "22px 28px",
            borderBottom: "1px solid var(--vid-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 26 : 24,
              fontWeight: 600,
              color: "var(--vid-ink)"
            }}
          >
            <span style={{ color: "var(--vid-accent-text)" }}>⌕</span>
            <span>{visibleQuery}</span>
            {!isApplied ? (
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: isVertical ? 28 : 26,
                  backgroundColor: "var(--vid-accent)",
                  opacity: caretOpacity
                }}
              />
            ) : null}
          </div>

          <span
            style={{
              padding: "5px 12px",
              borderRadius: 6,
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 15 : 13,
              color: "var(--vid-muted)",
              flexShrink: 0
            }}
          >
            {shortcutHint}
          </span>
        </div>

        {/* Candidate List */}
        <div
          style={{
            padding: isVertical ? "16px 16px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 12 : 10
          }}
        >
          <div
            style={{
              padding: "4px 12px",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 14 : 12,
              color: "var(--vid-muted)",
              letterSpacing: "0.06em"
            }}
          >
            {isZh ? "主题令牌预设（4）" : "THEME TOKEN PRESETS (4)"}
          </div>

          {PRESET_ROWS.map((row, idx) => {
            const isSelected = idx === activeIdx;
            const isTargetRow = row.id === "hairline";
            return (
              <div
                key={row.id}
                style={{
                  padding: isVertical ? "20px 18px" : "16px 20px",
                  borderRadius: "var(--vid-radius)",
                  border: `1px solid ${
                    isSelected
                      ? isApplied
                        ? "var(--vid-ok)"
                        : "var(--vid-border)"
                      : "transparent"
                  }`,
                  borderLeft: isSelected
                    ? `3px solid ${isApplied ? "var(--vid-ok)" : "var(--vid-accent)"}`
                    : "3px solid transparent",
                  backgroundColor: isSelected ? "var(--vid-elevated)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  opacity: isSelected ? 1 : 0.56,
                  boxSizing: "border-box"
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: "var(--vid-font-display)",
                      fontSize: isVertical ? 23 : 20,
                      fontWeight: isSelected ? 700 : 500,
                      color: "var(--vid-ink)"
                    }}
                  >
                    {isTargetRow ? searchQuery : isZh ? row.labelZh : row.labelEn}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 15 : 13,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {isZh ? row.metaZh : row.metaEn}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  {isSelected ? (
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: "var(--vid-radius)",
                        backgroundColor: isApplied ? "var(--vid-canvas)" : "var(--vid-accent)",
                        border: isApplied ? "1px solid var(--vid-ok)" : "1px solid transparent",
                        color: isApplied ? "var(--vid-ok)" : "var(--vid-accent-fg)",
                        fontFamily: "var(--vid-font-mono)",
                        fontSize: isVertical ? 15 : 13,
                        fontWeight: 700
                      }}
                    >
                      {isApplied
                        ? isZh
                          ? "✓ 已切换 24 项令牌"
                          : "✓ 24 Tokens Applied"
                        : isZh
                          ? "↵ 应用主题"
                          : "↵ Apply Theme"}
                    </span>
                  ) : (
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 4,
                        border: "1px solid var(--vid-border)",
                        fontFamily: "var(--vid-font-mono)",
                        fontSize: 12,
                        color: "var(--vid-muted)"
                      }}
                    >
                      {row.shortcut}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer keyboard hints */}
        <div
          style={{
            padding: "14px 24px",
            borderTop: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-canvas)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 14 : 12,
            color: "var(--vid-muted)"
          }}
        >
          <span>{isZh ? "↑↓ 切换候选 · ↵ 立即全局生效" : "↑↓ Navigate · ↵ Apply globally"}</span>
          <span style={{ color: isApplied ? "var(--vid-ok)" : "var(--vid-muted)", fontWeight: 700 }}>
            {isApplied ? "SYNCED 12ms" : "LIVE PREVIEW"}
          </span>
        </div>
      </div>
    </div>
  );
}
