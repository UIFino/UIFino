"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export interface ParchmentDeskShellProps {
  readonly activePath: string;
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
  readonly children: ReactNode;
}

const NAV_ITEMS = [
  { path: "/", zh: "对话", en: "Chat" },
  { path: "/artifacts", zh: "产物库", en: "Artifacts" },
  { path: "/prompts", zh: "提示词", en: "Prompts" },
  { path: "/settings", zh: "设置", en: "Settings" }
] as const;

export function ParchmentDeskShell({
  activePath,
  mode,
  isZh = false,
  onNavigate,
  children
}: ParchmentDeskShellProps) {
  const handleNavClick = (path: string, event: MouseEvent) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="@container flex min-h-full flex-col bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] antialiased transition-colors duration-200"
      style={{ fontFamily: "var(--tpl-font-body)" }}
    >
      {/* Shared Editorial Workspace Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-4 @sm:px-6">
          {/* Brand Emblem */}
          <Link
            href="/"
            onClick={(e) => handleNavClick("/", e)}
            className="inline-flex shrink-0 items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--tpl-ink)]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3.5V20.5M3.5 12H20.5M6.2 6.2L17.8 17.8M17.8 6.2L6.2 17.8"
                  stroke="var(--tpl-accent)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span
              className="text-[15px] font-medium tracking-[-0.015em]"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? "案头工坊" : "Atelier Desk"}
            </span>
          </Link>

          {/* Strictly 4 Primary Destinations */}
          <nav
            className="hidden items-center gap-1 @2xl:flex"
            aria-label={isZh ? "主导航" : "Primary Navigation"}
          >
            {NAV_ITEMS.map((item) => {
              const active = activePath === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className={`rounded-[calc(var(--tpl-radius)-2px)] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                      : "text-[var(--tpl-muted)] hover:bg-[var(--tpl-elevated)]/60 hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </Link>
              );
            })}
          </nav>

          {/* Quiet Model Badge */}
          <Link
            href="/settings"
            onClick={(e) => handleNavClick("/settings", e)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 py-1 text-xs text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
            <span className="font-medium">Sonnet 4.6</span>
            <span className="hidden text-[var(--tpl-muted)] @sm:inline">
              · {isZh ? "深度研究" : "Research"}
            </span>
          </Link>
        </div>

        {/* Compact Narrow-Container Nav Row (390px Mobile & Split Frames) */}
        <nav
          className="flex flex-wrap items-center gap-1 border-t border-[var(--tpl-border)] px-4 py-1.5 @2xl:hidden"
          aria-label={isZh ? "紧凑导航" : "Compact Navigation"}
        >
          {NAV_ITEMS.map((item) => {
            const active = activePath === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                className={`rounded-[calc(var(--tpl-radius)-3px)] px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                    : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? item.zh : item.en}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Main Workspace Canvas */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[var(--tpl-border)] bg-[var(--tpl-surface)]/70">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-[var(--tpl-muted)] @sm:px-6">
          <div className="inline-flex items-center gap-2">
            <span className="font-medium text-[var(--tpl-ink)]">
              {isZh ? "Atelier Desk · 案头工坊" : "Atelier Desk"}
            </span>
            <span>·</span>
            <span>{isZh ? "研究分析与深度写作工作台" : "Editorial AI workspace"}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                className="transition-colors hover:text-[var(--tpl-ink)]"
              >
                {isZh ? item.zh : item.en}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
