"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type PricingBillingCycle = "monthly" | "yearly";

export interface PricingTierSpec {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly monthlyPrice: number | null;
  readonly yearlyPrice: number | null;
  readonly customPriceLabel?: string;
  readonly unitLabel?: string;
  readonly billingHintMonthly?: string;
  readonly billingHintYearly?: string;
  readonly ctaLabel: string;
  readonly badge?: string;
  readonly featured?: boolean;
  readonly featuresHeading?: string;
  readonly features: readonly string[];
}

export interface Pricing3tierDividedProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly monthlyLabel?: string;
  readonly yearlyLabel?: string;
  readonly savingsBadge?: string;
  readonly currencySymbol?: string;
  readonly selectedCtaLabel?: string;
  readonly tiers: readonly PricingTierSpec[];
  readonly defaultCycle?: PricingBillingCycle;
  readonly footnote?: string;
  readonly dark?: boolean;
  readonly compact?: boolean;
  readonly replayKey?: number;
  readonly onSelectTier?: (tierId: string, cycle: PricingBillingCycle) => void;
  readonly className?: string;
}

function SmoothPriceNumber({
  target,
  replayKey = 0
}: {
  readonly target: number;
  readonly replayKey?: number;
}) {
  const [displayed, setDisplayed] = useState(target);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      setDisplayed(target);
      return;
    }

    const from = replayKey > 0 ? 0 : displayed;
    if (from === target) return;

    const start = performance.now();
    const duration = 320;
    let rafId = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(from + (target - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, replayKey]);

  return <span className="tabular-nums">{displayed.toLocaleString("en-US")}</span>;
}

