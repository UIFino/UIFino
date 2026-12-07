"use client";

import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, CircleAlert, Copy, Plus, RotateCw, ShieldCheck, Webhook, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface WebhookEventGroup {
  readonly id: string;
  readonly label: string;
  readonly events: readonly string[];
}

export interface WebhookEndpointItem {
  readonly id: string;
  readonly url: string;
  readonly active: boolean;
  readonly events: readonly string[];
  readonly lastDelivery: string;
  readonly latencyMs?: number;
  readonly failed?: boolean;
}

export interface WebhookEndpointDialogLabels {
  readonly title: string;
  readonly addEndpoint: string;
  readonly active: string;
  readonly paused: string;
  readonly test: string;
  readonly rotateSecret: string;
  readonly toggleAria: string;
  readonly dialogTitle: string;
  readonly dialogDescription: string;
  readonly urlLabel: string;
  readonly urlPlaceholder: string;
  readonly urlInvalid: string;
  readonly eventsLabel: string;
  readonly eventsInvalid: string;
  readonly cancel: string;
  readonly create: string;
  readonly secretNotice: string;
  readonly copy: string;
  readonly copied: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly errorTitle: string;
  readonly errorDescription: string;
  readonly retry: string;
  readonly neverDelivered: string;
}

export interface WebhookEndpointDialogProps {
  readonly endpoints: readonly WebhookEndpointItem[];
  readonly eventGroups: readonly WebhookEventGroup[];
  readonly labels: WebhookEndpointDialogLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onCreateEndpoint?: (payload: { readonly url: string; readonly events: readonly string[] }) => string | void;
  readonly className?: string;
}

const HTTPS_PATTERN = /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{2,5})?(?:\/[^\s]*)?$/i;

