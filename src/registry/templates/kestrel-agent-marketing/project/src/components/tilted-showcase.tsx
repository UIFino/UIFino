"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  Circle,
  CircleDashed,
  Clock,
  Filter,
  FolderKanban,
  Inbox,
  Layers,
  LayoutDashboard,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users
} from "lucide-react";

export type ShowcaseVariant = "hero" | "speed" | "governed";

interface KanbanCardItem {
  readonly code: string;
  readonly titleEn: string;
  readonly titleZh: string;
  readonly tagEn: string;
  readonly tagZh: string;
  readonly tagTone: "amber" | "blue" | "emerald" | "rose";
  readonly avatar: string;
  readonly status: "todo" | "progress" | "done";
}

const KANBAN_COLUMNS: readonly {
  readonly titleEn: string;
  readonly titleZh: string;
  readonly count: number;
  readonly dotColor: string;
  readonly cards: readonly KanbanCardItem[];
}[] = [
  {
    titleEn: "Backlog",
    titleZh: "待规划",
    count: 33,
    dotColor: "#a1a1aa",
    cards: [
      {
        code: "KES-179",
        titleEn: "Invoice anomaly triage agent v2",
        titleZh: "账单异常分派智能体 v2",
        tagEn: "Finance",
        tagZh: "财务",
        tagTone: "rose",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-01.jpg",
        status: "todo"
      },
      {
        code: "KES-184",
        titleEn: "CRM enrichment handoff with rate limits",
        titleZh: "CRM 线索补全限流策略",
        tagEn: "Revenue",
        tagZh: "营收",
        tagTone: "amber",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-02.jpg",
        status: "todo"
      },
      {
        code: "KES-192",
        titleEn: "Enterprise seat true-up approval policy",
        titleZh: "企业席位自动核销审批规则",
        tagEn: "Governance",
        tagZh: "治理",
        tagTone: "blue",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-03.jpg",
        status: "todo"
      }
    ]
  },
  {
    titleEn: "Todo",
    titleZh: "待执行",
    count: 4,
    dotColor: "#3b82f6",
    cards: [
      {
        code: "KES-228",
        titleEn: "Optimize context window for ticket routing",
        titleZh: "优化工单路由上下文检索窗口",
        tagEn: "Routing",
        tagZh: "路由",
        tagTone: "blue",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-04.jpg",
        status: "todo"
      },
      {
        code: "KES-231",
        titleEn: "Weekly renewal brief compiler",
        titleZh: "周度续费简报自动汇总",
        tagEn: "Ops",
        tagZh: "运营",
        tagTone: "amber",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-05.jpg",
        status: "todo"
      },
      {
        code: "KES-235",
        titleEn: "Vendor security questionnaire responder",
        titleZh: "供应商安全问卷自动应答",
        tagEn: "Security",
        tagZh: "安全",
        tagTone: "emerald",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-06.jpg",
        status: "todo"
      }
    ]
  },
  {
    titleEn: "In Progress",
    titleZh: "执行中",
    count: 5,
    dotColor: "#eab308",
    cards: [
      {
        code: "KES-243",
        titleEn: "Multi-step refund approval escalation",
        titleZh: "多级退款审批自动升级链路",
        tagEn: "Guardrail",
        tagZh: "护栏",
        tagTone: "amber",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-01.jpg",
        status: "progress"
      },
      {
        code: "KES-250",
        titleEn: "Sync signed policy diffs into audit log",
        titleZh: "同步签名策略变更至审计日志",
        tagEn: "Audit",
        tagZh: "审计",
        tagTone: "emerald",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-02.jpg",
        status: "progress"
      },
      {
        code: "KES-254",
        titleEn: "Slack thread human-in-the-loop signoff",
        titleZh: "Slack 讨论串人工签署确认流",
        tagEn: "Workflow",
        tagZh: "工作流",
        tagTone: "blue",
        avatar: "/templates/kestrel-agent-marketing/portraits/portrait-03.jpg",
        status: "progress"
      }
    ]
  }
] as const;

