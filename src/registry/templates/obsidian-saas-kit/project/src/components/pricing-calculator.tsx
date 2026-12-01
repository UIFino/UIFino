"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Minus, Plus } from "lucide-react";

const PLANS = [
  {
    id: "starter",
    nameZh: "开源个人",
    nameEn: "Starter",
    monthlyPerSeat: 0,
    yearlyPerSeat: 0,
    descZh: "面向独立开发者与开源维护者，轻量管理个人项目与公开更新日志。",
    descEn: "For solo builders and open-source maintainers organizing public roadmaps.",
    featuresZh: [
      "最多 2 个活跃研发项目",
      "无限公开更新日志页面",
      "GitHub 仓库 PR 状态同步",
      "社区讨论与基础 Webhook"
    ],
    featuresEn: [
      "Up to 2 active workspaces",
      "Unlimited public changelog entries",
      "GitHub repository PR sync",
      "Community support & basic webhooks"
    ],
    featured: false
  },
  {
    id: "team",
    nameZh: "成长团队",
    nameEn: "Team",
    monthlyPerSeat: 15,
    yearlyPerSeat: 12,
    descZh: "适合持续迭代的产品与工程团队，提供完整周期排期、自动化规则与权限控制。",
    descEn: "For product and engineering squads running multi-team cycles and release pipelines.",
    featuresZh: [
      "无限迭代周期与跨团队路线图",
      "自定义状态流转与自动分派规则",
      "Slack、GitHub 与签名 Webhook 集成",
      "不限数量只读协作者免费加入"
    ],
    featuresEn: [
      "Unlimited cycles & cross-team roadmaps",
      "Automated triage & workflow rules",
      "Slack, GitHub, and signed webhooks",
      "Unlimited free read-only stakeholders"
    ],
    featured: true
  },
  {
    id: "enterprise",
    nameZh: "企业专享",
    nameEn: "Enterprise",
    monthlyPerSeat: 30,
    yearlyPerSeat: 24,
    descZh: "满足中大型研发组织的统一身份治理、细粒度审计与专属数据驻留要求。",
    descEn: "For organizations requiring SAML SSO, SCIM provisioning, audit logs, and residency controls.",
    featuresZh: [
      "SAML 2.0 单点登录与 SCIM 目录同步",
      "细粒度团队权限模板与全量操作审计",
      "自定义数据驻留区域与年度安全审查",
      "专属客户技术支持与迁移协助"
    ],
    featuresEn: [
      "SAML 2.0 SSO & SCIM directory sync",
      "Granular role policies & full audit exports",
      "Regional data residency & security reviews",
      "Dedicated onboarding & migration engineer"
    ],
    featured: false
  }
] as const;

const PROCUREMENT_FAQS = [
  {
    id: "guest-seats",
    qZh: "只读成员和外部协作者是否计入付费席位？",
    qEn: "Do read-only stakeholders or external guests count as paid seats?",
    aZh: "不计费。只有具备创建和变更研发任务权限的核心成员计入席位，产品干系人、测试查看者与更新日志订阅者均可免费加入。",
    aEn: "No. Only members who create and transition issues require paid seats. Stakeholders, viewers, and changelog subscribers join at no cost."
  },
  {
    id: "annual-switch",
    qZh: "团队中途增减成员时，按年付费账单如何折算？",
    qEn: "How are seat changes prorated on annual billing?",
    aZh: "新增席位按当期剩余天数折算补差；移除成员后，未使用时长会自动转为账户余额，在下次续费时直接抵扣。",
    aEn: "Added seats are prorated for the remaining billing days. Removed seats generate automatic workspace credit applied to your next invoice."
  },
  {
    id: "invoice-po",
    qZh: "成长团队和企业专享是否支持对公转账与年度发票？",
    qEn: "Do you support bank transfers, purchase orders, and annual invoicing?",
    aZh: "20 席位以上的按年付费订单均支持对公银行转账、采购单（PO）以及合规增值税专用发票，无需绑定个人信用卡。",
    aEn: "Annual subscriptions with 20 or more seats support ACH/wire transfers, purchase orders, and consolidated tax invoices."
  },
  {
    id: "data-export",
    qZh: "如果未来需要迁移，数据是否支持无锁定全量导出？",
    qEn: "Can we export all issues, comments, and history without lock-in?",
    aZh: "任何套餐均支持一键导出标准 JSON 与 CSV 格式的完整需求记录、评论历史和附件清单，随时可迁移。",
    aEn: "Every plan includes full JSON and CSV exports for issues, cycles, comments, and attachments with zero lock-in."
  }
] as const;

