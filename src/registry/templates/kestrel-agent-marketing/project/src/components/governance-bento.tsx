"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  CheckCircle2,
  Clock,
  FileCheck2,
  Filter,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck
} from "lucide-react";
import { TiltedShowcase } from "./tilted-showcase";

const AUDIT_LOGS = [
  {
    iconBg: "#2563eb",
    actionEn: "Renewal Outreach",
    actionZh: "续费跟进邮件",
    status: "15s",
    statusTone: "neutral" as const,
    detailEn: "Sent approved quote summary to finance@northwind.io",
    detailZh: "已发送审批通过的续费报价单至 finance@northwind.io"
  },
  {
    iconBg: "#e11d48",
    actionEn: "Refund Escalation",
    actionZh: "超额退款拦截",
    status: "FAILED",
    statusTone: "danger" as const,
    detailEn: "Blocked $4,800 refund exceeding auto-approval ceiling",
    detailZh: "已拦截超出自动审批上限的 $4,800 退款指令"
  },
  {
    iconBg: "#f97316",
    actionEn: "Policy Drafting",
    actionZh: "条款修订草拟",
    status: "RUNNING",
    statusTone: "warn" as const,
    detailEn: "Cross-checking DPA addendum against EU residency rules",
    detailZh: "正在比对 DPA 附件与欧洲数据驻留合规基线"
  },
  {
    iconBg: "#171717",
    actionEn: "Admin Sign-off",
    actionZh: "管理员复核",
    status: "RUNNING",
    statusTone: "warn" as const,
    detailEn: "Awaiting hardware passkey sign-off from security lead",
    detailZh: "等待安全负责人通过硬件通行密钥确认签署"
  },
  {
    iconBg: "#4f46e5",
    actionEn: "Weekly Digest",
    actionZh: "周度执行汇总",
    status: "2m",
    statusTone: "neutral" as const,
    detailEn: "Compiled 148 verified agent runs into leadership brief",
    detailZh: "已汇总 148 次合规智能体执行记录生成管理周报"
  },
  {
    iconBg: "#dc2626",
    actionEn: "PII Redaction Gate",
    actionZh: "敏感信息脱敏",
    status: "FAILED",
    statusTone: "danger" as const,
    detailEn: "Redacted unmasked tax ID before external webhook dispatch",
    detailZh: "对外推送 Webhook 前自动拦截并脱敏未掩码税号"
  }
] as const;

interface RbacMember {
  readonly id: string;
  readonly name: string;
  readonly roleEn: string;
  readonly roleZh: string;
  readonly scopeEn: string;
  readonly scopeZh: string;
  readonly img: string;
}

const RBAC_MEMBERS: readonly [RbacMember, ...RbacMember[]] = [
  {
    id: "m1",
    name: "Maya Lin",
    roleEn: "Security Admin",
    roleZh: "安全管理员",
    scopeEn: "Approve policies · Export audit",
    scopeZh: "审批策略 · 导出全量审计",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-01.jpg"
  },
  {
    id: "m2",
    name: "Devon Brooks",
    roleEn: "Workflow Owner",
    roleZh: "编排负责人",
    scopeEn: "Launch agents · Edit triggers",
    scopeZh: "发布智能体 · 编辑触发器",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-02.jpg"
  },
  {
    id: "m3",
    name: "Sora Sato",
    roleEn: "Legal Reviewer",
    roleZh: "法务复核人",
    scopeEn: "Sign off redlines · Block runs",
    scopeZh: "签署合同修订 · 拦截高危操作",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-03.jpg"
  },
  {
    id: "m4",
    name: "Lucas Meyer",
    roleEn: "Finance Approver",
    roleZh: "财务审批人",
    scopeEn: "Approve refunds · Spend caps",
    scopeZh: "审批退款 · 管理支出上限",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-04.jpg"
  },
  {
    id: "m5",
    name: "Nadia Vance",
    roleEn: "Platform Engineer",
    roleZh: "平台工程师",
    scopeEn: "Manage connectors · Rotate keys",
    scopeZh: "管理连接器 · 轮换签名密钥",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-05.jpg"
  },
  {
    id: "m6",
    name: "Elena Rossi",
    roleEn: "Audit Viewer",
    roleZh: "审计只读成员",
    scopeEn: "Inspect logs · Download CSV",
    scopeZh: "检索执行日志 · 下载台账",
    img: "/templates/kestrel-agent-marketing/portraits/portrait-06.jpg"
  }
];

