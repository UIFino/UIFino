"use client";

import { type FormEvent, useEffect, useId, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CircleAlert,
  KeyRound,
  Lock,
  Mail,
  RotateCw,
  ShieldAlert,
  ShieldCheck
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export interface SsoTenantConnection {
  readonly id: string;
  readonly domain: string;
  readonly organization: string;
  readonly provider: string;
  readonly protocol: string;
  readonly region: string;
  readonly sampleEmail: string;
}

export interface SsoSplitGatewayData {
  readonly brand: string;
  readonly environmentBadge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly defaultEmail: string;
  readonly directoryTitle: string;
  readonly directorySubtitle: string;
  readonly policyItems: readonly string[];
  readonly tenants: readonly SsoTenantConnection[];
  readonly loadingStep?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface SsoSplitSignInLabels {
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly emailInvalid: string;
  readonly matchedIdpPrefix: string;
  readonly degradedIdpPrefix: string;
  readonly continueSso: string;
  readonly negotiatingSso: string;
  readonly unboundTitle: string;
  readonly unboundDescription: string;
  readonly divider: string;
  readonly sendMagicLink: string;
  readonly magicSentTitle: string;
  readonly magicSentHint: string;
  readonly ssoDispatchedTitle: string;
  readonly ssoDispatchedHint: string;
  readonly switchAccount: string;
  readonly retryHandshake: string;
  readonly directoryAction: string;
  readonly activeDomainBadge: string;
  readonly complianceHeading: string;
}

export interface SsoSplitSignInProps {
  readonly gateway: SsoSplitGatewayData;
  readonly labels: SsoSplitSignInLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onSsoSubmit?: (payload: {
    readonly email: string;
    readonly tenant: SsoTenantConnection;
  }) => void;
  readonly onFallbackMagicLink?: (email: string) => void;
  readonly onRetry?: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@([^\s@]+\.[^\s@]+)$/;

export function SsoSplitSignIn({
  gateway,
  labels,
  status = "ready",
  onSsoSubmit,
  onFallbackMagicLink,
  onRetry
}: SsoSplitSignInProps) {
  const baseId = useId();
  const emailInputId = `${baseId}-email`;
  const emailErrorId = `${baseId}-email-error`;

  const [email, setEmail] = useState(gateway.defaultEmail);
  const [invalidEmail, setInvalidEmail] = useState(false);
  const [clearedErrorByEdit, setClearedErrorByEdit] = useState(false);
  const [clearedEmptyByEdit, setClearedEmptyByEdit] = useState(false);
  const [outcome, setOutcome] = useState<"none" | "sso-redirect" | "magic-sent">("none");

  useEffect(() => {
    setEmail(gateway.defaultEmail);
    setInvalidEmail(false);
    setClearedErrorByEdit(false);
    setClearedEmptyByEdit(false);
    setOutcome("none");
  }, [status, gateway.defaultEmail]);

  const parsedDomain = useMemo(() => {
    const trimmed = email.trim().toLowerCase();
    const atIndex = trimmed.lastIndexOf("@");
    if (atIndex === -1 || atIndex === trimmed.length - 1) return "";
    return trimmed.slice(atIndex + 1);
  }, [email]);

  const matchedTenant = useMemo(() => {
    if (!parsedDomain) return undefined;
    return gateway.tenants.find((t) => t.domain.toLowerCase() === parsedDomain);
  }, [gateway.tenants, parsedDomain]);

  const isLoading = status === "loading";
  const isError = status === "error" && !clearedErrorByEdit && outcome === "none";
  const isUnbound =
    !isLoading &&
    outcome === "none" &&
    ((status === "empty" && !clearedEmptyByEdit) || (Boolean(parsedDomain) && !matchedTenant));

  const validateCurrentEmail = () => {
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setInvalidEmail(true);
      return null;
    }
    setInvalidEmail(false);
    return trimmed;
  };

  const handlePrimarySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading || isError) return;
    const valid = validateCurrentEmail();
    if (!valid) return;
    if (matchedTenant) {
      if (onSsoSubmit) {
        onSsoSubmit({ email: valid, tenant: matchedTenant });
      } else {
        setOutcome("sso-redirect");
      }
      return;
    }
    if (onFallbackMagicLink) {
      onFallbackMagicLink(valid);
    } else {
      setOutcome("magic-sent");
    }
  };

  const handleMagicFallback = () => {
    if (isLoading) return;
    const valid = validateCurrentEmail();
    if (!valid) return;
    if (onFallbackMagicLink) {
      onFallbackMagicLink(valid);
    } else {
      setOutcome("magic-sent");
    }
  };

  const selectTenantSample = (tenant: SsoTenantConnection) => {
    if (isLoading) return;
    setEmail(tenant.sampleEmail);
    setInvalidEmail(false);
    setOutcome("none");
    setClearedEmptyByEdit(true);
    const defaultDomain = gateway.defaultEmail.split("@")[1]?.toLowerCase();
    setClearedErrorByEdit(tenant.domain.toLowerCase() !== defaultDomain);
  };

  return (
    <section
      className={cn(
        "@container w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs"
      )}
    >
      <div className="grid grid-cols-1 @3xl:grid-cols-12">
        <div className="flex flex-col @3xl:col-span-7">
          <header className="space-y-2.5 border-b border-border px-5 py-5 @md:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Building2 className="size-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>{gateway.brand}</span>
              </div>
              <Badge variant="secondary" className="text-xs tabular-nums">
                {gateway.environmentBadge}
              </Badge>
            </div>
            <div className="space-y-1.5 pt-0.5">
              <h2 className="font-heading text-xl font-medium text-balance text-foreground @md:text-2xl">
                {gateway.title}
              </h2>
              <p className="text-sm text-pretty text-muted-foreground">{gateway.subtitle}</p>
            </div>
          </header>

          {isError && gateway.errorTitle ? (
            <div
              role="alert"
              className="border-b border-border bg-destructive/5 px-5 py-3.5 @md:px-7"
            >
              <div className="flex items-start gap-2.5">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-balance text-foreground">
                      {gateway.errorTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                      {gateway.errorDetail}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="bg-card"
                    onClick={() => {
                      if (onRetry) onRetry();
                      else setClearedErrorByEdit(true);
                    }}
                  >
                    <RotateCw className="size-3.5" aria-hidden="true" />
                    <span>{labels.retryHandshake}</span>
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex-1 px-5 py-5 @md:px-7 @md:py-6">
            {outcome !== "none" ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-chart-2" aria-hidden="true" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {outcome === "sso-redirect"
                        ? labels.ssoDispatchedTitle
                        : labels.magicSentTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                      {outcome === "sso-redirect"
                        ? labels.ssoDispatchedHint
                        : labels.magicSentHint}
                    </p>
                    <div className="pt-1 font-mono text-xs text-foreground">{email.trim()}</div>
                  </div>
                </div>
                <div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setOutcome("none")}
                  >
                    {labels.switchAccount}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePrimarySubmit} noValidate>
                <FieldGroup className="gap-4">
                  <Field data-invalid={invalidEmail || undefined}>
                    <FieldLabel htmlFor={emailInputId}>{labels.emailLabel}</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>
                        <Mail aria-hidden="true" />
                      </InputGroupAddon>
                      <InputGroupInput
                        id={emailInputId}
                        type="email"
                        autoComplete="username"
                        value={email}
                        disabled={isLoading}
                        aria-invalid={invalidEmail}
                        aria-describedby={invalidEmail ? emailErrorId : undefined}
                        placeholder={labels.emailPlaceholder}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setEmail(nextVal);
                          if (invalidEmail) setInvalidEmail(false);
                          const defaultDomain = gateway.defaultEmail.split("@")[1]?.toLowerCase();
                          const nextDomain = nextVal.trim().toLowerCase().split("@")[1];
                          setClearedErrorByEdit(nextDomain !== defaultDomain);
                          setClearedEmptyByEdit(true);
                        }}
                      />
                    </InputGroup>
                    {invalidEmail ? (
                      <FieldError id={emailErrorId}>{labels.emailInvalid}</FieldError>
                    ) : null}
                  </Field>

                  {isLoading ? (
                    <div className="flex items-center gap-2.5 border-l-2 border-primary pl-3 py-1 text-xs text-muted-foreground">
                      <Spinner className="size-3.5 shrink-0 text-foreground" />
                      <span className="text-pretty">{gateway.loadingStep ?? labels.negotiatingSso}</span>
                    </div>
                  ) : matchedTenant && isError ? (
                    <div className="flex items-center justify-between gap-2 border-l-2 border-destructive pl-3 py-0.5">
                      <div className="flex min-w-0 items-center gap-2">
                        <ShieldAlert
                          className="size-4 shrink-0 text-destructive"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-pretty text-foreground @sm:truncate">
                            {labels.degradedIdpPrefix} · {matchedTenant.organization}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {matchedTenant.provider} · {matchedTenant.protocol} ·{" "}
                            {matchedTenant.region}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="hidden shrink-0 font-mono text-xs @sm:inline-flex">
                        {matchedTenant.protocol}
                      </Badge>
                    </div>
                  ) : matchedTenant ? (
                    <div className="flex items-center justify-between gap-2 border-l-2 border-chart-2 pl-3 py-0.5">
                      <div className="flex min-w-0 items-center gap-2">
                        <ShieldCheck className="size-4 shrink-0 text-chart-2" aria-hidden="true" />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-pretty text-foreground @sm:truncate">
                            {labels.matchedIdpPrefix} · {matchedTenant.organization}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {matchedTenant.provider} · {matchedTenant.protocol} ·{" "}
                            {matchedTenant.region}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="hidden shrink-0 font-mono text-xs @sm:inline-flex">
                        {matchedTenant.protocol}
                      </Badge>
                    </div>
                  ) : isUnbound ? (
                    <div className="flex items-start gap-2.5 border-l-2 border-chart-4 pl-3 py-0.5">
                      <ShieldAlert className="mt-0.5 size-4 shrink-0 text-chart-4" aria-hidden="true" />
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-xs font-medium text-foreground">
                          <span>{labels.unboundTitle}</span>
                          {parsedDomain ? (
                            <span className="ml-1.5 inline-block max-w-full truncate align-bottom font-mono text-muted-foreground">
                              @{parsedDomain}
                            </span>
                          ) : null}
                        </p>
                        <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                          {labels.unboundDescription}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isLoading || isError || (!matchedTenant && isUnbound)}
                    aria-busy={isLoading}
                  >
                    {isLoading ? <Spinner /> : <KeyRound aria-hidden="true" />}
                    <span className="truncate">
                      {isLoading
                        ? labels.negotiatingSso
                        : matchedTenant
                          ? `${labels.continueSso} (${matchedTenant.provider})`
                          : labels.continueSso}
                    </span>
                    {!isLoading ? <ArrowRight aria-hidden="true" /> : null}
                  </Button>

                  <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                    {labels.divider}
                  </FieldSeparator>

                  <Button
                    type="button"
                    variant={isUnbound || isError ? "default" : "outline"}
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                    onClick={handleMagicFallback}
                  >
                    <Mail aria-hidden="true" />
                    <span className="truncate">{labels.sendMagicLink}</span>
                  </Button>
                </FieldGroup>
              </form>
            )}
          </div>
        </div>

        <aside className="flex flex-col border-t border-border bg-muted/25 @3xl:col-span-5 @3xl:border-t-0 @3xl:border-l">
          <div className="space-y-1 border-b border-border px-5 py-4 @md:px-6">
            <h3 className="text-sm font-medium text-foreground">{gateway.directoryTitle}</h3>
            <p className="text-xs text-pretty text-muted-foreground">
              {gateway.directorySubtitle}
            </p>
          </div>

          {isLoading ? (
            <div className="divide-y divide-border border-b border-border">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="space-y-2 px-5 py-3.5 @md:px-6">
                  <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-4 w-32 rounded-md" />
                    <Skeleton className="h-5 w-16 rounded-md" />
                  </div>
                  <Skeleton className="h-3 w-44 rounded-md" />
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-border border-b border-border">
              {gateway.tenants.map((tenant) => {
                const isCurrent = matchedTenant?.id === tenant.id;
                return (
                  <button
                    key={tenant.id}
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => selectTenantSample(tenant)}
                    className={cn(
                      "group flex w-full flex-col gap-1.5 px-5 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:outline-none @md:px-6",
                      isCurrent && "bg-card"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="truncate text-xs font-medium text-foreground">
                        {tenant.organization}
                      </span>
                      {isCurrent ? (
                        <Badge variant="secondary" className="text-xs">
                          {labels.activeDomainBadge}
                        </Badge>
                      ) : (
                        <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                          {labels.directoryAction}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono">@{tenant.domain}</span>
                      <span>
                        {tenant.provider} · {tenant.protocol}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="space-y-2.5 px-5 py-4 @md:px-6">
            <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
              <Lock className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>{labels.complianceHeading}</span>
            </div>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {gateway.policyItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-chart-2"
                    aria-hidden="true"
                  />
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
