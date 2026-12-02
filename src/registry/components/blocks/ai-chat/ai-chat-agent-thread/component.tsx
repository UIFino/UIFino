"use client";

import { type FormEvent, type KeyboardEvent, useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  Loader2,
  Paperclip,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Terminal,
  Wrench
} from "lucide-react";

export interface AgentToolCall {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly status: "done" | "running" | "error";
  readonly durationMs?: number;
  readonly output?: string;
}

export interface AgentArtifact {
  readonly filename: string;
  readonly language: string;
  readonly code: string;
}

export interface AgentMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly timestamp?: string;
  readonly content: string;
  readonly thinking?: {
    readonly durationLabel: string;
    readonly steps: readonly string[];
  };
  readonly toolCalls?: readonly AgentToolCall[];
  readonly artifact?: AgentArtifact;
}

export interface AgentQuickPrompt {
  readonly id: string;
  readonly label: string;
  readonly prompt: string;
}

export interface AiChatAgentThreadProps {
  readonly title: string;
  readonly modelLabel?: string;
  readonly messages: readonly AgentMessage[];
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly quickPrompts?: readonly AgentQuickPrompt[];
  readonly placeholder?: string;
  readonly attachments?: readonly string[];
  readonly errorTitle?: string;
  readonly errorDetail?: string;
  readonly emptyTitle?: string;
  readonly emptySubtitle?: string;
  readonly retryLabel?: string;
  readonly loadingLabel?: string;
  readonly compact?: boolean;
  readonly onSendMessage?: (prompt: string) => void;
  readonly onRetry?: () => void;
  readonly className?: string;
}