export function WebhookEndpointDialog({ endpoints, eventGroups, labels, status = "ready", onCreateEndpoint, className }: WebhookEndpointDialogProps) {
  const baseId = useId();
  const urlId = `${baseId}-url`;
  const eventsId = `${baseId}-events`;

  const defaultSelected = useCallback(() => {
    const first = eventGroups[0]?.events[0];
    return first ? new Set([first]) : new Set<string>();
  }, [eventGroups]);

  const seqRef = useRef(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [localStatus, setLocalStatus] = useState(status);
  const [items, setItems] = useState<readonly WebhookEndpointItem[]>(status === "empty" ? [] : endpoints);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");
  const [urlError, setUrlError] = useState(false);
  const [eventsError, setEventsError] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState<ReadonlySet<string>>(defaultSelected);
  const [revealedSecret, setRevealedSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pings, setPings] = useState<Readonly<Record<string, { readonly ok: boolean; readonly text: string }>>>({});

  useEffect(() => {
    setLocalStatus(status);
    setItems(status === "empty" ? [] : endpoints);
    setRevealedSecret(null);
    setCopied(false);
    setPings({});
  }, [status, endpoints]);

  useEffect(() => setSelectedEvents(defaultSelected()), [defaultSelected]);
  useEffect(() => () => { if (copyTimerRef.current) clearTimeout(copyTimerRef.current); }, []);

  const isLoading = localStatus === "loading";
  const isError = localStatus === "error";
  const isEmpty = localStatus === "empty" || (!isLoading && items.length === 0);

  const openDialog = () => {
    setDraftUrl("");
    setUrlError(false);
    setEventsError(false);
    setSelectedEvents(defaultSelected());
    setDialogOpen(true);
  };

  const toggleEvent = (code: string, checked: boolean) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      if (checked) next.add(code); else next.delete(code);
      if (next.size > 0) setEventsError(false);
      return next;
    });
  };

  const toggleGroup = (group: WebhookEventGroup, checked: boolean) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      for (const code of group.events) if (checked) next.add(code); else next.delete(code);
      if (next.size > 0) setEventsError(false);
      return next;
    });
  };

  const mintSecret = () => {
    seqRef.current += 1;
    return `whsec_8d4e19c7a3b052f6${String(4200 + seqRef.current * 173).slice(-4)}`;
  };

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanUrl = draftUrl.trim();
    const badUrl = !HTTPS_PATTERN.test(cleanUrl);
    const badEvents = selectedEvents.size === 0;
    setUrlError(badUrl);
    setEventsError(badEvents);
    if (badUrl || badEvents) return;

    const list = [...selectedEvents];
    const custom = onCreateEndpoint?.({ url: cleanUrl, events: list });
    const secret = typeof custom === "string" && custom ? custom : mintSecret();
    const created: WebhookEndpointItem = { id: `wh-${seqRef.current}`, url: cleanUrl, active: true, events: list, lastDelivery: labels.neverDelivered, latencyMs: 84 };

    setItems((prev) => [created, ...prev]);
    setCopied(false);
    setRevealedSecret(secret);
    setDialogOpen(false);
    if (localStatus === "empty") setLocalStatus("ready");
  };

  const handleCopy = () => {
    if (!revealedSecret) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) navigator.clipboard.writeText(revealedSecret).catch(() => {});
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  const handleTest = (ep: WebhookEndpointItem) => {
    setPings((prev) => ({
      ...prev,
      [ep.id]: ep.active ? { ok: true, text: `200 OK · ${ep.latencyMs ?? 84} ms` } : { ok: false, text: labels.paused }
    }));
  };

  return (
    <section className={cn("@container w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
        <div className="flex min-w-0 items-baseline gap-2">
          <h2 className="truncate text-base font-medium text-foreground">{labels.title}</h2>
          <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{isEmpty ? 0 : items.length}</span>
        </div>
        {!isEmpty && (
          <Button type="button" size="sm" disabled={isLoading} onClick={openDialog}>
            <Plus className="size-4" aria-hidden="true" />
            <span>{labels.addEndpoint}</span>
          </Button>
        )}
      </header>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="@container max-w-md">
          <form onSubmit={handleCreate} noValidate className="space-y-4">
            <DialogHeader>
              <DialogTitle>{labels.dialogTitle}</DialogTitle>
              <DialogDescription>{labels.dialogDescription}</DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-4">
              <Field data-invalid={urlError || undefined}>
                <FieldLabel htmlFor={urlId}>{labels.urlLabel}</FieldLabel>
                <Input
                  id={urlId}
                  type="url"
                  value={draftUrl}
                  aria-invalid={urlError}
                  placeholder={labels.urlPlaceholder}
                  onChange={(e) => { setDraftUrl(e.target.value); if (urlError) setUrlError(false); }}
                />
                {urlError && <FieldError>{labels.urlInvalid}</FieldError>}
              </Field>

              <Field data-invalid={eventsError || undefined}>
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel id={eventsId}>{labels.eventsLabel}</FieldLabel>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{selectedEvents.size}</span>
                </div>

                <ScrollArea className="h-52 overflow-hidden rounded-lg border border-border">
                  <div role="group" aria-labelledby={eventsId} className="divide-y divide-border">
                    {eventGroups.map((group) => {
                      const count = group.events.filter((ev) => selectedEvents.has(ev)).length;
                      const state = group.events.length > 0 && count === group.events.length ? true : count > 0 ? "indeterminate" : false;
                      return (
                        <div key={group.id} className="p-3">
                          <label className="flex cursor-pointer items-center justify-between gap-2 pb-2 select-none">
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                              <Checkbox aria-label={group.label} checked={state} onCheckedChange={(v) => toggleGroup(group, v === true)} />
                              <span>{group.label}</span>
                            </span>
                            <span className="font-mono text-xs tabular-nums text-muted-foreground">{count}/{group.events.length}</span>
                          </label>
                          <div className="space-y-2 pl-6">
                            {group.events.map((code) => (
                              <label key={code} className="flex cursor-pointer items-center gap-2 select-none">
                                <Checkbox aria-label={code} checked={selectedEvents.has(code)} onCheckedChange={(v) => toggleEvent(code, v === true)} />
                                <span className="font-mono text-xs text-foreground">{code}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
                {eventsError && <FieldError>{labels.eventsInvalid}</FieldError>}
              </Field>
            </FieldGroup>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>{labels.cancel}</Button>
              <Button type="submit">{labels.create}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {revealedSecret && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-chart-2/10 px-4 py-2.5 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-chart-2" aria-hidden="true" />
            <span className="shrink-0 font-medium text-foreground">{labels.secretNotice}</span>
            <code className="truncate rounded-md bg-muted px-2 py-0.5 font-mono text-foreground">{revealedSecret}</code>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button type="button" variant="outline" size="sm" className="h-7 bg-card px-2.5 text-xs" onClick={handleCopy}>
              {copied ? <Check className="size-3.5 text-chart-2" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              <span>{copied ? labels.copied : labels.copy}</span>
            </Button>
            <Button type="button" variant="ghost" size="sm" className="size-7 p-0" aria-label={labels.cancel} onClick={() => setRevealedSecret(null)}>
              <X className="size-3.5" />
            </Button>
          </div>
        </div>
      )}

      {isError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-destructive/5 px-4 py-2.5 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <CircleAlert className="size-4 shrink-0 text-destructive" aria-hidden="true" />
            <span className="font-medium text-foreground">{labels.errorTitle}</span>
            <span className="truncate text-muted-foreground">{labels.errorDescription}</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 bg-card px-2.5 text-xs"
            onClick={() => { setItems((prev) => prev.map((ep) => ({ ...ep, failed: false }))); setLocalStatus("ready"); }}
          >
            <RotateCw className="size-3.5" aria-hidden="true" />
            <span>{labels.retry}</span>
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="divide-y divide-border">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="space-y-2.5 px-4 py-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Skeleton className="h-4 w-56 max-w-full rounded-md" />
                  <Skeleton className="h-5 w-14 shrink-0 rounded-full" />
                </div>
                <div className="hidden items-center gap-2 @xl:flex">
                  <Skeleton className="h-7 w-14 rounded-md" />
                  <Skeleton className="h-7 w-24 rounded-md" />
                  <Skeleton className="h-4 w-7 rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-5 w-32 rounded-full" />
                </div>
                <Skeleton className="h-4 w-24 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      ) : isEmpty ? (
        <Empty className="rounded-none border-0 py-10">
          <EmptyHeader>
            <EmptyMedia variant="icon"><Webhook className="size-4" aria-hidden="true" /></EmptyMedia>
            <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" size="sm" onClick={openDialog}><Plus className="size-4" aria-hidden="true" /><span>{labels.addEndpoint}</span></Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="divide-y divide-border">
          {items.map((ep) => {
            const ping = pings[ep.id];
            return (
              <div key={ep.id} className="space-y-2.5 px-4 py-3.5">
                <div className="flex flex-col gap-2.5 @xl:flex-row @xl:items-center @xl:justify-between">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="min-w-0 truncate font-mono text-xs font-medium text-foreground">{ep.url}</span>
                    <Badge variant="outline" className="shrink-0 gap-1.5 text-xs font-normal">
                      <span className={cn("size-1.5 rounded-full", ep.active ? "bg-chart-2" : "bg-muted-foreground/40")} aria-hidden="true" />
                      <span>{ep.active ? labels.active : labels.paused}</span>
                    </Badge>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button type="button" variant="outline" size="sm" className="h-7 px-2.5 text-xs" onClick={() => handleTest(ep)}>{labels.test}</Button>
                    <Button type="button" variant="ghost" size="sm" className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground" onClick={() => { setCopied(false); setRevealedSecret(mintSecret()); }}>{labels.rotateSecret}</Button>
                    <Switch size="sm" checked={ep.active} aria-label={`${labels.toggleAria} ${ep.url}`} onCheckedChange={(v) => setItems((prev) => prev.map((it) => (it.id === ep.id ? { ...it, active: v } : it)))} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {ep.events.map((ev) => <Badge key={ev} variant="secondary" className="font-mono text-xs font-normal">{ev}</Badge>)}
                  </div>
                  <span className={cn("font-mono text-xs tabular-nums", ping ? (ping.ok ? "font-medium text-chart-2" : "text-muted-foreground") : ep.failed ? "font-medium text-destructive" : "text-muted-foreground")}>
                    {ping ? ping.text : ep.lastDelivery}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
