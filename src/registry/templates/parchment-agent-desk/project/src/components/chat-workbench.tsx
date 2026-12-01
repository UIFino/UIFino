"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  MessageSquareText,
  Sparkles,
  Table2
} from "lucide-react";
import { INITIAL_THREADS, type ChatTurn } from "./workspace-data";

type ArtifactTab = "outline" | "table" | "markdown";
type MobilePane = "chat" | "artifact";

const QUICK_PROMPTS = [
  {
    id: "exec-summary",
    zh: "提炼 3 条管理层决策要点",
    en: "Distill 3 executive takeaways"
  },
  {
    id: "risk-check",
    zh: "补充法务与安全审查风险项",
    en: "Add legal & security risk checks"
  },
  {
    id: "tone-polish",
    zh: "润色为克制的对外客户邮件",
    en: "Adapt into a concise client note"
  }
] as const;

export function ChatWorkbench({
  isZh = false,
  onNavigate
}: {
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [activeThreadId, setActiveThreadId] = useState<string>(INITIAL_THREADS[0].id);
  const [extraTurnsByThread, setExtraTurnsByThread] = useState<
    Readonly<Record<string, readonly ChatTurn[]>>
  >({});
  const [expandedTraceIds, setExpandedTraceIds] = useState<readonly string[]>(["t1-a1"]);
  const [artifactTab, setArtifactTab] = useState<ArtifactTab>("outline");
  const [mobilePane, setMobilePane] = useState<MobilePane>("chat");
  const [draftInput, setDraftInput] = useState("");
  const [copiedArtifact, setCopiedArtifact] = useState(false);

  const activeThread =
    INITIAL_THREADS.find((item) => item.id === activeThreadId) ?? INITIAL_THREADS[0];
  const mergedTurns = [
    ...activeThread.turns,
    ...(extraTurnsByThread[activeThread.id] ?? [])
  ];

  const toggleTrace = (turnId: string) => {
    setExpandedTraceIds((prev) =>
      prev.includes(turnId) ? prev.filter((id) => id !== turnId) : [...prev, turnId]
    );
  };

  const handleSendMessage = (rawText?: string) => {
    const content = (rawText ?? draftInput).trim();
    if (!content) return;

    const stamp = Date.now();
    const userTurn: ChatTurn = {
      id: `user-${stamp}`,
      role: "user",
      textZh: content,
      textEn: content
    };
    const replyTurn: ChatTurn = {
      id: `asst-${stamp}`,
      role: "assistant",
      textZh: `已围绕「${content}」对照当前文档「${activeThread.artifact.titleZh}」完成补充整理：建议将核心结论前置至第一段，并保留原始访谈来源标注以便团队复核。你可以直接在右侧产物面板切换对比表或复制 Markdown 稿件。`,
      textEn: `Updated the analysis for "${content}" against "${activeThread.artifact.titleEn}": recommend surfacing the primary decision in the opening paragraph while preserving inline source footnotes for team review. You can inspect the matrix or copy the Markdown draft in the artifact pane.`,
      traceSteps: [
        {
          labelZh: "比对当前会话上下文与右侧产物大纲结构",
          labelEn: "Cross-checked active thread context with the live artifact outline",
          sourceZh: `artifact://${activeThread.id}`,
          sourceEn: `artifact://${activeThread.id}`
        },
        {
          labelZh: "核验关键数字与术语一致性，生成结构化修订建议",
          labelEn: "Verified figures and terminology consistency before composing revision notes",
          sourceZh: "workspace/style-guide.md",
          sourceEn: "workspace/style-guide.md"
        }
      ]
    };

    setExtraTurnsByThread((prev) => ({
      ...prev,
      [activeThread.id]: [...(prev[activeThread.id] ?? []), userTurn, replyTurn]
    }));
    setExpandedTraceIds((prev) => [...prev, replyTurn.id]);
    setDraftInput("");
  };

  const handleCopyArtifact = () => {
    const copyText = isZh
      ? activeThread.artifact.markdownZh
      : activeThread.artifact.markdownEn;
    setCopiedArtifact(true);
    setTimeout(() => setCopiedArtifact(false), 1800);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(copyText).catch(() => {});
    }
  };

  const handleRoute = (path: string, event: React.MouseEvent) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-5 @sm:px-6 @lg:py-6">
      {/* Compact Thread Strip for Narrow & Medium Containers */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 @5xl:hidden">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={isZh ? "历史会话列表" : "Recent threads"}
        >
          {INITIAL_THREADS.map((thread) => {
            const active = thread.id === activeThread.id;
            return (
              <button
                key={thread.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveThreadId(thread.id);
                  setCopiedArtifact(false);
                }}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent-soft)] text-[var(--tpl-accent)]"
                    : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? thread.titleZh : thread.titleEn}
              </button>
            );
          })}
        </div>

        {/* Mobile Chat / Artifact Switcher */}
        <div className="inline-flex rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-0.5 @3xl:hidden">
          <button
            type="button"
            onClick={() => setMobilePane("chat")}
            className={`cursor-pointer rounded-[calc(var(--tpl-radius)-4px)] px-2.5 py-1 text-xs font-medium transition-colors ${
              mobilePane === "chat"
                ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                : "text-[var(--tpl-muted)]"
            }`}
          >
            {isZh ? "对话流" : "Chat"}
          </button>
          <button
            type="button"
            onClick={() => setMobilePane("artifact")}
            className={`cursor-pointer rounded-[calc(var(--tpl-radius)-4px)] px-2.5 py-1 text-xs font-medium transition-colors ${
              mobilePane === "artifact"
                ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                : "text-[var(--tpl-muted)]"
            }`}
          >
            {isZh ? "实时产物" : "Artifact"}
          </button>
        </div>
      </div>

      {/* Main Responsive Split-Pane Desk */}
      <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] @5xl:grid-cols-[232px_minmax(0,1fr)_408px]">
        {/* Left Sidebar: 3 Switchable History Threads (Visible on Widescreen) */}
        <aside className="hidden @5xl:grid @5xl:content-between @5xl:gap-4 @5xl:rounded-[var(--tpl-radius)] @5xl:border @5xl:border-[var(--tpl-border)] @5xl:bg-[var(--tpl-surface)] @5xl:p-3.5">
          <div className="grid gap-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-medium text-[var(--tpl-muted)]">
                {isZh ? "最近研究会话" : "Recent threads"}
              </span>
              <span
                className="text-[11px] tabular-nums text-[var(--tpl-muted)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {INITIAL_THREADS.length}
              </span>
            </div>

            <div className="grid gap-1.5">
              {INITIAL_THREADS.map((thread) => {
                const active = thread.id === activeThread.id;
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => {
                      setActiveThreadId(thread.id);
                      setCopiedArtifact(false);
                    }}
                    className={`grid cursor-pointer gap-1 rounded-[calc(var(--tpl-radius)-2px)] border p-2.5 text-left transition-colors ${
                      active
                        ? "border-[var(--tpl-border)] bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                        : "border-transparent bg-transparent text-[var(--tpl-muted)] hover:bg-[var(--tpl-elevated)]/60 hover:text-[var(--tpl-ink)]"
                    }`}
                  >
                    <span className="line-clamp-2 text-xs font-medium leading-snug text-[var(--tpl-ink)]">
                      {isZh ? thread.titleZh : thread.titleEn}
                    </span>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--tpl-muted)]">
                      <span>{isZh ? thread.tagZh : thread.tagEn}</span>
                      <span className="tabular-nums">
                        {isZh ? thread.updatedZh : thread.updatedEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2 border-t border-[var(--tpl-border)] pt-3">
            <div className="text-[11px] font-medium text-[var(--tpl-ink)]">
              {isZh ? "已挂载项目空间" : "Active knowledge space"}
            </div>
            <div className="rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-elevated)] px-2.5 py-2 text-[11px] leading-relaxed text-[var(--tpl-muted)]">
              {isZh
                ? "欧洲区商业化调研 · 14 份访谈纪要与财务基准表"
                : "EU Commercial Research · 14 buyer interviews & pricing sheets"}
            </div>
            <Link
              href="/prompts"
              onClick={(e) => handleRoute("/prompts", e)}
              className="inline-flex items-center justify-between rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
            >
              <span>{isZh ? "打开提示词工坊" : "Open prompt workshop"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
            </Link>
          </div>
        </aside>

        {/* Center Pane: Editorial Multi-Turn Thread & Live Composer */}
        <div
          className={`${
            mobilePane === "artifact" ? "hidden @3xl:flex" : "flex"
          } min-w-0 flex-col justify-between rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]`}
        >
          {/* Thread Header */}
          <div className="border-b border-[var(--tpl-border)] px-4 py-3.5 @sm:px-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs text-[var(--tpl-muted)]">
                <MessageSquareText className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                <span>{isZh ? activeThread.tagZh : activeThread.tagEn}</span>
              </div>
              <span className="text-[11px] tabular-nums text-[var(--tpl-muted)]">
                {isZh ? activeThread.updatedZh : activeThread.updatedEn}
              </span>
            </div>
            <h1
              className="mt-1.5 text-xl font-medium tracking-[-0.02em] text-[var(--tpl-ink)] @sm:text-2xl"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? activeThread.titleZh : activeThread.titleEn}
            </h1>
          </div>

          {/* Conversation Turns */}
          <div className="grid gap-4 px-4 py-4 @sm:px-5">
            {mergedTurns.map((turn) => {
              const isUser = turn.role === "user";
              const traceOpen = expandedTraceIds.includes(turn.id);
              return (
                <div key={turn.id} className="grid gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--tpl-muted)]">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${
                        isUser
                          ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                          : "bg-[var(--tpl-accent-soft)] text-[var(--tpl-accent)]"
                      }`}
                    >
                      {isUser ? (isZh ? "我" : "U") : "A"}
                    </span>
                    <span>
                      {isUser
                        ? isZh
                          ? "研究员提问"
                          : "Researcher"
                        : isZh
                          ? "案头工坊助手"
                          : "Atelier Assistant"}
                    </span>
                  </div>

                  {/* Collapsible Retrieval & Reasoning Trail */}
                  {turn.traceSteps && turn.traceSteps.length > 0 ? (
                    <div className="overflow-hidden rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)]">
                      <button
                        type="button"
                        aria-expanded={traceOpen}
                        onClick={() => toggleTrace(turn.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-ink)]"
                      >
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Sparkles className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                          <span>
                            {isZh
                              ? `检索与推理轨迹 · ${turn.traceSteps.length} 步`
                              : `Retrieval & reasoning trail · ${turn.traceSteps.length} steps`}
                          </span>
                        </span>
                        {traceOpen ? (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        )}
                      </button>

                      {traceOpen ? (
                        <ol className="grid gap-2 border-t border-[var(--tpl-border)] px-3 py-2.5 text-xs">
                          {turn.traceSteps.map((step, index) => (
                            <li
                              key={step.labelEn}
                              className="flex flex-wrap items-baseline justify-between gap-2"
                            >
                              <span className="text-[var(--tpl-ink)]">
                                <span
                                  className="mr-1.5 tabular-nums text-[var(--tpl-muted)]"
                                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                                >
                                  {index + 1}.
                                </span>
                                {isZh ? step.labelZh : step.labelEn}
                              </span>
                              <span
                                className="rounded bg-[var(--tpl-elevated)] px-1.5 py-0.5 text-[10.5px] text-[var(--tpl-muted)]"
                                style={{ fontFamily: "var(--tpl-font-mono)" }}
                              >
                                {isZh ? step.sourceZh : step.sourceEn}
                              </span>
                            </li>
                          ))}
                        </ol>
                      ) : null}
                    </div>
                  ) : null}

                  <div
                    className={`rounded-[calc(var(--tpl-radius)-2px)] px-3.5 py-3 text-[13px] leading-relaxed ${
                      isUser
                        ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                        : "border border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/55 text-[var(--tpl-ink)]"
                    }`}
                  >
                    {isZh ? turn.textZh : turn.textEn}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Prompt Pills & Live Message Composer */}
          <div className="grid gap-3 border-t border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/60 p-4 @sm:px-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => handleSendMessage(isZh ? chip.zh : chip.en)}
                  className="cursor-pointer rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2.5 py-1 text-[11px] text-[var(--tpl-muted)] transition-colors hover:border-[var(--tpl-accent)] hover:text-[var(--tpl-ink)]"
                >
                  {isZh ? chip.zh : chip.en}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-end gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-2 focus-within:border-[var(--tpl-accent)]"
            >
              <label className="sr-only" htmlFor="desk-composer-input">
                {isZh ? "输入追问或修订指令" : "Enter follow-up prompt"}
              </label>
              <input
                id="desk-composer-input"
                type="text"
                value={draftInput}
                onChange={(e) => setDraftInput(e.target.value)}
                placeholder={
                  isZh
                    ? "继续追问、补充约束条件，或要求改写右侧产物..."
                    : "Ask a follow-up, add constraints, or revise the artifact..."
                }
                className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/75 @sm:text-[13px]"
              />
              <button
                type="submit"
                disabled={!draftInput.trim()}
                aria-label={isZh ? "发送指令" : "Send message"}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--tpl-radius)-3px)] bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Pane: Synchronized Live Artifact Sheet */}
        <aside
          className={`${
            mobilePane === "chat" ? "hidden @3xl:flex" : "flex"
          } min-w-0 flex-col justify-between rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]`}
        >
          <div>
            {/* Artifact Header & Copy Control */}
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--tpl-border)] px-4 py-3.5">
              <div className="min-w-0 grid gap-1">
                <div className="flex items-center gap-2 text-[11px] text-[var(--tpl-muted)]">
                  <span className="rounded bg-[var(--tpl-accent-soft)] px-1.5 py-0.5 font-medium text-[var(--tpl-accent)]">
                    {isZh ? activeThread.artifact.kindZh : activeThread.artifact.kindEn}
                  </span>
                  <span
                    className="tabular-nums"
                    style={{ fontFamily: "var(--tpl-font-mono)" }}
                  >
                    {activeThread.artifact.wordCount.toLocaleString("en-US")}{" "}
                    {isZh ? "字" : "words"}
                  </span>
                </div>
                <h2
                  className="text-base font-medium leading-snug text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-display)" }}
                >
                  {isZh ? activeThread.artifact.titleZh : activeThread.artifact.titleEn}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCopyArtifact}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[calc(var(--tpl-radius)-3px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
              >
                {copiedArtifact ? (
                  <Check className="h-3 w-3 text-[var(--tpl-ok)]" />
                ) : (
                  <Copy className="h-3 w-3 text-[var(--tpl-muted)]" />
                )}
                <span>
                  {copiedArtifact
                    ? isZh
                      ? "已复制"
                      : "Copied"
                    : isZh
                      ? "复制产物"
                      : "Copy"}
                </span>
              </button>
            </div>

            {/* Artifact 3-Mode View Switcher */}
            <div className="flex flex-wrap items-center gap-1 border-b border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/70 px-3 py-2">
              {(
                [
                  { id: "outline" as const, icon: FileText, zh: "大纲文档", en: "Outline" },
                  { id: "table" as const, icon: Table2, zh: "结构对比表", en: "Matrix" },
                  { id: "markdown" as const, icon: Code2, zh: "Markdown", en: "Markdown" }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = artifactTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setArtifactTab(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[calc(var(--tpl-radius)-3px)] px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--tpl-surface)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                        : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                    <span>{isZh ? tab.zh : tab.en}</span>
                  </button>
                );
              })}
            </div>

            {/* Artifact View Body */}
            <div className="p-4">
              {artifactTab === "outline" ? (
                <div className="grid gap-4">
                  {(isZh
                    ? activeThread.artifact.outlineZh
                    : activeThread.artifact.outlineEn
                  ).map((section) => (
                    <div key={section.heading} className="grid gap-1.5">
                      <h3
                        className="text-sm font-medium text-[var(--tpl-ink)]"
                        style={{ fontFamily: "var(--tpl-font-display)" }}
                      >
                        {section.heading}
                      </h3>
                      <ul className="grid gap-1.5 pl-4 text-xs leading-relaxed text-[var(--tpl-muted)] list-disc">
                        {section.bullets.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}

              {artifactTab === "table" ? (
                <div className="overflow-x-auto rounded-[calc(var(--tpl-radius)-3px)] border border-[var(--tpl-border)]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/70">
                        {(isZh
                          ? activeThread.artifact.tableColsZh
                          : activeThread.artifact.tableColsEn
                        ).map((col) => (
                          <th
                            key={col}
                            className="px-3 py-2 font-medium text-[var(--tpl-ink)]"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tpl-border)]">
                      {activeThread.artifact.tableRows.map((row) => (
                        <tr key={row.dimensionEn} className="bg-[var(--tpl-surface)]">
                          <td className="px-3 py-2.5 font-medium text-[var(--tpl-ink)]">
                            {isZh ? row.dimensionZh : row.dimensionEn}
                          </td>
                          <td className="px-3 py-2.5 text-[var(--tpl-muted)]">
                            {isZh ? row.optionAZh : row.optionAEn}
                          </td>
                          <td className="px-3 py-2.5 text-[var(--tpl-ink)]">
                            {isZh ? row.optionBZh : row.optionBEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}

              {artifactTab === "markdown" ? (
                <pre
                  className="overflow-x-auto whitespace-pre-wrap rounded-[calc(var(--tpl-radius)-3px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-3.5 text-xs leading-relaxed text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                >
                  {isZh
                    ? activeThread.artifact.markdownZh
                    : activeThread.artifact.markdownEn}
                </pre>
              ) : null}
            </div>
          </div>

          {/* Artifact Footer Link to Full Library */}
          <div className="flex items-center justify-between gap-2 border-t border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/60 px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[var(--tpl-muted)]">
              <BookOpen className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
              <span>{isZh ? "已自动归档至产物库" : "Synced to artifact library"}</span>
            </span>
            <Link
              href="/artifacts"
              onClick={(e) => handleRoute("/artifacts", e)}
              className="inline-flex items-center gap-1 font-medium text-[var(--tpl-accent)] hover:underline"
            >
              <span>{isZh ? "查看全部" : "Browse all"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
