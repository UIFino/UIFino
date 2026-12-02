"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Database,
  GitMerge,
  Plug,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow
} from "lucide-react";
import { TiltedShowcase } from "./tilted-showcase";

interface StudioStep {
  readonly id: "connect" | "rules" | "route";
  readonly tabEn: string;
  readonly tabZh: string;
  readonly titleEn: string;
  readonly titleZh: string;
  readonly descEn: string;
  readonly descZh: string;
  readonly badges: readonly {
    readonly label: string;
    readonly dot: string;
  }[];
  readonly iconBg: string;
}

const STUDIO_STEPS: readonly [StudioStep, ...StudioStep[]] = [
  {
    id: "connect",
    tabEn: "Connect Data",
    tabZh: "接入数据",
    titleEn: "Connect Data",
    titleZh: "连接业务数据源",
    descEn: "Link CRMs, helpdesks, and internal APIs to give agents scoped, role-based access.",
    descZh: "接入 CRM、客服工单与内部接口，按最小权限授予智能体只读或审批后写入能力。",
    badges: [
      { label: "Salesforce", dot: "#0ea5e9" },
      { label: "HubSpot", dot: "#f97316" },
      { label: "Sheets", dot: "#22c55e" }
    ],
    iconBg: "#2563eb"
  },
  {
    id: "rules",
    tabEn: "Trigger Rules",
    tabZh: "编排触发器",
    titleEn: "Trigger Rules",
    titleZh: "配置确定性触发规则",
    descEn: "Combine webhook schedules, confidence thresholds, and conditional branches with zero glue code.",
    descZh: "自由组合事件钩子、置信度阈值与条件分支，无需编写脆弱的胶水脚本。",
    badges: [
      { label: "Webhooks", dot: "#8b5cf6" },
      { label: "Linear", dot: "#6366f1" },
      { label: "Cron", dot: "#14b8a6" }
    ],
    iconBg: "#7c3aed"
  },
  {
    id: "route",
    tabEn: "Route Approvals",
    tabZh: "路由审批人",
    titleEn: "Route Approvals",
    titleZh: "自动路由审批签署",
    descEn: "Pause high-impact mutations and dispatch clean sign-off cards to finance or legal owners.",
    descZh: "高额退款或对外发布自动暂停并派发清晰签署卡片给财务或法务负责人。",
    badges: [
      { label: "Slack", dot: "#ec4899" },
      { label: "Okta", dot: "#2563eb" },
      { label: "Audit Log", dot: "#16a34a" }
    ],
    iconBg: "#059669"
  }
];

const SUB_FEATURES = [
  {
    icon: Workflow,
    titleEn: "Workflow Automation",
    titleZh: "端到端流程自动化",
    descEn: "Automate campaign briefs, renewal tickets, and CRM updates without manual handoffs.",
    descZh: "自动串联运营简报、续费工单与 CRM 状态同步，告别人工复制粘贴。"
  },
  {
    icon: Plug,
    titleEn: "Integration Fabric",
    titleZh: "企业级连接器总线",
    descEn: "Connect CRMs, service desks, data warehouses, and cloud apps with scoped tokens.",
    descZh: "以细粒度凭证统一连接 CRM、客服平台、数据仓库与云端业务系统。"
  },
  {
    icon: UserCheck,
    titleEn: "Human-in-the-Loop",
    titleZh: "关键节点人工介入",
    descEn: "Add reviews, approvals, and escalations on sensitive actions without slowing work.",
    descZh: "在敏感写操作前嵌入轻量复核与升级审批，守住风险底线不拖慢节奏。"
  }
] as const;

