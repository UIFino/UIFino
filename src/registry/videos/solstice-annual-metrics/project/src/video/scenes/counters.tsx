import { SolsticeMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./eyebrow";

function formatAnimatedHero(raw: string, progress: number): string {
  const m = raw.match(/^([\d,.]+)(.*)$/);
  if (!m?.[1]) return raw;
  const cleanNum = Number.parseFloat(m[1].replace(/,/g, ""));
  if (!Number.isFinite(cleanNum)) return raw;
  const decimals = m[1].includes(".") ? m[1].split(".")[1]!.length : 0;
  const current = cleanNum * progress;
  const formatted = current.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  return `${formatted}${m[2] ?? ""}`;
}

export function CountersScene({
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
  const padY = Math.round(height * 0.068);

  const brandName = readSlot(slots, "brandName", isZh);
  const reportBadge = readSlot(slots, "reportBadge", isZh);
  const heroNumber = readSlot(slots, "heroNumber", isZh);
  const heroLabel = readSlot(slots, "heroLabel", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const countP1 = interpolate(localFrame, [8, 86], [0, 1], { easing: Easing.easeOutCubic });
  const countP2 = interpolate(localFrame, [18, 98], [0, 1], { easing: Easing.easeOutCubic });
  const countP3 = interpolate(localFrame, [28, 108], [0, 1], { easing: Easing.easeOutCubic });

  const carbonVal = Math.round(31200 * countP2).toLocaleString("en-US");
  const sitesVal = Math.round(164 * countP3);

  const cards = [
    {
      id: "hero",
      eyebrow: isZh ? "核心绿电里程碑" : "PRIMARY OUTPUT",
      value: formatAnimatedHero(heroNumber, countP1),
      label: heroLabel,
      delta: "+38.4% YoY",
      note: isZh ? "覆盖全网 14 个工业园区集群峰谷供电" : "Dispatched across 14 regional industrial clusters",
      quarters: [
        { q: "Q1", pct: 68 },
        { q: "Q2", pct: 84 },
        { q: "Q3", pct: 100 },
        { q: "Q4", pct: 76 }
      ],
      delay: 6
    },
    {
      id: "carbon",
      eyebrow: isZh ? "核证年度减碳" : "VERIFIED OFFSET",
      value: `${carbonVal} t`,
      label: isZh ? "二氧化碳当量减排" : "Tonnes CO₂ Avoided",
      delta: "+41.2% YoY",
      note: isZh ? "等效 142 万棵成年乔木全年固碳量" : "Equivalent to 1.42M mature trees over 12 months",
      quarters: [
        { q: "Q1", pct: 62 },
        { q: "Q2", pct: 80 },
        { q: "Q3", pct: 98 },
        { q: "Q4", pct: 78 }
      ],
      delay: 16
    },
    {
      id: "sites",
      eyebrow: isZh ? "储能微网规模" : "ACTIVE FOOTPRINT",
      value: isZh ? `${sitesVal} 座` : `${sitesVal} Sites`,
      label: isZh ? "联网工业储能园区" : "Connected Microgrids",
      delta: isZh ? "+46 新增" : "+46 Added",
      note: isZh ? "全年零计划外停电，平均响峰延迟 180ms" : "Zero unplanned outages · 180ms dispatch response",
      quarters: [
        { q: "Q1", pct: 72 },
        { q: "Q2", pct: 82 },
        { q: "Q3", pct: 92 },
        { q: "Q4", pct: 100 }
      ],
      delay: 26
    }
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
        gap: isVertical ? 24 : 22,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top editorial header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          paddingBottom: 16,
          borderBottom: "1px solid var(--vid-border)"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SolsticeMark size={26} />
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 17 : 14,
                color: "var(--vid-muted)"
              }}
            >
              {brandName} · {reportBadge}
            </span>
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 48 : isSquare ? 44 : 54,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "var(--vid-ink)"
            }}
          >
            {isZh ? "三项年度核心里程碑" : "Three 2026 operational milestones"}
          </h2>
        </div>

        {!isVertical ? (
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: 14,
              color: "var(--vid-ok)",
              fontWeight: 700
            }}
          >
            {isZh ? "第三方计量核证通过" : "AUDITED METER TELEMETRY"}
          </span>
        ) : null}
      </div>

      {/* Three Milestone Counter Cards */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : isSquare ? "1fr 1fr" : "repeat(3, 1fr)",
          gap: isVertical ? 20 : 22
        }}
      >
        {cards.map((card, idx) => {
          const p = spring({
            frame: localFrame,
            fps,
            delay: card.delay,
            config: { damping: 20, stiffness: 180 }
          });
          const spanFull = isSquare && idx === 0;
          return (
            <div
              key={card.id}
              style={{
                gridColumn: spanFull ? "1 / -1" : undefined,
                padding: isVertical ? "28px 26px" : isSquare ? "22px 24px" : "30px 28px",
                borderRadius: "var(--vid-radius)",
                border: `1px solid ${idx === 0 ? "var(--vid-accent)" : "var(--vid-border)"}`,
                backgroundColor: "var(--vid-surface)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: isSquare ? 12 : 18,
                opacity: 0.45 + 0.55 * p,
                transform: `translateY(${(1 - p) * 18}px)`,
                boxSizing: "border-box"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 16 : 13,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    color: idx === 0 ? "var(--vid-accent-text)" : "var(--vid-muted)"
                  }}
                >
                  {card.eyebrow}
                </span>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "var(--vid-radius)",
                    border: "1px solid var(--vid-ok)",
                    backgroundColor: "var(--vid-canvas)",
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 15 : 13,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    color: "var(--vid-ok)"
                  }}
                >
                  {card.delta}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    fontFamily: "var(--vid-font-display)",
                    fontSize: isVertical ? 68 : isSquare ? (spanFull ? 60 : 48) : 64,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: "-0.025em",
                    fontVariantNumeric: "tabular-nums",
                    color: "var(--vid-ink)"
                  }}
                >
                  {card.value}
                </div>
                <div
                  style={{
                    fontSize: isVertical ? 23 : 19,
                    fontWeight: 600,
                    color: "var(--vid-ink)"
                  }}
                >
                  {card.label}
                </div>
                <div style={{ fontSize: isVertical ? 17 : 14, color: "var(--vid-muted)", lineHeight: 1.45 }}>
                  {card.note}
                </div>
              </div>

              {/* 4-Quarter Mini Distribution Strip for Balanced Card Weight */}
              {!isSquare ? (
                <div
                  style={{
                    paddingTop: 14,
                    borderTop: "1px solid var(--vid-border)",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 10,
                    alignItems: "end"
                  }}
                >
                  {card.quarters.map((qItem) => (
                    <div key={qItem.q} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div
                        style={{
                          height: 44,
                          display: "flex",
                          alignItems: "flex-end",
                          backgroundColor: "var(--vid-elevated)",
                          borderRadius: 4,
                          overflow: "hidden"
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            height: `${Math.round(qItem.pct * countP1)}%`,
                            backgroundColor: idx === 0 ? "var(--vid-accent)" : "var(--vid-ok)"
                          }}
                        />
                      </div>
                      <span
                        style={{
                          textAlign: "center",
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: 12,
                          color: "var(--vid-muted)"
                        }}
                      >
                        {qItem.q}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
