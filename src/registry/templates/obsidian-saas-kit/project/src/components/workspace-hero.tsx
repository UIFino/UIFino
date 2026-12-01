"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Circle,
  CircleDot,
  Command,
  GitPullRequest,
  Inbox,
  Layers,
  Milestone,
  SlidersHorizontal
} from "lucide-react";

type WorkspaceTab = "board" | "timeline" | "commands";
type PriorityFilter = "all" | "urgent" | "high" | "normal";

interface CycleIssue {
  readonly id: string;
  readonly priority: Exclude<PriorityFilter, "all">;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly teamZh: string;
  readonly teamEn: string;
  readonly assignee: string;
  readonly prRef: string;
  readonly defaultDone: boolean;
}

const INITIAL_ISSUES: readonly CycleIssue[] = [
  {
    id: "CAD-418",
    priority: "urgent",
    titleZh: "命令面板支持跨仓库需求与分支即时检索",
    titleEn: "Add cross-repository issue and branch search to command menu",
    teamZh: "核心引擎",
    teamEn: "Core",
    assignee: "Lin",
    prRef: "#1420",
    defaultDone: false
  },
  {
    id: "CAD-421",
    priority: "high",
    titleZh: "版本发布日志自动汇总已合并 PR 变更分类",
    titleEn: "Aggregate merged PR labels into structured release draft notes",
    teamZh: "发布流",
    teamEn: "Release",
    assignee: "Nora",
    prRef: "#1424",
    defaultDone: true
  },
  {
    id: "CAD-425",
    priority: "high",
    titleZh: "迭代容量视图按成员休假日程自动校准预期进度",
    titleEn: "Adjust cycle capacity forecast using team time-off schedules",
    teamZh: "排期计划",
    teamEn: "Planning",
    assignee: "Kenji",
    prRef: "#1429",
    defaultDone: false
  },
  {
    id: "CAD-429",
    priority: "normal",
    titleZh: "移动端任务详情抽屉支持手势下滑关闭",
    titleEn: "Support swipe-down dismissal on mobile issue detail drawer",
    teamZh: "桌面与移动",
    teamEn: "Clients",
    assignee: "Maya",
    prRef: "#1431",
    defaultDone: true
  },
  {
    id: "CAD-432",
    priority: "urgent",
    titleZh: "Webhook 投递失败时启用指数退避重试与签名轮换",
    titleEn: "Add exponential retry backoff and key rotation for webhook deliveries",
    teamZh: "开放平台",
    teamEn: "Platform",
    assignee: "Owen",
    prRef: "#1435",
    defaultDone: false
  }
] as const;

const RELEASE_WINDOWS = [
  {
    id: "v2.6",
    version: "v2.6.0",
    windowZh: "12 月 04 日 · 待冻结",
    windowEn: "Dec 04 · Freeze",
    owner: "Nora",
    progress: 86,
    scopeZh: "里程碑时间线、Git PR 双向联动与工作区快捷键自定义",
    scopeEn: "Milestone timelines, bidirectional Git PR sync, and custom workspace shortcuts",
    checksZh: ["18 / 21 需求已验收", "回归清单已通过", "等待安全团队签署"],
    checksEn: ["18 / 21 issues verified", "Regression checklist green", "Pending security sign-off"]
  },
  {
    id: "v2.7",
    version: "v2.7.0",
    windowZh: "12 月 18 日 · 开发中",
    windowEn: "Dec 18 · Active",
    owner: "Lin",
    progress: 52,
    scopeZh: "跨团队依赖阻塞提醒、Webhook 事件重放控制台",
    scopeEn: "Cross-team blocker alerts and webhook delivery replay console",
    checksZh: ["11 / 21 需求推进中", "接口契约已评审", "文档草稿已就绪"],
    checksEn: ["11 / 21 issues in flight", "API contract approved", "Docs draft ready"]
  },
  {
    id: "v2.8",
    version: "v2.8.0",
    windowZh: "01 月 08 日 · 规划中",
    windowEn: "Jan 08 · Planned",
    owner: "Kenji",
    progress: 24,
    scopeZh: "多工作区权限模板、离线只读快照与年度回顾报表",
    scopeEn: "Multi-workspace role presets, offline snapshots, and quarterly rollups",
    checksZh: ["4 / 16 需求拆解完毕", "技术方案评审中", "排期窗口已锁定"],
    checksEn: ["4 / 16 specs scoped", "Architecture review open", "Target window locked"]
  }
] as const;