interface GuardrailRule {
  readonly id: string;
  readonly pillEn: string;
  readonly pillZh: string;
  readonly pillClass: string;
  readonly activeBorder: string;
  readonly subtitleEn: string;
  readonly subtitleZh: string;
  readonly descEn: string;
  readonly descZh: string;
  readonly tags: readonly string[];
}

const GUARDRAIL_RULES: readonly [GuardrailRule, ...GuardrailRule[]] = [
  {
    id: "brand",
    pillEn: "Brand & Style",
    pillZh: "品牌与口径",
    pillClass: "bg-[var(--tpl-badge-blue-bg)] text-[var(--tpl-badge-blue-fg)]",
    activeBorder: "border-[var(--tpl-badge-blue-border)]",
    subtitleEn: "Tone Guidelines",
    subtitleZh: "品牌措辞基线",
    descEn: "Enforce terminology, pricing claims, and calm brand voice before outbound replies go live.",
    descZh: "在对外回复发出前自动核对产品术语、价格口径与克制专业语气。",
    tags: ["Salesforce", "HubSpot", "Zendesk"]
  },
  {
    id: "compliance",
    pillEn: "Compliance & Policy",
    pillZh: "合规与策略",
    pillClass: "bg-[var(--tpl-badge-green-bg)] text-[var(--tpl-badge-green-fg)]",
    activeBorder: "border-[var(--tpl-badge-green-border)]",
    subtitleEn: "Regional Policy Assertions",
    subtitleZh: "区域合规断言",
    descEn: "Verify EU data residency, consent flags, and retention limits on every automated record update.",
    descZh: "每次自动写入业务记录前核验数据驻留区域、用户授权状态与留存期限。",
    tags: ["GDPR", "SOC2", "Audit Vault"]
  },
  {
    id: "safety",
    pillEn: "Content Safety Filters",
    pillZh: "安全脱敏过滤",
    pillClass: "bg-[var(--tpl-badge-indigo-bg)] text-[var(--tpl-badge-indigo-fg)]",
    activeBorder: "border-[var(--tpl-badge-indigo-border)]",
    subtitleEn: "PII & Secret Scrubbing",
    subtitleZh: "敏感数据与密钥拦截",
    descEn: "Detect and mask credit cards, API keys, and tax identifiers automatically across tool outputs.",
    descZh: "自动识别并掩码工具输出中的银行卡号、接口密钥与身份税号信息。",
    tags: ["PII Mask", "Secrets", "Webhooks"]
  },
  {
    id: "triggers",
    pillEn: "Approval Triggers",
    pillZh: "审批触发门禁",
    pillClass: "bg-[var(--tpl-surface)] text-[var(--tpl-ink)]",
    activeBorder: "border-[var(--tpl-ink)]",
    subtitleEn: "Threshold Escalations",
    subtitleZh: "金额与风险阈值升级",
    descEn: "Automatically pause actions above spend thresholds or low confidence and route to human owners.",
    descZh: "当涉及金额超限或置信度不足时自动挂起执行，并推送至指定审批人确认。",
    tags: ["Slack", "Linear", "Passkey"]
  },
  {
    id: "quality",
    pillEn: "Output Quality Checks",
    pillZh: "输出质量校验",
    pillClass: "bg-[var(--tpl-badge-purple-bg)] text-[var(--tpl-badge-purple-fg)]",
    activeBorder: "border-[var(--tpl-badge-purple-border)]",
    subtitleEn: "Schema & Grounding Checks",
    subtitleZh: "结构与依据核验",
    descEn: "Validate JSON schemas, required citations, and zero hallucinated SKUs prior to publishing.",
    descZh: "发布前自动验证结构化字段完整性、原始来源引用与真实产品编号匹配。",
    tags: ["JSON Schema", "Citations", "CI Eval"]
  }
];

