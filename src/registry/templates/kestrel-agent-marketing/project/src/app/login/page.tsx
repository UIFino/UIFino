"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { KestrelLogo } from "../../components/shell";

export interface KestrelLoginViewProps {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function KestrelLoginView({
  mode,
  isZh = false,
  onNavigate
}: KestrelLoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);

  const handleLink = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleOAuth = (provider: "Google" | "GitHub") => {
    setErrorMsg(null);
    setSignedIn(false);
    setStatusMsg(
      isZh
        ? `已启动 ${provider} 单点登录授权，请在新窗口完成工作区身份校验。`
        : `${provider} SSO handshake initialized. Complete verification in the workspace prompt.`
    );
  };

  const handleForgot = () => {
    setErrorMsg(null);
    setSignedIn(false);
    setStatusMsg(
      email.trim() && EMAIL_PATTERN.test(email.trim())
        ? isZh
          ? `重置链接已发送至 ${email.trim()}。`
          : `Password reset link sent to ${email.trim()}.`
        : isZh
          ? "请先输入工作邮箱，再点击发送重置链接。"
          : "Enter your work email above first to receive a reset link."
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMsg(null);
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMsg(
        isZh ? "请输入有效的工作邮箱地址。" : "Please enter a valid email address."
      );
      return;
    }
    if (password.length < 8) {
      setErrorMsg(
        isZh
          ? "密码长度不能少于 8 位字符。"
          : "Password must be at least 8 characters long."
      );
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  return (
    <div
      data-tpl-kit="kestrel-agent-marketing"
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="min-h-screen bg-[var(--tpl-canvas)] font-sans text-[var(--tpl-ink)] antialiased"
    >
      {/* Top-Left Brand Return Link */}
      <header className="mx-auto flex h-[68px] max-w-[1200px] items-center px-6">
        <Link
          href="/"
          onClick={handleLink("/")}
          className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tpl-ink)]"
        >
          <KestrelLogo isZh={isZh} />
        </Link>
      </header>

      {/* Centered 380px Auth Form */}
      <main className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[380px] flex-col justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center">
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--tpl-ink)]">
              {isZh ? "欢迎回到工作区" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm text-[var(--tpl-muted)]">
              {isZh
                ? "登录 Kestrel 账号以继续管理你的智能体"
                : "Sign in to your account to continue"}
            </p>
          </div>

          {/* OAuth Providers */}
          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => handleOAuth("Google")}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-surface)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.35 11.1H12v2.92h5.35c-.24 1.38-1.46 4.05-5.35 4.05-3.22 0-5.85-2.66-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.48C16.68 3.62 14.55 2.7 12 2.7 6.86 2.7 2.7 6.86 2.7 12s4.16 9.3 9.3 9.3c5.37 0 8.93-3.77 8.93-9.08 0-.61-.06-1.08-.15-1.12h.57Z"
                />
              </svg>
              <span>{isZh ? "使用 Google 账号继续" : "Continue with Google"}</span>
            </button>

            <button
              type="button"
              onClick={() => handleOAuth("GitHub")}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-surface)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
                />
              </svg>
              <span>{isZh ? "使用 GitHub 账号继续" : "Continue with GitHub"}</span>
            </button>
          </div>

          {/* Hairline Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[var(--tpl-border)]" />
            <span className="text-xs text-[var(--tpl-muted)]">
              {isZh ? "或通过邮箱密码登录" : "Or continue with email"}
            </span>
            <div className="h-px flex-1 bg-[var(--tpl-border)]" />
          </div>

          {signedIn ? (
            <div className="rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 text-center">
              <CheckCircle2
                className="mx-auto h-6 w-6 text-[var(--tpl-ok)]"
                aria-hidden="true"
              />
              <p className="mt-2.5 text-sm font-semibold text-[var(--tpl-ink)]">
                {isZh ? "工作区身份校验已通过" : "Workspace session authenticated"}
              </p>
              <p className="mt-1 text-xs text-[var(--tpl-muted)]">
                {isZh
                  ? `已以 ${email.trim()} 接入 Kestrel 控制台。`
                  : `Signed in as ${email.trim()}.`}
              </p>
              <div className="mt-4">
                <Link
                  href="/"
                  onClick={handleLink("/")}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
                >
                  {isZh ? "返回产品首页" : "Return to Kestrel overview"}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-4">
              <div>
                <label
                  htmlFor="kestrel-login-email"
                  className="block text-xs font-medium text-[var(--tpl-ink)]"
                >
                  {isZh ? "工作邮箱" : "Email address"}
                </label>
                <input
                  id="kestrel-login-email"
                  name="kestrel_workspace_contact"
                  type="text"
                  inputMode="email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={isZh ? "name@company.com" : "you@company.com"}
                  className="mt-1.5 w-full rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2.5 text-sm text-[var(--tpl-ink)] placeholder:text-[var(--tpl-muted)]/70 focus:border-[var(--tpl-ink)] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="kestrel-login-password"
                    className="block text-xs font-medium text-[var(--tpl-ink)]"
                  >
                    {isZh ? "登录密码" : "Password"}
                  </label>
                  <button
                    type="button"
                    onClick={handleForgot}
                    className="text-xs text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-ink)]"
                  >
                    {isZh ? "忘记密码？" : "Forgot password?"}
                  </button>
                </div>
                <input
                  id="kestrel-login-password"
                  name="kestrel_workspace_key"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={isZh ? "输入你的登录密码" : "Enter your password"}
                  className="mt-1.5 w-full rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2.5 text-sm text-[var(--tpl-ink)] placeholder:text-[var(--tpl-muted)]/70 focus:border-[var(--tpl-ink)] focus:outline-none"
                />
              </div>

              {errorMsg ? (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 py-2 text-xs text-[var(--tpl-danger)]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              {statusMsg ? (
                <div
                  role="status"
                  className="rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-3 py-2 text-xs text-[var(--tpl-muted)]"
                >
                  {statusMsg}
                </div>
              ) : null}

              <button
                type="submit"
                style={{ boxShadow: "var(--tpl-shadow-brand)" }}
                className="w-full rounded-lg bg-[var(--tpl-accent)] px-4 py-2.5 text-sm font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
              >
                {isZh ? "立即登录" : "Sign in"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-xs text-[var(--tpl-muted)]">
            {isZh ? "还没有 Kestrel 账号？" : "Don't have an account?"}{" "}
            <Link
              href="/signup"
              onClick={handleLink("/signup")}
              className="font-semibold text-[var(--tpl-ink)] hover:underline"
            >
              {isZh ? "立即注册" : "Sign up"}
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return <KestrelLoginView />;
}
