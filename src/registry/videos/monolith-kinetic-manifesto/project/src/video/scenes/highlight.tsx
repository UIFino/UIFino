import { MonolithMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./opening";

export function HighlightScene({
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
  const padX = Math.round(width * 0.068);
  const padY = Math.round(height * 0.068);

  const brandName = readSlot(slots, "brandName", isZh);
  const focusWord = readSlot(slots, "focusWord", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 210 } });
  const barSweep = interpolate(localFrame, [16, 62], [0, 1], { easing: Easing.easeOutQuart });
  const metaP = spring({
    frame: localFrame,
    fps,
    delay: 24,
    config: { damping: 20, stiffness: 195 }
  });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 16, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const specs = isZh
    ? [
        { k: "网格体系", v: "12 栏非对称模数" },
        { k: "纸张规格", v: "130g 无酸特种纸" },
        { k: "印刷工艺", v: "双色专色平版印" }
      ]
    : [
        { k: "GRID SYSTEM", v: "12-Col Asymmetric" },
        { k: "PAPER STOCK", v: "130 GSM Uncoated" },
        { k: "PRINT SPEC", v: "2-Spot Offset Ink" }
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
        justifyContent: "space-between",
        opacity: (0.45 + 0.55 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top Swiss Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 16,
          borderBottom: "2px solid var(--vid-ink)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MonolithMark size={30} />
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 18 : 15,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
        </div>
        <span
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 14,
            fontWeight: 700,
            color: "var(--vid-accent-text)"
          }}
        >
          {isZh ? "核心主张" : "THESIS"}
        </span>
      </div>

      {/* Main Swiss Poster Highlight Spread */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical || isSquare ? "1fr" : "1.85fr 1fr",
          gap: isVertical ? 40 : 44,
          alignItems: "center"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: isVertical ? 22 : 20 }}>
          <div
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 54 : isSquare ? 48 : 66,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: isZh ? "-0.02em" : "-0.035em",
              color: "var(--vid-muted)"
            }}
          >
            {isZh ? "决定一座建筑生命力的，是" : "What makes a building endure is"}
          </div>

          {/* Sweeping Vermilion Highlight Block (solid --vid-accent + AA --vid-accent-fg) */}
          <div
            style={{
              position: "relative",
              display: "inline-block",
              padding: isVertical ? "14px 26px" : "14px 30px",
              overflow: "hidden"
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "var(--vid-accent)",
                transformOrigin: "left center",
                transform: `scaleX(${Math.max(0.12, barSweep)})`
              }}
            />
            <span
              style={{
                position: "relative",
                zIndex: 1,
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 82 : isSquare ? 78 : 112,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: isZh ? "-0.02em" : "-0.04em",
                color: "var(--vid-accent-fg)"
              }}
            >
              {focusWord}
            </span>
          </div>

          {/* Heavy 4px underline rule */}
          <div
            style={{
              width: `${Math.round(barSweep * 100)}%`,
              height: 4,
              backgroundColor: "var(--vid-ink)"
            }}
          />
        </div>

        {/* Right/Bottom Swiss Spec Column */}
        <div
          style={{
            borderTop: "2px solid var(--vid-ink)",
            borderBottom: "2px solid var(--vid-ink)",
            padding: "24px 0",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: 0.45 + 0.55 * metaP,
            transform: `translateY(${(1 - metaP) * 14}px)`
          }}
        >
          {specs.map((item) => (
            <div
              key={item.k}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                paddingBottom: 14,
                borderBottom: "1px solid var(--vid-border)"
              }}
            >
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 15 : 12,
                  color: "var(--vid-muted)",
                  letterSpacing: "0.06em"
                }}
              >
                {item.k}
              </span>
              <span
                style={{
                  fontFamily: "var(--vid-font-display)",
                  fontSize: isVertical ? 24 : 20,
                  fontWeight: 700,
                  color: "var(--vid-ink)"
                }}
              >
                {item.v}
              </span>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13,
              fontWeight: 700,
              color: "var(--vid-accent-text)"
            }}
          >
            <span>ISSN 2814-9042</span>
            <span>EDITION 2026</span>
          </div>
        </div>
      </div>

      {/* Bottom Swiss Rule */}
      <div
        style={{
          paddingTop: 16,
          borderTop: "1px solid var(--vid-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 16 : 13,
          color: "var(--vid-muted)"
        }}
      >
        <span>{isZh ? "瑞士国际主义排印基准" : "INTERNATIONAL TYPOGRAPHIC GRID"}</span>
        <span>02 / 04</span>
      </div>
    </div>
  );
}
