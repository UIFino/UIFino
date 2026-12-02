"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Plus, Sparkles, X } from "lucide-react";

interface FeatureModalItem {
  readonly id: "prebuilt" | "handoffs" | "guardrails";
  readonly titleEn: string;
  readonly titleZh: string;
  readonly summaryEn: string;
  readonly summaryZh: string;
  readonly bulletsEn: readonly string[];
  readonly bulletsZh: readonly string[];
}

const FEATURE_ITEMS: readonly [FeatureModalItem, ...FeatureModalItem[]] = [
  {
    id: "prebuilt",
    titleEn: "Prebuilt Agents, Tuned to Your Workflows",
    titleZh: "开箱即用的业务智能体，贴合团队现有流程",
    summaryEn:
      "Start with battle-tested templates for risk review, issue triage, and launch planning, then bind your live schemas and approval thresholds in minutes.",
    summaryZh:
      "内置风控审查、工单分派与发布规划等成熟智能体模板，几分钟即可接入内部数据结构并配置审批阈值。",
    bulletsEn: [
      "Deterministic step graphs with typed tool inputs",
      "Dry-run replay against historical tickets before launch",
      "Versioned agent prompts with instant rollback"
    ],
    bulletsZh: [
      "强类型工具入参与确定性步骤编排图",
      "上线前基于历史工单执行沙盒回放演练",
      "提示词与规则版本化管理，支持一键回滚"
    ]
  },
  {
    id: "handoffs",
    titleEn: "Automate Handoffs, Reduce Ops Friction",
    titleZh: "自动化跨工具交接，消除人工搬运摩擦",
    summaryEn:
      "Watch every execution stage stream live from context retrieval to final action, automatically escalating exceptions to the right human owner.",
    summaryZh:
      "从上下文拉取、规则校验到外部写入全程实时可视，遇到异常或超限项自动升级至对应业务负责人。",
    bulletsEn: [
      "Live step-by-step latency and tool-call telemetry",
      "Automatic retry with idempotency keys for external APIs",
      "Native Slack and Linear approval escalations"
    ],
    bulletsZh: [
      "实时查看每个执行环节耗时与工具调用状态",
      "外部接口自动幂等重试，避免重复写入",
      "原生对接 Slack 与协作看板进行审批升级"
    ]
  },
  {
    id: "guardrails",
    titleEn: "Approvals, Guardrails, and Full Auditability",
    titleZh: "内置审批、规则护栏与全链路可追溯审计",
    summaryEn:
      "Enforce brand voice, spend limits, and PII redaction before an agent commits a single change—backed by signed, immutable audit records.",
    summaryZh:
      "在智能体提交任何对外变更前强制执行品牌口径、金额上限与敏感信息脱敏校验，并沉淀签名不可篡改审计记录。",
    bulletsEn: [
      "Hardware-verified approval gates for high-impact actions",
      "Automated PII scrubbing and policy assertions on every run",
      "Exportable JSONL audit logs ready for compliance reviews"
    ],
    bulletsZh: [
      "高影响操作强制触发人工或硬件密钥签署门禁",
      "每次运行自动执行敏感信息脱敏与合规断言",
      "支持一键导出标准 JSONL 审计日志用于合规审查"
    ]
  }
];

function CustomerMark({ name }: { readonly name: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 py-3 text-[var(--tpl-ink)]/85 transition-opacity hover:opacity-100">
      {name === "Northwind" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18L12 5L20 18H15.5L12 12L8.5 18H4Z" fill="currentColor" />
        </svg>
      ) : name === "Helios" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ) : name === "Monolith" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="6" height="16" rx="1.5" fill="currentColor" />
          <rect x="13" y="8" width="7" height="12" rx="1.5" fill="currentColor" opacity="0.55" />
        </svg>
      ) : name === "Verve" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.5L12 18.5L19.5 6.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : name === "Solstice" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3A9 9 0 0 1 12 21V3Z" fill="currentColor" />
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,3 20,12 12,21 4,12" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      )}
      <span className="text-base font-semibold tracking-tight">{name}</span>
    </div>
  );
}

const CUSTOMER_BRANDS = [
  "Northwind",
  "Helios",
  "Monolith",
  "Verve",
  "Solstice",
  "Cinder"
] as const;

