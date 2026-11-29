"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Command } from "lucide-react";

export interface ObsidianShellProps {
  readonly activePath: string;
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
  readonly children: ReactNode;
}

const NAV_LINKS = [
  { path: "/", en: "Overview", zh: "产品概览" },
  { path: "/pricing", en: "Pricing", zh: "定价方案" },
  { path: "/changelog", en: "Changelog", zh: "更新日志" },
  { path: "/docs", en: "Docs", zh: "开发文档" }
] as const;

const FOOTER_COLUMNS = [
  {
    titleEn: "Product",
    titleZh: "产品模块",
    links: [
      { labelEn: "Sync Engine", labelZh: "同步引擎", path: "/" },
      { labelEn: "Pricing & Plans", labelZh: "套餐定价", path: "/pricing" },
      { labelEn: "Release Stream", labelZh: "发布日志", path: "/changelog" }
    ]
  },
  {
    titleEn: "Developers",
    titleZh: "开发者",
    links: [
      { labelEn: "API Reference", labelZh: "接口文档", path: "/docs" },
      { labelEn: "Local CLI", labelZh: "命令行工具", path: "/docs" },
      { labelEn: "Passkey Auth", labelZh: "通行密钥登录", path: "/login" }
    ]
  },
  {
    titleEn: "Architecture",
    titleZh: "工程架构",
    links: [
      { labelEn: "Edge Protocol", labelZh: "边缘协议", path: "/" },
      { labelEn: "SLA Benchmarks", labelZh: "性能基准", path: "/changelog" },
      { labelEn: "Security & SOC2", labelZh: "安全合规", path: "/pricing" }
    ]
  }
] as const;

export function ObsidianShell({
  activePath,
  mode = "dark",
  isZh = false,
  onNavigate,
  children
}: ObsidianShellProps) {
  const handleNavClick = (path: string, event: React.MouseEvent) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div
      data-obsidian-mode={mode}
      className="min-h-full bg-[var(--obs-canvas)] text-[var(--obs-ink)] transition-colors duration-200"
    >
      {/* Architectural Sticky Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--obs-border)] bg-[var(--obs-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-5">
          <a
            href={NAV_LINKS[0].path}
            onClick={(e) => handleNavClick("/", e)}
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--obs-ink)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="4"
                stroke="var(--obs-accent)"
                strokeWidth="1.75"
              />
              <path
                d="M7 14.5L11.5 10L14.5 13L17.5 8.5"
                stroke="var(--obs-ink)"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Obsidian</span>
            <span className="hidden border border-[var(--obs-border)] bg-[var(--obs-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--obs-muted)] sm:inline-block">
              v2.4
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activePath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--obs-elevated)] text-[var(--obs-ink)]"
                      : "text-[var(--obs-muted)] hover:text-[var(--obs-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 border border-[var(--obs-border)] bg-[var(--obs-surface)] px-2 py-1 font-mono text-[11px] text-[var(--obs-muted)] sm:inline-flex">
              <Command className="h-3 w-3" />
              <span>K</span>
            </span>
            <Link
              href="/login"
              onClick={(e) => handleNavClick("/login", e)}
              className="border border-[var(--obs-border)] bg-[var(--obs-surface)] px-3 py-1.5 text-xs font-medium text-[var(--obs-ink)] transition-colors hover:bg-[var(--obs-elevated)]"
            >
              {isZh ? "登录" : "Sign in"}
            </Link>
            <Link
              href="/pricing"
              onClick={(e) => handleNavClick("/pricing", e)}
              className="inline-flex items-center gap-1 bg-[var(--obs-accent)] px-3 py-1.5 text-xs font-medium text-[var(--obs-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{isZh ? "开始部署" : "Start building"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Compact Mobile Nav Strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-[var(--obs-border)] px-4 py-1.5 md:hidden">
          {NAV_LINKS.map((item) => {
            const isActive = activePath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                className={`shrink-0 px-2.5 py-1 text-[11px] font-medium ${
                  isActive
                    ? "bg-[var(--obs-elevated)] text-[var(--obs-accent)]"
                    : "text-[var(--obs-muted)]"
                }`}
              >
                {isZh ? item.zh : item.en}
              </a>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main>{children}</main>

      {/* Architectural Hairline Footer */}
      <footer className="border-t border-[var(--obs-border)] bg-[var(--obs-surface)]">
        <div className="mx-auto grid max-w-[1120px] gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid content-start gap-2.5">
            <span className="text-sm font-semibold text-[var(--obs-ink)]">Obsidian</span>
            <p className="text-xs leading-relaxed text-[var(--obs-muted)]">
              {isZh
                ? "专为高密度开发团队打造的本地优先协作引擎与工程交付底座。"
                : "Local-first issue orchestration built for velocity-obsessed product engineering teams."}
            </p>
            <span className="font-mono text-[11px] text-[var(--obs-muted)]">
              UTC-0 Edge Mesh · TLS 1.3
            </span>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.titleEn} className="grid content-start gap-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-muted)]">
                {isZh ? col.titleZh : col.titleEn}
              </div>
              <div className="grid gap-1.5">
                {col.links.map((lk) => (
                  <a
                    key={lk.labelEn}
                    href={lk.path}
                    onClick={(e) => handleNavClick(lk.path, e)}
                    className="text-xs text-[var(--obs-ink)]/85 transition-colors hover:text-[var(--obs-accent)]"
                  >
                    {isZh ? lk.labelZh : lk.labelEn}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
