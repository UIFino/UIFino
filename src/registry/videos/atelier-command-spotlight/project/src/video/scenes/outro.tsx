import { AtelierMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./workspace";

export function OutroScene({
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
  const shortcutHint = readSlot(slots, "shortcutHint", isZh);
  const headline = readSlot(slots, "headline", isZh);
  const siteUrl = readSlot(slots, "siteUrl", isZh);

  const cardP = spring({ frame: localFrame, fps, config: { damping: 19, stiffness: 180 } });
  const ctaP = spring({
    frame: localFrame,
    fps,
    delay: 14,
    config: { damping: 20, stiffness: 185 }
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
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <AtelierMark size={isVertical ? 48 : 44} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 44 : 44,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: 6,
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 18 : 15,
              fontWeight: 700,
              color: "var(--vid-accent-text)"
            }}
          >
            {shortcutHint}
          </span>
        </div>

        <div
          style={{
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 32 : 28,
            fontWeight: 500,
            lineHeight: 1.32,
            color: "var(--vid-muted)"
          }}
        >
          {headline}
        </div>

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
            fontWeight: 700,
            opacity: 0.4 + 0.6 * ctaP,
            transform: `translateY(${(1 - ctaP) * 10}px)`
          }}
        >
          <span>{siteUrl}</span>
          <span aria-hidden="true">→</span>
        </div>

        <div style={{ fontSize: isVertical ? 16 : 14, color: "var(--vid-muted)" }}>
          {isZh ? "为现代设计系统团队打造的快捷键令牌引擎" : "Keyboard-first design token engine for product teams"}
        </div>
      </div>
    </div>
  );
}
