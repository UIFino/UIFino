import { AtelierMark } from "../brand-mark";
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

export function WorkspaceScene({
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
  const padY = Math.round(height * 0.065);

  const brandName = readSlot(slots, "brandName", isZh);
  const shortcutHint = readSlot(slots, "shortcutHint", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 19, stiffness: 185 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Pixel-coupled exact coordinates for the top-right ⌘K trigger button inside the framed workbench
  const clickFrame = 112;
  const isTriggered = localFrame >= clickFrame;
  const windowInnerW = width - padX * 2 - 2;
  const chromeH = isVertical ? 82 : 66;
  const btnW = isVertical ? 168 : 158;
  const btnH = isVertical ? 42 : 36;

  const targetBtnX = windowInnerW - 24 - btnW / 2;
  const targetBtnY = chromeH / 2;
  const startCursorX = Math.round(windowInnerW * 0.36);
  const startCursorY = Math.round((height - padY * 2) * 0.62);

  const moveP = interpolate(localFrame, [26, clickFrame - 6], [0, 1], {
    easing: Easing.easeInOutCubic
  });
  const cursorX = interpolate(moveP, [0, 1], [startCursorX, targetBtnX]);
  const cursorY = interpolate(moveP, [0, 1], [startCursorY, targetBtnY]);
  const cursorOpacity = interpolate(localFrame, [16, 30], [0, 1]);
  const clickPressScale =
    localFrame >= clickFrame - 3 && localFrame <= clickFrame + 6 ? 0.88 : 1;
  const clickRipple = interpolate(localFrame, [clickFrame, clickFrame + 30], [0, 1]);

  const tokenCards = isZh
    ? [
        { title: "画布底色", token: "--surface-canvas", value: "#07080A", badge: "NEUTRAL" },
        { title: "架构细线", token: "--border-hairline", value: "1px solid", badge: "GRID" },
        { title: "组件圆角", token: "--radius-control", value: "10px", badge: "SOFT" }
      ]
    : [
        { title: "Canvas Base", token: "--surface-canvas", value: "#07080A", badge: "NEUTRAL" },
        { title: "Hairline Rule", token: "--border-hairline", value: "1px solid", badge: "GRID" },
        { title: "Control Radius", token: "--radius-control", value: "10px", badge: "SOFT" }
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
        gap: isVertical ? 22 : 18,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top concise caption */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 4px"
        }}
      >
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
          <span style={{ fontSize: isVertical ? 18 : 15, color: "var(--vid-muted)" }}>
            · {isZh ? "令牌设计工作台" : "Token Workbench"}
          </span>
        </div>

        <span
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 13,
            color: "var(--vid-muted)"
          }}
        >
          {isZh ? "当前预设：曜黑默认" : "PRESET: OBSIDIAN DEFAULT"}
        </span>
      </div>

      {/* Main Framed Workbench Window */}
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box"
        }}
      >
        {/* Fixed-height Window Top Chrome (pixel-exact cursor contract) */}
        <div
          style={{
            height: chromeH,
            flexShrink: 0,
            padding: "0 24px",
            borderBottom: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-elevated)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "var(--vid-ok)"
              }}
            />
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 17 : 14,
                fontWeight: 700,
                color: "var(--vid-ink)"
              }}
            >
              tokens.config.json
            </span>
            {!isVertical ? (
              <span style={{ fontSize: 13, color: "var(--vid-muted)" }}>
                · {isZh ? "24 项语义令牌已同步" : "24 semantic tokens synced"}
              </span>
            ) : null}
          </div>

          {/* Exact fixed-pixel ⌘K Trigger Button */}
          <div
            data-atelier-action="cmdk"
            style={{
              width: btnW,
              height: btnH,
              flexShrink: 0,
              borderRadius: "var(--vid-radius)",
              border: `1px solid ${isTriggered ? "var(--vid-accent)" : "var(--vid-border)"}`,
              backgroundColor: isTriggered ? "var(--vid-accent)" : "var(--vid-canvas)",
              color: isTriggered ? "var(--vid-accent-fg)" : "var(--vid-ink)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 14px",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13,
              fontWeight: 700,
              boxSizing: "border-box",
              transform: `scale(${clickPressScale})`
            }}
          >
            <span>{isZh ? "指令面板" : "Commands"}</span>
            <span
              style={{
                padding: "2px 7px",
                borderRadius: 4,
                border: `1px solid ${isTriggered ? "var(--vid-accent-fg)" : "var(--vid-border)"}`,
                fontSize: isVertical ? 14 : 12
              }}
            >
              {shortcutHint}
            </span>
          </div>
        </div>

        {/* Workbench Body */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            padding: isVertical ? "26px 22px" : isSquare ? "22px 22px" : "28px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 22 : 20,
            boxSizing: "border-box"
          }}
        >
          {/* 3 Token Spec Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
              gap: isVertical ? 16 : 18,
              flex: isVertical ? 1 : "0 0 auto"
            }}
          >
            {tokenCards.map((card, idx) => {
              const cardP = spring({
                frame: localFrame,
                fps,
                delay: 8 + idx * 8,
                config: { damping: 20, stiffness: 185 }
              });
              return (
                <div
                  key={card.token}
                  style={{
                    padding: isVertical ? "22px 20px" : "22px 22px",
                    borderRadius: "var(--vid-radius)",
                    border: "1px solid var(--vid-border)",
                    backgroundColor: "var(--vid-canvas)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                    opacity: 0.45 + 0.55 * cardP,
                    transform: `translateY(${(1 - cardP) * 12}px)`,
                    boxSizing: "border-box"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: isVertical ? 20 : 16, fontWeight: 700, color: "var(--vid-ink)" }}>
                      {card.title}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--vid-font-mono)",
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 4,
                        border: "1px solid var(--vid-border)",
                        color: "var(--vid-muted)"
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 26 : 24,
                      fontWeight: 700,
                      color: "var(--vid-accent-text)"
                    }}
                  >
                    {card.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 15 : 13,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {card.token}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lower Live Component Preview Rail */}
          <div
            style={{
              flex: 1,
              padding: isVertical ? "22px 20px" : "24px 26px",
              borderRadius: "var(--vid-radius)",
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              boxSizing: "border-box"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 15 : 13,
                  color: "var(--vid-muted)",
                  letterSpacing: "0.05em"
                }}
              >
                {isZh ? "组件令牌实时对照" : "LIVE TOKEN MATRIX"}
              </span>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 15 : 13,
                  color: "var(--vid-ok)",
                  fontWeight: 700
                }}
              >
                WCAG AA · 11.8:1
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isVertical ? "1fr 1fr" : "repeat(4, 1fr)",
                gap: 12
              }}
            >
              {[
                { name: "Button / Primary", stat: "10px · 44px" },
                { name: "Card / Hairline", stat: "1px · 12px" },
                { name: "Input / Focus", stat: "2px · AA+" },
                { name: "Badge / Mono", stat: "6px · 12px" }
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "var(--vid-radius)",
                    border: "1px solid var(--vid-border)",
                    backgroundColor: "var(--vid-surface)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6
                  }}
                >
                  <span style={{ fontSize: isVertical ? 16 : 14, fontWeight: 600, color: "var(--vid-ink)" }}>
                    {item.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 14 : 12,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {item.stat}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 10,
                borderTop: "1px solid var(--vid-border)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 15 : 13,
                color: "var(--vid-muted)"
              }}
            >
              <span>
                {isZh
                  ? `按 ${shortcutHint} 快速检索并应用新主题皮肤`
                  : `Press ${shortcutHint} to search and apply a new theme preset`}
              </span>
              <span style={{ color: isTriggered ? "var(--vid-accent-text)" : "var(--vid-muted)", fontWeight: 700 }}>
                {isTriggered ? (isZh ? "面板已唤醒" : "PALETTE OPEN") : "READY"}
              </span>
            </div>
          </div>
        </div>

        {/* Exact Pixel-Coupled Cursor Overlay */}
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            pointerEvents: "none",
            zIndex: 20,
            opacity: cursorOpacity
          }}
        >
          {clickRipple > 0 && clickRipple < 1 ? (
            <div
              style={{
                position: "absolute",
                left: -24,
                top: -24,
                width: 48,
                height: 48,
                borderRadius: 999,
                border: "2px solid var(--vid-accent)",
                transform: `scale(${0.45 + clickRipple * 1.35})`,
                opacity: 1 - clickRipple
              }}
            />
          ) : null}
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            style={{
              position: "absolute",
              left: -4,
              top: -2,
              transform: `scale(${clickPressScale})`,
              transformOrigin: "4px 2px",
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
    </div>
  );
}
