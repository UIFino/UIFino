"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Search } from "lucide-react";
import { ARTIFACT_LIBRARY, type ArtifactCategory } from "./workspace-data";

const CATEGORIES: readonly {
  readonly id: ArtifactCategory;
  readonly zh: string;
  readonly en: string;
}[] = [
  { id: "all", zh: "全部", en: "All" },
  { id: "proposal", zh: "方案文档", en: "Proposals" },
  { id: "research", zh: "调研表", en: "Research" },
  { id: "outline", zh: "结构化提纲", en: "Outlines" }
];

export function ArtifactsGallery({
  isZh = false,
  onNavigate
}: {
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [category, setCategory] = useState<ArtifactCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(ARTIFACT_LIBRARY[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTIFACT_LIBRARY.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const haystack = `${item.titleZh} ${item.titleEn} ${item.summaryZh} ${item.summaryEn}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const activeArtifact =
    filteredItems.find((item) => item.id === selectedId) ??
    filteredItems[0] ??
    ARTIFACT_LIBRARY[0];

  const handleCopy = (id: string, text: string) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 @sm:px-6 @lg:py-10">
      {/* Header + Search + Category Filter */}
      <div className="grid gap-4 border-b border-[var(--tpl-border)] pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-1.5">
            <span className="text-xs font-medium text-[var(--tpl-accent)]">
              {isZh ? "团队产物库" : "Artifact library"}
            </span>
            <h1
              className="text-3xl font-medium tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-4xl"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? "沉淀可复用方案、调研表与写作提纲" : "Reusable memos, research tables, and outlines"}
            </h1>
          </div>

          <div className="flex w-full items-center rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 py-2 focus-within:border-[var(--tpl-accent)] @sm:w-72">
            <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "搜索标题或摘要关键词..." : "Search artifacts..."}
              className="w-full bg-transparent text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/70"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label={isZh ? "按产物类别筛选" : "Filter by artifact category"}
          >
            {CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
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

          <span
            className="text-xs tabular-nums text-[var(--tpl-muted)]"
            style={{ fontFamily: "var(--tpl-font-mono)" }}
          >
            {isZh
              ? `共 ${filteredItems.length} 份归档产物`
              : `${filteredItems.length} archived artifacts`}
          </span>
        </div>
      </div>

      {/* Cards Grid + In-Place Detail Preview */}
      <div className="mt-6 grid grid-cols-1 gap-6 @4xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {/* Left Filterable Cards */}
        <div className="grid content-start gap-3 @xl:grid-cols-2">
          {filteredItems.length === 0 ? (
            <div className="col-span-full rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-8 text-center">
              <p className="text-sm font-medium text-[var(--tpl-ink)]">
                {isZh ? "没有找到匹配的产物记录" : "No matching artifacts found"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="mt-3 cursor-pointer rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--tpl-ink)] hover:bg-[var(--tpl-elevated)]"
              >
                {isZh ? "重置筛选条件" : "Reset filters"}
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const selected = item.id === activeArtifact.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`grid cursor-pointer content-between gap-3 rounded-[var(--tpl-radius)] border p-4 text-left transition-colors ${
                    selected
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-surface)] ring-1 ring-[var(--tpl-accent)]/25"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] hover:bg-[var(--tpl-elevated)]/50"
                  }`}
                >
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded bg-[var(--tpl-elevated)] px-2 py-0.5 font-medium text-[var(--tpl-ink)]">
                        {isZh ? item.categoryZh : item.categoryEn}
                      </span>
                      <span
                        className="tabular-nums text-[var(--tpl-muted)]"
                        style={{ fontFamily: "var(--tpl-font-mono)" }}
                      >
                        {isZh ? item.updatedZh : item.updatedEn}
                      </span>
                    </div>

                    <h2
                      className="text-base font-medium leading-snug text-[var(--tpl-ink)]"
                      style={{ fontFamily: "var(--tpl-font-display)" }}
                    >
                      {isZh ? item.titleZh : item.titleEn}
                    </h2>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[var(--tpl-muted)]">
                      {isZh ? item.summaryZh : item.summaryEn}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between border-t border-[var(--tpl-border)] pt-2.5 text-[11px] tabular-nums text-[var(--tpl-muted)]"
                    style={{ fontFamily: "var(--tpl-font-mono)" }}
                  >
                    <span>
                      {item.words.toLocaleString("en-US")} {isZh ? "字" : "words"}
                    </span>
                    <span>
                      {item.citations} {isZh ? "处引用" : "citations"}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right In-Place Reading Preview Sheet */}
        <aside className="grid content-between gap-5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 @sm:p-6">
          <div className="grid gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--tpl-border)] pb-4">
              <div className="grid gap-1">
                <div className="inline-flex items-center gap-1.5 text-xs text-[var(--tpl-accent)]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isZh ? activeArtifact.categoryZh : activeArtifact.categoryEn}</span>
                </div>
                <h2
                  className="text-xl font-medium tracking-[-0.02em] text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-display)" }}
                >
                  {isZh ? activeArtifact.titleZh : activeArtifact.titleEn}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    activeArtifact.id,
                    isZh ? activeArtifact.contentZh : activeArtifact.contentEn
                  )
                }
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[calc(var(--tpl-radius)-3px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
              >
                {copiedId === activeArtifact.id ? (
                  <Check className="h-3.5 w-3.5 text-[var(--tpl-ok)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--tpl-muted)]" />
                )}
                <span>
                  {copiedId === activeArtifact.id
                    ? isZh
                      ? "已复制全文"
                      : "Copied"
                    : isZh
                      ? "复制全文"
                      : "Copy text"}
                </span>
              </button>
            </div>

            <div className="whitespace-pre-line text-[13px] leading-relaxed text-[var(--tpl-ink)]">
              {isZh ? activeArtifact.contentZh : activeArtifact.contentEn}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tpl-border)] pt-4 text-xs">
            <span
              className="tabular-nums text-[var(--tpl-muted)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              {isZh
                ? `更新于 ${activeArtifact.updatedZh} · ${activeArtifact.citations} 处来源依据`
                : `Updated ${activeArtifact.updatedEn} · ${activeArtifact.citations} cited sources`}
            </span>
            <Link
              href="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/");
                }
              }}
              className="inline-flex items-center gap-1 rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-accent)] px-3 py-1.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{isZh ? "在对话席中继续修订" : "Refine in chat"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
