import { AnvilMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./typein";

export function InstallScene({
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

  const toolName = readSlot(slots, "toolName", isZh);
  const installCmd = readSlot(slots, "installCmd", isZh);
  const headline = readSlot(slots, "headline", isZh);
  const speedStat = readSlot(slots, "speedStat", isZh);
  const repoUrl = readSlot(slots, "repoUrl", isZh);

  const cardP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 180 } });
  const cmdP = spring({
    frame: localFrame,
    fps,
    delay: 10,
    config: { damping: 20, stiffness: 185 }
  });
  const ctaP = spring({
    frame: localFrame,
    fps,
    delay: 18,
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
          width: isVertical ? "100%" : isSquare ? 840 : 960,
          padding: isVertical ? "52px 36px" : "58px 64px",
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
        {/* Open Source Badge + Brand Lockup (renders first slot toolName clearly) */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <AnvilMark size={isVertical ? 48 : 44} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 44 : 44,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--vid-ink)"
            }}
          >
            {toolName}
          </span>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: "var(--vid-radius)",
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 17 : 14,
              fontWeight: 700,
              color: "var(--vid-ok)"
            }}
          >
            MIT
          </span>
        </div>

        <div
          style={{
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 30 : 28,
            fontWeight: 500,
            lineHeight: 1.3,
            color: "var(--vid-muted)"
          }}
        >
          {headline}
        </div>

        {/* One-line copyable install command capsule */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: isVertical ? "16px 24px" : "15px 26px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-canvas)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 21 : 20,
            color: "var(--vid-ink)",
            opacity: 0.4 + 0.6 * cmdP,
            transform: `translateY(${(1 - cmdP) * 10}px)`
          }}
        >
          <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>$</span>
          <span>{installCmd}</span>
        </div>

        {/* Docs URL CTA Button + Speed Stat */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            opacity: 0.4 + 0.6 * ctaP,
            transform: `translateY(${(1 - ctaP) * 10}px)`
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: isVertical ? "15px 30px" : "14px 28px",
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 21 : 18,
              fontWeight: 700
            }}
          >
            <span>{repoUrl}</span>
            <span aria-hidden="true">→</span>
          </div>

          <div
            style={{
              padding: isVertical ? "14px 22px" : "13px 20px",
              borderRadius: "var(--vid-radius)",
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 19 : 16,
              fontWeight: 600,
              color: "var(--vid-muted)"
            }}
          >
            {speedStat}
          </div>
        </div>
      </div>
    </div>
  );
}
