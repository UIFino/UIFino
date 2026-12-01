import { KestrelMark } from "../brand-mark";
import { readSlot, type VideoAspect } from "../config";
import { Easing, interpolate, spring } from "../motion";

export interface SceneCommonProps {
  readonly localFrame: number;
  readonly durationInFrames: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: VideoAspect;
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
}

function splitHeadlineTokens(text: string, isZh: boolean): readonly string[] {
  const clean = text.trim();
  if (!clean) return [];
  if (!isZh && clean.includes(" ")) {
    return clean.split(/\s+/);
  }
  // Group Chinese text cleanly into 2-4 char rhythmic chunks for crisp kinetic entrance
  if (clean.length <= 6) return [clean];
  const chunks: string[] = [];
  const midpoint = Math.ceil(clean.length / 2);
  chunks.push(clean.slice(0, midpoint), clean.slice(midpoint));
  return chunks;
}

export function HookScene({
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
  const hookQuestion = readSlot(slots, "hookQuestion", isZh);
  const tokens = splitHeadlineTokens(hookQuestion, isZh);

  const sceneFadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const badgeSpring = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 170 } });
  const ruleWidthPct = interpolate(localFrame, [10, 62], [0, 100], {
    easing: Easing.easeOutQuart
  });

  const frictionItems = isZh
    ? ["需求池失焦", "静默范围蔓延", "周五临时回滚"]
    : ["Unbounded triage", "Silent scope drift", "Friday rollbacks"];

  const headlineSize = isVertical ? 76 : isSquare ? 68 : 88;
  const subSize = isVertical ? 26 : isSquare ? 22 : 24;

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
        opacity: sceneFadeOut
      }}
    >
      {/* Top quiet meta bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: 0.35 + 0.65 * badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -14}px)`
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 16px",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            borderRadius: "var(--vid-radius)"
          }}
        >
          <KestrelMark size={24} />
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 20 : 17,
              fontWeight: 600,
              color: "var(--vid-ink)",
              letterSpacing: "0.02em"
            }}
          >
            {brandName}
          </span>
        </div>

        <span
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 18 : 16,
            color: "var(--vid-muted)",
            fontVariantNumeric: "tabular-nums"
          }}
        >
          {isZh ? "研发发版节拍" : "RELEASE CADENCE"}
        </span>
      </div>

      {/* Center hero tension question */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: isVertical ? "flex-start" : "center",
          textAlign: isVertical ? "left" : "center",
          gap: isVertical ? 36 : 30,
          maxWidth: isVertical ? "100%" : isSquare ? 900 : 1420,
          margin: "0 auto",
          width: "100%"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: isVertical ? "flex-start" : "center",
            columnGap: isZh ? 0 : 22,
            rowGap: 12
          }}
        >
          {tokens.map((token, idx) => {
            const p = spring({
              frame: localFrame,
              fps,
              delay: 14 + idx * 8,
              config: { damping: 18, stiffness: 175 }
            });
            const yOffset = (1 - p) * 34;
            return (
              <span
                key={`${token}-${idx}`}
                style={{
                  display: "inline-block",
                  fontFamily: "var(--vid-font-display)",
                  fontSize: headlineSize,
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: "var(--vid-ink)",
                  opacity: p,
                  transform: `translateY(${yOffset}px)`
                }}
              >
                {token}
              </span>
            );
          })}
        </div>

        {/* Hairline rule accent sweep */}
        <div
          style={{
            width: isVertical ? "100%" : 540,
            height: 1,
            backgroundColor: "var(--vid-border)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              width: `${ruleWidthPct}%`,
              height: "100%",
              backgroundColor: "var(--vid-accent)"
            }}
          />
        </div>

        {/* Friction diagnostic chips */}
        <div
          style={{
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            alignItems: isVertical ? "stretch" : "center",
            justifyContent: "center",
            gap: isVertical ? 14 : 18,
            width: isVertical ? "100%" : "auto"
          }}
        >
          {frictionItems.map((label, idx) => {
            const chipP = spring({
              frame: localFrame,
              fps,
              delay: 48 + idx * 10,
              config: { damping: 20, stiffness: 180 }
            });
            return (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: isVertical ? "16px 22px" : "12px 20px",
                  backgroundColor: "var(--vid-surface)",
                  border: "1px solid var(--vid-border)",
                  borderRadius: "var(--vid-radius)",
                  opacity: chipP,
                  transform: `translateY(${(1 - chipP) * 18}px)`
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: idx === 2 ? "var(--vid-warn)" : "var(--vid-muted)",
                    flexShrink: 0
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--vid-font-body)",
                    fontSize: subSize,
                    color: "var(--vid-muted)",
                    fontWeight: 500
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom progress cue */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 18 : 15,
          color: "var(--vid-muted)",
          opacity: interpolate(localFrame, [24, 52], [0, 0.9])
        }}
      >
        <span>{isZh ? "告别混乱排期" : "LEAVE AD-HOC SPRINTS BEHIND"}</span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>
          {isZh ? "研发交付系统" : "DELIVERY WORKSPACE"}
        </span>
      </div>
    </div>
  );
}
