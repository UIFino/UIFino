"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const PLANS = [
  {
    id: "free",
    nameEn: "Free",
    nameZh: "免费版",
    monthly: 0,
    yearly: 0,
    descEn: "For small engineering squads testing local-first workflows.",
    descZh: "适合早期小团队验证极速开发流程。",
    featuresEn: ["Up to 250 active issues", "Unlimited file attachments", "GitHub PR sync"],
    featuresZh: ["最多 250 个活跃任务", "无限量附件与代码块", "GitHub PR 自动流转"],
    featured: false
  },
  {
    id: "plus",
    nameEn: "Standard",
    nameZh: "标准协作版",
    monthly: 14,
    yearly: 11,
    descEn: "Full cycle analytics, automated triage rules, and unlimited teams.",
    descZh: "完整研发迭代统计、自动分派规则与不限数量研发子团队。",
    featuresEn: [
      "Unlimited issues & cycles",
      "Multi-team roadmap dependencies",
      "Slack & Linear-API webhooks",
      "99.95% edge SLA"
    ],
    featuresZh: [
      "无限量任务与迭代周期",
      "跨团队路线图依赖可视化",
      "Slack 与 Webhook 事件回传",
      "99.95% 边缘节点 SLA"
    ],
    featured: true
  },
  {
    id: "enterprise",
    nameEn: "Enterprise",
    nameZh: "企业私有版",
    monthly: 32,
    yearly: 26,
    descEn: "SAML SSO, SCIM provisioning, and dedicated multi-region isolation.",
    descZh: "支持企业单点登录、SCIM 目录同步与独立跨区隔离存储。",
    featuresEn: [
      "SAML 2.0 SSO & SCIM",
      "Audit logs & HIPAA BAA",
      "Dedicated VPC edge workers"
    ],
    featuresZh: ["SAML 2.0 单点登录", "审计日志与 HIPAA 合规", "独立 VPC 边缘节点"],
    featured: false
  }
] as const;

export function PricingMatrix({
  isZh = false,
  onSelectPlan
}: {
  readonly isZh?: boolean;
  readonly onSelectPlan?: (planId: string) => void;
}) {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="mx-auto max-w-[1120px] px-5 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-accent)]">
            {isZh ? "透明阶梯定价" : "PREDICTABLE PRICING"}
          </span>
          <h1 className="text-3xl font-medium tracking-[-0.025em] text-[var(--obs-ink)]">
            {isZh ? "按席位计费，无隐藏边缘流量税" : "Built to scale from five engineers to five thousand"}
          </h1>
        </div>

        {/* Billing Toggle */}
        <div className="inline-flex border border-[var(--obs-border)] bg-[var(--obs-surface)] p-0.5">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`cursor-pointer px-3 py-1 text-xs font-medium transition-colors ${
              !yearly ? "bg-[var(--obs-elevated)] text-[var(--obs-ink)]" : "text-[var(--obs-muted)]"
            }`}
          >
            {isZh ? "按月付" : "Monthly"}
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`cursor-pointer px-3 py-1 text-xs font-medium transition-colors ${
              yearly ? "bg-[var(--obs-accent)] text-[var(--obs-accent-fg)]" : "text-[var(--obs-muted)]"
            }`}
          >
            {isZh ? "按年付 · 省 20%" : "Yearly · Save 20%"}
          </button>
        </div>
      </div>

      {/* 1px Hairline Divided 3 Columns */}
      <div className="grid grid-cols-1 border-t border-l border-[var(--obs-border)] lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          const features = isZh ? plan.featuresZh : plan.featuresEn;
          return (
            <div
              key={plan.id}
              className={`grid content-between gap-6 border-r border-b border-[var(--obs-border)] p-6 ${
                plan.featured ? "bg-[var(--obs-elevated)]" : "bg-[var(--obs-surface)]"
              }`}
            >
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--obs-ink)]">
                    {isZh ? plan.nameZh : plan.nameEn}
                  </span>
                  {plan.featured ? (
                    <span className="bg-[var(--obs-accent-soft)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--obs-accent)]">
                      {isZh ? "团队推荐" : "Recommended"}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-semibold tabular-nums text-[var(--obs-ink)]">
                    ${price}
                  </span>
                  <span className="text-xs text-[var(--obs-muted)]">
                    {price === 0 ? (isZh ? "永久免费" : "forever") : isZh ? "/ 席位 / 月" : "/ member / mo"}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[var(--obs-muted)]">
                  {isZh ? plan.descZh : plan.descEn}
                </p>

                <ul className="grid gap-2 border-t border-[var(--obs-border)] pt-4 text-xs">
                  {features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-[var(--obs-ink)]/90">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--obs-accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan?.("/login")}
                className={`w-full cursor-pointer py-2 text-xs font-medium transition-opacity hover:opacity-90 ${
                  plan.featured
                    ? "bg-[var(--obs-accent)] text-[var(--obs-accent-fg)]"
                    : "border border-[var(--obs-border)] bg-[var(--obs-canvas)] text-[var(--obs-ink)]"
                }`}
              >
                {isZh ? "启用此方案" : `Choose ${plan.nameEn}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
