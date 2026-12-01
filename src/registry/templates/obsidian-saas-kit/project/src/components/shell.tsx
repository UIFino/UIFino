"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface ObsidianShellProps {
  readonly activePath: string;
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
  readonly children: ReactNode;
}

const NAV_LINKS = [
  { path: "/", en: "Product", zh: "产品" },
  { path: "/pricing", en: "Pricing", zh: "定价" },
  { path: "/changelog", en: "Changelog", zh: "更新" },
  { path: "/docs", en: "Docs", zh: "文档" }
] as const;

const FOOTER_COLUMNS = [
  {
    titleEn: "Product",
    titleZh: "产品",
    links: [
      { labelEn: "Cycles & Boards", labelZh: "迭代与看板", path: "/" },
      { labelEn: "Plans & Pricing", labelZh: "定价方案", path: "/pricing" },
      { labelEn: "Changelog", labelZh: "更新日志", path: "/changelog" }
    ]
  },
  {
    titleEn: "Developers",
    titleZh: "开发者",
    links: [
      { labelEn: "Quickstart Guide", labelZh: "快速上手", path: "/docs" },
      { labelEn: "Keyboard Shortcuts", labelZh: "键盘快捷键", path: "/docs" },
      { labelEn: "Webhook Events", labelZh: "Webhook 事件", path: "/docs" }
    ]
  },
  {
    titleEn: "Workspace",
    titleZh: "工作区",
    links: [
      { labelEn: "Sign in", labelZh: "登录工作区", path: "/login" },
      { labelEn: "Team Permissions", labelZh: "团队权限说明", path: "/docs" },
      { labelEn: "Procurement FAQ", labelZh: "采购常见问题", path: "/pricing" }
    ]
  }
] as const;

export function ObsidianShell({
  activePath,
  mode,
  isZh = false,
  onNavigate,
  children
}: ObsidianShellProps) {
  const handleNavClick = (path: string, event: MouseEvent) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="@container min-h-full bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] antialiased transition-colors duration-200"
      style={{ fontFamily: "var(--tpl-font-body)" }}
    >
      {/* Shared Sticky Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 px-4 @sm:px-6">
          <Link
            href="/"
            onClick={(e) => handleNavClick("/", e)}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[var(--tpl-ink)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="2.25"
                y="2.25"
                width="19.5"
                height="19.5"
                rx="4.5"
                stroke="var(--tpl-border)"
                strokeWidth="1.5"
                fill="var(--tpl-surface)"
              />
              <path
                d="M7.5 12H10.5L12.5 8.5L14.5 15.5L16.5 12H17.5"
                stroke="var(--tpl-accent)"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{isZh ? "节拍协作" : "Cadence"}</span>
          </Link>

          {/* Primary 4 Top-Level Nav Items */}
          <nav
            className="hidden items-center gap-1 @2xl:flex"
            aria-label={isZh ? "主导航" : "Primary Navigation"}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePath === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className={`rounded-[var(--tpl-radius)] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                      : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </Link>
              );
            })}
          </nav>

          {/* Right Auth & Trial Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/login"
              onClick={(e) => handleNavClick("/login", e)}
              className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)] @sm:px-3"
            >
              {isZh ? "登录" : "Log in"}
            </Link>
            <Link
              href="/pricing"
              onClick={(e) => handleNavClick("/pricing", e)}
              className="inline-flex items-center gap-1 rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] px-2.5 py-1.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90 @sm:px-3"
            >
              <span>{isZh ? "开始试用" : "Start trial"}</span>
              <ArrowUpRight className="hidden h-3.5 w-3.5 @sm:inline" />
            </Link>
          </div>
        </div>

        {/* Compact Narrow-Container Nav Row (390px Mobile & Compact Split Panes) */}
        <nav
          className="flex flex-wrap items-center gap-1 border-t border-[var(--tpl-border)] px-4 py-1.5 @2xl:hidden"
          aria-label={isZh ? "移动端导航" : "Compact Navigation"}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePath === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                className={`rounded-[var(--tpl-radius)] px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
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

      {/* Route Content */}
      <main>{children}</main>

      {/* Structured Multi-Column Footer */}
      <footer className="border-t border-[var(--tpl-border)] bg-[var(--tpl-surface)]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-8 px-4 py-12 @sm:px-6 @md:grid-cols-2 @3xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="grid content-start gap-3">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--tpl-ink)]">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--tpl-accent)]" />
              <span>{isZh ? "Cadence · 节拍协作" : "Cadence"}</span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--tpl-muted)]">
              {isZh
                ? "面向产品与工程团队的研发周期排期、需求流转与版本发布协作平台。"
                : "Cycle planning, issue workflows, and release coordination built for product and engineering teams."}
            </p>
            <span className="text-[11px] text-[var(--tpl-muted)]">
              {isZh ? "© 2026 Cadence Labs" : "© 2026 Cadence Labs, Inc."}
            </span>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.titleEn} className="grid content-start gap-2.5">
              <div className="text-xs font-medium text-[var(--tpl-ink)]">
                {isZh ? col.titleZh : col.titleEn}
              </div>
              <div className="grid gap-2">
                {col.links.map((lk) => (
                  <Link
                    key={lk.labelEn}
                    href={lk.path}
                    onClick={(e) => handleNavClick(lk.path, e)}
                    className="text-xs text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-ink)]"
                  >
                    {isZh ? lk.labelZh : lk.labelEn}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
