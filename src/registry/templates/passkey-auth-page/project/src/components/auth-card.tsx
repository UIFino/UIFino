"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Fingerprint,
  Github,
  Globe,
  KeyRound,
  Mail,
  ShieldCheck
} from "lucide-react";
import { OtpVerifyPanel } from "./otp-verify-panel";

export type AuthMode = "passkey" | "sso" | "otp";

interface SsoDirectoryRecord {
  readonly domain: string;
  readonly orgZh: string;
  readonly orgEn: string;
  readonly provider: string;
  readonly policyZh: string;
  readonly policyEn: string;
}

const KNOWN_SSO_DOMAINS: readonly [SsoDirectoryRecord, ...SsoDirectoryRecord[]] = [
  {
    domain: "northstar.io",
    orgZh: "Northstar 研发中心",
    orgEn: "Northstar Engineering",
    provider: "Okta · SAML 2.0",
    policyZh: "已强制要求 FIDO2 硬件密钥 · 会话有效期 12 小时",
    policyEn: "FIDO2 hardware key required · 12h session window"
  },
  {
    domain: "kestrel.dev",
    orgZh: "Kestrel 基础设施团队",
    orgEn: "Kestrel Infrastructure",
    provider: "Microsoft Entra ID · OIDC",
    policyZh: "支持条件访问策略 · SCIM 成员自动同步",
    policyEn: "Conditional access enabled · SCIM directory sync"
  },
  {
    domain: "fieldwork.co",
    orgZh: "Fieldwork 产品研究部",
    orgEn: "Fieldwork Product Studio",
    provider: "Google Workspace · SAML 2.0",
    policyZh: "仅限受管设备登录 · 审计日志留存 365 天",
    policyEn: "Managed devices only · 365-day audit retention"
  }
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthCard({
  isZh = false,
  initialMode = "passkey"
}: {
  readonly isZh?: boolean;
  readonly initialMode?: AuthMode;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [passkeyPhase, setPasskeyPhase] = useState<"idle" | "prompting" | "verified">("idle");
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSentTo, setEmailSentTo] = useState<string | null>(null);

  const [ssoDomain, setSsoDomain] = useState("northstar.io");
  const [ssoTriggered, setSsoTriggered] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const normalizedDomain = ssoDomain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^.*@/, "")
    .split("/")[0] ?? "";

  const matchedSso = KNOWN_SSO_DOMAINS.find((entry) => entry.domain === normalizedDomain) ?? null;

  const handlePasskeyStart = () => {
    setOauthNotice(null);
    setEmailError(null);
    if (passkeyPhase === "verified") {
      setPasskeyPhase("idle");
      return;
    }
    setPasskeyPhase("prompting");
    window.setTimeout(() => {
      setPasskeyPhase("verified");
    }, 650);
  };

  const handleEmailSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = email.trim();
    if (!clean) {
      setEmailSentTo(null);
      setEmailError(isZh ? "请输入工作邮箱地址。" : "Please enter your work email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(clean)) {
      setEmailSentTo(null);
      setEmailError(
        isZh
          ? "邮箱格式不正确，请输入完整地址（例如 name@company.com）。"
          : "Enter a valid work email (for example name@company.com)."
      );
      return;
    }
    setEmailError(null);
    setEmailSentTo(clean);
  };

  const handleSsoSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!normalizedDomain || !normalizedDomain.includes(".")) {
      setSsoTriggered(null);
      return;
    }
    const providerLabel = matchedSso ? matchedSso.provider : "SAML 2.0 / OIDC";
    setSsoTriggered(
      isZh
        ? `已匹配 ${normalizedDomain}（${providerLabel}），正在跳转组织单点登录页...`
        : `Matched ${normalizedDomain} (${providerLabel}). Redirecting to identity provider...`
    );
  };

  return (
    <div className="flex flex-col justify-between gap-6 bg-[var(--tpl-surface)] p-6 @sm:p-8 @3xl:p-10">
      <div className="grid gap-6">
        {/* Brand Emblem & Heading */}
        <div className="grid gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--tpl-ink)]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L4.5 6.5V12.5C4.5 16.9 7.7 20.5 12 21.5C16.3 20.5 19.5 16.9 19.5 12.5V6.5L12 3Z"
                    stroke="var(--tpl-ink)"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.2 12.2L11.2 14.2L15.2 10.2"
                    stroke="var(--tpl-ink)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{isZh ? "枢密工作区" : "Vaultline"}</span>
            </div>

            <span
              className="rounded border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] px-2 py-0.5 text-[10.5px] text-[var(--tpl-muted)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              WebAuthn v2
            </span>
          </div>

          <div className="grid gap-1">
            <h1
              className="text-2xl font-semibold tracking-[-0.025em] text-[var(--tpl-ink)]"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {mode === "passkey"
                ? isZh
                  ? "使用通行密钥登录工作区"
                  : "Sign in to Vaultline"
                : mode === "sso"
                  ? isZh
                    ? "通过企业单点登录（SSO）进入"
                    : "Enterprise Single Sign-On"
                  : isZh
                    ? "一次性 6 位验证码核验"
                    : "Verify with one-time code"}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
              {mode === "passkey"
                ? isZh
                  ? "优先使用本机生物识别或硬件安全密钥，零密码完成防钓鱼验证。"
                  : "Authenticate without passwords using a hardware passkey, OAuth, or work email."
                : mode === "sso"
                  ? isZh
                    ? "输入企业域名自动发现身份提供方与组织安全策略。"
                    : "Enter your organization domain to route to your configured identity provider."
                  : isZh
                    ? "用于受限网络或新设备首次登录时的二次身份确认。"
                    : "Secondary verification for new devices or restricted environments."}
            </p>
          </div>
        </div>

        {/* 3-Mode Switcher Strip */}
        <div
          className="grid grid-cols-3 gap-1 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] p-1"
          role="tablist"
          aria-label={isZh ? "认证方式切换" : "Authentication mode"}
        >
          {(
            [
              { id: "passkey" as const, zh: "通行密钥", en: "Passkey" },
              { id: "sso" as const, zh: "企业 SSO", en: "Enterprise SSO" },
              { id: "otp" as const, zh: "验证码", en: "6-Digit OTP" }
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`cursor-pointer rounded-[calc(var(--tpl-radius)-3px)] px-2 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                    : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>

        {/* Mode 1: Passkey + OAuth + Work Email */}
        {mode === "passkey" ? (
          <div className="grid gap-4">
            <button
              type="button"
              onClick={handlePasskeyStart}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] py-2.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              <Fingerprint className="h-4 w-4" />
              <span>
                {passkeyPhase === "prompting"
                  ? isZh
                    ? "请触碰安全密钥或确认生物识别..."
                    : "Touch security key or confirm biometrics..."
                  : passkeyPhase === "verified"
                    ? isZh
                      ? "设备已验证（点击重新演示）"
                      : "Device verified (click to reset)"
                    : isZh
                      ? "使用硬件通行密钥登录"
                      : "Continue with Passkey"}
              </span>
            </button>

            {passkeyPhase !== "idle" ? (
              <div
                role="status"
                className={`flex items-start gap-2 rounded-[var(--tpl-radius)] border px-3 py-2.5 text-xs ${
                  passkeyPhase === "verified"
                    ? "border-[var(--tpl-ok)]/50 bg-[var(--tpl-ok)]/10 text-[var(--tpl-ink)]"
                    : "border-[var(--tpl-border)] bg-[var(--tpl-elevated)] text-[var(--tpl-ink)]"
                }`}
              >
                {passkeyPhase === "verified" ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                ) : (
                  <KeyRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
                )}
                <span>
                  {passkeyPhase === "verified"
                    ? isZh
                      ? "WebAuthn 硬件签名校验通过（Touch ID · 密钥指纹 8F2A），工作区会话已就绪。"
                      : "WebAuthn hardware attestation verified (Touch ID · Key 8F2A). Session ready."
                    : isZh
                      ? "正在等待本机平台认证器响应..."
                      : "Waiting for platform authenticator response..."}
                </span>
              </div>
            ) : null}

            {/* OAuth Organization Quick Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setOauthNotice(
                    isZh
                      ? "已就绪：即将跳转 GitHub 组织授权确认页。"
                      : "Ready: redirecting to GitHub organization OAuth consent."
                  )
                }
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/60 py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOauthNotice(
                    isZh
                      ? "已就绪：即将跳转 Google Workspace 企业账号授权。"
                      : "Ready: redirecting to Google Workspace OAuth consent."
                  )
                }
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/60 py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Google</span>
              </button>
            </div>

            {oauthNotice ? (
              <div
                role="status"
                className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] px-3 py-2 text-xs text-[var(--tpl-ink)]"
              >
                {oauthNotice}
              </div>
            ) : null}

            <div className="flex items-center gap-3 text-[11px] text-[var(--tpl-muted)]">
              <span className="h-px flex-1 bg-[var(--tpl-border)]" />
              <span>{isZh ? "或使用工作邮箱" : "Or continue with work email"}</span>
              <span className="h-px flex-1 bg-[var(--tpl-border)]" />
            </div>

            {/* Work Email Magic Link Form */}
            <form onSubmit={handleEmailSubmit} noValidate className="grid gap-2.5">
              <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)]">
                <span>{isZh ? "工作邮箱" : "Work email"}</span>
                <div
                  className={`flex items-center rounded-[var(--tpl-radius)] border bg-[var(--tpl-canvas)] px-3 py-2 transition-colors ${
                    emailError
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
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(emailError)}
                    className="w-full bg-transparent text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/60"
                  />
                </div>
              </label>

              {emailError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-danger)]/50 bg-[var(--tpl-danger)]/10 px-3 py-2 text-xs text-[var(--tpl-danger)]"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{emailError}</span>
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
              >
                {isZh ? "发送一次性登录链接" : "Send one-time sign-in link"}
              </button>
            </form>

            {emailSentTo ? (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-ok)]/50 bg-[var(--tpl-ok)]/10 px-3 py-2.5 text-xs text-[var(--tpl-ink)]"
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                  <span>
                    {isZh
                      ? `已发送至 ${emailSentTo}`
                      : `One-time link sent to ${emailSentTo}`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setMode("otp")}
                  className="cursor-pointer font-medium underline"
                >
                  {isZh ? "改用 6 位验证码" : "Use 6-digit code"}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Mode 2: Enterprise SSO Domain Discovery */}
        {mode === "sso" ? (
          <form onSubmit={handleSsoSubmit} className="grid gap-4">
            <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)]">
              <span>{isZh ? "企业工作域名" : "Organization domain"}</span>
              <div className="flex items-center rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-2 focus-within:border-[var(--tpl-accent)]">
                <Building2 className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
                <input
                  type="text"
                  value={ssoDomain}
                  onChange={(e) => {
                    setSsoDomain(e.target.value);
                    setSsoTriggered(null);
                  }}
                  placeholder="company.com"
                  className="w-full bg-transparent text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/60"
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                />
              </div>
            </label>

            {/* Quick Directory Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-[var(--tpl-muted)]">
                {isZh ? "示例域名：" : "Try domain:"}
              </span>
              {KNOWN_SSO_DOMAINS.map((item) => (
                <button
                  key={item.domain}
                  type="button"
                  onClick={() => {
                    setSsoDomain(item.domain);
                    setSsoTriggered(null);
                  }}
                  className={`cursor-pointer rounded border px-2 py-0.5 text-[11px] transition-colors ${
                    normalizedDomain === item.domain
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-elevated)] font-medium text-[var(--tpl-ink)]"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                  }`}
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                >
                  {item.domain}
                </button>
              ))}
            </div>

            {/* Discovered IdP Policy Card */}
            <div className="grid gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/65 p-3.5 text-xs">
              {matchedSso ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-[var(--tpl-ink)]">
                      {isZh ? matchedSso.orgZh : matchedSso.orgEn}
                    </span>
                    <span
                      className="rounded border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2 py-0.5 text-[10.5px] text-[var(--tpl-ink)]"
                      style={{ fontFamily: "var(--tpl-font-mono)" }}
                    >
                      {matchedSso.provider}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[11.5px] text-[var(--tpl-muted)]">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                    <span>{isZh ? matchedSso.policyZh : matchedSso.policyEn}</span>
                  </div>
                </>
              ) : (
                <div className="text-[11.5px] leading-relaxed text-[var(--tpl-muted)]">
                  {isZh
                    ? "输入完整企业域名（如 northstar.io）即可自动识别已绑定的 Okta、Entra ID 或 Google Workspace 联邦身份源。"
                    : "Enter a verified company domain (such as northstar.io) to discover its configured SAML or OIDC provider."}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] py-2.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              {isZh ? "通过企业身份源登录" : "Continue with Enterprise SSO"}
            </button>

            {ssoTriggered ? (
              <div
                role="status"
                className="flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-ok)]/50 bg-[var(--tpl-ok)]/10 px-3 py-2.5 text-xs text-[var(--tpl-ink)]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
                <span>{ssoTriggered}</span>
              </div>
            ) : null}
          </form>
        ) : null}

        {/* Mode 3: 6-Digit OTP Verification */}
        {mode === "otp" ? (
          <OtpVerifyPanel isZh={isZh} targetEmail={emailSentTo ?? "security@northstar.io"} />
        ) : null}
      </div>

      {/* Subtle Auth Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tpl-border)] pt-4 text-[11px] text-[var(--tpl-muted)]">
        <span>{isZh ? "受 TLS 1.3 与硬件绑定会话保护" : "Protected by hardware-bound sessions"}</span>
        <button
          type="button"
          onClick={() => setMode(mode === "sso" ? "passkey" : "sso")}
          className="cursor-pointer font-medium text-[var(--tpl-ink)] hover:underline"
        >
          {mode === "sso"
            ? isZh
              ? "改用通行密钥"
              : "Use Passkey instead"
            : isZh
              ? "使用企业 SSO"
              : "Use Enterprise SSO"}
        </button>
      </div>
    </div>
  );
}
