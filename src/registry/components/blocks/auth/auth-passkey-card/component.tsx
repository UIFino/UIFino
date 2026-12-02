"use client";

import { type FormEvent, useId, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Fingerprint, Loader2, Mail } from "lucide-react";

export type AuthProviderId = "github" | "google";

export interface AuthPasskeyCardProps {
  readonly brandName: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly passkeyLabel?: string;
  readonly dividerLabel?: string;
  readonly emailLabel?: string;
  readonly emailPlaceholder?: string;
  readonly submitLabel?: string;
  readonly providers?: readonly AuthProviderId[];
  readonly status?: "idle" | "loading" | "error" | "sent";
  readonly errorMessage?: string;
  readonly initialEmail?: string;
  readonly sentTitle?: string;
  readonly sentSubtitle?: string;
  readonly changeEmailLabel?: string;
  readonly footerNote?: string;
  readonly dark?: boolean;
  readonly compact?: boolean;
  readonly onPasskeyLogin?: () => void;
  readonly onProviderLogin?: (provider: AuthProviderId) => void;
  readonly onEmailSubmit?: (email: string) => void;
  readonly onResetStatus?: () => void;
  readonly className?: string;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.805 12.23c0-.68-.06-1.36-.19-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.045-4.4 3.045-7.46Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.62-2.09.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.26 13.73a6.01 6.01 0 0 1 0-3.46V7.63H2.85a10 10 0 0 0 0 8.74l3.41-2.64Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2a10 10 0 0 0-9.15 5.63l3.41 2.64c.81-2.42 3.07-4.22 5.74-4.22Z"
      />
    </svg>
  );
}

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" />
      <rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor" opacity="0.35" />
      <rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor" opacity="0.35" />
      <rect x="13" y="13" width="8" height="8" rx="4" fill="currentColor" />
    </svg>
  );
}

