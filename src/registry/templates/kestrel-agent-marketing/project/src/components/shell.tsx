"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  PanelRight,
  Send,
  X
} from "lucide-react";

export interface KestrelShellProps {
  readonly activePath: string;
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
  readonly children: ReactNode;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function KestrelLogo({ isZh = false }: { readonly isZh?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--tpl-ink)]">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 13.5L11.5 3.5L13.5 10.5L20 10.5L12.5 20.5L10.5 13.5H4Z"
          fill="var(--tpl-ink)"
        />
      </svg>
      <span>{isZh ? "Kestrel 隼翼" : "Kestrel"}</span>
    </span>
  );
}

const TOP_NAV = [
  { id: "features", path: "/", anchor: "features", en: "Features", zh: "核心特性" },
  { id: "product", path: "/", anchor: "product", en: "Product", zh: "产品能力" },
  { id: "faqs", path: "/", anchor: "faqs", en: "FAQs", zh: "常见问题" },
  { id: "pricing", path: "/pricing", anchor: "", en: "Pricing", zh: "定价方案" }
] as const;

const PRODUCT_FOOTER_LINKS = [
  { en: "Workflow Studio", zh: "工作流工坊", path: "/" },
  { en: "Agent Orchestration", zh: "多智能体编排", path: "/" },
  { en: "Approval Queue", zh: "审批队列", path: "/" },
  { en: "Audit Trail", zh: "操作审计流水", path: "/" },
  { en: "Guardrail Engine", zh: "规则护栏引擎", path: "/" },
  { en: "Enterprise Plans", zh: "企业方案", path: "/pricing" }
] as const;

const COMPANY_FOOTER_LINKS = [
  { en: "About Kestrel", zh: "关于 Kestrel", path: "/" },
  { en: "Security & Trust", zh: "安全与合规", path: "/" },
  { en: "Pricing", zh: "方案与报价", path: "/pricing" },
  { en: "Sign In", zh: "工作区登录", path: "/login" },
  { en: "Create Account", zh: "免费试用", path: "/signup" }
] as const;

