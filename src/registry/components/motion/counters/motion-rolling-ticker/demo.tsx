"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { MotionRollingTicker } from "./component";

export interface MotionRollingTickerDemoTokens {
  readonly canvas?: string;
  readonly surface?: string;
  readonly elevated?: string;
  readonly border?: string;
  readonly ink?: string;
  readonly muted?: string;
  readonly accent?: string;
  readonly accentFg?: string;
  readonly card?: string;
  readonly ctrl?: string;
  readonly badge?: string;
  readonly padStage?: string;
  readonly padCard?: string;
  readonly gap?: string;
  readonly btnH?: string;
  readonly fontDisplay?: string;
}

export interface MotionRollingTickerDemoProps {
  readonly tokens?: MotionRollingTickerDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

interface PlanSpec {
  readonly id: string;
  readonly name: string;
  readonly monthlyPerSeat: number;
  readonly yearlyPerSeat: number;
  readonly quotaNote: string;
  readonly featured?: boolean;
}

const DEMO_PLANS: readonly PlanSpec[] = [
  {
    id: "starter",
    name: "团队基础版",
    monthlyPerSeat: 19,
    yearlyPerSeat: 15,
    quotaNote: "100 万次边缘调用 · 基础日志"
  },
  {
    id: "pro",
    name: "专业加速版",
    monthlyPerSeat: 49,
    yearlyPerSeat: 39,
    quotaNote: "全球 48 节点 · SAML 单点登录",
    featured: true
  },
  {
    id: "scale",
    name: "企业集群版",
    monthlyPerSeat: 129,
    yearlyPerSeat: 99,
    quotaNote: "独享隔离集群 · 90 天审计留存"
  }
];

export function MotionRollingTickerDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  replayKey = 0
}: MotionRollingTickerDemoProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [seats, setSeats] = useState(5);

  const isMobile = !compact && viewport === "mobile";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#161618",
    "--ui-surface": tokens?.surface ?? "#1D1D20",
    "--ui-elevated": tokens?.elevated ?? "#26262A",
    "--ui-border": tokens?.border ?? "#29292E",
    "--ui-ink": tokens?.ink ?? "#ECECEE",
    "--ui-muted": tokens?.muted ?? "#A0A0A8",
    "--ui-accent": tokens?.accent ?? "#CEFF00",
    "--ui-accent-fg": tokens?.accentFg ?? "#111113",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-pad-stage": compact ? "14px" : isMobile ? "18px" : (tokens?.padStage ?? "32px"),
    "--ui-pad-card": compact ? "12px" : (tokens?.padCard ?? "18px"),
    "--ui-gap": compact ? "10px" : (tokens?.gap ?? "16px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "34px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  const featuredPrice = (billing === "yearly" ? 39 : 49) * seats;

  if (compact) {
    return (
      <div
        className="flex w-full flex-col items-center justify-center bg-[var(--ui-canvas)] text-[var(--ui-ink)]"
        style={{ ...tokenStyle, padding: "var(--ui-pad-stage)" }}
      >
        <div
          className="flex w-full max-w-[260px] flex-col items-center gap-2 border border-[var(--ui-border)] bg-[var(--ui-surface)] p-3.5"
          style={{ borderRadius: "var(--ui-radius-card)" }}
        >
          <span
            className="border border-[var(--ui-border)] bg-[var(--ui-canvas)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--ui-muted)]"
            style={{ borderRadius: "var(--ui-radius-badge)" }}
          >
            年付省 20% · 5 席位
          </span>
          <MotionRollingTicker
            value={featuredPrice}
            prefix="¥"
            suffix="/ 月"
            replayKey={replayKey}
            className="text-[28px] font-bold tracking-[-0.03em]"
          />
        </div>
      </div>
    );
  }

  return (
    <section
      className="@container w-full min-w-0 bg-[var(--ui-canvas)] text-[var(--ui-ink)]"
      style={{ ...tokenStyle, padding: "var(--ui-pad-stage)" }}
    >
      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-5">
        {/* Controls Row: Billing Switch & Seat Stepper */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border border-[var(--ui-border)] bg-[var(--ui-surface)] px-4 py-3"
          style={{ borderRadius: "var(--ui-radius-card)" }}
        >
          <div
            role="group"
            aria-label="计费周期"
            className="inline-flex border border-[var(--ui-border)] bg-[var(--ui-canvas)] p-0.5"
            style={{ borderRadius: "var(--ui-radius-ctrl)" }}
          >
            {(
              [
                ["monthly", "按月付费"],
                ["yearly", "按年付费 · 8 折"]
              ] as const
            ).map(([cycle, label]) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBilling(cycle)}
                  className="cursor-pointer px-3 py-1.5 text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)]"
                  style={{
                    borderRadius: "var(--ui-radius-ctrl)",
                    backgroundColor: active ? "var(--ui-accent)" : "transparent",
                    color: active ? "var(--ui-accent-fg)" : "var(--ui-muted)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 text-[12px]">
            <span className="text-[var(--ui-muted)]">席位规模</span>
            <div
              className="inline-flex items-center border border-[var(--ui-border)] bg-[var(--ui-canvas)]"
              style={{ borderRadius: "var(--ui-radius-ctrl)" }}
            >
              <button
                type="button"
                aria-label="减少席位"
                onClick={() => setSeats((s) => Math.max(1, s - 1))}
                className="flex h-7 w-7 cursor-pointer items-center justify-center font-mono text-[13px] text-[var(--ui-ink)] hover:bg-[var(--ui-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent)]"
              >
                −
              </button>
              <span className="w-9 text-center font-mono text-[12px] font-semibold tabular-nums">
                {seats}
              </span>
              <button
                type="button"
                aria-label="增加席位"
                onClick={() => setSeats((s) => Math.min(50, s + 1))}
                className="flex h-7 w-7 cursor-pointer items-center justify-center font-mono text-[13px] text-[var(--ui-ink)] hover:bg-[var(--ui-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent)]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Linked Rolling Price Cards */}
        <div className="grid grid-cols-1 gap-3.5 @md:grid-cols-3">
          {DEMO_PLANS.map((plan) => {
            const unit = billing === "yearly" ? plan.yearlyPerSeat : plan.monthlyPerSeat;
            const total = unit * seats;
            const annualSavings = (plan.monthlyPerSeat - plan.yearlyPerSeat) * seats * 12;

            return (
              <article
                key={plan.id}
                className="flex min-w-0 flex-col justify-between gap-4 border bg-[var(--ui-surface)]"
                style={{
                  padding: "var(--ui-pad-card)",
                  borderRadius: "var(--ui-radius-card)",
                  borderColor: plan.featured ? "var(--ui-accent)" : "var(--ui-border)"
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="truncate text-[13.5px] font-semibold text-[var(--ui-ink)]"
                      style={{ fontFamily: "var(--ui-font-display)" }}
                    >
                      {plan.name}
                    </h3>
                    {plan.featured ? (
                      <span
                        className="shrink-0 bg-[var(--ui-accent)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--ui-accent-fg)]"
                        style={{ borderRadius: "var(--ui-radius-badge)" }}
                      >
                        主推
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-3">
                    <MotionRollingTicker
                      value={total}
                      prefix="¥"
                      suffix="/ 月"
                      replayKey={replayKey}
                      className="text-[30px] font-bold tracking-[-0.03em]"
                    />
                  </div>

                  <div className="mt-2 font-mono text-[11px] tabular-nums text-[var(--ui-muted)]">
                    ¥{unit} / 席位 · {seats} 人团队
                    {billing === "yearly" ? ` · 年省 ¥${annualSavings.toLocaleString("en-US")}` : ""}
                  </div>
                </div>

                <div className="border-t border-[var(--ui-border)] pt-3 text-[12px] text-[var(--ui-muted)]">
                  {plan.quotaNote}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
