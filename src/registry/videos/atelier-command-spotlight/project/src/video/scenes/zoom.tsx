import { AtelierMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./workspace";

export function ZoomScene({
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
  const isStacked = isVertical || isSquare;
  const padX = Math.round(width * 0.065);
  const padY = Math.round(height * 0.065);

  const brandName = readSlot(slots, "brandName", isZh);
  const searchQuery = readSlot(slots, "searchQuery", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 19, stiffness: 185 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Screen Studio-style localized smooth zoom push-in + subtle cursor micro-lift
  const zoomScale = interpolate(localFrame, [0, 120], [0.96, 1.03], {
    easing: Easing.easeOutQuart
  });
  const radiusVal = Math.round(
    interpolate(localFrame, [8, 62], [10, 2], { easing: Easing.easeOutQuart })
  );
  const contrastRatio = interpolate(localFrame, [10, 74], [9.2, 12.4], {
    easing: Easing.easeOutQuart
  });
  const cursorLiftY = interpolate(localFrame, [24, 150], [12, -8], {
    easing: Easing.easeInOutCubic
  });

  const specRows = isZh
    ? [
        { k: "圆角几何", prev: "10px", next: `${radiusVal}px` },
        { k: "结构边线", prev: "柔边投影", next: "1px 建筑细线" },
        { k: "正文对比度", prev: "9.2:1", next: `AA ${contrastRatio.toFixed(1)}:1` },
        { k: "同步范围", prev: "单页局部", next: "全站 24 令牌" }
      ]
    : [
        { k: "Corner Radius", prev: "10px", next: `${radiusVal}px` },
        { k: "Structural Edge", prev: "Soft shadow", next: "1px Hairline" },
        { k: "Body Contrast", prev: "9.2:1", next: `AA ${contrastRatio.toFixed(1)}:1` },
        { k: "Sync Scope", prev: "Local view", next: "24 Global Tokens" }
      ];

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: isVertical ? 24 : 20,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top shot bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AtelierMark size={isVertical ? 34 : 28} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 24 : 20,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
          <span style={{ fontSize: isVertical ? 17 : 15, color: "var(--vid-muted)" }}>
            · {searchQuery}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: `${radiusVal}px`,
            border: "1px solid var(--vid-ok)",
            backgroundColor: "var(--vid-surface)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 13,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: "var(--vid-ok)"
          }}
        >
          <span>●</span>
          <span>AA {contrastRatio.toFixed(1)}:1 PASS</span>
        </div>
      </div>

      {/* Zoomed Focus Stage */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: isStacked ? "1fr" : "1.15fr 1fr",
          gap: isVertical ? 22 : 22,
          transform: `scale(${zoomScale})`,
          transformOrigin: "center center"
        }}
      >
        {/* Left/Top: Refreshed Token Card Preview */}
        <div
          style={{
            position: "relative",
            padding: isVertical ? "28px 24px" : "30px 30px",
            borderRadius: `${radiusVal}px`,
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 20 : 18,
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 15 : 13,
                  color: "var(--vid-accent-text)",
                  fontWeight: 700,
                  letterSpacing: "0.05em"
                }}
              >
                {isZh ? "已应用主题卡片特写" : "ACTIVE THEME CARD FOCUS"}
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--vid-font-display)",
                  fontSize: isVertical ? 42 : isSquare ? 36 : 44,
                  fontWeight: 700,
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                  color: "var(--vid-ink)"
                }}
              >
                {searchQuery}
              </h2>
            </div>

            <div
              style={{
                padding: "8px 14px",
                borderRadius: `${radiusVal}px`,
                backgroundColor: "var(--vid-accent)",
                color: "var(--vid-accent-fg)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 14,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums"
              }}
            >
              R: {radiusVal}px
            </div>
          </div>

          {/* Real Swatch Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { name: "Canvas", bg: "var(--vid-canvas)", label: "Base" },
              { name: "Surface", bg: "var(--vid-elevated)", label: "Card" },
              { name: "Accent", bg: "var(--vid-accent)", label: "CTA" },
              { name: "Verified", bg: "var(--vid-ok)", label: "AA+" }
            ].map((sw) => (
              <div
                key={sw.name}
                style={{
                  padding: "12px 12px",
                  borderRadius: `${radiusVal}px`,
                  border: "1px solid var(--vid-border)",
                  backgroundColor: "var(--vid-canvas)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10
                }}
              >
                <div
                  style={{
                    height: isVertical ? 44 : 48,
                    borderRadius: `${Math.max(2, radiusVal)}px`,
                    backgroundColor: sw.bg,
                    border: "1px solid var(--vid-border)"
                  }}
                />
                <div style={{ fontFamily: "var(--vid-font-mono)", fontSize: 12, color: "var(--vid-ink)", fontWeight: 700 }}>
                  {sw.name}
                </div>
                <div style={{ fontFamily: "var(--vid-font-mono)", fontSize: 11, color: "var(--vid-muted)" }}>
                  {sw.label}
                </div>
              </div>
            ))}
          </div>

          {/* Contrast Readout Footer + Micro-lifting Cursor */}
          <div
            style={{
              position: "relative",
              padding: "16px 18px",
              borderRadius: `${radiusVal}px`,
              border: "1px solid var(--vid-ok)",
              backgroundColor: "var(--vid-canvas)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "var(--vid-ok)", fontWeight: 800, fontSize: 18 }}>✓</span>
              <span style={{ fontSize: isVertical ? 18 : 15, color: "var(--vid-ink)", fontWeight: 600 }}>
                {isZh ? "全站双模对比度实时绿灯" : "Dual-Mode Contrast Verified"}
              </span>
            </div>
            <span
              style={{
                fontSize: isVertical ? 22 : 20,
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ok)"
              }}
            >
              {contrastRatio.toFixed(1)}:1
            </span>

            {/* Micro-lifting focus cursor beside contrast readout */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 30 30"
              fill="none"
              style={{
                position: "absolute",
                right: 112,
                bottom: -14,
                transform: `translateY(${cursorLiftY}px)`,
                filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.45))"
              }}
              aria-hidden="true"
            >
              <path
                d="M4 2L22 14L13.5 16L10 25L4 2Z"
                fill="var(--vid-ink)"
                stroke="var(--vid-canvas)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Right/Bottom: Live Token Diff Inspector */}
        <div
          style={{
            padding: isVertical ? "26px 24px" : "28px 26px",
            borderRadius: `${radiusVal}px`,
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
            boxSizing: "border-box"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 12,
              borderBottom: "1px solid var(--vid-border)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 15 : 13
            }}
          >
            <span style={{ color: "var(--vid-ink)", fontWeight: 700 }}>
              {isZh ? "实时令牌变更明细" : "TOKEN DIFF INSPECTOR"}
            </span>
            <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>4 / 4 OK</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, justifyContent: "space-between" }}>
            {specRows.map((row, idx) => {
              const rowP = spring({
                frame: localFrame,
                fps,
                delay: 12 + idx * 9,
                config: { damping: 20, stiffness: 190 }
              });
              return (
                <div
                  key={row.k}
                  style={{
                    flex: 1,
                    padding: "14px 16px",
                    borderRadius: `${radiusVal}px`,
                    border: "1px solid var(--vid-border)",
                    backgroundColor: "var(--vid-canvas)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    opacity: 0.45 + 0.55 * rowP,
                    boxSizing: "border-box"
                  }}
                >
                  <span style={{ fontSize: isVertical ? 18 : 15, fontWeight: 600, color: "var(--vid-ink)" }}>
                    {row.k}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 16 : 14,
                      fontVariantNumeric: "tabular-nums"
                    }}
                  >
                    <span style={{ color: "var(--vid-muted)", textDecoration: "line-through" }}>{row.prev}</span>
                    <span style={{ color: "var(--vid-muted)" }}>→</span>
                    <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>{row.next}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              paddingTop: 10,
              borderTop: "1px solid var(--vid-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 14 : 12,
              color: "var(--vid-muted)"
            }}
          >
            <span>{isZh ? "零页面刷新 · 即时生效" : "ZERO RELOAD · INSTANT APPLY"}</span>
            <span style={{ color: "var(--vid-accent-text)", fontWeight: 700 }}>CSS VARS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
