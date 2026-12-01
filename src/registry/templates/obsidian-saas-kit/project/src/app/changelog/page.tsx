"use client";

import { useState } from "react";
import { Check, Keyboard } from "lucide-react";
import { ObsidianShell } from "../../components/shell";

type ReleaseCategory = "all" | "workflow" | "cli" | "security";

interface ReleaseEntry {
  readonly version: string;
  readonly date: string;
  readonly category: Exclude<ReleaseCategory, "all">;
  readonly tagZh: string;
  readonly tagEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly summaryZh: string;
  readonly summaryEn: string;
  readonly highlightsZh: readonly string[];
  readonly highlightsEn: readonly string[];
  readonly shortcutHintZh: string;
  readonly shortcutHintEn: string;
  readonly shortcutKey: string;
}

const RELEASES: readonly ReleaseEntry[] = [
  {
    version: "v2.6.0",
    date: "2026-11-24",
    category: "workflow",
    tagZh: "工作流",
    tagEn: "Workflow",
    titleZh: "发布时间线视图上线，自动串联里程碑与 PR 评审状态",
    titleEn: "Release timelines with automatic pull request gate tracking",
    summaryZh:
      "现在可以在同一时间轴上规划多个版本窗口，并将每个版本关联的 PR 验收进度同步显示在里程碑卡片中。",
    summaryEn:
      "Coordinate overlapping release trains on one timeline and track linked pull request approvals directly on milestone cards.",
    highlightsZh: [
      "新增版本冻结提醒，提前标出尚未关闭的高优先级需求",
      "按团队容量曲线估算当前迭代的结转风险",
      "支持从已完成里程碑一键生成对外更新日志草稿"
    ],
    highlightsEn: [
      "Surface unclosed high-priority issues ahead of release freeze dates",
      "Forecast cycle rollover risk based on recent team throughput",
      "Draft public changelog entries directly from completed milestones"
    ],
    shortcutHintZh: "切换至发布时间线视图",
    shortcutHintEn: "Jump to release timeline",
    shortcutKey: "G → R"
  },
  {
    version: "v2.5.2",
    date: "2026-11-10",
    category: "cli",
    tagZh: "命令行",
    tagEn: "CLI",
    titleZh: "Cadence CLI 支持按需求编号一键创建规范分支与提交模板",
    titleEn: "Branch scaffolding and commit trailer templates in Cadence CLI",
    summaryZh:
      "在终端执行单条指令即可按团队命名规范切出开发分支，自动附带关联需求编号，提交 PR 后无需手动填写链接。",
    summaryEn:
      "Run a single command to spin up a properly named Git branch pre-bound to the issue key so pull requests link automatically.",
    highlightsZh: [
      "支持 monorepo 子目录前缀与自定义分支命名模板",
      "新增 cadence status 命令查看本人负责的当前迭代待办",
      "支持离线缓存草稿并在恢复网络后静默补传"
    ],
    highlightsEn: [
      "Supports monorepo path prefixes and custom branch slug rules",
      "Added cadence status to list your assigned active-cycle issues",
      "Queues draft comments offline and syncs quietly when reconnected"
    ],
    shortcutHintZh: "在桌面端复制规范分支名",
    shortcutHintEn: "Copy issue branch slug in app",
    shortcutKey: "Shift + L"
  },
  {
    version: "v2.5.0",
    date: "2026-10-28",
    category: "workflow",
    tagZh: "工作流",
    tagEn: "Workflow",
    titleZh: "收件箱批量分派与多维度组合快捷键升级",
    titleEn: "Batch inbox triage and composable keyboard chords",
    summaryZh:
      "针对高频需求评审场景重构收件箱键盘操作流，支持连续多选任务并批量设置迭代周期、负责人与优先级。",
    summaryEn:
      "Reworked inbox keyboard focus so leads can multi-select incoming tickets and assign cycles, owners, and priorities in one pass.",
    highlightsZh: [
      "按 X 选中多条任务后，一次性变更状态或指派至下一迭代",
      "新增「仅看我参与」与「阻塞中」快速过滤标签",
      "评论区支持粘贴代码块自动识别语言高亮"
    ],
    highlightsEn: [
      "Select multiple rows with X to bulk-update cycle or assignee",
      "Added one-click filters for Mentioned and Blocked items",
      "Auto-detects fenced code block languages inside issue threads"
    ],
    shortcutHintZh: "选中当前行并进入批量操作",
    shortcutHintEn: "Select focused row for batch triage",
    shortcutKey: "X → Shift + P"
  },
  {
    version: "v2.4.3",
    date: "2026-10-12",
    category: "security",
    tagZh: "安全",
    tagEn: "Security",
    titleZh: "硬件通行密钥（Passkey）强制策略与团队审计导出",
    titleEn: "Passkey enforcement policies and workspace audit exports",
    summaryZh:
      "管理员可针对核心研发工作区启用硬件密钥登录要求，并按时间范围导出标准 JSONL 格式的权限变更日志。",
    summaryEn:
      "Workspace admins can require FIDO2 passkeys for production teams and export timestamped JSONL permission audit trails.",
    highlightsZh: [
      "支持 YubiKey、Touch ID 与 Windows Hello 平台认证器",
      "SCIM 目录同步自动回收离职成员的工作区访问令牌",
      "Webhook 密钥支持双签名窗口无中断平滑轮换"
    ],
    highlightsEn: [
      "Compatible with YubiKey, Touch ID, and Windows Hello authenticators",
      "SCIM deprovisioning revokes active CLI and API tokens immediately",
      "Dual-key signing windows enable zero-downtime webhook secret rotation"
    ],
    shortcutHintZh: "快速打开工作区安全设置",
    shortcutHintEn: "Open workspace security settings",
    shortcutKey: "G → S"
  }
] as const;

