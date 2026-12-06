"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CircleAlert,
  KeyRound,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "@/components/ui/empty";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type OtpVerificationStatus = "ready" | "loading" | "empty" | "error" | "verified";

export interface OtpChallengeData {
  readonly brand: string;
  readonly channelBadge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly maskedTarget: string;
  readonly operationRef: string;
  readonly operationDetail: string;
  readonly defaultCode?: string;
  readonly initialCooldownSec?: number;
  readonly loadingStep?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface OtpVerificationCardLabels {
  readonly codeLabel: string;
  readonly verifyAction: string;
  readonly verifyingAction: string;
  readonly resendReady: string;
  readonly resendCountdownPrefix: string;
  readonly resendCountdownSuffix: string;
  readonly resentToast: string;
  readonly verifiedTitle: string;
  readonly verifiedDescription: string;
  readonly verifyAnother: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly emptyPrimaryAction: string;
  readonly clearAndRetry: string;
  readonly backupKeyHint: string;
}

export interface OtpVerificationCardProps {
  readonly challenge: OtpChallengeData;
  readonly labels: OtpVerificationCardLabels;
  readonly status?: OtpVerificationStatus;
  readonly onVerify?: (code: string) => void;
  readonly onResend?: () => void;
  readonly onEnrollFallback?: () => void;
}

const SLOTS_LEFT = [0, 1, 2] as const;
const SLOTS_RIGHT = [3, 4, 5] as const;

export function OtpVerificationCard({
  challenge,
  labels,
  status = "ready",
  onVerify,
  onResend,
  onEnrollFallback
}: OtpVerificationCardProps) {
  const otpInputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [localStatus, setLocalStatus] = useState<OtpVerificationStatus>(status);
  const [code, setCode] = useState(challenge.defaultCode ?? "");
  const [cooldown, setCooldown] = useState(challenge.initialCooldownSec ?? 38);
  const [resentNotice, setResentNotice] = useState(false);

  useEffect(() => {
    setLocalStatus(status);
  }, [status]);

  useEffect(() => {
    setCode(challenge.defaultCode ?? "");
    setCooldown(challenge.initialCooldownSec ?? 38);
    setResentNotice(false);
  }, [challenge.operationRef, challenge.defaultCode, challenge.initialCooldownSec]);

  useEffect(() => {
    if (localStatus !== "ready" || cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [localStatus, cooldown]);

  const focusFirstSlot = () => {
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  const isLoading = localStatus === "loading";
  const isError = localStatus === "error";
  const isVerified = localStatus === "verified";
  const cleanDigits = code.replace(/\D/g, "").slice(0, 6);
  const canSubmit = cleanDigits.length === 6 && !isLoading && !isError;

  const handleCodeChange = (nextValue: string) => {
    const digitsOnly = nextValue.replace(/\D/g, "").slice(0, 6);
    setCode(digitsOnly);
    setResentNotice(false);
    if (localStatus === "error") {
      setLocalStatus("ready");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    if (onVerify) {
      onVerify(cleanDigits);
      return;
    }
    setLocalStatus("verified");
  };

  const handleResendClick = () => {
    if (isLoading || cooldown > 0) return;
    if (onResend) {
      onResend();
      return;
    }
    setCode("");
    setCooldown(45);
    setResentNotice(true);
    if (localStatus === "error") setLocalStatus("ready");
    focusFirstSlot();
  };

  const handleClearError = () => {
    setCode("");
    setLocalStatus("ready");
    focusFirstSlot();
  };

  return (
    <section
      className={cn(
        "@container w-full max-w-md overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs"
      )}
    >
      <header className="space-y-2.5 border-b border-border px-5 py-5 @sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <ShieldCheck className="size-4 shrink-0 text-foreground" aria-hidden="true" />
            <span>{challenge.brand}</span>
          </div>
          <Badge variant="secondary" className="text-xs tabular-nums">
            {challenge.channelBadge}
          </Badge>
        </div>

        <div className="space-y-1 pt-0.5">
          <h2 className="font-heading text-xl font-medium text-balance text-foreground">
            {challenge.title}
          </h2>
          <p className="text-sm text-pretty text-muted-foreground">
            {challenge.subtitle}{" "}
            <span className="break-all font-mono text-xs font-medium text-foreground">
              {challenge.maskedTarget}
            </span>
          </p>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border bg-muted/30 px-5 py-2.5 text-xs @sm:px-6">
        <span className="font-medium tabular-nums text-foreground">{challenge.operationRef}</span>
        <span className="text-muted-foreground">{challenge.operationDetail}</span>
      </div>

      {isError && challenge.errorTitle ? (
        <div
          role="alert"
          className="border-b border-border bg-destructive/5 px-5 py-3.5 @sm:px-6"
        >
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-balance text-foreground">
                  {challenge.errorTitle}
                </p>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {challenge.errorDetail}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 bg-card text-xs"
                onClick={handleClearError}
              >
                {labels.clearAndRetry}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {resentNotice && localStatus !== "empty" ? (
        <div className="flex items-center gap-2 border-b border-border bg-chart-2/10 px-5 py-2.5 text-xs font-medium text-foreground @sm:px-6">
          <Check className="size-3.5 shrink-0 text-chart-2" aria-hidden="true" />
          <span>{labels.resentToast}</span>
        </div>
      ) : null}

      {isLoading && challenge.loadingStep ? (
        <div className="border-b border-border bg-muted/25 px-5 py-2.5 text-xs text-pretty text-muted-foreground @sm:px-6">
          {challenge.loadingStep}
        </div>
      ) : null}

      {localStatus === "empty" ? (
        <div className="px-5 py-3 @sm:px-6">
          <Empty className="rounded-none border-0 py-8">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Smartphone className="size-4" aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">
                {labels.emptyDescription}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  if (onEnrollFallback) {
                    onEnrollFallback();
                    return;
                  }
                  setCode("");
                  setCooldown(45);
                  setResentNotice(true);
                  setLocalStatus("ready");
                  focusFirstSlot();
                }}
              >
                <KeyRound className="size-4" aria-hidden="true" />
                <span>{labels.emptyPrimaryAction}</span>
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      ) : isVerified ? (
        <div className="space-y-4 px-5 py-6 @sm:px-6">
          <div className="flex items-start gap-3">
            <Check className="mt-0.5 size-4 shrink-0 text-chart-2" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">{labels.verifiedTitle}</p>
              <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                {labels.verifiedDescription}
              </p>
              <div className="pt-1 text-xs tabular-nums text-foreground">
                {challenge.operationRef}
                {cleanDigits ? <span className="font-mono">{` · ${cleanDigits}`}</span> : null}
              </div>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => {
              setLocalStatus("ready");
              setCode("");
              focusFirstSlot();
            }}
          >
            {labels.verifyAnother}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 px-5 py-5 @sm:px-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={otpInputId} className="text-xs font-medium text-foreground">
                {labels.codeLabel}
              </Label>
              <span className="text-xs tabular-nums text-muted-foreground">
                {cleanDigits.length}/6
              </span>
            </div>

            <div className="flex justify-center py-1">
              {isLoading && cleanDigits.length === 0 ? (
                <div className="flex items-center gap-2" aria-hidden="true">
                  <div className="flex items-center">
                    {SLOTS_LEFT.map((idx) => (
                      <Skeleton
                        key={idx}
                        className="size-10 rounded-none border-y border-r border-input first:rounded-l-md first:border-l last:rounded-r-md @sm:size-11"
                      />
                    ))}
                  </div>
                  <InputOTPSeparator className="text-muted-foreground" />
                  <div className="flex items-center">
                    {SLOTS_RIGHT.map((idx) => (
                      <Skeleton
                        key={idx}
                        className="size-10 rounded-none border-y border-r border-input first:rounded-l-md first:border-l last:rounded-r-md @sm:size-11"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <InputOTP
                  ref={inputRef}
                  id={otpInputId}
                  maxLength={6}
                  inputMode="numeric"
                  readOnly={isLoading}
                  value={cleanDigits}
                  pasteTransformer={(pasted) => pasted.replace(/\D/g, "").slice(0, 6)}
                  onChange={handleCodeChange}
                  containerClassName={cn(isLoading && "pointer-events-none")}
                >
                  <InputOTPGroup>
                    {SLOTS_LEFT.map((idx) => (
                      <InputOTPSlot
                        key={idx}
                        index={idx}
                        aria-invalid={isError || undefined}
                        className={cn(
                          "size-10 font-mono text-base font-medium tabular-nums @sm:size-11",
                          isLoading && "bg-muted/40"
                        )}
                      />
                    ))}
                  </InputOTPGroup>
                  <InputOTPSeparator className="text-muted-foreground" />
                  <InputOTPGroup>
                    {SLOTS_RIGHT.map((idx) => (
                      <InputOTPSlot
                        key={idx}
                        index={idx}
                        aria-invalid={isError || undefined}
                        className={cn(
                          "size-10 font-mono text-base font-medium tabular-nums @sm:size-11",
                          isLoading && "bg-muted/40"
                        )}
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={!canSubmit}
              aria-busy={isLoading}
            >
              {isLoading ? <Spinner /> : null}
              <span>{isLoading ? labels.verifyingAction : labels.verifyAction}</span>
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{labels.backupKeyHint}</span>
              <button
                type="button"
                disabled={isLoading || cooldown > 0}
                onClick={handleResendClick}
                className={cn(
                  "-mr-1.5 rounded-md px-1.5 py-0.5 font-medium tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  cooldown > 0 || isLoading
                    ? "cursor-not-allowed text-muted-foreground"
                    : "text-foreground underline underline-offset-4 hover:text-primary"
                )}
              >
                {cooldown > 0
                  ? `${labels.resendCountdownPrefix}${cooldown}${labels.resendCountdownSuffix}`
                  : labels.resendReady}
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