const COMMAND_FLOWS = [
  {
    id: "new-issue",
    chord: "C",
    nameZh: "快速新建需求单",
    nameEn: "Create new issue",
    categoryZh: "任务流转",
    categoryEn: "Issues",
    previewZh: "在当前迭代 Cycle 24 中打开轻量弹窗，自动继承当前所属项目与默认优先级。",
    previewEn: "Opens a focused composer scoped to Cycle 24 with active project defaults.",
    output: "cadence issue create --cycle 24 --priority high"
  },
  {
    id: "goto-cycle",
    chord: "G → C",
    nameZh: "直达当前迭代看板",
    nameEn: "Go to active cycle",
    categoryZh: "视图导航",
    categoryEn: "Navigation",
    previewZh: "跳过侧栏点击，直接定位当前团队正在推进的迭代周期与未完结事项。",
    previewEn: "Jump directly to your squad's active cycle board without touching the pointer.",
    output: "navigate(/workspace/core/cycle/24)"
  },
  {
    id: "set-priority",
    chord: "Shift + P",
    nameZh: "调整选中任务优先级",
    nameEn: "Set issue priority",
    categoryZh: "快速分派",
    categoryEn: "Triage",
    previewZh: "按 1–4 数字键立即切换紧急、高、常规或低优先级，并同步通知负责成员。",
    previewEn: "Press 1–4 to update priority immediately and notify subscribed reviewers.",
    output: "CAD-418 priority: high -> urgent"
  },
  {
    id: "link-branch",
    chord: "Shift + L",
    nameZh: "复制规范 Git 分支名",
    nameEn: "Copy Git branch name",
    categoryZh: "代码协同",
    categoryEn: "Git Sync",
    previewZh: "按需求编号生成标准分支名，推送 PR 后自动将任务推进至「评审中」。",
    previewEn: "Copies a standardized branch slug that links subsequent PRs automatically.",
    output: "git checkout -b feat/cad-418-command-search"
  }
] as const;

