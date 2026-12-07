"use client";

import { type FormEvent, useEffect, useId, useMemo, useState } from "react";
import { ArrowLeft, Check, CircleAlert, Compass, KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type SsoSplitSignInStatus = "ready" | "loading" | "empty" | "error";

export interface SsoProviderItem {
  readonly id: string;
  readonly name: string;
  readonly domain: string;
  readonly sampleEmail: string;
}

export interface SsoSplitSignInLabels {
  readonly brand: string;
  readonly title: string;
  readonly description: string;
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly emailInvalid: string;
  readonly continueSso: string;
  readonly continueEmail: string;
  readonly signingIn: string;
  readonly divider: string;
  readonly passkeyAction: string;
  readonly errorText: string;
  readonly retry: string;
  readonly providersHeading: string;
  readonly emptyProviders: string;
  readonly footerNote: string;
  readonly ssoRedirectText: string;
  readonly emailSentText: string;
  readonly changeEmail: string;
}

export interface SsoSplitSignInProps {
  readonly providers: readonly SsoProviderItem[];
  readonly labels: SsoSplitSignInLabels;
  readonly status?: SsoSplitSignInStatus;
  readonly defaultEmail?: string;
  readonly onSubmit?: (payload: { readonly email: string; readonly provider?: SsoProviderItem; readonly method: "sso" | "email" | "passkey" }) => void;
  readonly className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@([^\s@]+\.[^\s@]+)$/;

export function SsoSplitSignIn({ providers, labels, status = "ready", defaultEmail = "", onSubmit, className }: SsoSplitSignInProps) {
  const emailId = useId();
  const [localStatus, setLocalStatus] = useState<SsoSplitSignInStatus>(status);
  const [email, setEmail] = useState(defaultEmail);
  const [invalid, setInvalid] = useState(false);
  const [doneMethod, setDoneMethod] = useState<"sso" | "email" | null>(null);

  useEffect(() => {
    setLocalStatus(status);
    setEmail(defaultEmail);
    setInvalid(false);
    setDoneMethod(null);
  }, [status, defaultEmail]);

  const matchedProvider = useMemo(() => {
    const trimmed = email.trim().toLowerCase();
    const at = trimmed.lastIndexOf("@");
    if (at === -1 || at === trimmed.length - 1) return undefined;
    const domain = trimmed.slice(at + 1);
    return providers.find((item) => item.domain.toLowerCase() === domain);
  }, [email, providers]);

  const isLoading = localStatus === "loading";
  const isError = localStatus === "error";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) return setInvalid(true);
    setInvalid(false);
    const method = matchedProvider ? "sso" : "email";
    if (onSubmit) return onSubmit({ email: trimmed, provider: matchedProvider, method });
    if (isError) setLocalStatus("ready");
    setDoneMethod(method);
  };

  const handlePickProvider = (item: SsoProviderItem) => {
    if (isLoading) return;
    setEmail(item.sampleEmail);
    setInvalid(false);
    setDoneMethod(null);
    if (localStatus === "error" || localStatus === "empty") setLocalStatus("ready");
  };

  return (
    <section className={cn("@container w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs", className)}>
      <div className="grid grid-cols-1 @2xl:grid-cols-2">
        <div className="flex flex-col justify-center p-6 @md:p-8">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Compass className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{labels.brand}</span>
          </div>

          <div className="mt-4 space-y-1">
            <h2 className="font-heading text-xl font-semibold text-foreground">{labels.title}</h2>
            <p className="text-sm text-pretty text-muted-foreground">{labels.description}</p>
          </div>

          {isError && (
            <div role="alert" className="mt-4 flex items-center justify-between gap-2 rounded-md bg-destructive/10 px-3 py-2 text-xs">
              <span className="flex min-w-0 items-center gap-1.5 font-medium text-destructive">
                <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{labels.errorText}</span>
              </span>
              <button
                type="button"
                onClick={() => setLocalStatus("ready")}
                className="shrink-0 font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {labels.retry}
              </button>
            </div>
          )}

          {doneMethod ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-chart-2" aria-hidden="true" />
                <div className="min-w-0 space-y-1">
                  <p className="font-medium text-foreground">{doneMethod === "sso" ? labels.ssoRedirectText : labels.emailSentText}</p>
                  <p className="truncate font-mono text-xs text-muted-foreground">{email.trim()}</p>
                </div>
              </div>
              <Button type="button" variant="ghost" size="sm" className="-ml-2.5" onClick={() => setDoneMethod(null)}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>{labels.changeEmail}</span>
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <FieldGroup className="gap-4">
                <Field data-invalid={invalid || undefined}>
                  <FieldLabel htmlFor={emailId}>{labels.emailLabel}</FieldLabel>
                  <Input
                    id={emailId}
                    type="email"
                    autoComplete="username"
                    value={email}
                    disabled={isLoading}
                    aria-invalid={invalid}
                    placeholder={labels.emailPlaceholder}
                    onChange={(e) => { setEmail(e.target.value); if (invalid) setInvalid(false); if (isError) setLocalStatus("ready"); }}
                  />
                  {invalid && <FieldError>{labels.emailInvalid}</FieldError>}
                  {!invalid && matchedProvider && (
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <ShieldCheck className="size-3.5 shrink-0 text-chart-2" aria-hidden="true" />
                      <span className="truncate">{matchedProvider.name} · {matchedProvider.domain}</span>
                    </p>
                  )}
                </Field>

                <Button type="submit" size="lg" className="w-full" disabled={isLoading} aria-busy={isLoading}>
                  {isLoading && <Spinner />}
                  <span className="truncate">{isLoading ? labels.signingIn : matchedProvider ? labels.continueSso : labels.continueEmail}</span>
                </Button>

                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">{labels.divider}</FieldSeparator>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                  onClick={() => onSubmit?.({ email: email.trim(), provider: matchedProvider, method: "passkey" })}
                >
                  <KeyRound className="size-4" aria-hidden="true" />
                  <span className="truncate">{labels.passkeyAction}</span>
                </Button>
              </FieldGroup>
            </form>
          )}
        </div>

        <aside className="flex flex-col justify-between border-t border-border bg-muted/35 p-6 @md:p-8 @2xl:border-t-0 @2xl:border-l">
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground">{labels.providersHeading}</p>
            {isLoading ? (
              <div className="divide-y divide-border border-y border-border">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 py-3">
                    <Skeleton className="h-4 w-28 rounded-md" />
                    <Skeleton className="h-4 w-24 rounded-md" />
                  </div>
                ))}
              </div>
            ) : providers.length === 0 ? (
              <p className="border-y border-border py-6 text-xs text-muted-foreground">{labels.emptyProviders}</p>
            ) : (
              <div className="divide-y divide-border border-y border-border">
                {providers.map((item) => {
                  const active = matchedProvider?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handlePickProvider(item)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left text-sm transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium text-foreground">
                        <span className={cn("size-1.5 shrink-0 rounded-full", active ? "bg-chart-2" : "bg-muted-foreground/40")} aria-hidden="true" />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className={cn("shrink-0 font-mono text-xs", active ? "font-medium text-foreground" : "text-muted-foreground")}>@{item.domain}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <p className="pt-6 text-xs text-muted-foreground">{labels.footerNote}</p>
        </aside>
      </div>
    </section>
  );
}
