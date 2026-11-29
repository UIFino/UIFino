"use client";

import { useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";

const TIERS = [
  {
    id: "starter",
    nameEn: "Standard",
    nameZh: "标准启航版",
    monthly: 0,
    yearly: 0,
    summaryEn: "Instant API keys, multi-currency checkout, and zero platform fee on initial volume.",
    summaryZh: "免费获取 API 密钥与全球多币种收单接口，起步阶段零固定月租。",
    bulletsEn: ["100K monthly webhook events", "135+ settlement currencies", "Standard 48h payouts"],
    bulletsZh: ["每月 10 万次 Webhook 回调", "支持 135+ 全球结算币种", "T+2 标准银行清分周期"],
    recommended: false
  },
  {
    id: "growth",
    nameEn: "Growth",
    nameZh: "成长商业版",
    monthly: 79,
    yearly: 63,
    summaryEn: "Usage-based billing meters, smart retry dunning, and automated tax calculation.",
    summaryZh: "支持按量阶梯计费、失败自动重试扣款与全球增值税率自动核算。",
    bulletsEn: [
      "Real-time usage metering",
      "Smart failure retries & recovery",
      "Role-based treasury permissions",
      "99.99% multi-region gateway SLA"
    ],
    bulletsZh: [
      "毫秒级按量用量计量上报",
      "智能拒付挽回与重试引擎",
      "财务团队细粒度分权审批",
      "99.99% 跨区容灾高可用保障"
    ],
    recommended: true
  },
  {
    id: "scale",
    nameEn: "Scale Enterprise",
    nameZh: "规模企业版",
    monthly: 299,
    yearly: 239,
    summaryEn: "Custom interchange pricing, dedicated account routing, and SOC2 compliance exports.",
    summaryZh: "提供定制卡组织费率、专有清算通道路由及合规审计报表导出。",
    bulletsEn: [
      "Custom interchange++ pricing",
      "Isolated multi-entity ledgers",
      "Dedicated solutions engineer"
    ],
    bulletsZh: ["定制 Interchange++ 费率", "多法人主体独立分类总账", "专属金融架构师响应支持"],
    recommended: false
  }
] as const;

export function TierCards({
  isZh = false,
  highlightedSection
}: {
  readonly isZh?: boolean;
  readonly highlightedSection?: string;
}) {
  const [yearly, setYearly] = useState(true);
  const [addonMillions, setAddonMillions] = useState(5); // 5 -> 500K events ($15/mo addon)
  const addonCost = addonMillions * 4;
  const addonLabel = addonMillions >= 10 ? `${(addonMillions / 10).toFixed(1)}M` : `${addonMillions * 100}K`;

  return (
    <section
      id="tiers"
      className={`grid gap-8 border-b border-[var(--stp-border)] pb-12 transition-all ${
        highlightedSection === "billing" || highlightedSection === "tiers"
          ? "ring-1 ring-[var(--stp-accent)]/40 ring-offset-4 ring-offset-[var(--stp-canvas)]"
          : ""
      }`}
    >
      {/* Header + Yearly Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--stp-mint)]">
            {isZh ? "金融级透明费率" : "PREDICTABLE INFRASTRUCTURE BILLING"}
          </span>
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--stp-ink)]">
            {isZh ? "按业务规模弹性计费的支付架构" : "Clear pricing built for global revenue teams"}
          </h1>
        </div>

        <div className="inline-flex items-center border border-[var(--stp-border)] bg-[var(--stp-surface)] p-0.5">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors ${
              !yearly ? "bg-[var(--stp-elevated)] text-[var(--stp-ink)]" : "text-[var(--stp-muted)]"
            }`}
          >
            {isZh ? "按月计费" : "Monthly"}
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors ${
              yearly ? "bg-[var(--stp-accent)] text-[var(--stp-accent-fg)]" : "text-[var(--stp-muted)]"
            }`}
          >
            {isZh ? "按年预付 · 立省 20%" : "Annual · Save 20%"}
          </button>
        </div>
      </div>

      {/* Usage Add-on Metered Slider */}
      <div className="grid gap-3 border border-[var(--stp-border)] bg-[var(--stp-surface)] p-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="grid gap-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--stp-ink)]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--stp-accent)]" />
            <span>
              {isZh ? "按量附加事件包（实时叠加计算）" : "Metered Event Add-on Capacity"}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={addonMillions}
            onChange={(e) => setAddonMillions(Number(e.target.value))}
            aria-label="Event quota add-on"
            className="w-full accent-[var(--stp-accent)]"
          />
        </div>
        <div className="flex items-baseline gap-2 border border-[var(--stp-border)] bg-[var(--stp-canvas)] px-3.5 py-2 font-mono tabular-nums">
          <span className="text-sm font-semibold text-[var(--stp-mint)]">{addonLabel}</span>
          <span className="text-xs text-[var(--stp-muted)]">events · +${addonCost}/mo</span>
        </div>
      </div>

      {/* 3-Tier Divided Pricing Grid */}
      <div className="grid grid-cols-1 border-t border-l border-[var(--stp-border)] lg:grid-cols-3">
        {TIERS.map((tier) => {
          const base = yearly ? tier.yearly : tier.monthly;
          const total = base + addonCost;
          const bullets = isZh ? tier.bulletsZh : tier.bulletsEn;
          return (
            <article
              key={tier.id}
              className={`grid content-between gap-6 border-r border-b border-[var(--stp-border)] p-6 ${
                tier.recommended ? "bg-[var(--stp-elevated)]" : "bg-[var(--stp-surface)]"
              }`}
            >
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[var(--stp-ink)]">
                    {isZh ? tier.nameZh : tier.nameEn}
                  </h2>
                  {tier.recommended ? (
                    <span className="bg-[var(--stp-accent-soft)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--stp-mint)]">
                      {isZh ? "主力推荐" : "Most Popular"}
                    </span>
                  ) : null}
                </div>

                <div className="grid gap-0.5">
                  <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                    <span className="text-3xl font-semibold text-[var(--stp-ink)]">${total}</span>
                    <span className="text-xs text-[var(--stp-muted)]">
                      {isZh ? "/ 月（含事件包）" : "/ mo incl. add-on"}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--stp-muted)]">
                    Base ${base} + ${addonCost} usage
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[var(--stp-muted)]">
                  {isZh ? tier.summaryZh : tier.summaryEn}
                </p>

                <ul className="grid gap-2 border-t border-[var(--stp-border)] pt-4 text-xs">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-[var(--stp-ink)]/90">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--stp-mint)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`w-full cursor-pointer py-2.5 text-xs font-medium transition-opacity hover:opacity-90 ${
                  tier.recommended
                    ? "bg-[var(--stp-accent)] text-[var(--stp-accent-fg)]"
                    : "border border-[var(--stp-border)] bg-[var(--stp-canvas)] text-[var(--stp-ink)]"
                }`}
              >
                {isZh ? `选择 ${tier.nameZh}` : `Start with ${tier.nameEn}`}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
