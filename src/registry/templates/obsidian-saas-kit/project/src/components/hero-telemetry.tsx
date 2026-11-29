"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";

const INSPECTOR_TABS = [
  {
    id: "sync",
    labelEn: "Sync Graph",
    labelZh: "同步图谱",
    snippet: `client.mutate("issue.transition", {\n  id: "ENG-412",\n  state: "in_review",\n  optimisticMs: 0.4,\n  reconciledBy: "edge-tyo-02"\n});`
  },
  {
    id: "trace",
    labelEn: "Query Trace",
    labelZh: "查询链路",
    snippet: `SELECT issue_key, priority, cycle_id\nFROM workspace_deltas\nWHERE updated_at > 1764288100\nORDER BY lamport_clock DESC LIMIT 24;`
  },
  {
    id: "cli",
    labelEn: "CLI Pipe",
    labelZh: "CLI 管道",
    snippet: `$ obsidian sync --watch --team core-infra\n[0.3ms] Indexed 1,428 deltas from sqlite.wal\n[11.8ms] Pushed branch feature/hairline-grid`
  }
] as const;

const METRICS = [
  { value: "12.4ms", en: "P99 Edge Sync", zh: "边缘 P99 延迟" },
  { value: "99.99%", en: "Multi-Region SLA", zh: "多区可用性" },
  { value: "1.8M", en: "Deltas / Second", zh: "每秒增量事件" },
  { value: "0.4ms", en: "Local Optimistic UI", zh: "本地乐观响应" }
] as const;

export function HeroTelemetry({
  isZh = false,
  onNavigate
}: {
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<(typeof INSPECTOR_TABS)[number]["id"]>("sync");
  const [copied, setCopied] = useState(false);

  const currentTab = INSPECTOR_TABS.find((t) => t.id === activeTab) ?? INSPECTOR_TABS[0];

  const handleCopyInstall = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText("npx obsidian-cli init --template=linear").catch(() => {});
    }
  };

  return (
    <section className="border-b border-[var(--obs-border)]">
      <div className="mx-auto max-w-[1120px] px-5 pt-14 pb-12">
        {/* Release Pill */}
        <button
          type="button"
          onClick={() => onNavigate?.("/changelog")}
          className="inline-flex cursor-pointer items-center gap-2 border border-[var(--obs-border)] bg-[var(--obs-surface)] px-3 py-1 font-mono text-[11px] text-[var(--obs-muted)] transition-colors hover:border-[var(--obs-accent)] hover:text-[var(--obs-ink)]"
        >
          <span className="inline-block h-1.5 w-1.5 bg-[var(--obs-ok)]" />
          <span>{isZh ? "v2.4 局部同步引擎上线" : "v2.4 Local Sync Engine"}</span>
          <ArrowRight className="h-3 w-3" />
        </button>

        {/* Display Headline */}
        <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-[-0.025em] text-[var(--obs-ink)] sm:text-5xl sm:leading-[1.08]">
          {isZh
            ? "面向高密度产品团队的零延迟协作系统"
            : "Purpose-built software architecture for zero-latency product teams"}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--obs-muted)] sm:text-base">
          {isZh
            ? "以本地 SQLite 快照与 1px 精密网格取代臃肿的云端轮询表单。每一次键盘调度都在 1 毫秒内完成响应并异步校对至边缘节点。"
            : "Replace sluggish cloud polling with an indexed local delta engine and strict 1px architectural surfaces. Every keyboard action commits sub-millisecond."}
        </p>

        {/* Action Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/pricing"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("/pricing");
              }
            }}
            className="inline-flex items-center gap-2 bg-[var(--obs-accent)] px-4 py-2 text-xs font-medium text-[var(--obs-accent-fg)] transition-opacity hover:opacity-90"
          >
            <span>{isZh ? "查看方案定价" : "Inspect pricing plans"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleCopyInstall}
            className="inline-flex cursor-pointer items-center gap-2 border border-[var(--obs-border)] bg-[var(--obs-surface)] px-3.5 py-2 font-mono text-xs text-[var(--obs-ink)] transition-colors hover:bg-[var(--obs-elevated)]"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--obs-accent)]" />
            <span>npx obsidian-cli init</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--obs-ok)]" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--obs-muted)]" />
            )}
          </button>
        </div>

        {/* Interactive Inspector Frame */}
        <div className="mt-10 border border-[var(--obs-border)] bg-[var(--obs-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--obs-border)] px-3.5 py-2">
            <div className="flex items-center gap-1">
              {INSPECTOR_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      active
                        ? "bg-[var(--obs-elevated)] text-[var(--obs-ink)]"
                        : "text-[var(--obs-muted)] hover:text-[var(--obs-ink)]"
                    }`}
                  >
                    {isZh ? tab.labelZh : tab.labelEn}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[var(--obs-muted)]">
              sync-worker-tyo-02
            </span>
          </div>

          <pre className="overflow-x-auto bg-[var(--obs-canvas)]/60 p-4 font-mono text-xs leading-relaxed text-[var(--obs-ink)]">
            {currentTab.snippet}
          </pre>

          {/* 4-Column Tabular Telemetry Bar */}
          <div className="grid grid-cols-2 border-t border-[var(--obs-border)] sm:grid-cols-4">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.en}
                className={`grid gap-1 px-4 py-3 ${
                  idx % 2 === 0 ? "border-r border-[var(--obs-border)]" : ""
                } ${idx < 2 ? "border-b border-[var(--obs-border)] sm:border-b-0" : ""} ${
                  idx < 3 ? "sm:border-r sm:border-[var(--obs-border)]" : ""
                }`}
              >
                <div className="font-mono text-lg font-semibold tabular-nums text-[var(--obs-ink)]">
                  {metric.value}
                </div>
                <div className="text-[11px] text-[var(--obs-muted)]">
                  {isZh ? metric.zh : metric.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
