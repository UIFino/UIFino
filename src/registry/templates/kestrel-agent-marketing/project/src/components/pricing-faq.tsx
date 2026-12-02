"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Users,
  Workflow
} from "lucide-react";

export interface PricingSectionProps {
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}

interface PricingTier {
  readonly id: string;
  readonly monthlyPrice: number;
  readonly annualPrice: number;
  readonly descEn: string;
  readonly descZh: string;
  readonly ctaEn: string;
  readonly ctaZh: string;
  readonly ctaPath: string;
  readonly featuresEn: readonly string[];
  readonly featuresZh: readonly string[];
}

const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "starter",
    monthlyPrice: 19,
    annualPrice: 15,
    descEn: "Built for individual operators or small squads validating agent automation.",
    descZh: "适合独立工程师与精干小队快速验证智能体自动化闭环。",
    ctaEn: "Start your free trial",
    ctaZh: "开启 14 天免费试用",
    ctaPath: "/signup",
    featuresEn: [
      "1 Autonomous Agent Included",
      "Standard Tool Connectors",
      "Basic Approval Flows",
      "14-Day Audit Retention"
    ],
    featuresZh: [
      "内含 1 套托管智能体实例",
      "标准工单与协作工具连接器",
      "基础人工审批流",
      "14 天完整操作审计留存"
    ]
  },
  {
    id: "growth",
    monthlyPrice: 79,
    annualPrice: 63,
    descEn: "Designed for scaling engineering and ops teams running governed production flows.",
    descZh: "面向规模化研发与运维团队，提供多智能体协同与细粒度护栏。",
    ctaEn: "Contact sales",
    ctaZh: "预约架构师咨询",
    ctaPath: "/signup",
    featuresEn: [
      "Up to 8 Autonomous Agents",
      "Multi-Agent Orchestration",
      "Custom Guardrail Policies",
      "90-Day Audit Retention",
      "Cost & ROI Telemetry"
    ],
    featuresZh: [
      "支持最多 8 套并发智能体",
      "跨工具多智能体协同编排",
      "自定义护栏策略与审批分级",
      "90 天合规审计日志归档",
      "执行耗时与投入产出看板"
    ]
  }
];

const LEFT_HIGHLIGHTS = [
  {
    id: "guardrails",
    icon: ShieldCheck,
    en: "Built-in Guardrails",
    zh: "内置策略护栏"
  },
  {
    id: "orchestration",
    icon: Workflow,
    en: "Agent Orchestration",
    zh: "多智能体编排"
  },
  {
    id: "hitl",
    icon: Users,
    en: "Human-in-the-Loop",
    zh: "关键节点人工复核"
  }
] as const;

