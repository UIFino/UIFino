"use client";

import { useState } from "react";
import { ObsidianShell } from "../../components/shell";

const RELEASES = [
  {
    version: "v2.4.0",
    date: "2026-11-18",
    tag: "Engine",
    tagZh: "引擎",
    titleEn: "Sub-millisecond CRDT merge for multi-cursor issue descriptions",
    titleZh: "多端协同编辑文档亚毫秒 CRDT 无冲突合并",
    summaryEn:
      "Replaced polling diffs with compact binary vector clocks, reducing median sync frame payload by 78%.",
    summaryZh: "采用紧凑向量时钟替代全量轮询对比，将跨端协同报文体积压降 78%。",
    metric: "-78% wire size"
  },
  {
    version: "v2.3.4",
    date: "2026-11-04",
    tag: "CLI",
    tagZh: "CLI",
    titleEn: "Offline branch checkout maps linear issue keys to worktrees",
    titleZh: "离线分支切换自动绑定需求单与 Git Worktree 目录",
    summaryEn:
      "Run `obsidian co ENG-412` to scaffold an isolated git worktree with prefilled commit trailer metadata.",
    summaryZh: "执行单条命令即可拉起关联任务的独立开发目录并预填规范提交模板。",
    metric: "14ms checkout"
  },
  {
    version: "v2.2.0",
    date: "2026-10-19",
    tag: "Security",
    tagZh: "安全",
    titleEn: "Hardware Passkey WebAuthn enforcement & SCIM group audit stream",
    titleZh: "硬件级 Passkey 通行密钥强制校验与 SCIM 审计事件流",
    summaryEn:
      "Workspace administrators can require FIDO2 keys for production deploys and export JSONL audit trails.",
    summaryZh: "支持管理员强制要求核心发布分支操作启用 FIDO2 硬件密钥认证并导出 JSONL 审计日志。",
    metric: "SOC2 Type II"
  }
] as const;

export function ObsidianChangelogView({
  mode = "dark",
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", "Engine", "CLI", "Security"] as const;
  const visible = filter === "All" ? RELEASES : RELEASES.filter((r) => r.tag === filter);

  return (
    <ObsidianShell activePath="/changelog" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto max-w-[920px] px-5 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--obs-border)] pb-6">
          <div className="grid gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-accent)]">
              RELEASE STREAM
            </span>
            <h1 className="text-3xl font-medium tracking-[-0.025em] text-[var(--obs-ink)]">
              {isZh ? "工程迭代日志" : "Product Changelog"}
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--obs-accent)] bg-[var(--obs-accent-soft)] text-[var(--obs-accent)]"
                      : "border-[var(--obs-border)] bg-[var(--obs-surface)] text-[var(--obs-muted)] hover:text-[var(--obs-ink)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[var(--obs-border)]">
          {visible.map((rel) => (
            <article key={rel.version} className="grid gap-3 py-7 sm:grid-cols-[160px_minmax(0,1fr)]">
              <div className="grid content-start gap-1.5 font-mono text-xs">
                <span className="font-semibold text-[var(--obs-accent)]">{rel.version}</span>
                <span className="tabular-nums text-[var(--obs-muted)]">{rel.date}</span>
                <span className="inline-block w-fit border border-[var(--obs-border)] bg-[var(--obs-surface)] px-2 py-0.5 text-[10px] text-[var(--obs-muted)]">
                  {isZh ? rel.tagZh : rel.tag}
                </span>
              </div>

              <div className="grid gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-medium text-[var(--obs-ink)]">
                    {isZh ? rel.titleZh : rel.titleEn}
                  </h2>
                  <span className="font-mono text-[11px] text-[var(--obs-ok)]">{rel.metric}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--obs-muted)]">
                  {isZh ? rel.summaryZh : rel.summaryEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function ChangelogPage() {
  return <ObsidianChangelogView />;
}
