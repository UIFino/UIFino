"use client";

import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, Minus, Plus, X } from "lucide-react";

type CurrencyCode = "USD" | "EUR";

interface TierPlan {
  readonly id: "standard" | "growth" | "scale";
  readonly nameZh: string;
  readonly nameEn: string;
  readonly monthlyUsd: number;
  readonly yearlyUsd: number;
  readonly includedEventsZh: string;
  readonly includedEventsEn: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly featuresZh: readonly string[];
  readonly featuresEn: readonly string[];
  readonly featured: boolean;
}

const USAGE_PACKS = [
  { id: 0, labelZh: "基础额度", labelEn: "Base included", extraUsd: 0 },
  { id: 1, labelZh: "+25 万次计量", labelEn: "+250k events", extraUsd: 35 },
  { id: 2, labelZh: "+50 万次计量", labelEn: "+500k events", extraUsd: 65 },
  { id: 3, labelZh: "+100 万次计量", labelEn: "+1M events", extraUsd: 115 },
  { id: 4, labelZh: "+200 万次计量", labelEn: "+2M events", extraUsd: 210 }
] as const;

const PLANS: readonly [TierPlan, ...TierPlan[]] = [
  {
    id: "standard",
    nameZh: "标准版",
    nameEn: "Standard",
    monthlyUsd: 49,
    yearlyUsd: 39,
    includedEventsZh: "内含 10 万次 / 月实时用量计量",
    includedEventsEn: "Includes 100k metered events / mo",
    descZh: "面向单一法人主体与标准 SaaS 订阅收款，开箱接入发票与对账流水。",
    descEn: "Built for single-entity SaaS subscriptions with automated invoicing and ledger exports.",
    featuresZh: [
      "自动化周期发票与收据邮件",
      "实时用量计量与明细对账单",
      "支持 USD / EUR 多币种定价",
      "标准 HMAC 签名账单 Webhook"
    ],
    featuresEn: [
      "Automated recurring invoices & receipts",
      "Real-time usage metering & line-item ledgers",
      "Multi-currency USD / EUR price books",
      "Signed HMAC billing lifecycle webhooks"
    ],
    featured: false
  },
  {
    id: "growth",
    nameZh: "成长版",
    nameEn: "Growth",
    monthlyUsd: 149,
    yearlyUsd: 119,
    includedEventsZh: "内含 50 万次 / 月实时用量计量",
    includedEventsEn: "Includes 500k metered events / mo",
    descZh: "适合跨区域扩张的订阅与混合按量产品，自动化税务核算与扣款挽回。",
    descEn: "For scaling hybrid-billing products needing automated tax calculation and smart dunning.",
    featuresZh: [
      "包含标准版全部计费能力",
      "失败扣款智能重试与挽回编排",
      "自动税务核算与区域合规申报表",
      "阶梯价、席位包与超额封顶规则"
    ],
    featuresEn: [
      "Everything in Standard billing",
      "Smart failed-payment retry & dunning workflows",
      "Automated regional tax & compliance reports",
      "Tiered bundles, seat packs & spend caps"
    ],
    featured: true
  },
  {
    id: "scale",
    nameZh: "规模企业版",
    nameEn: "Scale",
    monthlyUsd: 399,
    yearlyUsd: 319,
    includedEventsZh: "内含 200 万次 / 月实时用量计量",
    includedEventsEn: "Includes 2M metered events / mo",
    descZh: "面向多法人集团与复杂清分场景，提供总账自动对平与财务审批治理。",
    descEn: "Engineered for multi-entity groups requiring automated sub-ledger clearing and ERP sync.",
    featuresZh: [
      "多法人实体自动清分总账与对平",
      "SAML SSO 与财务双人复核审批流",
      "NetSuite / SAP 每日对账凭证同步",
      "专属财务工程顾问协助迁移上线"
    ],
    featuresEn: [
      "Multi-entity automated clearing & sub-ledgers",
      "SAML SSO with dual-approval finance controls",
      "Daily NetSuite & SAP journal entry sync",
      "Dedicated billing engineer for migration"
    ],
    featured: false
  }
];