function StackedAgentsIllustration({ isZh }: { readonly isZh: boolean }) {
  return (
    <div
      className="relative h-[250px] w-full overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute inset-x-4 top-5 grid"
        style={{ transform: "rotateY(-10deg) rotateX(16deg) rotateZ(-4deg)" }}
      >
        {/* Back Card 1 */}
        <div className="rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-4 py-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--tpl-ink)]">
              {isZh ? "风控异常审查" : "Risk Analysis"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--tpl-badge-amber-border)] bg-[var(--tpl-badge-amber-bg)] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[var(--tpl-badge-amber-fg)]">
              <Clock className="h-2.5 w-2.5" />
              <span>40s</span>
            </span>
          </div>
        </div>

        {/* Middle Card 2 */}
        <div className="-mt-2.5 ml-2 rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-4 py-3 shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--tpl-ink)]">
              {isZh ? "工单自动分派" : "Issue Triage"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--tpl-badge-green-border)] bg-[var(--tpl-badge-green-bg)] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[var(--tpl-badge-green-fg)]">
              <Clock className="h-2.5 w-2.5" />
              <span>10s</span>
            </span>
          </div>
        </div>

        {/* Front Card 3 */}
        <div className="-mt-2.5 ml-4 grid gap-2.5 rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-4 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--tpl-ink)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--tpl-muted)]" />
              <span>{isZh ? "发布规划编排器" : "Launch Planner"}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--tpl-badge-red-border)] bg-[var(--tpl-badge-red-bg)] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[var(--tpl-badge-red-fg)]">
              <Clock className="h-2.5 w-2.5" />
              <span>120s</span>
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--tpl-muted)]">
            {isZh
              ? "结合产品变更、客户分段与历史交付数据，生成可直接审批的执行简报。"
              : "Creates clear, review-ready rollout briefs using live release data and policy rules."}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {(isZh ? ["计费审核", "SaaS", "发布流"] : ["Billing Ops", "SaaS", "Rollout"]).map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[var(--tpl-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--tpl-muted)]"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Soft Fade into Card Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background: "linear-gradient(to top, var(--tpl-surface) 12%, transparent 100%)"
        }}
      />
    </div>
  );
}

function LiveStepsIllustration({ isZh }: { readonly isZh: boolean }) {
  const steps = [
    { en: "Fetching Context", zh: "拉取业务上下文", time: "10s", done: true },
    { en: "Validating Policy", zh: "校验合规护栏", time: "20s", done: true },
    { en: "Performing Action", zh: "执行工具写入", time: "30s", done: true },
    { en: "Awaiting Sign-off", zh: "等待负责人签署", time: "40s", done: true },
    { en: "Generating Audit", zh: "生成审计报告", time: "50s", done: false }
  ] as const;

  return (
    <div
      className="relative h-[250px] w-full overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div
        className="mx-auto mt-3 w-[88%] rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-4 shadow-lg"
        style={{ transform: "rotateY(-12deg) rotateX(12deg) rotateZ(-8deg)" }}
      >
        <div className="mb-3 flex items-center gap-1.5 border-b border-[var(--tpl-border)] pb-2 text-xs font-semibold text-[var(--tpl-ink)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--tpl-muted)]" />
          <span>{isZh ? "发布规划编排器" : "Launch Planner"}</span>
        </div>

        <div className="grid gap-2.5">
          {steps.map((step) => (
            <div key={step.en} className="flex items-center justify-between gap-2 text-[11px]">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--tpl-ink)]">
                {step.done ? (
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                ) : (
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                  </span>
                )}
                <span>{isZh ? step.zh : step.en}</span>
              </span>
              <span className="font-mono text-[10px] tabular-nums text-[var(--tpl-muted)]">
                ≈ {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background: "linear-gradient(to top, var(--tpl-surface) 14%, transparent 100%)"
        }}
      />
    </div>
  );
}

function GuardrailShieldIllustration() {
  return (
    <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden">
      {/* Radial Halftone Dot Disc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[210px] w-[210px] rounded-full opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--tpl-muted) 1.3px, transparent 1.3px)",
          backgroundSize: "10px 10px",
          maskImage: "radial-gradient(circle, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0) 72%)",
          WebkitMaskImage: "radial-gradient(circle, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0) 72%)"
        }}
      />

      {/* 3D Frosted Emerald Fingerprint Shield SVG (Matches 03-features-3cards.png & 14-dark-features.png) */}
      <svg
        width="138"
        height="152"
        viewBox="0 0 140 156"
        fill="none"
        className="relative z-10 drop-shadow-[0_18px_24px_rgba(22,163,74,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kestrelShieldShell" x1="18" y1="12" x2="120" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#dcfce7" />
            <stop offset="50%" stopColor="#86efac" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="kestrelShieldBevel" x1="22" y1="16" x2="112" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#bbf7d0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Outer Beveled Shield Shell */}
        <path
          d="M70 10L122 30V74C122 109 98.5 135.5 70 146C41.5 135.5 18 109 18 74V30L70 10Z"
          fill="url(#kestrelShieldShell)"
          stroke="url(#kestrelShieldBevel)"
          strokeWidth="4"
        />

        {/* Inner Soft Glass Plate */}
        <path
          d="M70 20L112 36V73.5C112 103 93 125.5 70 135C47 125.5 28 103 28 73.5V36L70 20Z"
          fill="var(--tpl-canvas)"
          fillOpacity="0.35"
          stroke="#4ade80"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Crisp Emerald Fingerprint Ridges */}
        <g stroke="#22c55e" strokeWidth="4.2" strokeLinecap="round" fill="none">
          <path d="M51 64C51 53.5 59.5 45 70 45C80.5 45 89 53.5 89 64C89 75 87 86 82 95" />
          <path d="M58 65C58 58.2 63.4 53 70 53C76.6 53 82 58.2 82 65C82 77 78 90 71 101" />
          <path d="M65 66C65 63.2 67.2 61 70 61C72.8 61 75 63.2 75 66C75 76 70 88 62 97" />
          <path d="M52 76C52 83 50 89 47 94" />
          <path d="M61 75C60.5 82 57.5 89 53 95" />
        </g>
      </svg>
    </div>
  );
}

