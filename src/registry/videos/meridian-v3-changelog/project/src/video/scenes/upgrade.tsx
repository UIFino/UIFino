import { MeridianMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./badge";

export function UpgradeScene({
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
  const versionTag = readSlot(slots, "versionTag", isZh);
  const releaseTitle = readSlot(slots, "releaseTitle", isZh);
  const changelogUrl = readSlot(slots, "changelogUrl", isZh);

  const cardP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const titleP = spring({
    frame: localFrame,
    fps,
    delay: 8,
    config: { damping: 20, stiffness: 180 }
  });
  const ctaP = spring({
    frame: localFrame,
    fps,
    delay: 16,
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
          padding: isVertical ? "52px 36px" : "56px 64px",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 28 : 24,
          transform: `translateY(${(1 - cardP) * 20}px)`,
          boxSizing: "border-box"
        }}
      >
        {/* Brand lockup (renders first slot brandName clearly for slot override audit) */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <MeridianMark size={isVertical ? 48 : 44} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 44 : 42,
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
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 20 : 17,
              fontWeight: 700,
              color: "var(--vid-accent-fg)"
            }}
          >
            {versionTag}
          </span>
        </div>

        {/* Release title */}
        <div
          style={{
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 32 : 28,
            fontWeight: 500,
            lineHeight: 1.3,
            color: "var(--vid-muted)",
            opacity: 0.4 + 0.6 * titleP,
            transform: `translateY(${(1 - titleP) * 10}px)`
          }}
        >
          {releaseTitle}
        </div>

        {/* Monospace CLI / API upgrade snippet */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: isVertical ? "14px 22px" : "12px 22px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-canvas)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 20 : 17,
            color: "var(--vid-ink)",
            opacity: 0.4 + 0.6 * ctaP
          }}
        >
          <span style={{ color: "var(--vid-accent-text)", fontWeight: 700 }}>$</span>
          <span>meridian upgrade --target {versionTag}</span>
        </div>

        {/* High-contrast 4px architectural CTA button */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: isVertical ? "16px 32px" : "14px 30px",
            borderRadius: "var(--vid-radius)",
            backgroundColor: "var(--vid-accent)",
            color: "var(--vid-accent-fg)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 22 : 19,
            fontWeight: 700,
            letterSpacing: "0.01em",
            opacity: 0.4 + 0.6 * ctaP,
            transform: `translateY(${(1 - ctaP) * 10}px)`
          }}
        >
          <span>{changelogUrl}</span>
          <span aria-hidden="true">→</span>
        </div>

        <div
          style={{
            fontSize: isVertical ? 17 : 14,
            color: "var(--vid-muted)",
            fontFamily: "var(--vid-font-body)"
          }}
        >
          {isZh ? "现已面向全部企业财务工作区自动推送" : "Rolling out now across all Meridian workspaces"}
        </div>
      </div>
    </div>
  );
}
