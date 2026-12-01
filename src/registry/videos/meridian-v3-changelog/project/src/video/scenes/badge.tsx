import { MeridianMark } from "../brand-mark";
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

export function BadgeScene({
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
  const padX = Math.round(width * 0.07);
  const padY = Math.round(height * 0.07);

  const brandName = readSlot(slots, "brandName", isZh);
  const versionTag = readSlot(slots, "versionTag", isZh);
  const releaseTitle = readSlot(slots, "releaseTitle", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 185 } });
  const pillP = spring({
    frame: localFrame,
    fps,
    delay: 6,
    config: { damping: 18, stiffness: 195 }
  });
  const titleP = spring({
    frame: localFrame,
    fps,
    delay: 14,
    config: { damping: 20, stiffness: 175 }
  });
  const ruleW = interpolate(localFrame, [20, 62], [0, 1], { easing: Easing.easeOutQuart });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const highlights = isZh
    ? ["多币种实时锁汇", "汇差一键平账", "审计流水自动归档"]
    : ["Live FX Rate Lock", "One-Click Diff Close", "Immutable Audit Ledger"];

  const titleSize = isVertical ? 68 : isSquare ? 64 : 84;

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
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top architectural masthead */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 18,
          borderBottom: "1px solid var(--vid-border)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MeridianMark size={isVertical ? 36 : 32} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 24 : 21,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 18 : 15,
            color: "var(--vid-muted)",
            letterSpacing: "0.06em"
          }}
        >
          <span>2026-12</span>
          <span style={{ opacity: 0.45 }}>·</span>
          <span>{isZh ? "发版快报" : "CHANGELOG"}</span>
        </div>
      </div>

      {/* Center version drop + title reveal */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 32 : 24,
          maxWidth: isVertical ? "100%" : isSquare ? 900 : 1280,
          margin: "0 auto"
        }}
      >
        {/* Springing version pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: isVertical ? "10px 20px" : "8px 16px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            transform: `translateY(${(1 - pillP) * -20}px) scale(${0.92 + 0.08 * pillP})`,
            opacity: 0.35 + 0.65 * pillP
          }}
        >
          <span
            style={{
              padding: "4px 10px",
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 20 : 16,
              fontWeight: 700,
              letterSpacing: "0.02em"
            }}
          >
            {versionTag}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: isVertical ? 20 : 16,
              fontWeight: 500,
              color: "var(--vid-ink)"
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: "var(--vid-ok)"
              }}
            />
            {isZh ? "正式全量发布" : "Generally Available"}
          </span>
        </div>

        {/* Masked single-string headline — zero Chinese mid-word gap */}
        <div style={{ overflow: "hidden", paddingBottom: 8 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: isZh ? "-0.02em" : "-0.035em",
              color: "var(--vid-ink)",
              transform: `translateY(${(1 - titleP) * 52}px)`,
              opacity: 0.3 + 0.7 * titleP
            }}
          >
            {releaseTitle}
          </h1>
        </div>

        {/* Crisp 1px expanding structural rule */}
        <div
          style={{
            width: `${Math.round(ruleW * (isVertical ? 360 : 480))}px`,
            height: 2,
            backgroundColor: "var(--vid-accent)",
            opacity: 0.85
          }}
        />

        {/* Three changelog capability chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: isVertical ? 14 : 16
          }}
        >
          {highlights.map((item, idx) => {
            const chipP = spring({
              frame: localFrame,
              fps,
              delay: 30 + idx * 9,
              config: { damping: 20, stiffness: 185 }
            });
            return (
              <div
                key={item}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: isVertical ? "12px 20px" : "10px 18px",
                  borderRadius: "var(--vid-radius)",
                  border: "1px solid var(--vid-border)",
                  backgroundColor: "var(--vid-surface)",
                  fontSize: isVertical ? 22 : 17,
                  fontWeight: 500,
                  color: "var(--vid-ink)",
                  opacity: chipP,
                  transform: `translateY(${(1 - chipP) * 14}px)`
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 16 : 13,
                    fontWeight: 700,
                    color: "var(--vid-accent-text)"
                  }}
                >
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom architectural footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 18,
          borderTop: "1px solid var(--vid-border)",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 17 : 14,
          color: "var(--vid-muted)"
        }}
      >
        <span>{isZh ? "企业财资与多币种清分内核" : "TREASURY & MULTI-CURRENCY LEDGER"}</span>
        <span>{isZh ? "42 币种原生对账" : "42 SETTLEMENT CURRENCIES"}</span>
      </div>
    </div>
  );
}
