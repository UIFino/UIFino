"use client";

import { Fragment, type FormEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, MailCheck, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type OtpVerificationStatus = "ready" | "loading" | "empty" | "error" | "verified";

export interface OtpVerificationCardLabels {
  readonly brand: string;
  readonly title: string;
  readonly descriptionPrefix: string;
  readonly descriptionSuffix: string;
  readonly emptyDescription: string;
  readonly sendCode: string;
  readonly codeAriaLabel: string;
  readonly verify: string;
  readonly verifying: string;
  readonly errorText: string;
  readonly didntReceive: string;
  readonly resend: string;
  readonly resendInPrefix: string;
  readonly resendInSuffix: string;
  readonly verifiedTitle: string;
  readonly verifiedDescription: string;
  readonly backAction: string;
}

export interface OtpVerificationCardProps {
  readonly email: string;
  readonly labels: OtpVerificationCardLabels;
  readonly status?: OtpVerificationStatus;
  readonly defaultCode?: string;
  readonly onVerify?: (code: string) => void;
  readonly className?: string;
}

const SLOT_GROUPS = [[0, 1, 2], [3, 4, 5]] as const;

export function OtpVerificationCard({ email, labels, status = "ready", defaultCode = "", onVerify, className }: OtpVerificationCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localStatus, setLocalStatus] = useState<OtpVerificationStatus>(status);
  const [code, setCode] = useState(defaultCode);
  const [cooldown, setCooldown] = useState(status === "error" ? 0 : 30);

  useEffect(() => {
    setLocalStatus(status);
    setCode(defaultCode);
    setCooldown(status === "error" ? 0 : 30);
  }, [status, defaultCode]);

  useEffect(() => {
    if (localStatus !== "ready" || cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, [localStatus, cooldown]);

  const focusInput = () => {
    if (typeof window !== "undefined") window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const digits = code.replace(/\D/g, "").slice(0, 6);
  const isLoading = localStatus === "loading";
  const isError = localStatus === "error";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (digits.length < 6 || isLoading || isError) return;
    if (onVerify) return onVerify(digits);
    setLocalStatus("verified");
  };

  const handleResend = () => {
    if (isLoading || cooldown > 0) return;
    setCode("");
    setCooldown(30);
    if (isError) setLocalStatus("ready");
    focusInput();
  };

  if (localStatus === "verified") {
    return (
      <Card className={cn("@container w-full max-w-sm", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <MailCheck className="size-5 shrink-0" aria-hidden="true" />
            {labels.verifiedTitle}
          </CardTitle>
          <CardDescription>{labels.verifiedDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="truncate rounded-md bg-muted/50 px-3 py-2 font-mono text-xs text-muted-foreground">{email}</p>
        </CardContent>
        <CardFooter>
          <Button type="button" variant="ghost" size="sm" onClick={() => { setCode(""); setLocalStatus("ready"); focusInput(); }}>
            <ArrowLeft aria-hidden="true" />
            {labels.backAction}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className={cn("@container w-full max-w-sm", className)}>
      <CardHeader>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Waves className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{labels.brand}</span>
        </div>
        <CardTitle className="truncate text-xl">{labels.title}</CardTitle>
        <CardDescription className="text-pretty">
          {localStatus === "empty" ? labels.emptyDescription : <>{labels.descriptionPrefix}<span className="font-medium text-foreground">{email}</span>{labels.descriptionSuffix}</>}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {localStatus === "empty" ? (
          <Button type="button" size="lg" className="w-full" onClick={() => { setCode(""); setCooldown(30); setLocalStatus("ready"); focusInput(); }}>{labels.sendCode}</Button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex justify-center">
              {isLoading && digits.length === 0 ? (
                <div className="flex items-center gap-2" aria-hidden="true">
                  {SLOT_GROUPS.map((group, gi) => (
                    <Fragment key={gi}>
                      {gi === 1 && <InputOTPSeparator className="text-muted-foreground" />}
                      <div className="flex items-center">
                        {group.map((idx) => <Skeleton key={idx} className="size-10 rounded-none border-y border-r border-input first:rounded-l-md first:border-l last:rounded-r-md" />)}
                      </div>
                    </Fragment>
                  ))}
                </div>
              ) : (
                <InputOTP
                  ref={inputRef}
                  maxLength={6}
                  inputMode="numeric"
                  aria-label={labels.codeAriaLabel}
                  readOnly={isLoading}
                  value={digits}
                  pasteTransformer={(pasted) => pasted.replace(/\D/g, "").slice(0, 6)}
                  onChange={(val) => { setCode(val.replace(/\D/g, "").slice(0, 6)); if (isError) setLocalStatus("ready"); }}
                  containerClassName={cn(isLoading && "pointer-events-none opacity-60")}
                >
                  {SLOT_GROUPS.map((group, gi) => (
                    <Fragment key={gi}>
                      {gi === 1 && <InputOTPSeparator className="text-muted-foreground" />}
                      <InputOTPGroup>
                        {group.map((idx) => <InputOTPSlot key={idx} index={idx} aria-invalid={isError || undefined} className="size-10 font-mono text-base font-medium tabular-nums" />)}
                      </InputOTPGroup>
                    </Fragment>
                  ))}
                </InputOTP>
              )}
            </div>

            {isError && <p role="alert" className="text-center text-xs text-destructive">{labels.errorText}</p>}

            <Button type="submit" size="lg" className="w-full" disabled={digits.length < 6 || isLoading || isError} aria-busy={isLoading}>
              {isLoading && <Spinner />}
              <span>{isLoading ? labels.verifying : labels.verify}</span>
            </Button>
          </form>
        )}
      </CardContent>

      {localStatus !== "empty" && (
        <CardFooter className="justify-center">
          <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <span>{labels.didntReceive}</span>
            <button
              type="button"
              disabled={isLoading || cooldown > 0}
              onClick={handleResend}
              className={cn("rounded-md font-medium tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", cooldown > 0 || isLoading ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer text-foreground underline underline-offset-4 hover:text-primary")}
            >
              {cooldown > 0 ? `${labels.resendInPrefix}${cooldown}${labels.resendInSuffix}` : labels.resend}
            </button>
          </p>
        </CardFooter>
      )}
    </Card>
  );
}
