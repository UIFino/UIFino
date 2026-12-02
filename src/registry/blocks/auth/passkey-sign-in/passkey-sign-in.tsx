"use client";

import { type FormEvent, useId, useState } from "react";
import { ArrowLeft, CircleAlert, Fingerprint, MailCheck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type PasskeySignInStatus = "ready" | "verifying" | "no-passkey" | "error" | "sent";

export interface PasskeySignInLabels {
  readonly passkey: string;
  readonly verifying: string;
  readonly emptyDescription: string;
  readonly divider: string;
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly emailInvalid: string;
  readonly sendLink: string;
  readonly continueWithEmail: string;
  readonly errorTitle: string;
  readonly errorDescription: string;
  readonly retry: string;
  readonly sentTitle: string;
  readonly sentDescription: string;
  readonly changeEmail: string;
  readonly footer: string;
}

export interface PasskeySignInProps {
  readonly icon: LucideIcon;
  readonly brand: string;
  readonly title: string;
  readonly description: string;
  readonly labels: PasskeySignInLabels;
  readonly status?: PasskeySignInStatus;
  readonly defaultEmail?: string;
  readonly onPasskey?: () => void;
  readonly onEmailSubmit?: (email: string) => void;
  readonly onReset?: () => void;
  readonly className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PasskeySignIn({
  icon: Icon,
  brand,
  title,
  description,
  labels,
  status = "ready",
  defaultEmail = "",
  onPasskey,
  onEmailSubmit,
  onReset,
  className
}: PasskeySignInProps) {
  const emailId = useId();
  const [email, setEmail] = useState(defaultEmail);
  const [invalid, setInvalid] = useState(false);

  const verifying = status === "verifying";
  const hasPasskey = status !== "no-passkey";

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onEmailSubmit?.(value);
  };

  if (status === "sent") {
    return (
      <Card className={cn("@container w-full max-w-sm", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <MailCheck className="size-5 shrink-0" aria-hidden="true" />
            {labels.sentTitle}
          </CardTitle>
          <CardDescription>{labels.sentDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="truncate rounded-md border bg-muted/40 px-3 py-2 text-sm font-medium">{email}</p>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" size="sm" onClick={onReset}>
            <ArrowLeft />
            {labels.changeEmail}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className={cn("@container w-full max-w-sm", className)}>
      <CardHeader>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{brand}</span>
        </div>
        <CardTitle className="truncate text-xl">{title}</CardTitle>
        <CardDescription className="text-pretty">{hasPasskey ? description : labels.emptyDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup className="gap-5">
          {status === "error" && (
            <div role="alert" className="flex gap-3 text-sm">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-medium text-destructive">{labels.errorTitle}</p>
                <p className="text-pretty text-muted-foreground">{labels.errorDescription}</p>
              </div>
            </div>
          )}

          {hasPasskey && (
            <Button
              size="lg"
              className="w-full"
              disabled={verifying}
              aria-busy={verifying}
              onClick={onPasskey}
            >
              {verifying ? <Spinner /> : <Fingerprint />}
              <span className="truncate">
                {verifying ? labels.verifying : status === "error" ? labels.retry : labels.passkey}
              </span>
            </Button>
          )}

          {hasPasskey && (
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">{labels.divider}</FieldSeparator>
          )}

          <form onSubmit={submit} noValidate className="flex flex-col gap-3">
            <Field data-invalid={invalid || undefined}>
              <FieldLabel htmlFor={emailId}>{labels.emailLabel}</FieldLabel>
              <Input
                id={emailId}
                type="email"
                autoComplete="username webauthn"
                placeholder={labels.emailPlaceholder}
                value={email}
                aria-invalid={invalid}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (invalid) setInvalid(false);
                }}
              />
              {invalid && <FieldError>{labels.emailInvalid}</FieldError>}
            </Field>
            <Button
              type="submit"
              variant={hasPasskey ? "outline" : "default"}
              size="lg"
              className="w-full"
              disabled={verifying}
            >
              {hasPasskey ? labels.sendLink : labels.continueWithEmail}
            </Button>
          </form>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-balance text-center text-sm text-muted-foreground">{labels.footer}</p>
      </CardFooter>
    </Card>
  );
}