export function FeaturesTrio({ isZh = false }: { readonly isZh?: boolean }) {
  const [activeModal, setActiveModal] = useState<FeatureModalItem | null>(null);

  return (
    <div id="features" className="scroll-mt-20">
      {/* Customer Logo Wall (Matches 02-logos-light.png) */}
      <section className="mx-auto max-w-7xl px-4 py-12 @md:px-8 @md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-base font-medium text-[var(--tpl-ink)] @md:text-lg">
            {isZh
              ? "服务跨行业产品、运营与工程团队。"
              : "Trusted by modern operators across industries."}
          </p>
          <p className="mt-0.5 text-base text-[var(--tpl-muted)] @md:text-lg">
            {isZh
              ? "从早期试点到规模化落地，全程井然有序。"
              : "From pilot to scale without chaos."}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28 }}
          className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 @md:grid-cols-3"
        >
          {CUSTOMER_BRANDS.map((brand) => (
            <CustomerMark key={brand} name={brand} />
          ))}
        </motion.div>
      </section>

      {/* 3-Card Feature Trio Section (Matches 03-features-3cards.png & 14-dark-features.png) */}
      <section className="mx-auto max-w-7xl px-4 py-14 @md:px-8 @md:py-24 @3xl:py-32">
        <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-2 @3xl:items-end">
          <h2
            className="text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-[var(--tpl-ink)] @md:text-4xl @3xl:text-6xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? (
              <>
                为高速推进且重视
                <br />
                可控边界的团队而生。
              </>
            ) : (
              <>
                Built for Fast Moving
                <br />
                Teams That Need
                <br />
                Control.
              </>
            )}
          </h2>
          <p className="max-w-lg text-base leading-[1.6] text-[var(--tpl-muted)] @md:text-lg @3xl:justify-self-end">
            {isZh
              ? "智能体直接运行在团队现有工具链中，内置人工审批、品牌与策略护栏以及全链路审计，每一步行动都有据可查、结果可问责。"
              : "Agents work inside your existing tools, with built-in approvals, brand and policy guardrails, and full traceability. Every action is auditable, every outcome accountable."}
          </p>
        </div>

        {/* Borderless Soft Grey 3-Card Row */}
        <div className="mt-12 grid grid-cols-1 gap-4 @3xl:grid-cols-3">
          {FEATURE_ITEMS.map((item, idx) => {
            const cornerClass =
              idx === 0
                ? "rounded-2xl @3xl:rounded-tl-3xl @3xl:rounded-bl-3xl @3xl:rounded-tr-xl @3xl:rounded-br-xl"
                : idx === 2
                  ? "rounded-2xl @3xl:rounded-tr-3xl @3xl:rounded-br-3xl @3xl:rounded-tl-xl @3xl:rounded-bl-xl"
                  : "rounded-2xl @3xl:rounded-xl";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.28 }}
                className={`flex flex-col justify-between overflow-hidden bg-[var(--tpl-surface)] p-5 @md:p-6 ${cornerClass}`}
              >
                <div>
                  {idx === 0 ? (
                    <StackedAgentsIllustration isZh={isZh} />
                  ) : idx === 1 ? (
                    <LiveStepsIllustration isZh={isZh} />
                  ) : (
                    <GuardrailShieldIllustration />
                  )}
                </div>

                <div className="mt-4 flex items-end justify-between gap-4">
                  <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug text-[var(--tpl-ink)] @md:text-xl">
                    {isZh ? item.titleZh : item.titleEn}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveModal(item)}
                    aria-label={isZh ? `查看详情：${item.titleZh}` : `Inspect ${item.titleEn}`}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] transition-transform hover:scale-105"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* AnimatePresence Detail Modal when clicking + */}
      <AnimatePresence>
        {activeModal ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg rounded-2xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                  {isZh ? activeModal.titleZh : activeModal.titleEn}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label={isZh ? "关闭弹窗" : "Close dialog"}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh ? activeModal.summaryZh : activeModal.summaryEn}
              </p>
              <ul className="mt-5 grid gap-2.5 border-t border-[var(--tpl-border)] pt-4">
                {(isZh ? activeModal.bulletsZh : activeModal.bulletsEn).map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-[var(--tpl-ink)]"
                  >
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
