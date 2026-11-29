"use client";

import { GitBranch, Keyboard, Layers, Zap } from "lucide-react";

const CAPABILITIES = [
  {
    icon: Zap,
    span: "lg:col-span-2",
    tagEn: "LOCAL-FIRST",
    tagZh: "本地优先",
    titleEn: "Sub-millisecond SQLite index synced over WebSockets",
    titleZh: "基于 WebSocket 增量校准的毫秒级本地索引",
    descEn:
      "Every issue mutation commits locally before touching the network, keeping filter views and command palettes instant even offline.",
    descZh: "所有状态变更优先写入本地 WAL 索引，断网或弱网场景下依然保持零白屏筛选与指令检索。",
    badge: "0.4ms commit · wal-v4"
  },
  {
    icon: Keyboard,
    span: "lg:col-span-1",
    tagEn: "KEYBOARD FLOW",
    tagZh: "键盘流",
    titleEn: "Single-key chord dispatch",
    titleZh: "全流程快捷键闭环",
    descEn: "Jump routes, triage bugs, and assign cycles without leaving the home row.",
    descZh: "无需移动鼠标，通过单字母组合完成分派与流转。",
    badge: "G → C / ⌘K"
  },
  {
    icon: Layers,
    span: "lg:col-span-1",
    tagEn: "CYCLES",
    tagZh: "迭代节拍",
    titleEn: "Predictable scope tracking",
    titleZh: "自动化迭代预测",
    descEn: "Automatic velocity rollups flag scope creep before sprint freeze.",
    descZh: "根据历史速率实时估算本轮交付风险窗口。",
    badge: "Cycle #42 · 94%"
  },
  {
    icon: GitBranch,
    span: "lg:col-span-2",
    tagEn: "GIT AUTOMATION",
    tagZh: "代码联动",
    titleEn: "Bidirectional PR state binding with SHA traceability",
    titleZh: "与 Git 分支和提交 SHA 双向自动绑定的需求流转",
    descEn:
      "Merged pull requests transition linked tickets and trigger release note drafts automatically.",
    descZh: "当分支合并进主干时自动完结任务卡片并提取变更摘要填充更新日志。",
    badge: "sha#8f32a1 -> done"
  }
] as const;

export function ProtocolBento({ isZh = false }: { readonly isZh?: boolean }) {
  return (
    <section className="mx-auto max-w-[1120px] px-5 py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-accent)]">
            {isZh ? "核心系统组件" : "ARCHITECTURE PRIMITIVES"}
          </span>
          <h2 className="text-xl font-medium tracking-[-0.02em] text-[var(--obs-ink)] sm:text-2xl">
            {isZh ? "为高速迭代设计的 4 个核心模块" : "Built from four precision-engineered primitives"}
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--obs-muted)]">1px structural grid</span>
      </div>

      <div className="grid grid-cols-1 border-t border-l border-[var(--obs-border)] lg:grid-cols-3">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <article
              key={cap.tagEn}
              className={`grid content-between gap-4 border-r border-b border-[var(--obs-border)] bg-[var(--obs-surface)] p-5 transition-colors hover:bg-[var(--obs-elevated)] ${cap.span}`}
            >
              <div className="grid gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--obs-muted)]">
                    <Icon className="h-3.5 w-3.5 text-[var(--obs-accent)]" />
                    <span>{isZh ? cap.tagZh : cap.tagEn}</span>
                  </span>
                  <span className="border border-[var(--obs-border)] bg-[var(--obs-canvas)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--obs-muted)]">
                    {cap.badge}
                  </span>
                </div>
                <h3 className="text-base font-medium tracking-tight text-[var(--obs-ink)]">
                  {isZh ? cap.titleZh : cap.titleEn}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--obs-muted)]">
                  {isZh ? cap.descZh : cap.descEn}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