const CURRENCY_RATE: Record<CurrencyCode, { readonly symbol: string; readonly factor: number }> = {
  USD: { symbol: "$", factor: 1 },
  EUR: { symbol: "€", factor: 0.92 }
};

export function TierCards({
  isZh = false,
  highlightedSection
}: {
  readonly isZh?: boolean;
  readonly highlightedSection?: string;
}) {
  const [yearly, setYearly] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [usageIdx, setUsageIdx] = useState(1);
  const [selectedPlanId, setSelectedPlanId] = useState<TierPlan["id"] | null>(null);
  const [confirmedCheckout, setConfirmedCheckout] = useState(false);

  const curr = CURRENCY_RATE[currency];
  const activePack = USAGE_PACKS[usageIdx] ?? USAGE_PACKS[0];

  const convert = (usdAmount: number) => Math.round(usdAmount * curr.factor);
  const packPrice = convert(activePack.extraUsd);

  const selectedPlan = selectedPlanId
    ? PLANS.find((p) => p.id === selectedPlanId) ?? null
    : null;

  const computeTotal = (plan: TierPlan) => {
    const baseUsd = yearly ? plan.yearlyUsd : plan.monthlyUsd;
    return convert(baseUsd + activePack.extraUsd);
  };

  const computeAnnualSavings = (plan: TierPlan) =>
    convert((plan.monthlyUsd - plan.yearlyUsd) * 12);

  return (
    <div className="grid gap-8">
      {/* Section 1: Billing Switch, Currency & Metered Usage Add-On */}
      <section
        id="billing"
        className={`scroll-mt-16 grid gap-6 rounded-[calc(var(--tpl-radius)+2px)] border bg-[var(--tpl-surface)] p-5 transition-colors @sm:p-6 ${
          highlightedSection === "billing"
            ? "border-[var(--tpl-accent)]"
            : "border-[var(--tpl-border)]"
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--tpl-border)] pb-5">
          <div className="grid gap-1.5">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tpl-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--tpl-accent)]" />
              <span>{isZh ? "透明阶梯与按量混合计费" : "Transparent hybrid billing"}</span>
            </span>
            <h1
              className="text-[22px] leading-snug font-semibold tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-4xl @sm:leading-tight"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh
                ? "随计量规模平滑扩展的定价方案"
                : "Predictable pricing built for modern finance teams"}
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-[var(--tpl-muted)] @sm:text-sm">
              {isZh
                ? "固定平台基座搭配可随时增减的实时计量附加包，无隐藏通道加价，所有方案按月清晰出账。"
                : "Combine a predictable platform tier with flexible metered event packs. Clear monthly statements with zero hidden surcharges."}
            </p>
          </div>

          {/* Billing Cycle + Currency Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Currency Switcher */}
            <div
              className="inline-flex rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-0.5"
              role="group"
              aria-label={isZh ? "结算币种" : "Billing currency"}
            >
              {(["USD", "EUR"] as const).map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`cursor-pointer rounded-[calc(var(--tpl-radius)-4px)] px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                      active
                        ? "bg-[var(--tpl-surface)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                        : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                    }`}
                    style={{ fontFamily: "var(--tpl-font-mono)" }}
                  >
                    {code === "USD" ? "USD $" : "EUR €"}
                  </button>
                );
              })}
            </div>

            {/* Monthly / Annual Toggle */}
            <div
              className="inline-flex rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-0.5"
              role="group"
              aria-label={isZh ? "计费周期" : "Billing interval"}
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`cursor-pointer rounded-[calc(var(--tpl-radius)-4px)] px-3 py-1 text-xs font-medium transition-colors ${
                  !yearly
                    ? "bg-[var(--tpl-surface)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                    : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? "按月付" : "Monthly"}
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`cursor-pointer rounded-[calc(var(--tpl-radius)-4px)] px-3 py-1 text-xs font-medium transition-colors ${
                  yearly
                    ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                    : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? "按年付 · 立省 20%" : "Annual · Save 20%"}
              </button>
            </div>
          </div>
        </div>

        {/* Metered Event Add-on Slider */}
        <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-center">
          <div className="grid gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="pricing-usage-slider"
                className="text-xs font-medium text-[var(--tpl-ink)]"
              >
                {isZh ? "按量事件附加包（实时计入下方套餐合计）" : "Metered usage add-on pack"}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUsageIdx((v) => Math.max(0, v - 1))}
                  disabled={usageIdx === 0}
                  aria-label={isZh ? "降低按量档位" : "Decrease usage tier"}
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span
                  className="min-w-[108px] text-center text-xs font-semibold tabular-nums text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                >
                  {isZh ? activePack.labelZh : activePack.labelEn}
                </span>
                <button
                  type="button"
                  onClick={() => setUsageIdx((v) => Math.min(USAGE_PACKS.length - 1, v + 1))}
                  disabled={usageIdx === USAGE_PACKS.length - 1}
                  aria-label={isZh ? "提升按量档位" : "Increase usage tier"}
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            <input
              id="pricing-usage-slider"
              type="range"
              min={0}
              max={USAGE_PACKS.length - 1}
              step={1}
              value={usageIdx}
              onChange={(e) => setUsageIdx(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--tpl-border)] accent-[var(--tpl-accent)]"
            />

            <div
              className="flex justify-between text-[11px] tabular-nums text-[var(--tpl-muted)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              <span>0</span>
              <span>+250k</span>
              <span>+500k</span>
              <span>+1M</span>
              <span>+2M</span>
            </div>
          </div>

          <div className="grid gap-0.5 border-t border-[var(--tpl-border)] pt-3 @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-6 @2xl:text-right">
            <span className="text-[11px] text-[var(--tpl-muted)]">
              {isZh ? "当前附加包月费" : "Selected add-on"}
            </span>
            <span
              className="text-xl font-semibold tabular-nums text-[var(--tpl-ink)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              +{curr.symbol}
              {packPrice}
              <span className="text-xs font-normal text-[var(--tpl-muted)]">
                {isZh ? " / 月" : " / mo"}
              </span>
            </span>
            <span className="text-[11px] tabular-nums text-[var(--tpl-ok)]">
              {yearly
                ? isZh
                  ? `成长版年付立省 ${curr.symbol}${computeAnnualSavings(PLANS[1]!)}/年`
                  : `Growth annual saves ${curr.symbol}${computeAnnualSavings(PLANS[1]!)}/yr`
                : isZh
                  ? `切换年付每年可省 ${curr.symbol}${computeAnnualSavings(PLANS[1]!)}`
                  : `Switch to annual to save ${curr.symbol}${computeAnnualSavings(PLANS[1]!)}/yr`}
            </span>
          </div>
        </div>
      </section>

      {/* Section 2: 1px Hairline Divided 3-Tier Cards */}
      <section
        id="tiers"
        className={`scroll-mt-16 grid gap-4 ${
          highlightedSection === "tiers" ? "rounded-[calc(var(--tpl-radius)+2px)] ring-1 ring-[var(--tpl-accent)] ring-offset-4 ring-offset-[var(--tpl-canvas)]" : ""
        }`}
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-border)] @3xl:grid-cols-3">
          {PLANS.map((plan) => {
            const totalMonthly = computeTotal(plan);
            const annualSave = computeAnnualSavings(plan);
            const isChosen = selectedPlanId === plan.id;
            const features = isZh ? plan.featuresZh : plan.featuresEn;

            return (
              <article
                key={plan.id}
                className={`grid content-between gap-6 p-6 transition-colors ${
                  plan.featured ? "bg-[var(--tpl-elevated)]" : "bg-[var(--tpl-surface)]"
                }`}
              >
                <div className="grid gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-[var(--tpl-ink)]">
                      {isZh ? plan.nameZh : plan.nameEn}
                    </h2>
                    {plan.featured ? (
                      <span className="rounded-full bg-[var(--tpl-accent)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tpl-accent-fg)]">
                        {isZh ? "推荐方案" : "Most popular"}
                      </span>
                    ) : null}
                  </div>

                  <div className="grid gap-1">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className="text-3xl font-semibold tabular-nums text-[var(--tpl-ink)]"
                        style={{ fontFamily: "var(--tpl-font-mono)" }}
                      >
                        {curr.symbol}
                        {totalMonthly}
                      </span>
                      <span className="text-xs text-[var(--tpl-muted)]">
                        {isZh ? "/ 月" : "/ month"}
                      </span>
                    </div>
                    <div
                      className="text-[11px] tabular-nums text-[var(--tpl-muted)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      {isZh ? plan.includedEventsZh : plan.includedEventsEn}
                      {yearly
                        ? isZh
                          ? ` · 省 ${curr.symbol}${annualSave}/年`
                          : ` · saves ${curr.symbol}${annualSave}/yr`
                        : ""}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                    {isZh ? plan.descZh : plan.descEn}
                  </p>

                  <ul className="grid gap-2.5 border-t border-[var(--tpl-border)] pt-4 text-xs">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[var(--tpl-ink)]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlanId(plan.id);
                    setConfirmedCheckout(false);
                  }}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[calc(var(--tpl-radius)-2px)] py-2.5 text-xs font-medium transition-opacity hover:opacity-90 ${
                    plan.featured || isChosen
                      ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                      : "border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)]"
                  }`}
                >
                  <span>
                    {isChosen
                      ? isZh
                        ? "已选定此方案"
                        : "Plan selected"
                      : isZh
                        ? `选择${plan.nameZh}`
                        : `Select ${plan.nameEn}`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Interactive Selected-Plan Confirmation Summary Bar */}
        {selectedPlan ? (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--tpl-radius)] border border-[var(--tpl-accent)] bg-[var(--tpl-surface)] px-5 py-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tpl-ok)]" />
              <div className="grid gap-0.5">
                <div className="text-xs font-semibold text-[var(--tpl-ink)]">
                  {confirmedCheckout
                    ? isZh
                      ? `已生成「${selectedPlan.nameZh}」沙盒账单草稿`
                      : `Sandbox billing quote ready for ${selectedPlan.nameEn}`
                    : isZh
                      ? `已选方案：${selectedPlan.nameZh}（${yearly ? "按年结算" : "按月结算"} · ${activePack.labelZh}）`
                      : `Selected: ${selectedPlan.nameEn} (${yearly ? "Annual" : "Monthly"} · ${activePack.labelEn})`}
                </div>
                <div
                  className="text-xs tabular-nums text-[var(--tpl-muted)]"
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                >
                  {isZh
                    ? `月均合计 ${curr.symbol}${computeTotal(selectedPlan)} / 月 · 年度预估 ${curr.symbol}${(computeTotal(selectedPlan) * 12).toLocaleString("en-US")} (${currency})`
                    : `Estimated ${curr.symbol}${computeTotal(selectedPlan)} / mo · ${curr.symbol}${(computeTotal(selectedPlan) * 12).toLocaleString("en-US")} / yr (${currency})`}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmedCheckout(true)}
                className="cursor-pointer rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-accent)] px-3.5 py-1.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
              >
                {confirmedCheckout
                  ? isZh
                    ? "报价单已就绪"
                    : "Quote confirmed"
                  : isZh
                    ? "生成方案报价单"
                    : "Generate quote"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlanId(null);
                  setConfirmedCheckout(false);
                }}
                aria-label={isZh ? "取消已选方案" : "Clear selected plan"}
                className="inline-flex cursor-pointer items-center gap-1 rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1.5 text-xs text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
              >
                <X className="h-3.5 w-3.5" />
                <span>{isZh ? "取消" : "Clear"}</span>
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