export function Pricing3tierDivided({
  title,
  subtitle,
  monthlyLabel = "Monthly",
  yearlyLabel = "Annual",
  savingsBadge = "Save 20%",
  currencySymbol = "$",
  selectedCtaLabel = "Selected",
  tiers,
  defaultCycle = "yearly",
  footnote,
  dark = true,
  compact = false,
  replayKey = 0,
  onSelectTier,
  className = ""
}: Pricing3tierDividedProps) {
  const [cycle, setCycle] = useState<PricingBillingCycle>(defaultCycle);
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);

  const subtleBorder = "color-mix(in srgb, var(--ui-ink, #FAFAFA) 10%, transparent)";
  const trackBg = "color-mix(in srgb, var(--ui-ink, #FAFAFA) 6%, transparent)";
  const mutedCheckBg = "color-mix(in srgb, var(--ui-ink, #FAFAFA) 7%, transparent)";
  const featuredBg = dark
    ? "linear-gradient(180deg, color-mix(in srgb, var(--ui-accent, #5E6AD2) 10%, var(--ui-surface, #111113)) 0%, var(--ui-surface, #111113) 44%)"
    : "linear-gradient(180deg, color-mix(in srgb, var(--ui-accent, #5E6AD2) 6%, var(--ui-surface, #FFFFFF)) 0%, var(--ui-surface, #FFFFFF) 40%)";
  const frameShadow = dark
    ? "0 24px 64px -28px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
    : "0 1px 2px rgba(0, 0, 0, 0.04), 0 18px 42px -18px rgba(0, 0, 0, 0.08)";
  const pillShadow = dark
    ? "0 1px 3px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
    : "0 1px 3px rgba(0, 0, 0, 0.08)";

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#09090B)] text-[var(--ui-ink,#FAFAFA)] antialiased ${className}`}
      style={{
        padding: compact ? "14px" : "clamp(28px, 5vw, 52px) clamp(16px, 3vw, 32px)"
      }}
    >
      <div className="mx-auto w-full max-w-[1040px]">
        {/* Header & Billing Switch */}
        {!compact ? (
          <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
            <h2
              className="text-[24px] font-semibold tracking-[-0.03em] leading-[1.15] text-balance text-[var(--ui-ink,#FAFAFA)] @md:text-[32px]"
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--ui-muted,#A1A1AA)]">
                {subtitle}
              </p>
            ) : null}

            {/* Quiet Pill Cycle Toggle */}
            <div className="mt-6 flex items-center gap-2.5">
              <div
                role="group"
                aria-label="Billing interval"
                className="inline-flex items-center p-1"
                style={{
                  backgroundColor: trackBg,
                  borderRadius: "9999px",
                  border: `1px solid ${subtleBorder}`
                }}
              >
                {(
                  [
                    ["monthly", monthlyLabel],
                    ["yearly", yearlyLabel]
                  ] as const
                ).map(([value, label]) => {
                  const active = cycle === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCycle(value)}
                      className="cursor-pointer px-4 py-1.5 text-[12.5px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)]"
                      style={{
                        borderRadius: "9999px",
                        backgroundColor: active ? "var(--ui-surface, #111113)" : "transparent",
                        color: active ? "var(--ui-ink, #FAFAFA)" : "var(--ui-muted, #A1A1AA)",
                        boxShadow: active ? pillShadow : "none"
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {savingsBadge ? (
                <span
                  className="px-2.5 py-1 text-[11.5px] font-medium"
                  style={{
                    borderRadius: "9999px",
                    backgroundColor: dark
                      ? "rgba(16, 185, 129, 0.14)"
                      : "rgba(16, 185, 129, 0.12)",
                    color: dark ? "#34D399" : "#047857"
                  }}
                >
                  {savingsBadge}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Unified 3-Tier Hairline Frame */}
        <div
          className={`overflow-hidden bg-[var(--ui-surface,#111113)] ${compact ? "" : "mt-8"}`}
          style={{
            borderRadius: "calc(var(--ui-radius-card, 10px) + 4px)",
            border: `1px solid ${subtleBorder}`,
            boxShadow: frameShadow
          }}
        >
          <div
            className={`grid ${
              compact ? "grid-cols-3" : "grid-cols-1 @md:grid-cols-3"
            }`}
          >
            {tiers.map((tier, index) => {
              const numericPrice =
                cycle === "yearly" ? tier.yearlyPrice : tier.monthlyPrice;
              const hint =
                cycle === "yearly" ? tier.billingHintYearly : tier.billingHintMonthly;
              const isSelected = selectedTierId === tier.id;

              return (
                <article
                  key={tier.id}
                  className="relative flex min-w-0 flex-col justify-between"
                  style={{
                    padding: compact ? "12px" : "28px 26px",
                    background: tier.featured ? featuredBg : "transparent",
                    borderLeft: compact && index > 0 ? `1px solid ${subtleBorder}` : undefined
                  }}
                >
                  {/* Mobile horizontal divider & Desktop vertical divider (zero double borders) */}
                  {!compact && index > 0 ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 block h-px @md:hidden"
                        style={{ backgroundColor: subtleBorder }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 hidden w-px @md:block"
                        style={{ backgroundColor: subtleBorder }}
                      />
                    </>
                  ) : null}

                  {/* Subtle top-edge highlight on featured column */}
                  {tier.featured ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 4%, var(--ui-accent, #5E6AD2) 50%, transparent 96%)"
                      }}
                    />
                  ) : null}

                  <div>
                    {/* Tier Title + Optional Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`truncate font-medium tracking-[-0.015em] text-[var(--ui-ink,#FAFAFA)] ${
                          compact ? "text-[11.5px]" : "text-[15px]"
                        }`}
                      >
                        {tier.name}
                      </h3>
                      {tier.badge ? (
                        <span
                          className={`shrink-0 font-medium ${
                            compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[11px]"
                          }`}
                          style={{
                            borderRadius: "9999px",
                            backgroundColor:
                              "color-mix(in srgb, var(--ui-accent, #5E6AD2) 16%, transparent)",
                            color: dark
                              ? "color-mix(in srgb, var(--ui-accent, #5E6AD2) 58%, #FFFFFF)"
                              : "var(--ui-accent, #5E6AD2)"
                          }}
                        >
                          {tier.badge}
                        </span>
                      ) : null}
                    </div>

                    {!compact ? (
                      <p className="mt-1.5 min-h-[42px] text-[13px] leading-[1.55] text-[var(--ui-muted,#A1A1AA)]">
                        {tier.description}
                      </p>
                    ) : null}

                    {/* Price Figure (Fixed slot height keeps all 3 CTA rows perfectly aligned) */}
                    <div className={compact ? "mt-2" : "mt-5"}>
                      {numericPrice !== null ? (
                        <div
                          className={`flex items-baseline gap-1 ${
                            compact ? "h-[22px]" : "h-[42px]"
                          }`}
                        >
                          <span
                            className={`font-medium text-[var(--ui-muted,#A1A1AA)] ${
                              compact ? "text-[12px]" : "text-[18px]"
                            }`}
                          >
                            {currencySymbol}
                          </span>
                          <span
                            className={`font-semibold tracking-[-0.035em] leading-none text-[var(--ui-ink,#FAFAFA)] ${
                              compact ? "text-[18px]" : "text-[38px]"
                            }`}
                          >
                            <SmoothPriceNumber target={numericPrice} replayKey={replayKey} />
                          </span>
                          {tier.unitLabel ? (
                            <span
                              className={`text-[var(--ui-muted,#A1A1AA)] ${
                                compact ? "text-[9.5px]" : "ml-0.5 text-[13px]"
                              }`}
                            >
                              {tier.unitLabel}
                            </span>
                          ) : null}
                        </div>
                      ) : (
                        <div
                          className={`flex items-center font-semibold tracking-[-0.03em] leading-none text-[var(--ui-ink,#FAFAFA)] ${
                            compact ? "h-[22px] text-[16px]" : "h-[42px] text-[30px]"
                          }`}
                        >
                          {tier.customPriceLabel ?? "Custom"}
                        </div>
                      )}

                      {!compact ? (
                        <div className="mt-2 min-h-[18px] text-[12px] tabular-nums text-[var(--ui-muted,#A1A1AA)]">
                          {hint ?? "\u00A0"}
                        </div>
                      ) : null}
                    </div>

                    {/* Action Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        onSelectTier?.(tier.id, cycle);
                      }}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 font-medium transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)] ${
                        compact ? "mt-2.5 h-7 text-[10px]" : "mt-5 h-10 text-[13.5px]"
                      }`}
                      style={
                        tier.featured
                          ? {
                              borderRadius: "var(--ui-radius-ctrl, 8px)",
                              backgroundColor: "var(--ui-ink, #FAFAFA)",
                              color: "var(--ui-canvas, #09090B)",
                              boxShadow: dark
                                ? "0 1px 2px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25)"
                                : "0 1px 2px rgba(0, 0, 0, 0.14)"
                            }
                          : {
                              borderRadius: "var(--ui-radius-ctrl, 8px)",
                              backgroundColor: trackBg,
                              color: "var(--ui-ink, #FAFAFA)",
                              border: `1px solid ${subtleBorder}`
                            }
                      }
                    >
                      <span>{isSelected && !compact ? selectedCtaLabel : tier.ctaLabel}</span>
                      {!compact ? (
                        <ArrowRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                      ) : null}
                    </button>

                    {/* Features Checklist */}
                    {!compact ? (
                      <div
                        className="mt-6 pt-5"
                        style={{ borderTop: `1px solid ${subtleBorder}` }}
                      >
                        {tier.featuresHeading ? (
                          <div className="mb-3 text-[12px] font-medium text-[var(--ui-muted,#A1A1AA)]">
                            {tier.featuresHeading}
                          </div>
                        ) : null}
                        <ul className="space-y-2.5">
                          {tier.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[var(--ui-ink,#FAFAFA)]/90"
                            >
                              <span
                                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                                style={{
                                  backgroundColor: tier.featured
                                    ? "color-mix(in srgb, var(--ui-accent, #5E6AD2) 18%, transparent)"
                                    : mutedCheckBg,
                                  color: tier.featured
                                    ? dark
                                      ? "color-mix(in srgb, var(--ui-accent, #5E6AD2) 60%, #FFFFFF)"
                                      : "var(--ui-accent, #5E6AD2)"
                                    : "var(--ui-muted, #A1A1AA)"
                                }}
                              >
                                <Check className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
                              </span>
                              <span className="min-w-0">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Minimal Trust Footnote */}
        {footnote && !compact ? (
          <p className="mt-5 text-center text-[12.5px] text-[var(--ui-muted,#A1A1AA)]">
            {footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