export function AuthPasskeyCard({
  brandName,
  title,
  subtitle,
  passkeyLabel = "Continue with Passkey",
  dividerLabel = "or continue with email",
  emailLabel = "Work email",
  emailPlaceholder = "name@company.com",
  submitLabel = "Send sign-in link",
  providers = ["github", "google"],
  status = "idle",
  errorMessage,
  initialEmail = "",
  sentTitle = "Check your inbox",
  sentSubtitle = "We sent a one-time sign-in link to your email address.",
  changeEmailLabel = "Use a different email",
  footerNote,
  dark = true,
  compact = false,
  onPasskeyLogin,
  onProviderLogin,
  onEmailSubmit,
  onResetStatus,
  className = ""
}: AuthPasskeyCardProps) {
  const emailInputId = useId();
  const [email, setEmail] = useState(initialEmail);
  const [localError, setLocalError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const isLoading = status === "loading";
  const isSent = status === "sent";
  const activeError = localError ?? (status === "error" ? errorMessage : null);

  const subtleBorder = "color-mix(in srgb, var(--ui-ink, #F4F4F5) 11%, transparent)";
  const hoverSurface = "color-mix(in srgb, var(--ui-ink, #F4F4F5) 5%, transparent)";
  const cardShadow = dark
    ? "0 24px 60px -24px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.07)"
    : "0 1px 2px rgba(0, 0, 0, 0.04), 0 16px 36px -14px rgba(0, 0, 0, 0.08)";
  const ctrlShadow = dark
    ? "0 1px 2px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
    : "0 1px 2px rgba(0, 0, 0, 0.05)";
  const primaryBtnShadow = dark
    ? "0 1px 2px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25)"
    : "0 1px 2px rgba(0, 0, 0, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.14)";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) {
      setLocalError(errorMessage ?? "Please enter a valid work email address.");
      return;
    }
    setLocalError(null);
    onEmailSubmit?.(cleaned);
  };

  return (
    <section
      className={`@container relative flex w-full min-w-0 items-center justify-center overflow-hidden bg-[var(--ui-canvas,#09090B)] text-[var(--ui-ink,#FAFAFA)] antialiased ${className}`}
      style={{
        padding: compact ? "16px" : "clamp(28px, 6vw, 56px) 20px",
        backgroundImage: dark
          ? "radial-gradient(640px 260px at 50% 0%, color-mix(in srgb, var(--ui-ink, #FAFAFA) 6%, transparent), transparent 70%)"
          : "radial-gradient(640px 260px at 50% 0%, color-mix(in srgb, var(--ui-ink, #09090B) 3%, transparent), transparent 70%)"
      }}
    >
      <div
        className="w-full max-w-[396px] overflow-hidden bg-[var(--ui-surface,#111113)]"
        style={{
          borderRadius: "calc(var(--ui-radius-card, 10px) + 4px)",
          border: `1px solid ${subtleBorder}`,
          boxShadow: cardShadow
        }}
      >
        <div style={{ padding: compact ? "16px" : "28px 28px 24px" }}>
          {/* Brand Emblem & Heading */}
          <div className={compact ? "flex items-center gap-2.5" : "flex flex-col items-center text-center"}>
            <div
              className={`flex shrink-0 items-center justify-center bg-[var(--ui-canvas,#09090B)] text-[var(--ui-ink,#FAFAFA)] ${
                compact ? "h-8 w-8" : "h-10 w-10"
              }`}
              style={{
                borderRadius: "var(--ui-radius-ctrl, 8px)",
                border: `1px solid ${subtleBorder}`,
                boxShadow: ctrlShadow
              }}
              aria-label={brandName}
            >
              <BrandMark />
            </div>

            <div className={compact ? "min-w-0" : "mt-4"}>
              <h2
                className={`font-semibold tracking-[-0.025em] text-[var(--ui-ink,#FAFAFA)] ${
                  compact ? "truncate text-[14.5px] leading-snug" : "text-[20px] leading-[1.25]"
                }`}
                style={{ fontFamily: "var(--ui-font-display, inherit)" }}
              >
                {isSent ? sentTitle : title}
              </h2>
              {subtitle && !compact ? (
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[var(--ui-muted,#A1A1AA)]">
                  {isSent ? sentSubtitle : subtitle}
                </p>
              ) : null}
            </div>
          </div>

          {isSent ? (
            <div className="mt-6 flex flex-col items-center text-center">
              <div
                className="flex w-full items-center gap-2.5 px-3.5 py-3 text-left text-[13px]"
                style={{
                  borderRadius: "var(--ui-radius-ctrl, 8px)",
                  backgroundColor: hoverSurface,
                  border: `1px solid ${subtleBorder}`
                }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span className="min-w-0 truncate font-medium text-[var(--ui-ink,#FAFAFA)]">
                  {email || initialEmail || "alex@acme.dev"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLocalError(null);
                  onResetStatus?.();
                }}
                className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 text-[13px] font-medium text-[var(--ui-muted,#A1A1AA)] transition-colors hover:text-[var(--ui-ink,#FAFAFA)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)]"
                style={{ borderRadius: "var(--ui-radius-ctrl, 8px)" }}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{changeEmailLabel}</span>
              </button>
            </div>
          ) : (
            <div className={compact ? "mt-3.5 space-y-2.5" : "mt-6 space-y-4"}>
              {/* High-Contrast Neutral Primary Action: Passkey */}
              <button
                type="button"
                disabled={isLoading}
                onClick={onPasskeyLogin}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--ui-ink,#FAFAFA)] px-4 font-medium text-[var(--ui-canvas,#09090B)] transition-all hover:opacity-92 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)] disabled:cursor-not-allowed disabled:opacity-60 ${
                  compact ? "h-8 text-[12px]" : "h-10 text-[13.5px]"
                }`}
                style={{
                  borderRadius: "var(--ui-radius-ctrl, 8px)",
                  boxShadow: primaryBtnShadow
                }}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Fingerprint className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{passkeyLabel}</span>
              </button>

              {/* OAuth Provider Pair */}
              {providers.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {providers.map((provider) => {
                    const label = provider === "github" ? "GitHub" : "Google";
                    return (
                      <button
                        key={provider}
                        type="button"
                        disabled={isLoading}
                        onClick={() => onProviderLogin?.(provider)}
                        className={`inline-flex cursor-pointer items-center justify-center gap-2 bg-[var(--ui-canvas,#09090B)] px-3 font-medium text-[var(--ui-ink,#FAFAFA)] transition-colors hover:bg-[var(--ui-elevated,#18181B)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)] disabled:cursor-not-allowed disabled:opacity-55 ${
                          compact ? "h-8 text-[11.5px]" : "h-9.5 text-[13px]"
                        }`}
                        style={{
                          borderRadius: "var(--ui-radius-ctrl, 8px)",
                          border: `1px solid ${subtleBorder}`,
                          boxShadow: ctrlShadow
                        }}
                      >
                        {provider === "github" ? <GitHubIcon /> : <GoogleIcon />}
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Quiet Divider */}
              {!compact ? (
                <div className="relative flex items-center py-1">
                  <div className="flex-1" style={{ borderTop: `1px solid ${subtleBorder}` }} />
                  <span className="px-3 text-[12px] text-[var(--ui-muted,#A1A1AA)]">
                    {dividerLabel}
                  </span>
                  <div className="flex-1" style={{ borderTop: `1px solid ${subtleBorder}` }} />
                </div>
              ) : null}

              {/* Work Email Magic Link Form */}
              <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-2" : "space-y-3"}>
                <div>
                  {!compact ? (
                    <label
                      htmlFor={emailInputId}
                      className="mb-1.5 block text-[13px] font-medium text-[var(--ui-ink,#FAFAFA)]"
                    >
                      {emailLabel}
                    </label>
                  ) : null}
                  <div
                    className={`flex items-center gap-2 bg-[var(--ui-canvas,#09090B)] px-3 transition-shadow ${
                      compact ? "h-8" : "h-10"
                    }`}
                    style={{
                      borderRadius: "var(--ui-radius-ctrl, 8px)",
                      border: `1px solid ${
                        activeError
                          ? "rgba(239, 68, 68, 0.7)"
                          : focused
                            ? "color-mix(in srgb, var(--ui-ink, #FAFAFA) 35%, transparent)"
                            : subtleBorder
                      }`,
                      boxShadow: activeError
                        ? "0 0 0 3px rgba(239, 68, 68, 0.14)"
                        : focused
                          ? "0 0 0 3px color-mix(in srgb, var(--ui-ink, #FAFAFA) 10%, transparent)"
                          : ctrlShadow
                    }}
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ui-muted,#A1A1AA)]"
                      aria-hidden="true"
                    />
                    <input
                      id={emailInputId}
                      type="email"
                      autoComplete="email"
                      value={email}
                      disabled={isLoading}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (localError) setLocalError(null);
                      }}
                      placeholder={emailPlaceholder}
                      aria-invalid={Boolean(activeError)}
                      className={`min-w-0 flex-1 bg-transparent text-[var(--ui-ink,#FAFAFA)] placeholder:text-[var(--ui-muted,#A1A1AA)]/70 focus:outline-none disabled:opacity-55 ${
                        compact ? "text-[11.5px]" : "text-[13.5px]"
                      }`}
                    />
                  </div>

                  {activeError && !compact ? (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#EF4444]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{activeError}</span>
                    </p>
                  ) : null}
                </div>

                {!compact ? (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 px-4 text-[13.5px] font-medium text-[var(--ui-ink,#FAFAFA)] transition-colors hover:bg-[var(--ui-elevated,#18181B)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ink,#FAFAFA)] disabled:cursor-not-allowed disabled:opacity-55"
                    style={{
                      borderRadius: "var(--ui-radius-ctrl, 8px)",
                      backgroundColor: hoverSurface,
                      border: `1px solid ${subtleBorder}`,
                      boxShadow: ctrlShadow
                    }}
                  >
                    <span>{submitLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </button>
                ) : null}
              </form>
            </div>
          )}
        </div>

        {/* Subtle Clerk-inspired Footer Strip */}
        {footerNote && !compact ? (
          <div
            className="px-7 py-3.5 text-center text-[12px] text-[var(--ui-muted,#A1A1AA)]"
            style={{
              backgroundColor: hoverSurface,
              borderTop: `1px solid ${subtleBorder}`
            }}
          >
            {footerNote}
          </div>
        ) : null}
      </div>
    </section>
  );
}
