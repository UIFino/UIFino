"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { KestrelLogo } from "../../components/shell";

export interface KestrelSignupViewProps {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function KestrelSignupView({
  mode,
  isZh = false,
  onNavigate
}: KestrelSignupViewProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [created, setCreated] = useState(false);

  const handleLink = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleOAuth = (provider: "Google" | "GitHub") => {
    setErrorMsg(null);
    setCreated(false);
    setStatusMsg(
      isZh
        ? `已通过 ${provider} 初始化新工作区，请确认授权范围。`
        : `Initializing workspace provisioning with ${provider}.`
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMsg(null);
    if (fullName.trim().length < 2) {
      setErrorMsg(
        isZh ? "请填写你的姓名或团队称呼。" : "Please enter your full name."
      );
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setErrorMsg(
        isZh ? "请输入有效的工作邮箱地址。" : "Please enter a valid work email."
      );
      return;
    }
    if (password.length < 8) {
      setErrorMsg(
        isZh
          ? "密码至少需要 8 位字符。"
          : "Password must be at least 8 characters long."
      );
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(
        isZh
          ? "两次输入的密码不一致，请重新核对。"
          : "Passwords do not match. Please double-check."
      );
      return;
    }
    setErrorMsg(null);
    setCreated(true);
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

      {/* Centered 380px Signup Form */}
      <main className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[380px] flex-col justify-center px-6 py-10">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center">
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--tpl-ink)]">
              {isZh ? "创建 Kestrel 账号" : "Create your account"}
            </h1>
            <p className="mt-2 text-sm text-[var(--tpl-muted)]">
              {isZh
                ? "立即开启 14 天受控智能体工作区试用"
                : "Start your governed automation workspace with Kestrel"}
            </p>
          </div>

          {/* OAuth Providers */}
          <div className="mt-7 space-y-3">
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
              {isZh ? "或使用工作邮箱注册" : "Or continue with email"}
            </span>
            <div className="h-px flex-1 bg-[var(--tpl-border)]" />
          </div>

          {created ? (
            <div className="rounded-xl border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 text-center">
              <CheckCircle2
                className="mx-auto h-6 w-6 text-[var(--tpl-ok)]"
                aria-hidden="true"
              />
              <p className="mt-2.5 text-sm font-semibold text-[var(--tpl-ink)]">
                {isZh ? "试用工作区已创建完成" : "Trial workspace provisioned"}
              </p>
              <p className="mt-1 text-xs text-[var(--tpl-muted)]">
                {isZh
                  ? `欢迎加入，${fullName.trim()}。确认邮件已发送至 ${email.trim()}。`
                  : `Welcome aboard, ${fullName.trim()}. Confirmation sent to ${email.trim()}.`}
              </p>
              <div className="mt-4">
                <Link
                  href="/"
                  onClick={handleLink("/")}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
                >
                  {isZh ? "进入产品总览" : "Open Kestrel overview"}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-4">
              <div>
                <label
                  htmlFor="kestrel-signup-name"
                  className="block text-xs font-medium text-[var(--tpl-ink)]"
                >
                  {isZh ? "姓名" : "Full name"}
                </label>
                <input
                  id="kestrel-signup-name"
                  name="kestrel_signup_display"
                  type="text"
                  autoComplete="off"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={isZh ? "林栖" : "Hannah Park"}
                  className="mt-1.5 w-full rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2.5 text-sm text-[var(--tpl-ink)] placeholder:text-[var(--tpl-muted)]/70 focus:border-[var(--tpl-ink)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kestrel-signup-email"
                  className="block text-xs font-medium text-[var(--tpl-ink)]"
                >
                  {isZh ? "工作邮箱" : "Email address"}
                </label>
                <input
                  id="kestrel-signup-email"
                  name="kestrel_signup_contact"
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
                <label
                  htmlFor="kestrel-signup-password"
                  className="block text-xs font-medium text-[var(--tpl-ink)]"
                >
                  {isZh ? "设置密码" : "Password"}
                </label>
                <input
                  id="kestrel-signup-password"
                  name="kestrel_signup_secret"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={isZh ? "至少 8 位字符" : "Create a password"}
                  className="mt-1.5 w-full rounded-lg border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2.5 text-sm text-[var(--tpl-ink)] placeholder:text-[var(--tpl-muted)]/70 focus:border-[var(--tpl-ink)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kestrel-signup-confirm"
                  className="block text-xs font-medium text-[var(--tpl-ink)]"
                >
                  {isZh ? "确认密码" : "Confirm password"}
                </label>
                <input
                  id="kestrel-signup-confirm"
                  name="kestrel_signup_secret_confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={isZh ? "再次输入密码" : "Confirm your password"}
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
                {isZh ? "创建工作区账号" : "Create account"}
              </button>
            </form>
          )}

          <p className="mt-5 text-center text-[11px] text-[var(--tpl-muted)]">
            {isZh
              ? "继续注册即代表同意 Kestrel 服务条款与隐私合规声明。"
              : "By signing up, you agree to Kestrel Terms of Service and Privacy Policy."}
          </p>

          <p className="mt-3 text-center text-xs text-[var(--tpl-muted)]">
            {isZh ? "已有 Kestrel 账号？" : "Already have an account?"}{" "}
            <Link
              href="/login"
              onClick={handleLink("/login")}
              className="font-semibold text-[var(--tpl-ink)] hover:underline"
            >
              {isZh ? "直接登录" : "Sign in"}
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
}

export default function SignupPage() {
  return <KestrelSignupView />;
}