export function PricingSection({
  isZh = false,
  onNavigate
}: PricingSectionProps) {
  const [annual, setAnnual] = useState(false);

  const handleLink = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="pricing"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-6 py-20 @md:py-28"
    >
      <div className="grid grid-cols-1 items-start gap-12 @3xl:grid-cols-12 @3xl:gap-10">
        {/* Left Sticky Value Column */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="@3xl:sticky @3xl:top-24 @3xl:col-span-5"
        >
          <p className="text-sm font-medium text-[var(--tpl-muted)]">
            {isZh
              ? "按业务规模弹性扩容，零隐藏计费项"
              : "Built for product teams scaling safely"}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--tpl-ink)] @md:text-[52px]">
            {isZh ? (
              <>
                定价清晰透明，
                <br />
                扩容毫无负担。
              </>
            ) : (
              <>
                Affordable pricing.
                <br />
                Easy scaling.
              </>
            )}
          </h2>

          <p className="mt-5 max-w-[400px] text-[15px] leading-relaxed text-[var(--tpl-muted)]">
            {isZh
              ? "从小范围场景起步验证自动化收益，随业务成熟逐步增加智能体席位，按需解锁企业级护栏、多代理协同与合规报表。"
              : "Start small to validate automation, add agents as your volume grows, and unlock enterprise guardrails, orchestration, and telemetry when you are ready."}
          </p>

          {/* Billing Period Toggle */}
          <div className="mt-7 inline-flex items-center rounded-xl bg-[var(--tpl-surface)] p-1 ring-1 ring-[var(--tpl-border)]">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                !annual
                  ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                  : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
              }`}
            >
              {isZh ? "按月付费" : "Monthly"}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                annual
                  ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                  : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
              }`}
            >
              <span>{isZh ? "按年付费" : "Annual"}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  annual
                    ? "bg-[var(--tpl-canvas)] text-[var(--tpl-ink)]"
                    : "bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                }`}
              >
                {isZh ? "省 20%" : "-20%"}
              </span>
            </button>
          </div>

          <ul className="mt-7 space-y-3">
            {LEFT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-2.5 text-sm font-medium text-[var(--tpl-ink)]"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[var(--tpl-muted)]"
                    aria-hidden="true"
                  />
                  <span>{isZh ? item.zh : item.en}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* Right Borderless Stacked Plan Cards */}
        <div className="grid grid-cols-1 gap-5 @3xl:col-span-7">
          {PRICING_TIERS.map((tier, idx) => {
            const activePrice = annual ? tier.annualPrice : tier.monthlyPrice;
            const features = isZh ? tier.featuresZh : tier.featuresEn;

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="rounded-2xl bg-[var(--tpl-surface)] p-6 @md:p-8"
              >
                <div className="grid grid-cols-1 items-center gap-7 @sm:grid-cols-12">
                  {/* Left: Price + Desc + CTA */}
                  <div className="@sm:col-span-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-[44px] font-bold tracking-[-0.03em] leading-none text-[var(--tpl-ink)] tabular-nums">
                        ${activePrice}
                      </span>
                      <span className="text-base font-medium text-[var(--tpl-muted)]">
                        {isZh ? "/月" : "/mo"}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--tpl-muted)]">
                      {isZh ? tier.descZh : tier.descEn}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={tier.ctaPath}
                        onClick={handleLink(tier.ctaPath)}
                        style={{ boxShadow: "var(--tpl-shadow-brand)" }}
                        className="inline-flex items-center justify-center rounded-lg bg-[var(--tpl-accent)] px-4 py-2.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
                      >
                        {isZh ? tier.ctaZh : tier.ctaEn}
                      </Link>
                    </div>
                  </div>

                  {/* Right: Circular Check Feature List */}
                  <ul className="space-y-3 @sm:col-span-6">
                    {features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm font-medium text-[var(--tpl-ink)]"
                      >
                        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--tpl-muted)] text-[var(--tpl-canvas)]">
                          <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FaqItem {
  readonly id: string;
  readonly qEn: string;
  readonly qZh: string;
  readonly aEn: string;
  readonly aZh: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-is-kestrel",
    qEn: "What is Kestrel?",
    qZh: "Kestrel 隼翼能为团队解决什么问题？",
    aEn: "Kestrel is a governed orchestration platform for autonomous AI agents. Teams define tool connectors, approval thresholds, and compliance rules so agents can triage requests, update systems, and ship repeatable work without bypassing human review.",
    aZh: "Kestrel 是一套面向生产环境的智能体编排与治理平台。团队可定义工具权限、审批阈值与合规护栏，让智能体自动分拣任务、操作业务系统并在高风险节点主动暂停等待人工拍板。"
  },
  {
    id: "who-is-it-for",
    qEn: "Who is Kestrel built for?",
    qZh: "哪些类型的团队最适合部署 Kestrel？",
    aEn: "Product engineering, operations, security, and customer support teams that want reliable multi-step automation while keeping strict role-based access control and verifiable audit trails.",
    aZh: "最适合有高频跨系统流转需求的研发、运维、合规与客服支持团队——既想释放重复人力，又要求每一笔外部操作都有清晰的权限隔离与可追溯审计日志。"
  },
  {
    id: "how-it-works",
    qEn: "How do approval guardrails work in production?",
    qZh: "生产环境中的护栏与人工审批是如何生效的？",
    aEn: "Every tool call passes through Kestrel's policy engine before execution. Read-only lookups complete automatically, while write actions above your configured spend or data-sensitivity threshold pause in the Approval Queue until an authorized reviewer signs off.",
    aZh: "每次工具调用前都会经过 Kestrel 策略引擎实时校验：只读查询可全自动完成，涉及资金变更、敏感数据导出或生产配置的写操作会自动挂起进入审批队列，由对应角色签核后才会放行。"
  },
  {
    id: "free-trial",
    qEn: "Is there a free trial available?",
    qZh: "是否提供免费试用？需要绑定信用卡吗？",
    aEn: "Yes. Every workspace starts with a full 14-day free trial including workflow templates, live audit streaming, and policy simulation—with no credit card required upfront.",
    aZh: "支持。所有新工作区均默认赠送 14 天完整试用期，包含工作流工坊、实时审计流与护栏沙箱回放，开通阶段无需绑定信用卡。"
  },
  {
    id: "support",
    qEn: "What kind of support and security reviews do you provide?",
    qZh: "你们提供哪些级别的技术支持与安全合规协助？",
    aEn: "Starter workspaces include responsive email support and documentation guides. Growth workspaces receive dedicated Slack channels, custom connector onboarding, SSO setup assistance, and SOC 2 security documentation.",
    aZh: "起步版提供工单与邮件响应及完整接入指南；成长版与企业版配备专属架构师频道、定制连接器联调支持、单点登录配置协助以及完整的合规审计文档包。"
  }
];

export function FaqSection({ isZh = false }: { readonly isZh?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faqs"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-6 py-20 @md:py-28"
    >
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Minimalist Person + Chat Bubble Emblem matching benchmark */}
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="mb-4"
        >
          <rect
            x="20"
            y="4"
            width="20"
            height="15"
            rx="4"
            fill="var(--tpl-bubble)"
          />
          <path
            d="M23 18L20 24L27 19Z"
            fill="var(--tpl-bubble)"
          />
          <circle cx="15" cy="25" r="5" fill="var(--tpl-ink)" />
          <path
            d="M6 39C6 34.0294 10.0294 31 15 31C19.9706 31 24 34.0294 24 39V41H6V39Z"
            fill="var(--tpl-ink)"
          />
        </svg>

        <h2 className="text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--tpl-ink)] @md:text-[52px]">
          {isZh ? "常见问题解答" : "Frequently Asked Questions"}
        </h2>
      </motion.div>

      <div className="mt-10 space-y-3.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl bg-[var(--tpl-surface)] transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-[15px] font-semibold text-[var(--tpl-ink)] @md:text-base">
                  {isZh ? item.qZh : item.qEn}
                </span>
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--tpl-ink)] text-[var(--tpl-canvas)] transition-transform duration-200">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-[var(--tpl-muted)] @md:max-w-[78ch]">
                      {isZh ? item.aZh : item.aEn}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