export function PricingCalculator({
  isZh = false,
  onSelectPlan
}: {
  readonly isZh?: boolean;
  readonly onSelectPlan?: (path: string) => void;
}) {
  const [yearly, setYearly] = useState(true);
  const [seats, setSeats] = useState(20);
  const [openFaqId, setOpenFaqId] = useState<string>(PROCUREMENT_FAQS[0].id);

  const clampSeats = (next: number) => Math.min(100, Math.max(5, next));
  const teamUnitPrice = yearly ? 12 : 15;
  const teamMonthlyTotal = seats * teamUnitPrice;
  const annualSavings = seats * (15 - 12) * 12;

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-10 @sm:px-6 @lg:py-12">
      {/* Header + Billing Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--tpl-border)] pb-6">
        <div className="grid gap-1.5">
          <span className="text-xs font-medium text-[var(--tpl-accent)]">
            {isZh ? "透明按席位定价" : "Simple per-seat pricing"}
          </span>
          <h1
            className="text-3xl font-medium tracking-[-0.03em] text-[var(--tpl-ink)] @sm:text-4xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? "随团队规模平滑扩展的研发套餐" : "Pricing that scales cleanly with your team"}
          </h1>
          <p className="max-w-xl text-xs leading-relaxed text-[var(--tpl-muted)] @sm:text-sm">
            {isZh
              ? "拖动下方席位滑块实时估算月度费用，所有只读协作者永久免费。"
              : "Adjust active seats below to estimate team cost in real time. Read-only viewers are always free."}
          </p>
        </div>

        {/* Monthly / Yearly Toggle */}
        <div
          className="inline-flex rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-0.5"
          role="group"
          aria-label={isZh ? "计费周期" : "Billing cycle"}
        >
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`cursor-pointer rounded-[calc(var(--tpl-radius)-2px)] px-3 py-1.5 text-xs font-medium transition-colors ${
              !yearly
                ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
            }`}
          >
            {isZh ? "按月付费" : "Monthly"}
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`cursor-pointer rounded-[calc(var(--tpl-radius)-2px)] px-3 py-1.5 text-xs font-medium transition-colors ${
              yearly
                ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
            }`}
          >
            {isZh ? "按年付费 · 立省 20%" : "Annual · Save 20%"}
          </button>
        </div>
      </div>

      {/* Interactive Team Seat Slider Bar (5 - 100 seats) */}
      <div className="mt-6 grid gap-4 rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-4 @sm:p-5 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-center">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="cadence-seats-slider" className="text-xs font-medium text-[var(--tpl-ink)]">
              {isZh ? "团队活跃席位数量" : "Active team seats"}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSeats((s) => clampSeats(s - 5))}
                aria-label={isZh ? "减少 5 席位" : "Decrease 5 seats"}
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)]"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span
                className="min-w-[74px] text-center text-sm font-semibold tabular-nums text-[var(--tpl-ink)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {seats} {isZh ? "席位" : "seats"}
              </span>
              <button
                type="button"
                onClick={() => setSeats((s) => clampSeats(s + 5))}
                aria-label={isZh ? "增加 5 席位" : "Increase 5 seats"}
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)]"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          <input
            id="cadence-seats-slider"
            type="range"
            min={5}
            max={100}
            step={1}
            value={seats}
            onChange={(e) => setSeats(clampSeats(Number(e.target.value)))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--tpl-border)] accent-[var(--tpl-accent)]"
          />

          <div
            className="flex justify-between text-[11px] tabular-nums text-[var(--tpl-muted)]"
            style={{ fontFamily: "var(--tpl-font-mono)" }}
          >
            <span>5</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
        </div>

        <div className="grid gap-1 border-t border-[var(--tpl-border)] pt-3 @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-6 @2xl:text-right">
          <span className="text-[11px] text-[var(--tpl-muted)]">
            {isZh ? "成长团队预估月费" : "Estimated Team plan total"}
          </span>
          <div className="flex items-baseline gap-1.5 @2xl:justify-end">
            <span
              className="text-2xl font-semibold tabular-nums text-[var(--tpl-ink)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              ${teamMonthlyTotal.toLocaleString("en-US")}
            </span>
            <span className="text-xs text-[var(--tpl-muted)]">{isZh ? "/ 月" : "/ mo"}</span>
          </div>
          <span className="text-[11px] tabular-nums text-[var(--tpl-ok)]">
            {yearly
              ? isZh
                ? `按年结算每年节省 $${annualSavings.toLocaleString("en-US")}`
                : `Saves $${annualSavings.toLocaleString("en-US")} per year on annual billing`
              : isZh
                ? `切换年付可省 $${annualSavings.toLocaleString("en-US")}/年`
                : `Switch to annual to save $${annualSavings.toLocaleString("en-US")}/yr`}
          </span>
        </div>
      </div>

      {/* Three-Tier 1px Hairline Divided Pricing Grid */}
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-border)] @3xl:grid-cols-3">
        {PLANS.map((plan) => {
          const unitPrice = yearly ? plan.yearlyPerSeat : plan.monthlyPerSeat;
          const totalMonthly = unitPrice * seats;
          const features = isZh ? plan.featuresZh : plan.featuresEn;

          return (
            <div
              key={plan.id}
              className={`grid content-between gap-6 p-6 ${
                plan.featured ? "bg-[var(--tpl-elevated)]" : "bg-[var(--tpl-surface)]"
              }`}
            >
              <div className="grid gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--tpl-ink)]">
                    {isZh ? plan.nameZh : plan.nameEn}
                  </span>
                  {plan.featured ? (
                    <span className="rounded-full bg-[var(--tpl-accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tpl-accent)]">
                      {isZh ? "推荐方案" : "Recommended"}
                    </span>
                  ) : null}
                </div>

                <div className="grid gap-1">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="text-3xl font-semibold tabular-nums text-[var(--tpl-ink)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      ${unitPrice}
                    </span>
                    <span className="text-xs text-[var(--tpl-muted)]">
                      {unitPrice === 0
                        ? isZh
                          ? "永久免费"
                          : "free forever"
                        : isZh
                          ? "/ 席位 / 月"
                          : "/ seat / mo"}
                    </span>
                  </div>
                  <div
                    className="text-[11px] tabular-nums text-[var(--tpl-muted)]"
                    style={{ fontFamily: "var(--tpl-font-mono)" }}
                  >
                    {unitPrice === 0
                      ? isZh
                        ? "适合个人与开源协作"
                        : "No credit card required"
                      : isZh
                        ? `${seats} 席位合计 $${totalMonthly.toLocaleString("en-US")} / 月`
                        : `$${totalMonthly.toLocaleString("en-US")} / mo for ${seats} seats`}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                  {isZh ? plan.descZh : plan.descEn}
                </p>

                <ul className="grid gap-2.5 border-t border-[var(--tpl-border)] pt-4 text-xs">
                  {features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-[var(--tpl-ink)]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/login"
                onClick={(e) => {
                  if (onSelectPlan) {
                    e.preventDefault();
                    onSelectPlan("/login");
                  }
                }}
                className={`block w-full rounded-[var(--tpl-radius)] py-2 text-center text-xs font-medium transition-opacity hover:opacity-90 ${
                  plan.featured
                    ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                    : "border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)]"
                }`}
              >
                {plan.id === "starter"
                  ? isZh
                    ? "免费开始使用"
                    : "Start for free"
                  : plan.id === "team"
                    ? isZh
                      ? "开启 14 天团队试用"
                      : "Start 14-day team trial"
                    : isZh
                      ? "预约企业方案顾问"
                      : "Contact enterprise team"}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Collapsible Procurement FAQ Accordion */}
      <div className="mt-10 grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-lg font-medium tracking-[-0.02em] text-[var(--tpl-ink)]">
            {isZh ? "采购与计费常见问题" : "Procurement & billing FAQ"}
          </h2>
          <p className="text-xs text-[var(--tpl-muted)]">
            {isZh
              ? "关于席位计算、对公付款与数据导出的直接说明。"
              : "Direct answers on seat metering, annual invoicing, and workspace portability."}
          </p>
        </div>

        <div className="divide-y divide-[var(--tpl-border)] overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]">
          {PROCUREMENT_FAQS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--tpl-elevated)]/60"
                >
                  <span className="text-xs font-medium text-[var(--tpl-ink)] @sm:text-sm">
                    {isZh ? item.qZh : item.qEn}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--tpl-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--tpl-accent)]" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="border-t border-[var(--tpl-border)]/70 bg-[var(--tpl-canvas)]/45 px-5 py-3.5 text-xs leading-relaxed text-[var(--tpl-muted)]">
                    {isZh ? item.aZh : item.aEn}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
