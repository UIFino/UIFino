"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";

const DEMO_CODE = "482910";
const OTP_SLOTS = [0, 1, 2, 3, 4, 5] as const;

export function OtpVerifyPanel({
  isZh = false,
  targetEmail = "security@northstar.io"
}: {
  readonly isZh?: boolean;
  readonly targetEmail?: string;
}) {
  const [digits, setDigits] = useState<readonly string[]>(["4", "8", "2", "", "", ""]);
  const [status, setStatus] = useState<"idle" | "verified" | "error">("idle");
  const [cooldown, setCooldown] = useState(24);
  const [resentNotice, setResentNotice] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const updateCell = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      setDigits((prev) => prev.map((d, i) => (i === index ? "" : d)));
      setStatus("idle");
      return;
    }

    if (clean.length > 1) {
      const next = OTP_SLOTS.map((slotIdx) => clean[slotIdx] ?? "");
      setDigits(next);
      setStatus("idle");
      const focusIdx = Math.min(clean.length, OTP_SLOTS.length - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => prev.map((d, i) => (i === index ? clean : d)));
    setStatus("idle");
    if (index < OTP_SLOTS.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    const next = OTP_SLOTS.map((slotIdx) => pasted[slotIdx] ?? "");
    setDigits(next);
    setStatus("idle");
    const focusIdx = Math.min(pasted.length, OTP_SLOTS.length - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const codeValue = digits.join("");

  const handleVerify = (event: React.FormEvent) => {
    event.preventDefault();
    if (codeValue.length < 6) {
      setStatus("error");
      return;
    }
    setStatus(codeValue === DEMO_CODE ? "verified" : "error");
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setCooldown(30);
    setResentNotice(true);
    setStatus("idle");
    setTimeout(() => setResentNotice(false), 3000);
  };

  return (
    <form onSubmit={handleVerify} className="grid gap-4">
      <div className="grid gap-1">
        <div className="text-xs font-medium text-[var(--tpl-ink)]">
          {isZh ? "输入 6 位一次性安全验证码" : "Enter 6-digit verification code"}
        </div>
        <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
          {isZh
            ? `验证码已发送至 ${targetEmail}（演示校验码：${DEMO_CODE}）。支持直接粘贴 6 位数字。`
            : `Sent to ${targetEmail} (demo code: ${DEMO_CODE}). Paste all 6 digits directly.`}
        </p>
      </div>

      {/* 6 Tabular Monospace OTP Cells */}
      <div className="grid grid-cols-6 gap-2">
        {OTP_SLOTS.map((slotIdx) => (
          <input
            key={slotIdx}
            ref={(el) => {
              inputRefs.current[slotIdx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={slotIdx === 0 ? "one-time-code" : "off"}
            maxLength={6}
            value={digits[slotIdx] ?? ""}
            onChange={(e) => updateCell(slotIdx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(slotIdx, e)}
            onPaste={handlePaste}
            aria-label={isZh ? `第 ${slotIdx + 1} 位验证码` : `Digit ${slotIdx + 1}`}
            className={`h-11 w-full rounded-[var(--tpl-radius)] border bg-[var(--tpl-elevated)] text-center text-base font-semibold tabular-nums text-[var(--tpl-ink)] outline-none transition-colors ${
              status === "error"
                ? "border-[var(--tpl-danger)]"
                : status === "verified"
                  ? "border-[var(--tpl-ok)]"
                  : "border-[var(--tpl-border)] focus:border-[var(--tpl-accent)]"
            }`}
            style={{ fontFamily: "var(--tpl-font-mono)" }}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => {
            setDigits(DEMO_CODE.split(""));
            setStatus("idle");
          }}
          className="cursor-pointer rounded border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
        >
          {isZh ? `填入演示码 ${DEMO_CODE}` : `Fill demo ${DEMO_CODE}`}
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0}
          className="inline-flex cursor-pointer items-center gap-1 text-[11px] tabular-nums text-[var(--tpl-muted)] transition-colors hover:text-[var(--tpl-ink)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw className="h-3 w-3" />
          <span>
            {cooldown > 0
              ? isZh
                ? `${cooldown}s 后可重发`
                : `Resend in ${cooldown}s`
              : isZh
                ? "重新发送验证码"
                : "Resend code"}
          </span>
        </button>
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] py-2.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
      >
        {isZh ? "校验并进入工作区" : "Verify & sign in"}
      </button>

      {resentNotice ? (
        <div
          role="status"
          className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)] px-3 py-2 text-xs text-[var(--tpl-ink)]"
        >
          {isZh ? "已重新发送 6 位验证码，请查收邮箱。" : "A fresh 6-digit code has been sent."}
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-danger)]/50 bg-[var(--tpl-danger)]/10 px-3 py-2.5 text-xs text-[var(--tpl-danger)]"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {isZh
              ? `验证码不匹配或未填满 6 位，请核对后重试（演示码：${DEMO_CODE}）。`
              : `Invalid or incomplete code. Retry or use demo code ${DEMO_CODE}.`}
          </span>
        </div>
      ) : null}

      {status === "verified" ? (
        <div
          role="status"
          className="flex items-start gap-2 rounded-[var(--tpl-radius)] border border-[var(--tpl-ok)]/50 bg-[var(--tpl-ok)]/10 px-3 py-2.5 text-xs text-[var(--tpl-ink)]"
        >
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
          <span>
            {isZh
              ? "验证码校验通过，正在建立受硬件绑定的工作区会话。"
              : "Code verified. Establishing your authenticated workspace session."}
          </span>
        </div>
      ) : null}
    </form>
  );
}