function HatchedEmptyTile() {
  return (
    <div
      aria-hidden="true"
      className="h-14 w-14 rounded-xl border border-dashed border-[var(--tpl-border)]/80 @sm:h-16 @sm:w-16"
      style={{
        backgroundImage:
          "repeating-linear-gradient(315deg, var(--tpl-hatch-line) 0px, var(--tpl-hatch-line) 1px, transparent 1px, transparent 6px)"
      }}
    />
  );
}

export function GovernanceBento({ isZh = false }: { readonly isZh?: boolean }) {
  const [focusedMemberId, setFocusedMemberId] = useState<string>(
    RBAC_MEMBERS[1]?.id ?? RBAC_MEMBERS[0].id
  );
  const [approvalStep, setApprovalStep] = useState<"reviewing" | "approved">("reviewing");
  const [activeRuleId, setActiveRuleId] = useState<string>(GUARDRAIL_RULES[0].id);
  const [autoCyclePaused, setAutoCyclePaused] = useState(false);

  useEffect(() => {
    if (autoCyclePaused) return;
    const timer = window.setInterval(() => {
      setActiveRuleId((prev) => {
        const idx = GUARDRAIL_RULES.findIndex((r) => r.id === prev);
        const next = GUARDRAIL_RULES[(idx + 1) % GUARDRAIL_RULES.length];
        return next ? next.id : GUARDRAIL_RULES[0].id;
      });
    }, 7000);
    return () => window.clearInterval(timer);
  }, [autoCyclePaused]);

  const focusedMember =
    RBAC_MEMBERS.find((m) => m.id === focusedMemberId) ?? RBAC_MEMBERS[0];
  const activeRule =
    GUARDRAIL_RULES.find((r) => r.id === activeRuleId) ?? GUARDRAIL_RULES[0];

  const renderAvatarTile = (member: RbacMember) => {
    const isFocused = member.id === focusedMember.id;
    return (
      <button
        key={member.id}
        type="button"
        onClick={() => setFocusedMemberId(member.id)}
        onMouseEnter={() => setFocusedMemberId(member.id)}
        aria-label={`${member.name} — ${isZh ? member.roleZh : member.roleEn}`}
        className={`relative h-14 w-14 cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 @sm:h-16 @sm:w-16 ${
          isFocused
            ? "z-10 scale-105 border-sky-500 ring-2 ring-sky-500/35 shadow-lg"
            : "border-[var(--tpl-border)] opacity-80 hover:opacity-100"
        }`}
      >
        <img
          src={member.img}
          alt={member.name}
          className={`h-full w-full object-cover transition-all duration-300 ${
            isFocused ? "blur-0 scale-100" : "blur-[1.5px] scale-[1.03]"
          }`}
        />
      </button>
    );
  };

  return (
    <section className="py-14 @md:py-24 @3xl:py-32">
      <div className="mx-auto max-w-7xl px-4 @md:px-8">
        {/* Governed AI Header */}
        <div className="max-w-2xl">
          <h2
            className="text-3xl font-bold tracking-[-0.03em] leading-[1.03] text-[var(--tpl-ink)] @md:text-4xl @3xl:text-6xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? (
              <>
                受治理的智能体，
                <br />
                可信赖的业务结果。
              </>
            ) : (
              <>
                Governed AI,
                <br />
                Trusted Outcomes
              </>
            )}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-[var(--tpl-muted)] @md:text-lg">
            {isZh
              ? "内置审批门禁、品牌规则护栏与全量审计流水，让自主智能体的每一步执行都清晰可见、随时可查、符合合规标准。"
              : "Deploy AI agents with built-in approvals, brand guardrails, and audit trails. Every step is visible, reviewable, and compliant."}
          </p>
        </div>

        {/* Dual Tilted Governed Dashboard Showcase */}
        <TiltedShowcase variant="governed" isZh={isZh} />

        {/* 2x2 Precision Governance Bento (Matches 07/08/09/15 reference shots) */}
        <div className="mt-12 grid grid-cols-1 border-y border-[var(--tpl-border)] @3xl:mt-16 @3xl:grid-cols-2">
          {/* Top-Left: Audit Trail */}
          <div className="flex flex-col justify-between border-b border-[var(--tpl-border)] pt-8 pb-0 @3xl:border-r @3xl:pr-8">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "全量操作审计流水" : "Audit Trail"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "完整追踪每次智能体调用的输入、输出、审批人与精确时间戳。"
                  : "Tracks every agent action with full input-output visibility and immutable timestamps."}
              </p>
            </div>

            {/* Rounded-Top Grey Frame nesting Recent Activity Table */}
            <div className="relative mt-7 overflow-hidden rounded-t-2xl border-x border-t border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 pt-3">
              <div className="overflow-hidden rounded-t-xl border-x border-t border-[var(--tpl-border)] bg-[var(--tpl-canvas)]">
                <div className="flex items-center gap-2 border-b border-[var(--tpl-border)] px-4 py-3 text-xs font-semibold text-[var(--tpl-ink)]">
                  <Activity className="h-3.5 w-3.5 text-[var(--tpl-muted)]" />
                  <span>{isZh ? "近期执行活动" : "Recent Activity"}</span>
                </div>

                <div className="divide-y divide-[var(--tpl-border)]/70">
                  {AUDIT_LOGS.map((log) => (
                    <div
                      key={log.actionEn}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                    >
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span
                          className="inline-flex h-5 w-5 items-center justify-center rounded-md text-white"
                          style={{ backgroundColor: log.iconBg }}
                        >
                          {log.statusTone === "danger" ? (
                            <ShieldAlert className="h-3 w-3" />
                          ) : log.statusTone === "warn" ? (
                            <Clock className="h-3 w-3" />
                          ) : (
                            <Mail className="h-3 w-3" />
                          )}
                        </span>
                        <span className="font-medium text-[var(--tpl-ink)]">
                          {isZh ? log.actionZh : log.actionEn}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                            log.statusTone === "danger"
                              ? "bg-[var(--tpl-badge-red-bg)] text-[var(--tpl-badge-red-fg)]"
                              : log.statusTone === "warn"
                                ? "bg-[var(--tpl-badge-amber-bg)] text-[var(--tpl-badge-amber-fg)]"
                                : "border border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-muted)]"
                          }`}
                        >
                          {log.status}
                        </span>
                      </div>
                      <span className="hidden truncate text-[11px] text-[var(--tpl-muted)] @sm:inline">
                        {isZh ? log.detailZh : log.detailEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right-Edge Soft Fade Mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16"
                style={{
                  background: "linear-gradient(to left, var(--tpl-canvas) 10%, transparent 100%)"
                }}
              />
            </div>
          </div>

          {/* Top-Right: Role-Based Access (4-5-4 Staggered Portrait Matrix) */}
          <div className="flex flex-col justify-between border-b border-[var(--tpl-border)] py-8 @3xl:pl-8">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "基于角色的权限控制" : "Role-Based Access"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "按组织角色精确划分智能体发布、复核签署与策略管理权限。"
                  : "Controls who can launch, review, or manage autonomous agents based on roles."}
              </p>
            </div>

            {/* 4-5-4 Staggered Matrix with Hatched Outer Bricks & 6 Real Studio Portraits */}
            <div className="relative mt-6 flex flex-col items-center justify-center gap-2.5 py-2">
              {/* Row 1 (4 tiles: hatch, portrait-01, portrait-02, hatch) */}
              <div className="flex items-center justify-center gap-2.5">
                <HatchedEmptyTile />
                {renderAvatarTile(RBAC_MEMBERS[0])}
                {renderAvatarTile(RBAC_MEMBERS[1]!)}
                <HatchedEmptyTile />
              </div>

              {/* Row 2 (5 tiles: hatch, portrait-03, Center White Kestrel Emblem, portrait-04, hatch) */}
              <div className="flex items-center justify-center gap-2.5">
                <div className="hidden @sm:block">
                  <HatchedEmptyTile />
                </div>
                {renderAvatarTile(RBAC_MEMBERS[2]!)}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] shadow-md @sm:h-16 @sm:w-16">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 13.5L11.5 3.5L13.5 10.5L20 10.5L12.5 20.5L10.5 13.5H4Z"
                      fill="var(--tpl-ink)"
                    />
                  </svg>
                </div>
                {renderAvatarTile(RBAC_MEMBERS[3]!)}
                <div className="hidden @sm:block">
                  <HatchedEmptyTile />
                </div>
              </div>

              {/* Row 3 (4 tiles: hatch, portrait-05, portrait-06, hatch) */}
              <div className="flex items-center justify-center gap-2.5">
                <HatchedEmptyTile />
                {renderAvatarTile(RBAC_MEMBERS[4]!)}
                {renderAvatarTile(RBAC_MEMBERS[5]!)}
                <HatchedEmptyTile />
              </div>

              {/* Active Focused Member Role Readout */}
              <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3.5 py-1 text-xs">
                <UserCheck className="h-3.5 w-3.5 text-sky-500" />
                <span className="font-semibold text-[var(--tpl-ink)]">{focusedMember.name}</span>
                <span className="text-[var(--tpl-muted)]">·</span>
                <span className="font-medium text-[var(--tpl-ink)]">
                  {isZh ? focusedMember.roleZh : focusedMember.roleEn}
                </span>
                <span className="hidden text-[11px] text-[var(--tpl-muted)] @sm:inline">
                  ({isZh ? focusedMember.scopeZh : focusedMember.scopeEn})
                </span>
              </div>
            </div>
          </div>

          {/* Bottom-Left: Approval Queue (Isometric Grid + Frosted 3D Curved Arrows) */}
          <div className="flex flex-col justify-between border-b border-[var(--tpl-border)] py-8 @3xl:border-r @3xl:border-b-0 @3xl:pr-8">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "人工审批队列" : "Approval Queue"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "智能体生成的敏感内容与对外操作，在正式生效前自动进入人工复核环路。"
                  : "Routes agent-generated drafts and actions to human reviewers before anything goes live."}
              </p>
            </div>

            <div className="relative mt-6 flex h-[240px] w-full items-center justify-center overflow-hidden rounded-xl">
              {/* Isometric Grid Floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0) 78%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0) 78%)"
                }}
              >
                <div
                  className="h-full w-full"
                  style={{
                    transform: "perspective(700px) rotateX(55deg) rotateZ(-32deg) scale(1.35)",
                    backgroundImage:
                      "linear-gradient(to right, var(--tpl-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--tpl-grid-line) 1px, transparent 1px)",
                    backgroundSize: "28px 28px"
                  }}
                />
              </div>

              {/* Interactive Frosted 3D Dual-Arrow Approval Loop */}
              <div className="relative z-10 flex flex-col items-center justify-center">
                <svg
                  width="240"
                  height="156"
                  viewBox="0 0 240 156"
                  fill="none"
                  className="drop-shadow-[0_12px_18px_rgba(0,0,0,0.12)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="kestrelArrowTop" x1="78" y1="14" x2="174" y2="86" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="var(--tpl-canvas)" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="var(--tpl-border)" stopOpacity="0.85" />
                    </linearGradient>
                    <linearGradient id="kestrelArrowBot" x1="164" y1="140" x2="66" y2="74" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="var(--tpl-canvas)" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="var(--tpl-border)" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  {/* Upper 3D Curved Arrow */}
                  <path
                    d="M84 36 C112 10, 152 24, 166 64 L177 60 L166 84 L145 72 L155 68 C144 38, 114 28, 92 46 Z"
                    fill="url(#kestrelArrowTop)"
                    stroke="var(--tpl-border)"
                    strokeWidth="1.2"
                  />
                  {/* Lower 3D Curved Arrow */}
                  <path
                    d="M156 120 C128 146, 88 132, 74 92 L63 96 L74 72 L95 84 L85 88 C96 118, 126 128, 148 110 Z"
                    fill="url(#kestrelArrowBot)"
                    stroke="var(--tpl-border)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Glowing Reviewing & Approved Interactive Pills */}
                <button
                  type="button"
                  onClick={() => setApprovalStep("reviewing")}
                  className={`absolute top-[42px] left-[-10px] inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--tpl-badge-amber-border)] bg-[var(--tpl-badge-amber-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--tpl-badge-amber-fg)] transition-all @sm:left-[-20px] ${
                    approvalStep === "reviewing"
                      ? "scale-105 shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                      : "opacity-80"
                  }`}
                  style={{ transform: "rotate(16deg)" }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>{isZh ? "人工复核中" : "Reviewing"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setApprovalStep("approved")}
                  className={`absolute right-[-12px] bottom-[34px] inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--tpl-badge-green-border)] bg-[var(--tpl-badge-green-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--tpl-badge-green-fg)] transition-all @sm:right-[-22px] ${
                    approvalStep === "approved"
                      ? "scale-105 shadow-[0_0_24px_rgba(16,185,129,0.35)]"
                      : "opacity-80"
                  }`}
                  style={{ transform: "rotate(16deg)" }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{isZh ? "已签署放行" : "Approved"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-Right: Guardrail Engine (5 Interactive Colored Pills + Blur Crossfade Card) */}
          <div className="flex flex-col justify-between pt-8 pb-0 @3xl:pl-8">
            <div className="max-w-md">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--tpl-ink)]">
                {isZh ? "实时规则护栏引擎" : "Guardrail Engine"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "在输出结果上线前自动执行品牌口径、合规策略与质量断言检查。"
                  : "Applies brand, tone, and compliance policy checks before any agent output goes live."}
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center">
              {/* Two-Row Interactive Colored Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {GUARDRAIL_RULES.map((rule) => {
                  const active = rule.id === activeRule.id;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => {
                        setActiveRuleId(rule.id);
                        setAutoCyclePaused(true);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all ${
                        rule.pillClass
                      } ${active ? `${rule.activeBorder} shadow-xs` : "border-transparent opacity-80 hover:opacity-100"}`}
                    >
                      {rule.id === "brand" ? (
                        <FileCheck2 className="h-3 w-3" />
                      ) : rule.id === "compliance" ? (
                        <ShieldCheck className="h-3 w-3" />
                      ) : rule.id === "safety" ? (
                        <Filter className="h-3 w-3" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      <span>{isZh ? rule.pillZh : rule.pillEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Rounded-Top Grey Stage + Blur Crossfade Rule Detail Card */}
              <div className="mt-5 w-full max-w-[380px] rounded-t-2xl border-x border-t border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3.5 pt-3.5 pb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRule.id}
                    initial={{ opacity: 0, filter: "blur(2px)", y: 4 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    exit={{ opacity: 0, filter: "blur(2px)", y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="grid gap-3 rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--tpl-ink)]">
                      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${activeRule.pillClass}`}>
                        <ShieldCheck className="h-3.5 w-3.5" />
                      </span>
                      <span>{isZh ? activeRule.pillZh : activeRule.pillEn}</span>
                    </div>

                    <div className="text-xs font-medium text-[var(--tpl-muted)]">
                      {isZh ? activeRule.subtitleZh : activeRule.subtitleEn}
                    </div>

                    <p className="rounded-lg border border-dashed border-[var(--tpl-border)] bg-[var(--tpl-surface)]/55 p-3 text-xs leading-relaxed text-[var(--tpl-ink)]">
                      {isZh ? activeRule.descZh : activeRule.descEn}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeRule.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--tpl-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