export function KestrelShell({
  activePath,
  mode,
  isZh = false,
  onNavigate,
  children
}: KestrelShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "error" | "ok">("idle");

  const handleNav = (path: string, event: MouseEvent, anchor?: string) => {
    setMobileOpen(false);
    if (anchor && activePath === "/") {
      event.preventDefault();
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  const handleNewsletter = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = newsletterEmail.trim();
    if (!EMAIL_PATTERN.test(clean)) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("ok");
    setNewsletterEmail("");
  };

  return (
    <div
      data-tpl-kit="kestrel-agent-marketing"
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="@container min-h-screen bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] antialiased transition-colors duration-200"
      style={{ fontFamily: "var(--tpl-font-body)" }}
    >
      {/* Shared Top Navigation Bar (68px) */}
      <header className="sticky top-0 z-30 border-b border-[var(--tpl-border)] bg-[var(--tpl-canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 @md:px-8">
          <Link
            href="/"
            onClick={(e) => handleNav("/", e)}
            className="shrink-0"
          >
            <KestrelLogo isZh={isZh} />
          </Link>

          {/* Desktop 4 Primary Links */}
          <nav
            className="hidden items-center gap-7 @2xl:flex"
            aria-label={isZh ? "主导航" : "Primary Navigation"}
          >
            {TOP_NAV.map((item) => {
              const isPricing = item.path === "/pricing" && activePath === "/pricing";
              return (
                <Link
                  key={item.id}
                  href={item.anchor ? `/#${item.anchor}` : item.path}
                  onClick={(e) => handleNav(item.path, e, item.anchor || undefined)}
                  className={`text-sm font-medium transition-colors ${
                    isPricing
                      ? "text-[var(--tpl-ink)]"
                      : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden items-center gap-5 @2xl:flex">
            <Link
              href="/login"
              onClick={(e) => handleNav("/login", e)}
              className="text-sm font-medium text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-ink)]"
            >
              {isZh ? "登录" : "Login"}
            </Link>
            <Link
              href="/signup"
              onClick={(e) => handleNav("/signup", e)}
              className="inline-flex h-9 items-center justify-center rounded-[6px] bg-[var(--tpl-accent)] px-4 text-sm font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              {isZh ? "免费注册" : "Signup"}
            </Link>
          </div>

          {/* Mobile Drawer Trigger (Matches 19-mobile-hero.png) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={isZh ? "展开导航菜单" : "Toggle menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-surface)] @2xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Expandable Drawer */}
        <AnimatePresence initial={false}>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[var(--tpl-border)] bg-[var(--tpl-canvas)] @2xl:hidden"
            >
              <div className="grid gap-1 px-4 py-4">
                {TOP_NAV.map((item) => (
                  <Link
                    key={item.id}
                    href={item.anchor ? `/#${item.anchor}` : item.path}
                    onClick={(e) => handleNav(item.path, e, item.anchor || undefined)}
                    className="rounded-[6px] px-3 py-2 text-sm font-medium text-[var(--tpl-ink)] hover:bg-[var(--tpl-surface)]"
                  >
                    {isZh ? item.zh : item.en}
                  </Link>
                ))}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--tpl-border)] pt-3">
                  <Link
                    href="/login"
                    onClick={(e) => handleNav("/login", e)}
                    className="inline-flex h-9 items-center justify-center rounded-[6px] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-sm font-medium text-[var(--tpl-ink)]"
                  >
                    {isZh ? "登录" : "Login"}
                  </Link>
                  <Link
                    href="/signup"
                    onClick={(e) => handleNav("/signup", e)}
                    className="inline-flex h-9 items-center justify-center rounded-[6px] bg-[var(--tpl-accent)] text-sm font-medium text-[var(--tpl-accent-fg)]"
                  >
                    {isZh ? "免费注册" : "Signup"}
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Architectural 3D Perspective Grid Footer (Matches 12-footer-grid.png) */}
      <footer className="relative overflow-hidden border-t border-[var(--tpl-border)] bg-[var(--tpl-canvas)] pt-16 pb-16 @md:pt-24 @md:pb-24">
        {/* 3D Perspective 40x40 Grid Floor covering lower-middle footer with radial falloff */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[430px] overflow-hidden"
          style={{
            maskImage:
              "radial-gradient(ellipse 92% 92% at 50% 78%, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 86%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 92% at 50% 78%, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 86%)"
          }}
        >
          <div
            className="absolute inset-x-[-24%] bottom-[-50px] h-[480px]"
            style={{
              transform: "perspective(620px) rotateX(62deg)",
              transformOrigin: "50% 100%",
              backgroundImage:
                "linear-gradient(to right, var(--tpl-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--tpl-grid-line) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 @md:px-8">
          <div className="grid grid-cols-1 gap-10 @2xl:grid-cols-5">
            {/* Left 2 Columns: Brand + Tagline + Shadow CTA */}
            <div className="grid content-start gap-4 @2xl:col-span-2">
              <KestrelLogo isZh={isZh} />
              <p className="max-w-xs text-sm leading-relaxed text-[var(--tpl-muted)]">
                {isZh
                  ? "安全、可观测、结果导向的企业级自主智能体平台"
                  : "Safe, observable, outcome-driven autonomous agents"}
              </p>
              <div className="pt-1">
                <Link
                  href="/signup"
                  onClick={(e) => handleNav("/signup", e)}
                  className="inline-flex h-9 items-center justify-center rounded-[6px] bg-[var(--tpl-accent)] px-4 text-sm font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
                  style={{ boxShadow: "var(--tpl-shadow-brand)" }}
                >
                  {isZh ? "开启 14 天免费试用" : "Start a 14-day trial"}
                </Link>
              </div>
            </div>

            {/* Product Column */}
            <div className="grid content-start gap-3">
              <div className="text-sm font-semibold text-[var(--tpl-muted)]">
                {isZh ? "产品能力" : "Product"}
              </div>
              <div className="grid gap-2.5">
                {PRODUCT_FOOTER_LINKS.map((lk) => (
                  <Link
                    key={lk.en}
                    href={lk.path}
                    onClick={(e) => handleNav(lk.path, e)}
                    className="text-sm text-[var(--tpl-ink)]/80 transition-colors hover:text-[var(--tpl-ink)]"
                  >
                    {isZh ? lk.zh : lk.en}
                  </Link>
                ))}
              </div>
            </div>

            {/* Company Column */}
            <div className="grid content-start gap-3">
              <div className="text-sm font-semibold text-[var(--tpl-muted)]">
                {isZh ? "公司与资源" : "Company"}
              </div>
              <div className="grid gap-2.5">
                {COMPANY_FOOTER_LINKS.map((lk) => (
                  <Link
                    key={lk.en}
                    href={lk.path}
                    onClick={(e) => handleNav(lk.path, e)}
                    className="text-sm text-[var(--tpl-ink)]/80 transition-colors hover:text-[var(--tpl-ink)]"
                  >
                    {isZh ? lk.zh : lk.en}
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter Column */}
            <div className="grid content-start gap-3">
              <div className="text-sm font-semibold text-[var(--tpl-muted)]">
                {isZh ? "产品动态订阅" : "Newsletter"}
              </div>
              <form onSubmit={handleNewsletter} noValidate className="grid gap-2">
                <div className="flex items-center overflow-hidden rounded-[8px] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-1 focus-within:border-[var(--tpl-ink)]">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterStatus !== "idle") setNewsletterStatus("idle");
                    }}
                    placeholder={isZh ? "输入工作邮箱" : "Your email"}
                    aria-label={isZh ? "订阅产品动态邮箱" : "Newsletter email"}
                    className="min-w-0 flex-1 bg-transparent px-2.5 py-1 text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]"
                  />
                  <button
                    type="submit"
                    aria-label={isZh ? "提交订阅" : "Subscribe"}
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
                  >
                    {newsletterStatus === "ok" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {newsletterStatus === "error" ? (
                  <p className="text-xs text-[var(--tpl-danger)]">
                    {isZh ? "请输入有效的邮箱地址。" : "Enter a valid email address."}
                  </p>
                ) : newsletterStatus === "ok" ? (
                  <p className="text-xs text-[var(--tpl-ok)]">
                    {isZh ? "已成功订阅 Kestrel 产品月报。" : "Subscribed to Kestrel product updates."}
                  </p>
                ) : (
                  <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                    {isZh
                      ? "第一时间获取新智能体模板与治理引擎更新。"
                      : "Get the latest product releases and governance updates."}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Legal & Social Strip (Matches 12-footer-grid.png) */}
          <div className="mt-14 flex flex-wrap items-start justify-between gap-4 border-t border-[var(--tpl-border)]/70 pt-6 text-xs text-[var(--tpl-muted)]">
            <span>
              {isZh
                ? "© 2026 Kestrel Labs. 保留所有权利。"
                : "© 2026 Kestrel Labs. All rights reserved."}
            </span>
            <div className="flex flex-col items-start gap-3 @sm:items-end">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/pricing"
                  onClick={(e) => handleNav("/pricing", e)}
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  {isZh ? "隐私政策" : "Privacy Policy"}
                </Link>
                <Link
                  href="/pricing"
                  onClick={(e) => handleNav("/pricing", e)}
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  {isZh ? "服务条款" : "Terms of Service"}
                </Link>
              </div>
              <div className="flex items-center gap-3.5 text-[var(--tpl-muted)]">
                <Link
                  href="/"
                  onClick={(e) => handleNav("/", e)}
                  aria-label="Kestrel Status"
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                </Link>
                <Link
                  href="/"
                  onClick={(e) => handleNav("/", e)}
                  aria-label="Kestrel X"
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>
                <Link
                  href="/"
                  onClick={(e) => handleNav("/", e)}
                  aria-label="Kestrel GitHub"
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                  </svg>
                </Link>
                <Link
                  href="/"
                  onClick={(e) => handleNav("/", e)}
                  aria-label="Kestrel LinkedIn"
                  className="transition-colors hover:text-[var(--tpl-ink)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
