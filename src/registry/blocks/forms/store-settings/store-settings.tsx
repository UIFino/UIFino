"use client";

import { type FormEvent, useId, useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type StoreSettingsStatus = "ready" | "loading" | "saving" | "error";

export interface ShippingZoneValue {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  readonly estimate: string;
}

export interface NotificationValue {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly enabled: boolean;
}

export interface StoreSettingsValues {
  readonly name: string;
  readonly email: string;
  readonly address: string;
  readonly currency: string;
  readonly taxInclusive: boolean;
  readonly zones: readonly ShippingZoneValue[];
  readonly processing: string;
  readonly notifications: readonly NotificationValue[];
}

export interface CurrencyOption {
  readonly code: string;
  readonly label: string;
}

export interface ProcessingOption {
  readonly value: string;
  readonly label: string;
  readonly description: string;
}

export interface StoreSettingsLabels {
  readonly storeTitle: string;
  readonly storeDescription: string;
  readonly name: string;
  readonly email: string;
  readonly emailHelp: string;
  readonly address: string;
  readonly currencyTitle: string;
  readonly currencyDescription: string;
  readonly currency: string;
  readonly taxInclusive: string;
  readonly taxInclusiveHelp: string;
  readonly shippingTitle: string;
  readonly shippingDescription: string;
  readonly zonePrice: string;
  readonly zoneEstimate: string;
  readonly processing: string;
  readonly notificationsTitle: string;
  readonly notificationsDescription: string;
  readonly required: string;
  readonly emailInvalid: string;
  readonly priceInvalid: string;
  readonly unsaved: string;
  readonly discard: string;
  readonly save: string;
  readonly saving: string;
  readonly saveFailedTitle: string;
  readonly saveFailedDescription: string;
}

export interface StoreSettingsProps {
  readonly values: StoreSettingsValues;
  readonly currencies: readonly CurrencyOption[];
  readonly processingOptions: readonly ProcessingOption[];
  readonly labels: StoreSettingsLabels;
  readonly draft?: StoreSettingsValues;
  readonly status?: StoreSettingsStatus;
  readonly onSave?: (values: StoreSettingsValues) => void;
  readonly className?: string;
}

type ErrorKey = string;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;

function validate(values: StoreSettingsValues, labels: StoreSettingsLabels): Record<ErrorKey, string> {
  const errors: Record<ErrorKey, string> = {};
  if (!values.name.trim()) errors.name = labels.required;
  if (!values.email.trim()) errors.email = labels.required;
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = labels.emailInvalid;
  if (!values.address.trim()) errors.address = labels.required;
  for (const zone of values.zones) {
    if (!PRICE_PATTERN.test(zone.price.trim())) errors[`price-${zone.id}`] = labels.priceInvalid;
    if (!zone.estimate.trim()) errors[`estimate-${zone.id}`] = labels.required;
  }
  return errors;
}

function serialize(values: StoreSettingsValues): string {
  return JSON.stringify(values);
}

function SectionSkeleton({ rows }: { rows: number }) {
  return (
    <Card>
      <CardHeader className="gap-2">
        <Skeleton className="bg-muted-foreground/15 h-5 w-40" />
        <Skeleton className="bg-muted-foreground/15 h-4 w-64 max-w-full" />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <Skeleton className="bg-muted-foreground/15 h-4 w-28" />
            <Skeleton className="bg-muted-foreground/15 h-9 w-full" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function StoreSettings({
  values,
  currencies,
  processingOptions,
  labels,
  draft,
  status = "ready",
  onSave,
  className
}: StoreSettingsProps) {
  const id = useId();
  const [saved, setSaved] = useState(values);
  const [current, setCurrent] = useState(draft ?? values);
  const [showErrors, setShowErrors] = useState(status === "error");
  const [saveFailed, setSaveFailed] = useState(status === "error");

  if (status === "loading") {
    return (
      <div className={cn("@container flex w-full max-w-2xl flex-col gap-4", className)} aria-busy="true">
        <SectionSkeleton rows={3} />
        <SectionSkeleton rows={2} />
        <SectionSkeleton rows={3} />
      </div>
    );
  }

  const saving = status === "saving";
  const dirty = serialize(current) !== serialize(saved);
  const errors = showErrors ? validate(current, labels) : {};

  const patch = (next: Partial<StoreSettingsValues>) => setCurrent((prev) => ({ ...prev, ...next }));
  const patchZone = (zoneId: string, next: Partial<ShippingZoneValue>) =>
    patch({ zones: current.zones.map((zone) => (zone.id === zoneId ? { ...zone, ...next } : zone)) });
  const patchNotification = (notificationId: string, enabled: boolean) =>
    patch({
      notifications: current.notifications.map((item) => (item.id === notificationId ? { ...item, enabled } : item))
    });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;
    setShowErrors(true);
    if (Object.keys(validate(current, labels)).length > 0) return;
    setSaveFailed(false);
    setSaved(current);
    onSave?.(current);
  };

  const discard = () => {
    setCurrent(saved);
    setShowErrors(false);
    setSaveFailed(false);
  };

  return (
    <form onSubmit={submit} noValidate className={cn("@container flex w-full max-w-2xl flex-col gap-4", className)}>
      <Card>
        <CardHeader>
          <CardTitle>{labels.storeTitle}</CardTitle>
          <CardDescription>{labels.storeDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-5">
            <div className="grid gap-5 @lg:grid-cols-2">
              <Field data-invalid={Boolean(errors.name)}>
                <FieldLabel htmlFor={`${id}-name`}>{labels.name}</FieldLabel>
                <Input
                  id={`${id}-name`}
                  value={current.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(event) => patch({ name: event.target.value })}
                />
                {errors.name && <FieldError>{errors.name}</FieldError>}
              </Field>
              <Field data-invalid={Boolean(errors.email)}>
                <FieldLabel htmlFor={`${id}-email`}>{labels.email}</FieldLabel>
                <Input
                  id={`${id}-email`}
                  type="email"
                  autoComplete="email"
                  value={current.email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(event) => patch({ email: event.target.value })}
                />
                {errors.email ? <FieldError>{errors.email}</FieldError> : <FieldDescription className="text-balance">{labels.emailHelp}</FieldDescription>}
              </Field>
            </div>
            <Field data-invalid={Boolean(errors.address)}>
              <FieldLabel htmlFor={`${id}-address`}>{labels.address}</FieldLabel>
              <Textarea
                id={`${id}-address`}
                rows={3}
                value={current.address}
                aria-invalid={Boolean(errors.address)}
                onChange={(event) => patch({ address: event.target.value })}
              />
              {errors.address && <FieldError>{errors.address}</FieldError>}
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{labels.currencyTitle}</CardTitle>
          <CardDescription>{labels.currencyDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-5">
            <Field className="@lg:max-w-xs">
              <FieldLabel htmlFor={`${id}-currency`}>{labels.currency}</FieldLabel>
              <Select value={current.currency} onValueChange={(currency) => patch({ currency })}>
                <SelectTrigger id={`${id}-currency`} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.code} · {currency.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Separator />
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={`${id}-tax`}>{labels.taxInclusive}</FieldLabel>
                <FieldDescription className="text-balance">{labels.taxInclusiveHelp}</FieldDescription>
              </FieldContent>
              <Switch
                id={`${id}-tax`}
                checked={current.taxInclusive}
                onCheckedChange={(taxInclusive) => patch({ taxInclusive })}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{labels.shippingTitle}</CardTitle>
          <CardDescription>{labels.shippingDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-5">
            {current.zones.map((zone, index) => (
              <div key={zone.id} className="flex flex-col gap-5">
                {index > 0 && <Separator />}
                <div className="flex flex-col gap-3">
                  <p className="truncate text-sm font-medium">{zone.name}</p>
                  <div className="grid gap-4 @lg:grid-cols-2">
                    <Field data-invalid={Boolean(errors[`price-${zone.id}`])}>
                      <FieldLabel htmlFor={`${id}-price-${zone.id}`}>{labels.zonePrice}</FieldLabel>
                      <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">
                          {current.currency}
                        </span>
                        <Input
                          id={`${id}-price-${zone.id}`}
                          inputMode="decimal"
                          className="pl-12"
                          value={zone.price}
                          aria-invalid={Boolean(errors[`price-${zone.id}`])}
                          onChange={(event) => patchZone(zone.id, { price: event.target.value })}
                        />
                      </div>
                      {errors[`price-${zone.id}`] && <FieldError>{errors[`price-${zone.id}`]}</FieldError>}
                    </Field>
                    <Field data-invalid={Boolean(errors[`estimate-${zone.id}`])}>
                      <FieldLabel htmlFor={`${id}-estimate-${zone.id}`}>{labels.zoneEstimate}</FieldLabel>
                      <Input
                        id={`${id}-estimate-${zone.id}`}
                        value={zone.estimate}
                        aria-invalid={Boolean(errors[`estimate-${zone.id}`])}
                        onChange={(event) => patchZone(zone.id, { estimate: event.target.value })}
                      />
                      {errors[`estimate-${zone.id}`] && <FieldError>{errors[`estimate-${zone.id}`]}</FieldError>}
                    </Field>
                  </div>
                </div>
              </div>
            ))}
            <Separator />
            <Field>
              <FieldLabel>{labels.processing}</FieldLabel>
              <RadioGroup value={current.processing} onValueChange={(processing) => patch({ processing })} className="gap-3">
                {processingOptions.map((option) => (
                  <Field key={option.value} orientation="horizontal" className="items-start">
                    <RadioGroupItem value={option.value} id={`${id}-processing-${option.value}`} className="mt-0.5" />
                    <FieldContent>
                      <FieldLabel htmlFor={`${id}-processing-${option.value}`} className="font-medium">
                        {option.label}
                      </FieldLabel>
                      <FieldDescription className="text-balance">{option.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </RadioGroup>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{labels.notificationsTitle}</CardTitle>
          <CardDescription>{labels.notificationsDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-4">
            {current.notifications.map((item, index) => (
              <div key={item.id} className="flex flex-col gap-4">
                {index > 0 && <Separator />}
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={`${id}-notify-${item.id}`}>{item.label}</FieldLabel>
                    <FieldDescription className="text-balance">{item.description}</FieldDescription>
                  </FieldContent>
                  <Switch
                    id={`${id}-notify-${item.id}`}
                    checked={item.enabled}
                    onCheckedChange={(enabled) => patchNotification(item.id, enabled)}
                  />
                </Field>
              </div>
            ))}
          </FieldGroup>
        </CardContent>
      </Card>

      {(dirty || saving || saveFailed) && (
        <div
          className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-xl border bg-card p-3 shadow-md @lg:flex-row @lg:items-center @lg:justify-between"
          role="region"
          aria-label={labels.unsaved}
        >
          <div className="flex min-w-0 flex-col gap-1">
            {saveFailed ? (
              <div role="alert" className="flex gap-2 text-sm text-destructive">
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <div className="flex min-w-0 flex-col">
                  <p className="font-medium">{labels.saveFailedTitle}</p>
                  <p className="text-pretty">{labels.saveFailedDescription}</p>
                </div>
              </div>
            ) : (
              <p className="truncate text-sm font-medium">{labels.unsaved}</p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button type="button" variant="ghost" disabled={saving} onClick={discard}>
              {labels.discard}
            </Button>
            <Button type="submit" disabled={saving} aria-busy={saving}>
              {saving && <Spinner />}
              {saving ? labels.saving : labels.save}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
