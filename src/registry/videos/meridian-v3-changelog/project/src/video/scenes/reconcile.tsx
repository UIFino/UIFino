import { MeridianMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./badge";

interface LedgerEntry {
  readonly ref: string;
  readonly pair: string;
  readonly entityZh: string;
  readonly entityEn: string;
  readonly amount: string;
  readonly hasDiff: boolean;
}

const LEDGER_ENTRIES: readonly LedgerEntry[] = [
  {
    ref: "BNK-8821",
    pair: "USD → EUR",
    entityZh: "法兰克福结算户",
    entityEn: "Frankfurt Treasury",
    amount: "$142,800.00",
    hasDiff: false
  },
  {
    ref: "BNK-8822",
    pair: "GBP → USD",
    entityZh: "伦敦商户清分户",
    entityEn: "London Clearing",
    amount: "£68,450.00",
    hasDiff: false
  },
  {
    ref: "BNK-8823",
    pair: "JPY → USD",
    entityZh: "东京通道汇差项",
    entityEn: "Tokyo FX Rail",
    amount: "¥18,920,000",
    hasDiff: true
  },
  {
    ref: "BNK-8824",
    pair: "SGD → HKD",
    entityZh: "新加坡归集主户",
    entityEn: "Singapore Sweeps",
    amount: "S$94,120.00",
    hasDiff: false
  }
];

export function ReconcileScene({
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
  const versionTag = readSlot(slots, "versionTag", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Subtle push-in without distorting relative button coordinates
  const cameraScale = interpolate(localFrame, [0, durationInFrames - 18], [0.96, 1.015], {
    easing: Easing.easeOutCubic
  });

  // Deterministic simulated cursor clicks Auto-Reconcile at localFrame = 104 (global 264)
  const clickFrame = 104;
  const isReconciled = localFrame >= clickFrame;

  const matchRate = isReconciled
    ? interpolate(localFrame, [clickFrame, clickFrame + 36], [75.0, 100.0], {
        easing: Easing.easeOutQuart
      })
    : interpolate(localFrame, [8, 48], [62.0, 75.0], { easing: Easing.easeOutCubic });

  const varianceNum = isReconciled
    ? interpolate(localFrame, [clickFrame, clickFrame + 28], [412.6, 0], {
        easing: Easing.easeOutQuart
      })
    : 412.6;

  // Exact pixel-coupled button geometry inside framed reconciliation window
  const windowInnerW = width - padX * 2 - 2;
  const chromeH = isVertical ? 82 : 66;
  const btnW = isVertical ? 186 : 172;
  const btnH = isVertical ? 42 : 36;

  const targetBtnX = windowInnerW - 24 - btnW / 2;
  const targetBtnY = chromeH / 2;
  const startCursorX = Math.round(windowInnerW * 0.62);
  const startCursorY = Math.round((height - padY * 2) * 0.6);
  const restCursorX = Math.round(windowInnerW * 0.6);
  const restCursorY = Math.round((height - padY * 2) * 0.56);

  const cursorMoveIn = interpolate(localFrame, [32, clickFrame - 6], [0, 1], {
    easing: Easing.easeInOutCubic
  });
  const cursorDriftOut = interpolate(localFrame, [clickFrame + 28, clickFrame + 72], [0, 1], {
    easing: Easing.easeOutCubic
  });

  const cursorX =
    localFrame < clickFrame + 28
      ? interpolate(cursorMoveIn, [0, 1], [startCursorX, targetBtnX])
      : interpolate(cursorDriftOut, [0, 1], [targetBtnX, restCursorX]);
  const cursorY =
    localFrame < clickFrame + 28
      ? interpolate(cursorMoveIn, [0, 1], [startCursorY, targetBtnY])
      : interpolate(cursorDriftOut, [0, 1], [targetBtnY, restCursorY]);

  const cursorOpacity =
    interpolate(localFrame, [24, 38], [0, 1]) *
    interpolate(localFrame, [durationInFrames - 34, durationInFrames - 14], [1, 0]);
  const clickRipple = interpolate(localFrame, [clickFrame, clickFrame + 26], [0, 1]);
  const clickPressScale =
    localFrame >= clickFrame - 3 && localFrame <= clickFrame + 6 ? 0.88 : 1;

  const summaryPanel = (
    <div
      style={{
        display: "flex",
        flexDirection: isVertical || isSquare ? "row" : "column",
        gap: isVertical ? 16 : 18,
        padding: isVertical ? "20px 22px" : isSquare ? "18px 22px" : "26px 24px",
        borderLeft: isVertical || isSquare ? "none" : "1px solid var(--vid-border)",
        borderBottom: isVertical || isSquare ? "1px solid var(--vid-border)" : "none",
        backgroundColor: "var(--vid-surface)",
        boxSizing: "border-box"
      }}
    >
      {/* Match Rate KPI */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          padding: isVertical || isSquare ? "14px 16px" : "18px 20px",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-canvas)"
        }}
      >
        <div
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 15 : 13,
            color: "var(--vid-muted)",
            letterSpacing: "0.05em"
          }}
        >
          {isZh ? "对账匹配率" : "MATCH RATE"}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 46 : isSquare ? 42 : 56,
              fontWeight: 700,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              color: isReconciled ? "var(--vid-ok)" : "var(--vid-ink)"
            }}
          >
            {matchRate.toFixed(1)}%
          </span>
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 14,
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
              color: isReconciled ? "var(--vid-ok)" : "var(--vid-muted)"
            }}
          >
            {isReconciled ? (isZh ? "4/4 已平衡" : "4/4 matched") : isZh ? "3/4 已匹配" : "3/4 matched"}
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 7,
            borderRadius: 999,
            backgroundColor: "var(--vid-elevated)",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              width: `${matchRate}%`,
              height: "100%",
              backgroundColor: isReconciled ? "var(--vid-ok)" : "var(--vid-accent)"
            }}
          />
        </div>
        {!isVertical && !isSquare ? (
          <div
            style={{
              marginTop: "auto",
              paddingTop: 12,
              borderTop: "1px solid var(--vid-border)",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
              fontFamily: "var(--vid-font-mono)",
              fontSize: 12
            }}
          >
            {[
              { pair: "USD/EUR", ok: true },
              { pair: "GBP/USD", ok: true },
              { pair: "JPY/USD", ok: isReconciled },
              { pair: "SGD/HKD", ok: true }
            ].map((item) => (
              <div
                key={item.pair}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "6px 8px",
                  borderRadius: "var(--vid-radius)",
                  backgroundColor: "var(--vid-surface)",
                  border: "1px solid var(--vid-border)"
                }}
              >
                <span style={{ color: "var(--vid-ink)", fontWeight: 600 }}>{item.pair}</span>
                <span style={{ color: item.ok ? "var(--vid-ok)" : "var(--vid-warn)", fontWeight: 700 }}>
                  {item.ok ? "✓" : "Δ"}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Unreconciled Variance KPI */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 10,
          padding: isVertical || isSquare ? "14px 16px" : "18px 20px",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-canvas)"
        }}
      >
        <div
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 15 : 13,
            color: "var(--vid-muted)",
            letterSpacing: "0.05em"
          }}
        >
          {isZh ? "未平账净汇差" : "NET FX VARIANCE"}
        </div>
        <div
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 36 : isSquare ? 34 : 42,
            fontWeight: 700,
            lineHeight: 1.05,
            fontVariantNumeric: "tabular-nums",
            color: varianceNum < 0.05 ? "var(--vid-ok)" : "var(--vid-warn)"
          }}
        >
          {varianceNum < 0.05 ? "$0.00" : `-$${varianceNum.toFixed(2)}`}
        </div>
        <div
          style={{
            fontSize: isVertical ? 15 : 13,
            color: "var(--vid-muted)"
          }}
        >
          {isReconciled
            ? isZh
              ? "已按欧洲央行中间价自动冲销汇差"
              : "Auto-cleared against ECB mid-market rate"
            : isZh
              ? "检测到 JPY/USD 隔夜结算汇差"
              : "Overnight FX drift flagged on JPY/USD"}
        </div>
        {!isVertical && !isSquare ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 10,
              borderTop: "1px solid var(--vid-border)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: 12,
              color: "var(--vid-muted)"
            }}
          >
            <span>{isZh ? "容差策略" : "TOLERANCE"}</span>
            <span style={{ color: "var(--vid-ink)", fontWeight: 600 }}>±$0.50 · AUTO-GL</span>
          </div>
        ) : null}
      </div>

      {/* Audit proof block on desktop 16:9 */}
      {!isVertical && !isSquare ? (
        <div
          style={{
            marginTop: "auto",
            padding: "16px 18px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-elevated)",
            display: "flex",
            flexDirection: "column",
            gap: 8
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)",
              fontSize: 12,
              color: "var(--vid-muted)"
            }}
          >
            <span>{isZh ? "汇率锁汇快照" : "FX RATE LOCK"}</span>
            <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>
              {isReconciled ? "LOCKED" : "PENDING"}
            </span>
          </div>
          <div
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: 13,
              color: "var(--vid-ink)",
              fontVariantNumeric: "tabular-nums"
            }}
          >
            ECB · 09:00 UTC · SHA-256 9f4e…c1a2
          </div>
        </div>
      ) : null}
    </div>
  );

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
        gap: isVertical ? 24 : 18,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top concise shot caption */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 4px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MeridianMark size={isVertical ? 34 : 28} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 24 : 20,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {brandName} {versionTag}
          </span>
          <span
            style={{
              fontSize: isVertical ? 18 : 15,
              color: "var(--vid-muted)"
            }}
          >
            · {isZh ? "自动对账差异视图" : "Automated Reconciliation View"}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: `1px solid ${isReconciled ? "var(--vid-ok)" : "var(--vid-border)"}`,
            backgroundColor: "var(--vid-surface)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 13,
            fontWeight: 600,
            color: isReconciled ? "var(--vid-ok)" : "var(--vid-warn)"
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              backgroundColor: isReconciled ? "var(--vid-ok)" : "var(--vid-warn)"
            }}
          />
          {isReconciled
            ? isZh
              ? "4 / 4 已自动平账"
              : "4 / 4 Balanced"
            : isZh
              ? "1 笔汇差待平账"
              : "1 FX Diff Open"}
        </div>
      </div>

      {/* Main Framed Ledger Window */}
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-canvas)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center",
          boxSizing: "border-box"
        }}
      >
        {/* Fixed-height Window Top Chrome (exact pixel contract for cursor hit) */}
        <div
          style={{
            height: chromeH,
            flexShrink: 0,
            padding: "0 24px",
            borderBottom: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 14,
                fontWeight: 700,
                color: "var(--vid-ink)"
              }}
            >
              BATCH-2026-1201
            </span>
            <span
              style={{
                fontSize: isVertical ? 16 : 14,
                color: "var(--vid-muted)"
              }}
            >
              {isZh ? "日终多币种清算批次" : "End-of-Day Multi-FX Batch"}
            </span>
          </div>

          {/* Exact fixed-pixel Auto-Reconcile target button */}
          <div
            data-meridian-action="reconcile"
            style={{
              width: btnW,
              height: btnH,
              flexShrink: 0,
              borderRadius: "var(--vid-radius)",
              border: `1px solid ${isReconciled ? "var(--vid-ok)" : "var(--vid-accent)"}`,
              backgroundColor: isReconciled ? "var(--vid-canvas)" : "var(--vid-accent)",
              color: isReconciled ? "var(--vid-ok)" : "var(--vid-accent-fg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--vid-font-body)",
              fontSize: isVertical ? 17 : 14,
              fontWeight: 700,
              boxSizing: "border-box",
              transform: `scale(${clickPressScale})`
            }}
          >
            {isReconciled
              ? isZh
                ? "✓ 已自动平账"
                : "✓ Reconciled"
              : isZh
                ? "一键自动平账"
                : "Auto-Reconcile"}
          </div>
        </div>

        {/* Responsive Workspace Body */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: isVertical || isSquare ? "1fr" : "1.78fr 1fr",
            gridTemplateRows: isVertical || isSquare ? "auto 1fr" : "1fr"
          }}
        >
          {isVertical || isSquare ? summaryPanel : null}

          {/* Ledger Table Column */}
          <div
            style={{
              padding: isVertical ? "22px 22px" : isSquare ? "18px 22px" : "24px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: isVertical ? 16 : 12,
              boxSizing: "border-box"
            }}
          >
            {/* Column Headers */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isVertical
                  ? "1.1fr 1fr 0.9fr"
                  : "0.95fr 1.25fr 1fr 0.9fr 1fr",
                gap: 12,
                padding: "0 16px 10px",
                borderBottom: "1px solid var(--vid-border)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 15 : 12,
                color: "var(--vid-muted)",
                letterSpacing: "0.05em"
              }}
            >
              <span>{isZh ? "币种通道" : "FX PAIR"}</span>
              {!isVertical ? <span>{isZh ? "结算账户" : "ACCOUNT"}</span> : null}
              <span style={{ textAlign: "right" }}>{isZh ? "清算金额" : "AMOUNT"}</span>
              {!isVertical ? (
                <span style={{ textAlign: "right" }}>{isZh ? "汇差" : "VARIANCE"}</span>
              ) : null}
              <span style={{ textAlign: "right" }}>{isZh ? "状态" : "STATUS"}</span>
            </div>

            {/* 4 Settlement Ledger Rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 16 : 12, flex: 1 }}>
              {LEDGER_ENTRIES.map((row, idx) => {
                const rowP = spring({
                  frame: localFrame,
                  fps,
                  delay: 8 + idx * 8,
                  config: { damping: 20, stiffness: 185 }
                });
                const isDiffRow = row.hasDiff;
                const rowResolved = !isDiffRow || isReconciled;
                const highlightBg = isDiffRow
                  ? isReconciled
                    ? "var(--vid-elevated)"
                    : "var(--vid-surface)"
                  : "var(--vid-canvas)";
                const highlightBorder = isDiffRow
                  ? isReconciled
                    ? "var(--vid-ok)"
                    : "var(--vid-warn)"
                  : "var(--vid-border)";

                return (
                  <div
                    key={row.ref}
                    style={{
                      flex: 1,
                      display: "grid",
                      gridTemplateColumns: isVertical
                        ? "1.1fr 1fr 0.9fr"
                        : "0.95fr 1.25fr 1fr 0.9fr 1fr",
                      alignItems: "center",
                      gap: 12,
                      padding: isVertical ? "18px 16px" : "16px 16px",
                      borderRadius: "var(--vid-radius)",
                      border: `1px solid ${highlightBorder}`,
                      backgroundColor: highlightBg,
                      opacity: 0.45 + 0.55 * rowP,
                      transform: `translateY(${(1 - rowP) * 10}px)`,
                      boxSizing: "border-box"
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <span
                        style={{
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: isVertical ? 19 : 15,
                          fontWeight: 700,
                          color: "var(--vid-ink)"
                        }}
                      >
                        {row.pair}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: isVertical ? 14 : 12,
                          color: "var(--vid-muted)"
                        }}
                      >
                        {row.ref}
                      </span>
                    </div>

                    {!isVertical ? (
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 500,
                          color: "var(--vid-ink)"
                        }}
                      >
                        {isZh ? row.entityZh : row.entityEn}
                      </span>
                    ) : null}

                    <span
                      style={{
                        textAlign: "right",
                        fontFamily: "var(--vid-font-mono)",
                        fontSize: isVertical ? 19 : 16,
                        fontWeight: 600,
                        fontVariantNumeric: "tabular-nums",
                        color: "var(--vid-ink)"
                      }}
                    >
                      {row.amount}
                    </span>

                    {!isVertical ? (
                      <span
                        style={{
                          textAlign: "right",
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: 15,
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          color: rowResolved ? "var(--vid-ok)" : "var(--vid-warn)"
                        }}
                      >
                        {rowResolved ? "$0.00" : "-$412.60"}
                      </span>
                    ) : null}

                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          padding: isVertical ? "6px 12px" : "5px 10px",
                          borderRadius: "var(--vid-radius)",
                          border: `1px solid ${rowResolved ? "var(--vid-border)" : "var(--vid-warn)"}`,
                          backgroundColor: "var(--vid-canvas)",
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: isVertical ? 14 : 12,
                          fontWeight: 700,
                          color: rowResolved ? "var(--vid-ok)" : "var(--vid-warn)"
                        }}
                      >
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: 999,
                            backgroundColor: rowResolved ? "var(--vid-ok)" : "var(--vid-warn)"
                          }}
                        />
                        {isDiffRow
                          ? isReconciled
                            ? isZh
                              ? "已自动平账"
                              : "Auto-Cleared"
                            : isZh
                              ? "汇差待核"
                              : "FX Diff"
                          : isZh
                            ? "已匹配"
                            : "Matched"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer ledger note */}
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
                {isZh ? "总清分规模：$369,480.00 等值美元" : "BATCH VOLUME: $369,480.00 USD EQ."}
              </span>
              <span style={{ color: isReconciled ? "var(--vid-ok)" : "var(--vid-muted)" }}>
                {isReconciled
                  ? isZh
                    ? "可立即入账结转"
                    : "READY FOR GL POSTING"
                  : isZh
                    ? "等待汇差平账"
                    : "AWAITING DIFF CLEAR"}
              </span>
            </div>
          </div>

          {!isVertical && !isSquare ? summaryPanel : null}
        </div>

        {/* Deterministic Simulated Cursor Overlay (Exact Pixel Coordinates) */}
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
              filter: "drop-shadow(0 3px 6px rgba(6, 27, 49, 0.28))"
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
