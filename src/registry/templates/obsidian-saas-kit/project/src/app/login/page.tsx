"use client";

import { useState } from "react";
import { KeyRound, Mail, ShieldCheck } from "lucide-react";
import { ObsidianShell } from "../../components/shell";

export function ObsidianLoginView({
  mode = "dark",
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [submittedMethod, setSubmittedMethod] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmittedMethod(email.trim() || "engineer@acme.dev");
  };

  return (
    <ObsidianShell activePath="/login" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto flex max-w-[420px] flex-col px-5 py-16">
        <div className="border border-[var(--obs-border)] bg-[var(--obs-surface)] p-6">
          <div className="mb-5 grid gap-1.5 text-center">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-accent)]">
              WORKSPACE AUTH
            </span>
            <h1 className="text-xl font-medium tracking-tight text-[var(--obs-ink)]">
              {isZh ? "登录 Obsidian 工作区" : "Sign in to Obsidian"}
            </h1>
            <p className="text-xs text-[var(--obs-muted)]">
              {isZh
                ? "使用硬件通行密钥（Passkey）或企业 SSO 免密验证。"
                : "Verify via hardware passkey, enterprise SSO, or one-time email link."}
            </p>
          </div>

          <div className="grid gap-2.5">
            <button
              type="button"
              onClick={() => setSubmittedMethod("Passkey · WebAuthn")}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--obs-accent)] py-2 text-xs font-medium text-[var(--obs-accent-fg)] transition-opacity hover:opacity-90"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{isZh ? "使用通行密钥登录" : "Continue with Passkey"}</span>
            </button>

            <button
              type="button"
              onClick={() => setSubmittedMethod("GitHub SSO")}
              className="w-full cursor-pointer border border-[var(--obs-border)] bg-[var(--obs-canvas)] py-2 text-xs font-medium text-[var(--obs-ink)] transition-colors hover:bg-[var(--obs-elevated)]"
            >
              {isZh ? "使用 GitHub 组织账号授权" : "Continue with GitHub"}
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-[11px] text-[var(--obs-muted)]">
            <span className="h-px flex-1 bg-[var(--obs-border)]" />
            <span className="font-mono">OR</span>
            <span className="h-px flex-1 bg-[var(--obs-border)]" />
          </div>

          <form onSubmit={handleSubmit} className="grid gap-2.5">
            <label className="grid gap-1 text-[11px] text-[var(--obs-muted)]">
              <span>{isZh ? "工作邮箱" : "Work email"}</span>
              <div className="flex items-center border border-[var(--obs-border)] bg-[var(--obs-canvas)] px-3 py-2 focus-within:border-[var(--obs-accent)]">
                <Mail className="mr-2 h-3.5 w-3.5 text-[var(--obs-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-transparent text-xs text-[var(--obs-ink)] outline-none placeholder:text-[var(--obs-muted)]/60"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full cursor-pointer border border-[var(--obs-border)] bg-[var(--obs-elevated)] py-2 text-xs font-medium text-[var(--obs-ink)] transition-colors hover:border-[var(--obs-accent)]"
            >
              {isZh ? "发送单次登录链接" : "Send magic link"}
            </button>
          </form>

          {submittedMethod ? (
            <div className="mt-4 flex items-center gap-2 border border-[var(--obs-accent)]/40 bg-[var(--obs-accent-soft)] px-3 py-2 font-mono text-[11px] text-[var(--obs-ink)]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--obs-ok)]" />
              <span className="truncate">
                {isZh ? `已发起验证：${submittedMethod}` : `Verified flow ready: ${submittedMethod}`}
              </span>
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