export function AiChatAgentThread({
  title,
  modelLabel,
  messages,
  status = "ready",
  quickPrompts = [],
  placeholder = "Ask the agent to inspect logs, run tools, or draft code…",
  attachments = [],
  errorTitle = "Stream disconnected",
  errorDetail = "Upstream inference gateway timed out after 15s.",
  emptyTitle = "Start an agent session",
  emptySubtitle = "Choose a workflow below or enter a prompt to invoke workspace tools.",
  retryLabel = "Retry",
  loadingLabel = "Running workspace tools…",
  compact = false,
  onSendMessage,
  onRetry,
  className = ""
}: AiChatAgentThreadProps) {
  const [draft, setDraft] = useState("");
  const [openThinking, setOpenThinking] = useState<Record<string, boolean>>({});
  const [openTools, setOpenTools] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isBusy = status === "loading";

  const handleSubmit = (event?: FormEvent) => {
    event?.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isBusy) return;
    onSendMessage?.(trimmed);
    setDraft("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleCopyArtifact = async (id: string, code: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(code);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1500);
    } catch {
      setCopiedId(id);
    }
  };

  const toggleThinking = (id: string) => {
    setOpenThinking((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTool = (id: string) => {
    setOpenTools((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleMessages = compact ? messages.slice(-2) : messages;

  return (
    <section
      className={`@container w-full min-w-0 bg-[var(--ui-canvas,#161618)] text-[var(--ui-ink,#ECECEE)] ${className}`}
      style={{ padding: "var(--ui-pad-stage, 32px)" }}
    >
      <div
        className="mx-auto flex w-full max-w-[780px] flex-col overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
        style={{ borderRadius: "var(--ui-radius-card, 8px)" }}
      >
        {/* Header Bar */}
        <header
          className={`flex items-center justify-between gap-3 border-b border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] ${
            compact ? "px-3 py-2" : "px-4 py-2.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[var(--ui-accent,#CEFF00)]"
              aria-hidden="true"
            />
            <h3
              className={`truncate font-semibold text-[var(--ui-ink,#ECECEE)] ${
                compact ? "text-[11.5px]" : "text-[13px]"
              }`}
              style={{ fontFamily: "var(--ui-font-display, inherit)" }}
            >
              {title}
            </h3>
          </div>

          {modelLabel ? (
            <span
              className="shrink-0 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ui-muted,#A0A0A8)]"
              style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
            >
              {modelLabel}
            </span>
          ) : null}
        </header>

        {/* Thread Viewport */}
        <div
          className={`flex flex-col ${
            compact ? "gap-2 p-3" : "max-h-[520px] gap-4 overflow-y-auto p-4"
          }`}
        >
          {status === "loading" ? (
            <div className="flex flex-col gap-3" aria-busy="true">
              <div
                className="ml-auto h-8 w-2/3 max-w-[300px] animate-pulse border border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)]"
                style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
              />
              <div
                className="flex flex-col gap-2.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] p-3.5"
                style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ui-accent,#CEFF00)]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>{loadingLabel}</span>
                </div>
                <div className="h-2.5 w-5/6 animate-pulse rounded bg-[var(--ui-border,#29292E)]" />
                <div className="h-2.5 w-3/5 animate-pulse rounded bg-[var(--ui-elevated,#26262A)]" />
                <div className="mt-1 h-16 w-full animate-pulse border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]" />
              </div>
            </div>
          ) : status === "error" ? (
            <div
              role="alert"
              className="flex flex-col items-start justify-between gap-3 border border-[#EF4444]/50 bg-[var(--ui-canvas,#161618)] p-4 @sm:flex-row @sm:items-center"
              style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                    {errorTitle}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[var(--ui-muted,#A0A0A8)]">
                    {errorDetail}
                  </p>
                </div>
              </div>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] px-3 py-1.5 text-[12px] font-medium text-[var(--ui-ink,#ECECEE)] transition-colors hover:border-[var(--ui-accent,#CEFF00)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                  style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{retryLabel}</span>
                </button>
              ) : null}
            </div>
          ) : status === "empty" || visibleMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div
                className="flex h-9 w-9 items-center justify-center border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)]"
                style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
              >
                <Terminal className="h-4 w-4 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
              </div>
              <div className="mt-3 text-[13.5px] font-semibold text-[var(--ui-ink,#ECECEE)]">
                {emptyTitle}
              </div>
              <p className="mt-1 max-w-[380px] text-[12px] text-[var(--ui-muted,#A0A0A8)]">
                {emptySubtitle}
              </p>
              {quickPrompts.length > 0 ? (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp.id}
                      type="button"
                      onClick={() => onSendMessage?.(qp.prompt)}
                      className="cursor-pointer border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-3 py-1.5 text-[11.5px] text-[var(--ui-ink,#ECECEE)] transition-colors hover:border-[var(--ui-accent,#CEFF00)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                      style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            visibleMessages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex justify-end">
                  <div
                    className={`max-w-[85%] border border-[var(--ui-border,#29292E)] bg-[var(--ui-elevated,#26262A)] text-[var(--ui-ink,#ECECEE)] ${
                      compact ? "px-2.5 py-1.5 text-[11px]" : "px-3.5 py-2.5 text-[13px]"
                    }`}
                    style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                  >
                    <p className="leading-[1.55] break-words">{msg.content}</p>
                    {msg.timestamp && !compact ? (
                      <div className="mt-1 text-right font-mono text-[10px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                        {msg.timestamp}
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : (
                <article
                  key={msg.id}
                  className={`flex min-w-0 flex-col border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] ${
                    compact ? "gap-1.5 p-2.5" : "gap-3 p-3.5"
                  }`}
                  style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                >
                  {/* Collapsible Thinking Block */}
                  {msg.thinking && !compact ? (
                    <div
                      className="overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
                      style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                    >
                      <button
                        type="button"
                        aria-expanded={Boolean(openThinking[msg.id])}
                        onClick={() => toggleThinking(msg.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left font-mono text-[11px] text-[var(--ui-muted,#A0A0A8)] transition-colors hover:text-[var(--ui-ink,#ECECEE)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                      >
                        <span className="flex items-center gap-1.5">
                          {openThinking[msg.id] ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>Reasoning</span>
                        </span>
                        <span className="tabular-nums">{msg.thinking.durationLabel}</span>
                      </button>
                      {openThinking[msg.id] ? (
                        <ul className="space-y-1 border-t border-[var(--ui-border,#29292E)] px-3 py-2.5 text-[11.5px] leading-[1.55] text-[var(--ui-muted,#A0A0A8)]">
                          {msg.thinking.steps.map((step, idx) => (
                            <li key={`${msg.id}-step-${idx}`} className="flex gap-2">
                              <span className="font-mono text-[10px] tabular-nums text-[var(--ui-accent,#CEFF00)]">
                                0{idx + 1}
                              </span>
                              <span className="min-w-0 break-words">{step}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}

                  {/* Tool Call Execution Rows */}
                  {msg.toolCalls && msg.toolCalls.length > 0 ? (
                    <div className="flex flex-col gap-1.5">
                      {(compact ? msg.toolCalls.slice(0, 1) : msg.toolCalls).map((tool) => {
                        const isOpen = Boolean(openTools[tool.id]);
                        return (
                          <div
                            key={tool.id}
                            className="overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
                            style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                          >
                            <button
                              type="button"
                              disabled={!tool.output || compact}
                              aria-expanded={isOpen}
                              onClick={() => toggleTool(tool.id)}
                              className={`flex w-full items-center justify-between gap-2 px-2.5 py-1.5 text-left font-mono text-[11px] ${
                                tool.output && !compact ? "cursor-pointer hover:bg-[var(--ui-elevated,#26262A)]" : "cursor-default"
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                {tool.status === "running" ? (
                                  <Loader2
                                    className="h-3 w-3 shrink-0 animate-spin text-[var(--ui-accent,#CEFF00)]"
                                    aria-hidden="true"
                                  />
                                ) : tool.status === "error" ? (
                                  <AlertCircle
                                    className="h-3 w-3 shrink-0 text-[#EF4444]"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Wrench
                                    className="h-3 w-3 shrink-0 text-[var(--ui-accent,#CEFF00)]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="shrink-0 font-semibold text-[var(--ui-ink,#ECECEE)]">
                                  {tool.name}
                                </span>
                                <span className="truncate text-[var(--ui-muted,#A0A0A8)]">
                                  {tool.summary}
                                </span>
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5 text-[10px] tabular-nums text-[var(--ui-muted,#A0A0A8)]">
                                {tool.durationMs !== undefined ? (
                                  <span>{tool.durationMs}ms</span>
                                ) : null}
                                {tool.output && !compact ? (
                                  isOpen ? (
                                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                                  ) : (
                                    <ChevronRight className="h-3 w-3" aria-hidden="true" />
                                  )
                                ) : null}
                              </div>
                            </button>

                            {isOpen && tool.output && !compact ? (
                              <pre className="overflow-x-auto border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-3 py-2 font-mono text-[11px] leading-[1.55] text-[var(--ui-muted,#A0A0A8)]">
                                <code>{tool.output}</code>
                              </pre>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  ) : null}

                  {/* Assistant Body Copy */}
                  <p
                    className={`leading-[1.6] break-words text-[var(--ui-ink,#ECECEE)] ${
                      compact ? "line-clamp-2 text-[11px]" : "text-[13px]"
                    }`}
                  >
                    {msg.content}
                  </p>

                  {/* Code Artifact Card */}
                  {msg.artifact && !compact ? (
                    <div
                      className="overflow-hidden border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)]"
                      style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-border,#29292E)] px-3 py-2">
                        <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
                          <FileCode2
                            className="h-3.5 w-3.5 shrink-0 text-[var(--ui-accent,#CEFF00)]"
                            aria-hidden="true"
                          />
                          <span className="truncate font-semibold text-[var(--ui-ink,#ECECEE)]">
                            {msg.artifact.filename}
                          </span>
                          <span className="shrink-0 text-[10px] uppercase text-[var(--ui-muted,#A0A0A8)]">
                            {msg.artifact.language}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleCopyArtifact(msg.id, msg.artifact!.code)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ui-ink,#ECECEE)] transition-colors hover:border-[var(--ui-accent,#CEFF00)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)]"
                          style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3 w-3 text-[var(--ui-accent,#CEFF00)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto bg-[var(--ui-canvas,#161618)] p-3 font-mono text-[11.5px] leading-[1.6] text-[var(--ui-ink,#ECECEE)]">
                        <code>{msg.artifact.code}</code>
                      </pre>
                    </div>
                  ) : null}
                </article>
              )
            )
          )}
        </div>

        {/* Docked Multimodal Prompt Composer */}
        <form
          onSubmit={handleSubmit}
          className={`border-t border-[var(--ui-border,#29292E)] bg-[var(--ui-canvas,#161618)] ${
            compact ? "px-3 py-2" : "px-3.5 py-3"
          }`}
        >
          {attachments.length > 0 && !compact ? (
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              {attachments.map((file) => (
                <span
                  key={file}
                  className="inline-flex items-center gap-1 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ui-muted,#A0A0A8)]"
                  style={{ borderRadius: "var(--ui-radius-badge, 4px)" }}
                >
                  <Paperclip className="h-2.5 w-2.5" aria-hidden="true" />
                  <span className="max-w-[160px] truncate">{file}</span>
                </span>
              ))}
            </div>
          ) : null}

          <div
            className="flex items-end gap-2 border border-[var(--ui-border,#29292E)] bg-[var(--ui-surface,#1D1D20)] px-3 py-2 focus-within:border-[var(--ui-accent,#CEFF00)]"
            style={{ borderRadius: "var(--ui-radius-ctrl, 6px)" }}
          >
            <textarea
              rows={compact ? 1 : 2}
              value={draft}
              disabled={isBusy}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              aria-label={placeholder}
              className={`min-w-0 flex-1 resize-none bg-transparent text-[var(--ui-ink,#ECECEE)] placeholder:text-[var(--ui-muted,#A0A0A8)] focus:outline-none disabled:opacity-50 ${
                compact ? "text-[11px] leading-[1.4]" : "text-[13px] leading-[1.5]"
              }`}
            />
            <button
              type="submit"
              disabled={isBusy || draft.trim().length === 0}
              aria-label="Send prompt"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center bg-[var(--ui-accent,#CEFF00)] text-[var(--ui-accent-fg,#111113)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent,#CEFF00)] disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                width: compact ? "26px" : "32px",
                height: compact ? "26px" : "32px",
                borderRadius: "var(--ui-radius-ctrl, 6px)"
              }}
            >
              <SendHorizontal className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