export function WorkspaceHero({
  isZh = false,
  onNavigate
}: {
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("board");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [completedIds, setCompletedIds] = useState<readonly string[]>(() =>
    INITIAL_ISSUES.filter((issue) => issue.defaultDone).map((issue) => issue.id)
  );
  const [selectedReleaseId, setSelectedReleaseId] = useState<string>(RELEASE_WINDOWS[0].id);
  const [selectedCmdId, setSelectedCmdId] = useState<string>(COMMAND_FLOWS[0].id);

  const toggleIssueDone = (issueId: string) => {
    setCompletedIds((prev) =>
      prev.includes(issueId) ? prev.filter((id) => id !== issueId) : [...prev, issueId]
    );
  };

  const filteredIssues = useMemo(() => {
    if (priorityFilter === "all") return INITIAL_ISSUES;
    return INITIAL_ISSUES.filter((issue) => issue.priority === priorityFilter);
  }, [priorityFilter]);

  const completedCount = completedIds.length;
  const completionPct = Math.round((completedCount / INITIAL_ISSUES.length) * 100);
  const activeRelease =
    RELEASE_WINDOWS.find((rel) => rel.id === selectedReleaseId) ?? RELEASE_WINDOWS[0];
  const activeCommand =
    COMMAND_FLOWS.find((cmd) => cmd.id === selectedCmdId) ?? COMMAND_FLOWS[0];

  const handleRoute = (path: string, event: React.MouseEvent) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  const priorityMeta = (priority: CycleIssue["priority"]) => {
    if (priority === "urgent") {
      return {
        label: isZh ? "紧急" : "Urgent",
        dotColor: "var(--tpl-danger)"
      };
    }
    if (priority === "high") {
      return {
        label: isZh ? "高" : "High",
        dotColor: "var(--tpl-warn)"
      };
    }
    return {
      label: isZh ? "常规" : "Normal",
      dotColor: "var(--tpl-muted)"
    };
  };

  return (
    <section className="border-b border-[var(--tpl-border)]">
      <div className="mx-auto max-w-[1120px] px-4 pt-9 pb-10 @sm:px-6 @lg:pt-12 @lg:pb-12">
        {/* Subtle Changelog Link Pill */}
        <Link
          href="/changelog"
          onClick={(e) => handleRoute("/changelog", e)}
          className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 py-1 text-xs text-[var(--tpl-muted)] transition-colors hover:border-[var(--tpl-accent)] hover:text-[var(--tpl-ink)]"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tpl-accent)]" />
          <span className="truncate">
            {isZh
              ? "Cadence 2.6 更新：发布时间线视图与 PR 自动关联"
              : "Cadence 2.6: Release timelines & automatic PR status sync"}
          </span>
          <ArrowRight className="h-3 w-3 shrink-0" />
        </Link>

        {/* Restrained Display Headline & Actions */}
        <div className="mt-5 grid gap-5 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-end">
          <div className="grid gap-3">
            <h1
              className="max-w-3xl text-3xl font-medium tracking-[-0.03em] text-[var(--tpl-ink)] @sm:text-4xl @2xl:text-[46px] @2xl:leading-[1.08]"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh
                ? "为产品与工程团队打造的研发节拍系统"
                : "The planning system built for product and engineering teams"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--tpl-muted)] @sm:text-[15px]">
              {isZh
                ? "将迭代排期、需求流转与版本发布收束在一套键盘优先的工作台里，让每一次交付节奏清晰可见。"
                : "Bring cycle planning, issue triage, and release tracking into one keyboard-first workspace designed for focused shipping."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/pricing"
              onClick={(e) => handleRoute("/pricing", e)}
              className="inline-flex items-center gap-1.5 rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{isZh ? "查看定价方案" : "View pricing"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/docs"
              onClick={(e) => handleRoute("/docs", e)}
              className="inline-flex items-center gap-1.5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-4 py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
            >
              <span>{isZh ? "阅读开发文档" : "Read documentation"}</span>
            </Link>
          </div>
        </div>

        {/* Interactive Engineering Workspace Inspector */}
        <div className="mt-7 overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]">
          {/* Inspector Top Chrome & 3 View Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/60 px-3 py-2.5 @sm:px-4">
            <div className="flex flex-wrap items-center gap-1" role="tablist">
              {(
                [
                  {
                    id: "board",
                    icon: Layers,
                    zh: "当前迭代看板",
                    en: "Cycle Board"
                  },
                  {
                    id: "timeline",
                    icon: CalendarClock,
                    zh: "发布时间线",
                    en: "Release Timeline"
                  },
                  {
                    id: "commands",
                    icon: Command,
                    zh: "键盘指令流",
                    en: "Command Flow"
                  }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tpl-radius)] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                        : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                    <span>{isZh ? tab.zh : tab.en}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Cycle Progress Indicator */}
            <div className="flex items-center gap-2.5 text-xs">
              <span
                className="tabular-nums text-[var(--tpl-muted)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {isZh
                  ? `Cycle 24 · 已完成 ${completedCount}/${INITIAL_ISSUES.length}`
                  : `Cycle 24 · ${completedCount}/${INITIAL_ISSUES.length} done`}
              </span>
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--tpl-border)]">
                <div
                  className="h-full rounded-full bg-[var(--tpl-accent)] transition-all duration-200"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span
                className="text-[11px] font-medium tabular-nums text-[var(--tpl-ink)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {completionPct}%
              </span>
            </div>
          </div>

          {/* Inspector Inner Frame: Left Mini Rail + Active Workspace View */}
          <div className="grid grid-cols-1 @3xl:grid-cols-[204px_minmax(0,1fr)]">
            {/* Compact Workspace Sidebar (Visible on Wide Containers) */}
            <aside className="hidden border-r border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/45 p-3 @3xl:grid @3xl:content-between">
              <div className="grid gap-4">
                <div className="grid gap-0.5">
                  <div className="px-2 py-1 text-[11px] font-medium text-[var(--tpl-muted)]">
                    {isZh ? "工作区视图" : "Workspace"}
                  </div>
                  {(
                    [
                      {
                        tab: "board" as const,
                        icon: Inbox,
                        zh: "需求收件箱",
                        en: "Active Cycle",
                        count: String(INITIAL_ISSUES.length)
                      },
                      {
                        tab: "timeline" as const,
                        icon: Milestone,
                        zh: "版本里程碑",
                        en: "Releases",
                        count: String(RELEASE_WINDOWS.length)
                      },
                      {
                        tab: "commands" as const,
                        icon: Command,
                        zh: "快捷指令库",
                        en: "Shortcuts",
                        count: String(COMMAND_FLOWS.length)
                      }
                    ] as const
                  ).map((nav) => {
                    const Icon = nav.icon;
                    const active = activeTab === nav.tab;
                    return (
                      <button
                        key={nav.en}
                        type="button"
                        onClick={() => setActiveTab(nav.tab)}
                        className={`flex cursor-pointer items-center justify-between rounded-[var(--tpl-radius)] px-2 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? "bg-[var(--tpl-elevated)] font-medium text-[var(--tpl-ink)]"
                            : "text-[var(--tpl-muted)] hover:bg-[var(--tpl-elevated)]/60 hover:text-[var(--tpl-ink)]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                          <span>{isZh ? nav.zh : nav.en}</span>
                        </span>
                        <span
                          className="text-[11px] tabular-nums text-[var(--tpl-muted)]"
                          style={{ fontFamily: "var(--tpl-font-mono)" }}
                        >
                          {nav.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-1 border-t border-[var(--tpl-border)] pt-3">
                  <div className="px-2 py-1 text-[11px] font-medium text-[var(--tpl-muted)]">
                    {isZh ? "活跃团队" : "Teams"}
                  </div>
                  {(
                    [
                      { key: "COR", zh: "核心引擎", en: "Core Engine" },
                      { key: "REL", zh: "版本发布", en: "Release Flow" },
                      { key: "PLT", zh: "开放平台", en: "Platform API" }
                    ] as const
                  ).map((team) => (
                    <div
                      key={team.key}
                      className="flex items-center justify-between px-2 py-1 text-xs text-[var(--tpl-muted)]"
                    >
                      <span>{isZh ? team.zh : team.en}</span>
                      <span
                        className="text-[10px] text-[var(--tpl-muted)]"
                        style={{ fontFamily: "var(--tpl-font-mono)" }}
                      >
                        {team.key}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-2.5 text-[11px] text-[var(--tpl-muted)]">
                <div className="font-medium text-[var(--tpl-ink)]">
                  {isZh ? "键盘优先操作" : "Keyboard-first"}
                </div>
                <p className="mt-1 leading-relaxed">
                  {isZh
                    ? "点击右侧任意任务状态圆圈即可实时变更迭代进度。"
                    : "Click any issue circle on the right to toggle live cycle progress."}
                </p>
              </div>
            </aside>

            {/* Active Tab Body */}
            <div className="min-w-0 bg-[var(--tpl-canvas)]">
              {activeTab === "board" ? (
                <div>
                  {/* Priority Filter Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tpl-border)] px-3 py-2.5 @sm:px-4">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--tpl-muted)]">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>{isZh ? "按优先级筛选" : "Filter priority"}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: "all", zh: "全部", en: "All" },
                          { id: "urgent", zh: "紧急", en: "Urgent" },
                          { id: "high", zh: "高", en: "High" },
                          { id: "normal", zh: "常规", en: "Normal" }
                        ] as const
                      ).map((opt) => {
                        const active = priorityFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPriorityFilter(opt.id)}
                            className={`cursor-pointer rounded-[var(--tpl-radius)] border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                              active
                                ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent-soft)] text-[var(--tpl-accent)]"
                                : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                            }`}
                          >
                            {isZh ? opt.zh : opt.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Issue Rows */}
                  <div className="divide-y divide-[var(--tpl-border)]">
                    {filteredIssues.map((issue) => {
                      const isDone = completedIds.includes(issue.id);
                      const pMeta = priorityMeta(issue.priority);
                      return (
                        <div
                          key={issue.id}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 transition-colors hover:bg-[var(--tpl-surface)] @sm:flex-nowrap @sm:px-4"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => toggleIssueDone(issue.id)}
                              aria-label={
                                isZh
                                  ? `切换 ${issue.id} 完成状态`
                                  : `Toggle completion for ${issue.id}`
                              }
                              className="shrink-0 cursor-pointer text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-accent)]"
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-4 w-4 text-[var(--tpl-ok)]" />
                              ) : issue.priority === "urgent" ? (
                                <CircleDot className="h-4 w-4 text-[var(--tpl-accent)]" />
                              ) : (
                                <Circle className="h-4 w-4" />
                              )}
                            </button>

                            <span
                              className="shrink-0 text-[11px] tabular-nums text-[var(--tpl-muted)]"
                              style={{ fontFamily: "var(--tpl-font-mono)" }}
                            >
                              {issue.id}
                            </span>

                            <button
                              type="button"
                              onClick={() => toggleIssueDone(issue.id)}
                              className={`min-w-0 truncate text-left text-xs font-medium transition-colors cursor-pointer ${
                                isDone
                                  ? "text-[var(--tpl-muted)] line-through"
                                  : "text-[var(--tpl-ink)]"
                              }`}
                            >
                              {isZh ? issue.titleZh : issue.titleEn}
                            </button>
                          </div>

                          <div className="flex shrink-0 items-center gap-2 pl-6 @sm:pl-0">
                            <span className="inline-flex items-center gap-1 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[11px] text-[var(--tpl-muted)]">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: pMeta.dotColor }}
                              />
                              <span>{pMeta.label}</span>
                            </span>
                            <span className="hidden rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] px-2 py-0.5 text-[11px] text-[var(--tpl-muted)] @md:inline-block">
                              {isZh ? issue.teamZh : issue.teamEn}
                            </span>
                            <span
                              className="hidden items-center gap-1 text-[11px] tabular-nums text-[var(--tpl-muted)] @lg:inline-flex"
                              style={{ fontFamily: "var(--tpl-font-mono)" }}
                            >
                              <GitPullRequest className="h-3 w-3" />
                              <span>{issue.prRef}</span>
                            </span>
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] text-[10px] font-medium text-[var(--tpl-ink)]">
                              {issue.assignee.slice(0, 1)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {activeTab === "timeline" ? (
                <div className="grid gap-4 p-4">
                  <div className="grid gap-2.5">
                    {RELEASE_WINDOWS.map((rel) => {
                      const selected = rel.id === activeRelease.id;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setSelectedReleaseId(rel.id)}
                          className={`grid cursor-pointer gap-2 rounded-[var(--tpl-radius)] border p-3 text-left transition-colors ${
                            selected
                              ? "border-[var(--tpl-accent)] bg-[var(--tpl-surface)]"
                              : "border-[var(--tpl-border)] bg-[var(--tpl-canvas)] hover:bg-[var(--tpl-surface)]"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="text-xs font-semibold text-[var(--tpl-accent)]"
                                style={{ fontFamily: "var(--tpl-font-mono)" }}
                              >
                                {rel.version}
                              </span>
                              <span className="text-xs text-[var(--tpl-muted)]">
                                {isZh ? rel.windowZh : rel.windowEn}
                              </span>
                            </div>
                            <span
                              className="text-xs tabular-nums text-[var(--tpl-ink)]"
                              style={{ fontFamily: "var(--tpl-font-mono)" }}
                            >
                              {rel.progress}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--tpl-elevated)]">
                            <div
                              className="h-full rounded-full bg-[var(--tpl-accent)]"
                              style={{ width: `${rel.progress}%` }}
                            />
                          </div>
                          <p className="text-xs text-[var(--tpl-muted)]">
                            {isZh ? rel.scopeZh : rel.scopeEn}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[var(--tpl-ink)]">
                      {isZh
                        ? `${activeRelease.version} 发布卡点`
                        : `${activeRelease.version} release gates`}
                    </span>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--tpl-muted)]">
                      {(isZh ? activeRelease.checksZh : activeRelease.checksEn).map((chk) => (
                        <span key={chk} className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3 text-[var(--tpl-ok)]" />
                          <span>{chk}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "commands" ? (
                <div className="grid grid-cols-1 divide-y divide-[var(--tpl-border)] @xl:grid-cols-[minmax(0,1fr)_280px] @xl:divide-x @xl:divide-y-0">
                  <div className="divide-y divide-[var(--tpl-border)]">
                    {COMMAND_FLOWS.map((cmd) => {
                      const selected = cmd.id === activeCommand.id;
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          onClick={() => setSelectedCmdId(cmd.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                            selected
                              ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                              : "bg-transparent text-[var(--tpl-muted)] hover:bg-[var(--tpl-surface)] hover:text-[var(--tpl-ink)]"
                          }`}
                        >
                          <div className="grid gap-0.5">
                            <span className="text-xs font-medium text-[var(--tpl-ink)]">
                              {isZh ? cmd.nameZh : cmd.nameEn}
                            </span>
                            <span className="text-[11px] text-[var(--tpl-muted)]">
                              {isZh ? cmd.categoryZh : cmd.categoryEn}
                            </span>
                          </div>
                          <kbd
                            className="shrink-0 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[11px] text-[var(--tpl-ink)]"
                            style={{ fontFamily: "var(--tpl-font-mono)" }}
                          >
                            {cmd.chord}
                          </kbd>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid content-between gap-4 bg-[var(--tpl-surface)] p-4">
                    <div className="grid gap-2">
                      <span className="text-[11px] font-medium text-[var(--tpl-accent)]">
                        {isZh ? "指令动作预览" : "Action preview"}
                      </span>
                      <div className="text-sm font-medium text-[var(--tpl-ink)]">
                        {isZh ? activeCommand.nameZh : activeCommand.nameEn}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                        {isZh ? activeCommand.previewZh : activeCommand.previewEn}
                      </p>
                    </div>
                    <div
                      className="overflow-x-auto rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-2 text-[11px] text-[var(--tpl-ink)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      $ {activeCommand.output}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