const SPEED_LIST_ROWS = [
  {
    group: "progress",
    code: "KES-243",
    titleEn: "Multi-step refund approval escalation with dual sign-off",
    titleZh: "多级退款审批自动升级与双人复核链路",
    tagEn: "Guardrail",
    tagZh: "护栏",
    date: "Sep 17",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-01.jpg"
  },
  {
    group: "progress",
    code: "KES-250",
    titleEn: "Sync signed policy rules into immutable activity ledger",
    titleZh: "同步签名策略规则至不可篡改活动台账",
    tagEn: "Audit",
    tagZh: "审计",
    date: "Oct 05",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-02.jpg"
  },
  {
    group: "progress",
    code: "KES-254",
    titleEn: "Automated Q4 renewal risk digest for account leads",
    titleZh: "面向客户经理的 Q4 续费风险自动简报",
    tagEn: "Revenue",
    tagZh: "营收",
    date: "Oct 12",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-03.jpg"
  },
  {
    group: "progress",
    code: "KES-258",
    titleEn: "Route high-value contract redlines to legal queue",
    titleZh: "高额合同修订自动路由至法务审批队列",
    tagEn: "Legal",
    tagZh: "法务",
    date: "Oct 19",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-04.jpg"
  },
  {
    group: "todo",
    code: "KES-261",
    titleEn: "Calibrate confidence threshold for outbound billing emails",
    titleZh: "校准对外账单邮件触发置信度阈值",
    tagEn: "Policy",
    tagZh: "策略",
    date: "Nov 02",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-05.jpg"
  },
  {
    group: "todo",
    code: "KES-265",
    titleEn: "Connect Zendesk macro triggers to sandbox dry-run",
    titleZh: "将客服宏触发器接入沙盒演练模式",
    tagEn: "Support",
    tagZh: "客服",
    date: "Nov 08",
    avatar: "/templates/kestrel-agent-marketing/portraits/portrait-06.jpg"
  }
] as const;

const GOVERNED_KPIS = [
  {
    labelEn: "Automated Runs",
    labelZh: "自动执行次数",
    value: "14,280",
    delta: "+12.5%",
    subEn: "Trending up this month",
    subZh: "本月持续稳步提升"
  },
  {
    labelEn: "Pending Approvals",
    labelZh: "待人工复核",
    value: "18",
    delta: "-20%",
    subEn: "Faster median review time",
    subZh: "平均复核耗时缩短"
  },
  {
    labelEn: "Verified Outcomes",
    labelZh: "合规通过操作",
    value: "45,678",
    delta: "+12.5%",
    subEn: "Zero policy bypasses",
    subZh: "全程零策略绕过"
  },
  {
    labelEn: "Guardrail Coverage",
    labelZh: "护栏覆盖率",
    value: "98.4%",
    delta: "+4.5%",
    subEn: "Across all active workspaces",
    subZh: "覆盖全部活跃工作区"
  }
] as const;

function tagBadgeClass(tone: KanbanCardItem["tagTone"]) {
  if (tone === "rose") {
    return "border border-[var(--tpl-badge-red-border)] bg-[var(--tpl-badge-red-bg)] text-[var(--tpl-badge-red-fg)]";
  }
  if (tone === "amber") {
    return "border border-[var(--tpl-badge-amber-border)] bg-[var(--tpl-badge-amber-bg)] text-[var(--tpl-badge-amber-fg)]";
  }
  if (tone === "emerald") {
    return "border border-[var(--tpl-badge-green-border)] bg-[var(--tpl-badge-green-bg)] text-[var(--tpl-badge-green-fg)]";
  }
  return "border border-[var(--tpl-badge-blue-border)] bg-[var(--tpl-badge-blue-bg)] text-[var(--tpl-badge-blue-fg)]";
}

