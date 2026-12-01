"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Github, KeyRound, Mail } from "lucide-react";
import { ObsidianShell } from "../../components/shell";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ObsidianLoginView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handlePasskey = () => {
    setErrorMessage(null);
    setSuccessMessage(
      isZh
        ? "已唤醒本机通行密钥认证器（Touch ID / YubiKey），等待确认..."
        : "Hardware passkey prompt ready (Touch ID / YubiKey)..."
    );
  };

  const handleGithub = () => {
    setErrorMessage(null);
    setSuccessMessage(
      isZh
        ? "正在跳转至 GitHub 组织 OAuth 授权确认页..."
        : "Redirecting to GitHub organization OAuth consent..."
    );
  };

  const handleEmailSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setSuccessMessage(null);
      setErrorMessage(isZh ? "请输入工作邮箱地址。" : "Please enter your work email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setSuccessMessage(null);
      setErrorMessage(
        isZh
          ? "邮箱格式不正确，请输入完整地址（例如 name@company.com）。"
          : "Enter a valid work email address (for example name@company.com)."
      );
      return;
    }

    setErrorMessage(null);
    setSuccessMessage(
      isZh
        ? `已向 ${trimmed} 发送单次登录链接，有效期 15 分钟。`
        : `One-time sign-in link sent to ${trimmed}. Valid for 15 minutes.`
    );
  };

  return (
    <ObsidianShell activePath="/login" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto flex max-w-[432px] flex-col px-4 py-14 @sm:px-6 @lg:py-20">
        <div className="rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-6 @sm:p-7">
          <div className="mb-6 grid gap-1.5 text-center">
            <span className="text-xs font-medium text-[var(--tpl-accent)]">
              {isZh ? "工作区身份认证" : "Workspace Sign In"}
            </span>
            <h1
              className="text-xl font-medium tracking-[-0.02em] text-[var(--tpl-ink)]"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? "登录节拍协作工作区" : "Sign in to Cadence"}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
              {isZh
                ? "优先使用硬件通行密钥或 GitHub 组织账号免密进入。"
                : "Continue with a hardware passkey, GitHub organization, or a one-time email link."}
            </p>
          </div>

          <div className="grid gap-2.5">
            <button
              type="button"
              onClick={handlePasskey}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] py-2.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{isZh ? "使用硬件通行密钥登录" : "Continue with Passkey"}</span>
            </button>

            <button
              type="button"
              onClick={handleGithub}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] py-2.5 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{isZh ? "使用 GitHub 组织授权" : "Continue with GitHub"}</span>
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-[11px] text-[var(--tpl-muted)]">
            <span className="h-px flex-1 bg-[var(--tpl-border)]" />
            <span>{isZh ? "或使用工作邮箱" : "Or with work email"}</span>
            <span className="h-px flex-1 bg-[var(--tpl-border)]" />
          </div>

          <form onSubmit={handleEmailSubmit} noValidate className="grid gap-3">
            <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)]">
              <span>{isZh ? "工作邮箱" : "Work email"}</span>
              <div
                className={`flex items-center rounded-[var(--tpl-radius)] border bg-[var(--tpl-canvas)] px-3 py-2 transition-colors ${
                  errorMessage
                    ? "border-[var(--tpl-danger)]"
                    : "border-[var(--tpl-border)] focus-within:border-[var(--tpl-accent)]"
                }`}
              >
                <Mail className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="name@company.com"
                  aria-invalid={Boolean(errorMessage)}
                  className="w-full bg-transparent text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/60"
                />
              </div>
            </label>

            {errorMessage ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-danger)]/40 bg-[var(--tpl-danger)]/10 px-3 py-2 text-xs text-[var(--tpl-danger)]"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] py-2.5 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
            >
              {isZh ? "发送单次登录链接" : "Send one-time link"}
            </button>
          </form>

          {successMessage ? (
            <div
              role="status"
              className="mt-4 flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-ok)]/40 bg-[var(--tpl-ok)]/10 px-3 py-2.5 text-xs text-[var(--tpl-ink)]"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
              <span>{successMessage}</span>
            </div>
          ) : null}
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function LoginPage() {
  return <ObsidianLoginView />;
}
