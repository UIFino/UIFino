"use client";

import { CalendarRange, GitBranch, Keyboard, Layers } from "lucide-react";

const PILLARS = [
  {
    id: "cycles",
    icon: CalendarRange,
    tagZh: "迭代排期",
    tagEn: "Cycles",
    titleZh: "自动延续的固定节拍，而非反复手绘甘特图",
    titleEn: "Predictable cycles that pace scope without manual policing",
    descZh:
      "未完成任务在周期结束时自动顺延至下一轮，结合成员实际容量标出高风险交付窗口，让排期讨论回归事实。",
    descEn:
      "Unfinished work rolls over automatically while capacity signals surface overloaded milestones well before code freeze.",
    detailZh: "Cycle 24 · 2 周固定节拍",
    detailEn: "Cycle 24 · Two-week cadence"
  },
  {
    id: "keyboard",
    icon: Keyboard,
    tagZh: "键盘流转",
    tagEn: "Keyboard Flow",
    titleZh: "双手不离主键盘区，完成分派、标签与状态变更",
    titleEn: "Triage, assign, and transition issues without leaving the keyboard",
    descZh:
      "内置单键与组合键指令面板，支持按项目、成员与优先级即时过滤，消除繁琐的多层弹窗点击。",
    descEn:
      "Every view responds to concise key chords and a unified command palette so daily triage stays fast and deliberate.",
    detailZh: "⌘K · C 新建 · Shift+P 优先级",
    detailEn: "⌘K · C Create · Shift+P Priority"
  },
  {
    id: "git",
    icon: GitBranch,
    tagZh: "版本联动",
    tagEn: "Release Sync",
    titleZh: "从分支创建到合并发布，需求状态全程自动同步",
    titleEn: "Keep pull requests, issue states, and release notes in lockstep",
    descZh:
      "关联 GitHub 仓库后，开启 PR 自动切入「评审中」，主干合并即归档任务并汇总生成版本更新草稿。",
    descEn:
      "Opened pull requests move linked issues into review, and merged commits feed directly into structured release notes.",
    detailZh: "PR #1424 → 已合并 → 写入 v2.6",
    detailEn: "PR #1424 -> Merged -> v2.6 draft"
  },
  {
    id: "roadmap",
    icon: Layers,
    tagZh: "跨团队路线图",
    tagEn: "Roadmaps",
    titleZh: "在同一条时间轴上对齐产品、设计与研发依赖",
    titleEn: "Align product, design, and engineering milestones on one timeline",
    descZh:
      "把季度目标拆解为清晰的阶段检查点，任何上游阻塞都会直观标注在下游团队视图中，减少周会同步成本。",
    descEn:
      "Break quarterly initiatives into concrete checkpoints so upstream blockers appear clearly across dependent squads.",
    detailZh: "3 个并行项目 · 零隐性阻塞",
    detailEn: "3 active tracks · Clear dependencies"
  }
] as const;

export function WorkflowPillars({ isZh = false }: { readonly isZh?: boolean }) {
  return (
    <section className="mx-auto max-w-[1120px] px-4 py-12 @sm:px-6 @lg:py-16">
      <div className="mb-8 grid gap-2 @lg:grid-cols-[minmax(0,1fr)_auto] @lg:items-end">
        <div className="grid gap-1.5">
          <span className="text-xs font-medium text-[var(--tpl-accent)]">
            {isZh ? "核心工作流能力" : "Core workflow"}
          </span>
          <h2
            className="text-2xl font-medium tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-3xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh
              ? "围绕真实研发协作拆解的四个关键环节"
              : "Four focused workflows for shipping software on schedule"}
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-[var(--tpl-muted)]">
          {isZh
            ? "去掉花哨报表与冗余字段，把注意力留给需求本身与版本交付。"
            : "Stripped of decorative dashboards so teams stay centered on specs, code, and releases."}
        </p>
      </div>

      {/* 1px Hairline 2x2 Architectural Grid */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-border)] gap-px @2xl:grid-cols-2">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="grid content-between gap-6 bg-[var(--tpl-surface)] p-5 transition-colors hover:bg-[var(--tpl-elevated)] @sm:p-6"
            >
              <div className="grid gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--tpl-ink)]">
                    <Icon className="h-4 w-4 text-[var(--tpl-accent)]" />
                    <span>{isZh ? item.tagZh : item.tagEn}</span>
                  </span>
                  <span
                    className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2 py-0.5 text-[11px] tabular-nums text-[var(--tpl-muted)]"
                    style={{ fontFamily: "var(--tpl-font-mono)" }}
                  >
                    {isZh ? item.detailZh : item.detailEn}
                  </span>
                </div>

                <h3 className="text-base font-medium tracking-[-0.015em] text-[var(--tpl-ink)]">
                  {isZh ? item.titleZh : item.titleEn}
                </h3>

                <p className="text-xs leading-relaxed text-[var(--tpl-muted)] @sm:text-[13px]">
                  {isZh ? item.descZh : item.descEn}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