function BoardFrame({
  variant,
  isZh
}: {
  readonly variant: ShowcaseVariant;
  readonly isZh: boolean;
}) {
  if (variant === "governed") {
    return (
      <div className="grid h-[470px] w-[960px] grid-cols-[185px_minmax(0,1fr)] overflow-hidden rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] shadow-2xl">
        {/* Left Navigation Sidebar */}
        <div className="flex flex-col gap-3 border-r border-[var(--tpl-border)] bg-[var(--tpl-elevated)] p-3.5 text-[11px]">
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[var(--tpl-ink)] text-[9px] text-[var(--tpl-canvas)]">
              K
            </span>
            <span>{isZh ? "Kestrel 控制台" : "Kestrel Cloud"}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[var(--tpl-ink)] px-2.5 py-1.5 font-medium text-[var(--tpl-canvas)]">
            <span className="inline-flex items-center gap-1.5">
              <Plus className="h-3 w-3" />
              <span>{isZh ? "新建护栏" : "Quick Create"}</span>
            </span>
          </div>
          <div className="grid gap-1 text-[var(--tpl-muted)]">
            {[
              { icon: LayoutDashboard, en: "Dashboard", zh: "总览面板", active: true },
              { icon: Layers, en: "Lifecycle", zh: "生命周期", active: false },
              { icon: TrendingUp, en: "Analytics", zh: "执行分析", active: false },
              { icon: FolderKanban, en: "Policies", zh: "策略规则", active: false },
              { icon: Users, en: "Team Access", zh: "成员权限", active: false }
            ].map((nav) => {
              const Icon = nav.icon;
              return (
                <div
                  key={nav.en}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                    nav.active
                      ? "bg-[var(--tpl-surface)] font-medium text-[var(--tpl-ink)]"
                      : ""
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{isZh ? nav.zh : nav.en}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Analytics Dashboard */}
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-center justify-between border-b border-[var(--tpl-border)] pb-2.5 text-xs">
            <span className="font-semibold">
              {isZh ? "治理与审批总览" : "Governance & Audit Overview"}
            </span>
            <div className="flex items-center gap-1.5 text-[10px] text-[var(--tpl-muted)]">
              <span className="rounded border border-[var(--tpl-border)] px-2 py-0.5 text-[var(--tpl-ink)]">
                {isZh ? "近 30 天" : "Last 30 days"}
              </span>
              <span className="rounded border border-[var(--tpl-border)] px-2 py-0.5">
                {isZh ? "近 7 天" : "Last 7 days"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {GOVERNED_KPIS.map((kpi) => (
              <div
                key={kpi.labelEn}
                className="grid gap-1.5 rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-surface)]/55 p-3"
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--tpl-muted)]">
                  <span>{isZh ? kpi.labelZh : kpi.labelEn}</span>
                  <span className="rounded-full border border-[var(--tpl-border)] px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-[var(--tpl-ink)]">
                    {kpi.delta}
                  </span>
                </div>
                <div className="text-lg font-bold tracking-tight tabular-nums text-[var(--tpl-ink)]">
                  {kpi.value}
                </div>
                <div className="text-[10px] text-[var(--tpl-muted)]">
                  {isZh ? kpi.subZh : kpi.subEn}
                </div>
              </div>
            ))}
          </div>

          {/* Crisp SVG Area Trend Chart */}
          <div className="flex flex-1 flex-col justify-between rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-surface)]/45 p-3.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[var(--tpl-ink)]">
                  {isZh ? "护栏校验通过趋势" : "Verified Agent Actions"}
                </div>
                <div className="text-[10px] text-[var(--tpl-muted)]">
                  {isZh ? "过去 3 个月每日执行吞吐量" : "Daily verified executions over the last 3 months"}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2 py-0.5 text-[10px] text-[var(--tpl-ok)]">
                <ShieldCheck className="h-3 w-3" />
                <span>{isZh ? "实时审计中" : "Auditing live"}</span>
              </span>
            </div>

            <svg
              viewBox="0 0 680 175"
              className="mt-2 h-[155px] w-full"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="kestrelAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--tpl-ink)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--tpl-ink)" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              <path
                d="M0 155 L28 110 L52 132 L78 86 L106 122 L134 72 L162 108 L194 64 L224 114 L256 54 L286 92 L316 74 L348 42 L380 88 L412 58 L444 96 L478 36 L510 78 L544 48 L578 84 L614 28 L648 64 L680 44 L680 175 L0 175 Z"
                fill="url(#kestrelAreaFill)"
              />
              <path
                d="M0 155 L28 110 L52 132 L78 86 L106 122 L134 72 L162 108 L194 64 L224 114 L256 54 L286 92 L316 74 L348 42 L380 88 L412 58 L444 96 L478 36 L510 78 L544 48 L578 84 L614 28 L648 64 L680 44"
                stroke="var(--tpl-ink)"
                strokeWidth="1.6"
                strokeOpacity="0.55"
              />
              <path
                d="M0 162 L40 135 L84 146 L128 118 L176 138 L220 105 L268 128 L314 98 L362 124 L410 92 L458 118 L508 86 L556 108 L608 78 L680 94"
                stroke="var(--tpl-muted)"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid h-[470px] w-[960px] grid-cols-[175px_minmax(0,1fr)] overflow-hidden rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] shadow-2xl">
      {/* Left Workspace Sidebar */}
      <div className="flex flex-col gap-3 border-r border-[var(--tpl-border)] bg-[var(--tpl-elevated)] p-3.5 text-[11px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[var(--tpl-ink)] text-[9px] text-[var(--tpl-canvas)]">
              K
            </span>
            <span>Kestrel</span>
          </div>
          <Search className="h-3 w-3 text-[var(--tpl-muted)]" />
        </div>

        <div className="grid gap-1 text-[var(--tpl-muted)]">
          <div className="flex items-center justify-between rounded px-2 py-1 text-[var(--tpl-ink)]">
            <span className="inline-flex items-center gap-1.5">
              <Inbox className="h-3 w-3" />
              <span>{isZh ? "任务收件箱" : "Inbox"}</span>
            </span>
            <span className="font-mono text-[10px] tabular-nums">30</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[var(--tpl-surface)] px-2 py-1 font-medium text-[var(--tpl-ink)]">
            <Sparkles className="h-3 w-3" />
            <span>{isZh ? "运行中任务" : "Active Runs"}</span>
          </div>
        </div>

        <div className="mt-1 grid gap-1 border-t border-[var(--tpl-border)] pt-2.5 text-[var(--tpl-muted)]">
          <div className="px-2 text-[10px] font-medium">
            {isZh ? "智能体团队" : "Your teams"}
          </div>
          <div className="rounded px-2 py-1 font-medium text-[var(--tpl-ink)]">
            {isZh ? "核心编排组" : "Kestrel Core"}
          </div>
          <div className="px-2 py-0.5">{isZh ? "审批工作流" : "Approvals"}</div>
          <div className="px-2 py-0.5">{isZh ? "合规审计" : "Guardrails"}</div>
          <div className="px-2 py-0.5">{isZh ? "集成连接器" : "Connectors"}</div>
        </div>
      </div>

      {/* Main Right Workspace Area */}
      <div className="flex flex-col bg-[var(--tpl-canvas)]">
        {/* Top Breadcrumb Bar */}
        <div className="flex items-center justify-between border-b border-[var(--tpl-border)] px-4 py-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tpl-ink)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{isZh ? "Kestrel 核心工作区" : "Kestrel Core"}</span>
            </span>
            <span className="rounded border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[10px]">
              {isZh ? "全部任务" : "All runs"}
            </span>
            <span className="px-1.5 text-[10px] text-[var(--tpl-muted)]">
              {isZh ? "活跃中" : "Active"}
            </span>
            <span className="px-1.5 text-[10px] text-[var(--tpl-muted)]">
              {isZh ? "待规划" : "Backlog"}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] text-[var(--tpl-muted)]">
            <Filter className="h-3 w-3" />
            <span>{isZh ? "筛选" : "Filter"}</span>
          </span>
        </div>

        {/* Variant Switch: Hero Kanban vs Speed List */}
        {variant === "hero" ? (
          <div className="grid flex-1 grid-cols-3 gap-3 p-3.5">
            {KANBAN_COLUMNS.map((col) => (
              <div
                key={col.titleEn}
                className="flex flex-col gap-2 rounded-lg bg-[var(--tpl-surface)]/55 p-2.5"
              >
                <div className="flex items-center justify-between px-1 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tpl-ink)]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: col.dotColor }}
                    />
                    <span>{isZh ? col.titleZh : col.titleEn}</span>
                    <span className="font-mono text-[10px] tabular-nums text-[var(--tpl-muted)]">
                      {col.count}
                    </span>
                  </span>
                  <Plus className="h-3 w-3 text-[var(--tpl-muted)]" />
                </div>

                <div className="grid gap-2">
                  {col.cards.map((card) => (
                    <div
                      key={card.code}
                      className="grid gap-1.5 rounded-md border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-2.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9.5px] tabular-nums text-[var(--tpl-muted)]">
                          {card.code}
                        </span>
                        <img
                          src={card.avatar}
                          alt=""
                          className="h-4 w-4 rounded-full object-cover"
                        />
                      </div>
                      <div className="flex items-start gap-1.5 text-[10.5px] leading-snug font-medium text-[var(--tpl-ink)]">
                        {card.status === "progress" ? (
                          <Clock className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
                        ) : (
                          <Circle className="mt-0.5 h-3 w-3 shrink-0 text-[var(--tpl-muted)]" />
                        )}
                        <span className="line-clamp-2">{isZh ? card.titleZh : card.titleEn}</span>
                      </div>
                      <div className="flex items-center gap-1.5 pt-0.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-medium ${tagBadgeClass(card.tagTone)}`}
                        >
                          {isZh ? card.tagZh : card.tagEn}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-1 flex-col divide-y divide-[var(--tpl-border)]">
            <div className="flex items-center gap-2 bg-[var(--tpl-surface)]/70 px-4 py-2 text-[11px] font-medium">
              <CircleDashed className="h-3.5 w-3.5 text-amber-500" />
              <span>{isZh ? "正在执行" : "In Progress"}</span>
              <span className="font-mono text-[10px] text-[var(--tpl-muted)]">4</span>
            </div>
            {SPEED_LIST_ROWS.map((row) => (
              <div
                key={row.code}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-[11px]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-amber-500/15 font-mono text-[9px] font-bold text-amber-600">
                    !
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--tpl-muted)]">
                    {row.code}
                  </span>
                  {row.group === "progress" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  ) : (
                    <Circle className="h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
                  )}
                  <span className="truncate font-medium text-[var(--tpl-ink)]">
                    {isZh ? row.titleZh : row.titleEn}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[9.5px] text-[var(--tpl-muted)]">
                    {isZh ? row.tagZh : row.tagEn}
                  </span>
                  <img
                    src={row.avatar}
                    alt=""
                    className="h-4 w-4 rounded-full object-cover"
                  />
                  <span className="font-mono text-[10px] tabular-nums text-[var(--tpl-muted)]">
                    {row.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function TiltedShowcase({
  variant,
  isZh = false
}: {
  readonly variant: ShowcaseVariant;
  readonly isZh?: boolean;
}) {
  const isHero = variant === "hero";

  return (
    <div
      className="relative mt-10 h-[300px] w-full overflow-hidden @sm:h-[380px] @md:mt-14 @md:h-[460px] @3xl:h-[540px]"
      style={{ perspective: "4000px" }}
    >
      {/* Back Layered Tilted Board */}
      <motion.div
        initial={{ opacity: 0.72, y: 12 }}
        animate={isHero ? { opacity: 0.72, y: 0 } : undefined}
        whileInView={!isHero ? { opacity: 0.72, y: 0 } : undefined}
        viewport={!isHero ? { once: true, amount: "some" } : undefined}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-[18%] left-[-12%] origin-top-left scale-[0.44] @sm:left-[-4%] @sm:scale-[0.58] @md:top-[16%] @md:left-[0%] @md:scale-[0.74] @3xl:left-[2%] @3xl:scale-[0.9]"
      >
        <div
          style={{
            transform: "rotateY(20deg) rotateX(40deg) rotateZ(-20deg)"
          }}
        >
          <BoardFrame variant={variant} isZh={isZh} />
        </div>
      </motion.div>

      {/* Primary Foreground Tilted Board */}
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        animate={isHero ? { opacity: 1, y: 0 } : undefined}
        whileInView={!isHero ? { opacity: 1, y: 0 } : undefined}
        viewport={!isHero ? { once: true, amount: "some" } : undefined}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-[4%] left-[2%] origin-top-left scale-[0.46] @sm:left-[8%] @sm:scale-[0.62] @md:top-[4%] @md:left-[10%] @md:scale-[0.78] @3xl:left-[12%] @3xl:scale-[0.95]"
      >
        <div
          style={{
            transform: "rotateY(20deg) rotateX(40deg) rotateZ(-20deg)"
          }}
        >
          <BoardFrame variant={variant} isZh={isZh} />
        </div>
      </motion.div>

      {/* Smooth Right-Edge Fade Mask into Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[34%]"
        style={{
          background:
            "linear-gradient(to left, var(--tpl-canvas) 14%, transparent 100%)"
        }}
      />

      {/* Smooth Bottom-Edge Fade Mask into Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            "linear-gradient(to top, var(--tpl-canvas) 16%, transparent 100%)"
        }}
      />
    </div>
  );
}