const CATEGORIES: readonly {
  readonly id: ReleaseCategory;
  readonly zh: string;
  readonly en: string;
}[] = [
  { id: "all", zh: "全部", en: "All" },
  { id: "workflow", zh: "工作流", en: "Workflow" },
  { id: "cli", zh: "命令行", en: "CLI" },
  { id: "security", zh: "安全", en: "Security" }
];

export function ObsidianChangelogView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [filter, setFilter] = useState<ReleaseCategory>("all");

  const visibleReleases =
    filter === "all" ? RELEASES : RELEASES.filter((item) => item.category === filter);

  return (
    <ObsidianShell activePath="/changelog" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto max-w-[960px] px-4 py-10 @sm:px-6 @lg:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--tpl-border)] pb-6">
          <div className="grid gap-1.5">
            <span className="text-xs font-medium text-[var(--tpl-accent)]">
              {isZh ? "版本发布记录" : "Changelog"}
            </span>
            <h1
              className="text-3xl font-medium tracking-[-0.03em] text-[var(--tpl-ink)] @sm:text-4xl"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? "持续迭代的产品改进与快捷键更新" : "Product updates and keyboard improvements"}
            </h1>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label={isZh ? "按类别筛选更新" : "Filter changelog by category"}
          >
            {CATEGORIES.map((cat) => {
              const active = cat.id === filter;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`cursor-pointer rounded-[var(--tpl-radius)] border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent-soft)] text-[var(--tpl-accent)]"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? cat.zh : cat.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[var(--tpl-border)]">
          {visibleReleases.map((rel) => {
            const items = isZh ? rel.highlightsZh : rel.highlightsEn;
            return (
              <article
                key={rel.version}
                className="grid gap-4 py-8 @2xl:grid-cols-[176px_minmax(0,1fr)]"
              >
                <div className="grid content-start gap-2">
                  <div className="flex items-center gap-2 @2xl:grid @2xl:gap-1">
                    <span
                      className="text-sm font-semibold tabular-nums text-[var(--tpl-accent)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      {rel.version}
                    </span>
                    <span
                      className="text-xs tabular-nums text-[var(--tpl-muted)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      {rel.date}
                    </span>
                  </div>
                  <span className="inline-flex w-fit rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--tpl-muted)]">
                    {isZh ? rel.tagZh : rel.tagEn}
                  </span>
                </div>

                <div className="grid gap-3.5">
                  <h2 className="text-lg font-medium tracking-[-0.02em] text-[var(--tpl-ink)]">
                    {isZh ? rel.titleZh : rel.titleEn}
                  </h2>

                  <p className="text-xs leading-relaxed text-[var(--tpl-muted)] @sm:text-[13px]">
                    {isZh ? rel.summaryZh : rel.summaryEn}
                  </p>

                  <ul className="grid gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-4 text-xs">
                    {items.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[var(--tpl-ink)]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[var(--tpl-muted)]">
                      <Keyboard className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                      <span>{isZh ? rel.shortcutHintZh : rel.shortcutHintEn}</span>
                    </span>
                    <kbd
                      className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[11px] text-[var(--tpl-ink)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      {rel.shortcutKey}
                    </kbd>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function ChangelogPage() {
  return <ObsidianChangelogView />;
}
