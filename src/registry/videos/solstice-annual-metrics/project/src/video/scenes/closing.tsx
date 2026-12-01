import { SolsticeMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./eyebrow";

export function ClosingScene({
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
  const reportBadge = readSlot(slots, "reportBadge", isZh);
  const heroNumber = readSlot(slots, "heroNumber", isZh);
  const reportUrl = readSlot(slots, "reportUrl", isZh);

  const cardP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const ctaP = spring({
    frame: localFrame,
    fps,
    delay: 14,
    config: { damping: 20, stiffness: 180 }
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
        opacity: 0.42 + 0.58 * cardP,
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          width: isVertical ? "100%" : isSquare ? 820 : 940,
          padding: isVertical ? "56px 36px" : "60px 64px",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 28 : 24,
          transform: `translateY(${(1 - cardP) * 18}px)`,
          boxSizing: "border-box"
        }}
      >
        <span
          style={{
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-canvas)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 17 : 14,
            fontWeight: 700,
            color: "var(--vid-accent-text)"
          }}
        >
          {reportBadge} · {heroNumber}
        </span>

        {/* Brand Lockup (renders first slot brandName clearly) */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <SolsticeMark size={isVertical ? 48 : 44} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 46 : 46,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
        </div>

        <p
          style={{
            margin: 0,
            maxWidth: 680,
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 30 : 26,
            lineHeight: 1.4,
            color: "var(--vid-muted)"
          }}
        >
          {isZh
            ? "感谢 164 座工业园区伙伴携手同行，共同构建更安静稳定的清洁电力网络。"
            : "Thank you to all 164 campus partners building a calmer, cleaner industrial grid together."}
        </p>

        {/* High-contrast report URL button */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: isVertical ? "16px 34px" : "15px 32px",
            borderRadius: "var(--vid-radius)",
            backgroundColor: "var(--vid-accent)",
            color: "var(--vid-accent-fg)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 22 : 19,
            fontWeight: 800,
            opacity: 0.4 + 0.6 * ctaP,
            transform: `translateY(${(1 - ctaP) * 10}px)`
          }}
        >
          <span>{reportUrl}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </div>
  );
}
