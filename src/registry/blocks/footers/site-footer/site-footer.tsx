"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export type SubscribeStatus = "idle" | "submitting" | "subscribed" | "error";

export interface FooterLink {
  readonly label: string;
  readonly href: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

export interface FooterNewsletter {
  readonly title: string;
  readonly description: string;
  readonly emailLabel: string;
  readonly placeholder: string;
  readonly button: string;
  readonly submitting: string;
  readonly success: string;
  readonly invalid: string;
  readonly failed: string;
  readonly note: string;
}

export interface FooterBottom {
  readonly rights: string;
  readonly legal: readonly FooterLink[];
  readonly issue: string;
}

export interface SiteFooterProps {
  readonly brand: string;
  readonly tagline: string;
  readonly newsletter: FooterNewsletter;
  readonly columns: readonly FooterColumn[];
  readonly bottom: FooterBottom;
  readonly initialStatus?: SubscribeStatus;
  readonly initialEmail?: string;
  readonly onSubscribe?: (email: string) => Promise<void> | void;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SiteFooter({
  brand,
  tagline,
  newsletter,
  columns,
  bottom,
  initialStatus = "idle",
  initialEmail = "",
  onSubscribe
}: SiteFooterProps) {
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<SubscribeStatus>(initialStatus);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailPattern.test(email.trim())) {
      setError(newsletter.invalid);
      setStatus("error");
      return;
    }
    setError(null);
    setStatus("submitting");
    try {
      await onSubscribe?.(email.trim());
      setStatus("subscribed");
    } catch {
      setError(newsletter.failed);
      setStatus("error");
    }
  }

  const subscribed = status === "subscribed";
  const submitting = status === "submitting";

  return (
    <footer className="@container bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 @3xl:px-8 @3xl:pt-24">
        <div className="grid gap-14 @3xl:grid-cols-12 @3xl:gap-8">
          <div className="flex min-w-0 flex-col gap-8 @3xl:col-span-5 @3xl:pr-8">
            <div className="flex flex-col gap-3">
              <p className="font-heading text-3xl font-semibold tracking-tight">{brand}</p>
              <p className="text-muted-foreground max-w-sm text-sm text-balance">{tagline}</p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-heading text-xl font-medium text-balance">{newsletter.title}</p>
              <p className="text-muted-foreground text-sm text-pretty">{newsletter.description}</p>

              {subscribed ? (
                <p role="status" className="flex items-start gap-2.5 text-sm">
                  <Check className="text-chart-2 mt-0.5 size-4 shrink-0" />
                  <span className="min-w-0 break-words">{newsletter.success.replace("{email}", email.trim())}</span>
                </p>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
                  <Label htmlFor="site-footer-email" className="sr-only">
                    {newsletter.emailLabel}
                  </Label>
                  <div className="flex flex-col gap-2 @md:flex-row">
                    <Input
                      id="site-footer-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      placeholder={newsletter.placeholder}
                      disabled={submitting}
                      aria-invalid={status === "error"}
                      aria-describedby={error ? "site-footer-email-error" : undefined}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className="h-10 min-w-0 flex-1"
                    />
                    <Button type="submit" disabled={submitting} className="h-10">
                      {submitting ? newsletter.submitting : newsletter.button}
                    </Button>
                  </div>
                  {error ? (
                    <p id="site-footer-email-error" role="alert" className="text-destructive text-sm">
                      {error}
                    </p>
                  ) : (
                    <p className="text-muted-foreground text-sm">{newsletter.note}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          <nav
            aria-label={brand}
            className="grid grid-cols-2 gap-x-6 gap-y-10 @3xl:col-span-7 @3xl:grid-cols-3 @3xl:pl-8"
          >
            {columns.map((column, index) => (
              <div
                key={column.title}
                className={cn("flex min-w-0 flex-col gap-4", index === columns.length - 1 && "max-@3xl:col-span-2")}
              >
                <p className="text-base font-medium">{column.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Separator className="mt-16 mb-6" />

        <div className="text-muted-foreground flex flex-col gap-4 text-sm @3xl:flex-row @3xl:items-center @3xl:justify-between">
          <p>{bottom.rights}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {bottom.legal.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:text-foreground focus-visible:ring-ring rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="italic">{bottom.issue}</p>
        </div>
      </div>
    </footer>
  );
}
