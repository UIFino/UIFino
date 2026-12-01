import { MonolithMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./opening";

export function SignoffScene({
  localFrame,
  fps,
  width,
  height,
  aspect,
  isZh,
  slots
}: SceneCommonProps) {
  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";
  const padX = Math.round(width * 0.08);
  const padY = Math.round(height * 0.08);

  const brandName = readSlot(slots, "brandName", isZh);
  const lineTwo = readSlot(slots, "lineTwo", isZh);
  const siteUrl = readSlot(slots, "siteUrl", isZh);

  const frameP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 205 } });
  const ctaP = spring({
    frame: localFrame,
    fps,
    delay: 14,
    config: { damping: 20, stiffness: 200 }
  });

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.45 + 0.55 * frameP,
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          width: isVertical ? "100%" : isSquare ? 820 : 960,
          padding: isVertical ? "52px 36px" : "60px 64px",
          borderRadius: "var(--vid-radius)",
          border: "2px solid var(--vid-ink)",
          backgroundColor: "var(--vid-surface)",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: isVertical ? 28 : 24,
          transform: `translateY(${(1 - frameP) * 18}px)`,
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 18,
            borderBottom: "2px solid var(--vid-ink)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <MonolithMark size={isVertical ? 46 : 42} />
            <span
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 42 : 44,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--vid-ink)"
              }}
            >
              {brandName}
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 17 : 14,
              fontWeight: 700,
              color: "var(--vid-accent-text)"
            }}
          >
            ISSUE 14
          </span>
        </div>

        <div
          style={{
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 36 : 34,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            color: "var(--vid-ink)"
          }}
        >
          {lineTwo}
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            paddingTop: 12,
            opacity: 0.4 + 0.6 * ctaP,
            transform: `translateY(${(1 - ctaP) * 10}px)`
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: isVertical ? "16px 30px" : "15px 30px",
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 22 : 20,
              fontWeight: 800
            }}
          >
            <span>{siteUrl}</span>
            <span aria-hidden="true">→</span>
          </div>

          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 14,
              color: "var(--vid-muted)"
            }}
          >
            {isZh ? "全球独立书店与官网同步发售" : "PRINT & DIGITAL SUBSCRIPTIONS OPEN"}
          </span>
        </div>
      </div>
    </div>
  );
}