export function ScaleBento({ isZh = false }: { readonly isZh?: boolean }) {
  const [stepId, setStepId] = useState<StudioStep["id"]>("connect");
  const activeStep = STUDIO_STEPS.find((s) => s.id === stepId) ?? STUDIO_STEPS[0];

  return (
    <section id="product" className="scroll-mt-20 py-14 @md:py-24 @3xl:py-32">
      <div className="mx-auto max-w-7xl px-4 @md:px-8">
        {/* Built for Speed Header */}
        <div className="max-w-2xl">
          <h2
            className="text-3xl font-bold tracking-[-0.03em] leading-[1.03] text-[var(--tpl-ink)] @md:text-4xl @3xl:text-6xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? (
              <>
                为极速交付构建，
                <br />
                为规模扩张设计。
              </>
            ) : (
              <>
                Built for Speed
                <br />
                Designed for Scale
              </>
            )}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-[var(--tpl-muted)] @md:text-lg">
            {isZh
              ? "在团队原有工具体系内编排自主智能体，自动规划步骤、调用业务接口并回传可审计的执行结果。"
              : "Deploy AI agents that plan, act through your tools, and report outcomes—without changing how your teams work."}
          </p>
        </div>

        {/* Dual Tilted Speed List Showcase */}
        <TiltedShowcase variant="speed" isZh={isZh} />

        {/* 2-Column Precision Bento (Matches 05-bento-studio-orbit.png) */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--tpl-border)] border-y border-[var(--tpl-border)] @3xl:mt-16 @3xl:grid-cols-2 @3xl:divide-x @3xl:divide-y-0">
          {/* Left: Workflow Studio */}
          <div className="flex flex-col justify-between pt-8 pb-0 @3xl:pr-10">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "工作流编排工坊" : "Workflow Studio"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "围绕真实业务流程设计、发布并定制研发、营收与客服智能体。"
                  : "Design, launch, and customize AI agents for product, revenue, support, and ops around your workflows."}
              </p>
            </div>

            {/* Rounded-Top Grey Stage with Floating Interactive Step Card */}
            <div className="mx-auto mt-8 flex w-full max-w-[400px] flex-col justify-between rounded-t-2xl border-x border-t border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-4 pt-4 pb-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.22 }}
                  className="rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: activeStep.iconBg }}
                    >
                      {activeStep.id === "connect" ? (
                        <Database className="h-3.5 w-3.5" />
                      ) : activeStep.id === "rules" ? (
                        <GitMerge className="h-3.5 w-3.5" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0 grid gap-1.5">
                      <div className="text-sm font-semibold text-[var(--tpl-ink)]">
                        {isZh ? activeStep.titleZh : activeStep.titleEn}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                        {isZh ? activeStep.descZh : activeStep.descEn}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {activeStep.badges.map((badge) => (
                          <span
                            key={badge.label}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--tpl-ink)]"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: badge.dot }}
                            />
                            <span>{badge.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Step Switcher Pills */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
                {STUDIO_STEPS.map((step) => {
                  const active = step.id === activeStep.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepId(step.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        active
                          ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                          : "border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                      }`}
                    >
                      {isZh ? step.tabZh : step.tabEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Multi-Agent Orchestration with Concentric Orbit Rings */}
          <div className="flex flex-col justify-between pt-8 pb-6 @3xl:pl-10">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "多智能体协同编排" : "Multi-Agent Orchestration"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "通过共享记忆、条件中断与审批节点，让多个专用智能体跨流程稳定协作。"
                  : "Coordinate multiple agents across workflows using shared memory, interrupts, and conditional logic."}
              </p>
            </div>

            {/* Concentric Orbit Ring Stage (Dead-Center Hub + Absolute Tilted Card) */}
            <div className="relative mt-6 flex h-[290px] w-full items-center justify-center overflow-hidden">
              {/* 4 Soft Concentric Rings */}
              {[256, 204, 152, 102].map((size, i) => (
                <div
                  key={size}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--tpl-border)]"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    opacity: 0.42 + i * 0.14,
                    background:
                      i === 3 ? "var(--tpl-canvas)" : "transparent",
                    boxShadow:
                      i === 3 ? "0 12px 30px rgba(0,0,0,0.08)" : undefined
                  }}
                />
              ))}

              {/* Dead-Center Pure Kestrel Emblem Disc */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-md">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 13.5L11.5 3.5L13.5 10.5L20 10.5L12.5 20.5L10.5 13.5H4Z"
                    fill="var(--tpl-ink)"
                  />
                </svg>
              </div>

              {/* Orbiting App Icon Tiles (Inner Ring — Crisp Vector Tool Icons) */}
              <div
                aria-hidden="true"
                className="kestrel-orbit-ring pointer-events-none absolute top-1/2 left-1/2 h-[152px] w-[152px] -translate-x-1/2 -translate-y-1/2"
              >
                {/* Emerald Data Sheet Icon */}
                <div className="kestrel-orbit-node absolute -top-4 left-1/2 -ml-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#16a34a" />
                    <path d="M7.5 9.5h9M7.5 13.5h9M11.5 9.5v7.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                {/* Rose Workspace Hub Icon */}
                <div className="kestrel-orbit-node absolute -bottom-4 left-1/2 -ml-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="#e11d48" />
                    <circle cx="12" cy="12" r="3.6" stroke="#ffffff" strokeWidth="1.9" />
                    <circle cx="16.8" cy="7.5" r="1.2" fill="#ffffff" />
                  </svg>
                </div>
              </div>

              {/* Orbiting App Icon Tiles (Outer Ring — Crisp Vector Tool Icons) */}
              <div
                aria-hidden="true"
                className="kestrel-orbit-ring-slow pointer-events-none absolute top-1/2 left-1/2 h-[228px] w-[228px] -translate-x-1/2 -translate-y-1/2"
              >
                {/* Sky Cloud Sync Infinity / Connector Icon */}
                <div className="kestrel-orbit-node-slow absolute top-1/2 -left-4 -mt-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7.5 16.5C5 16.5 3.5 14.7 3.5 12.2C3.5 9.8 5.2 8 7.5 8C9.7 8 11.1 10.3 12 12C12.9 13.7 14.3 16.5 16.5 16.5C18.8 16.5 20.5 14.7 20.5 12.2C20.5 9.8 18.8 8 16.5 8C14.3 8 12.9 10.3 12 12C11.1 13.7 9.7 16.5 7.5 16.5Z"
                      stroke="#0284c7"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                {/* Amber Automation Branch / Trigger Icon */}
                <div className="kestrel-orbit-node-slow absolute top-1/2 -right-4 -mt-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="4" fill="#d97706" />
                    <path d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z" fill="#ffffff" />
                  </svg>
                </div>
              </div>

              {/* Absolute-Positioned Floating Tilted Right Preview Card (Never Shifts Hub) */}
              <div
                className="pointer-events-none absolute right-2 bottom-5 z-20 hidden w-[192px] rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-3 shadow-lg @sm:block @md:right-4"
                style={{ transform: "rotate(-10deg)" }}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--tpl-ink)]">
                  <Sparkles className="h-3 w-3 text-[var(--tpl-muted)]" />
                  <span>{isZh ? "发布规划编排器" : "Launch Planner"}</span>
                </div>
                <p className="mt-1 text-[10px] leading-snug text-[var(--tpl-muted)]">
                  {isZh
                    ? "跨工具汇总发布简报并触发护栏核验。"
                    : "Synthesizes rollout briefs with live policy checks."}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--tpl-surface)] px-2 py-0.5 text-[9.5px] font-medium text-[var(--tpl-ink)]">
                  <ShieldCheck className="h-2.5 w-2.5 text-emerald-500" />
                  <span>{isZh ? "规则就绪模板" : "Ready-made flow"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Sub-Feature Row (Borderless) */}
        <div className="mt-10 grid grid-cols-1 gap-8 @2xl:grid-cols-3">
          {SUB_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.titleEn} className="grid content-start gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--tpl-ink)]">
                  <Icon className="h-4 w-4 text-[var(--tpl-ink)]" />
                  <span>{isZh ? feat.titleZh : feat.titleEn}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--tpl-muted)]">
                  {isZh ? feat.descZh : feat.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
