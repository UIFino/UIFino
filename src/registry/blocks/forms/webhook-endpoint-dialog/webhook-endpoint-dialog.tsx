"use client";

import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CircleAlert,
  Copy,
  KeyRound,
  Plus,
  RefreshCw,
  RotateCw,
  Send,
  ShieldCheck,
  Webhook
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "@/components/ui/empty";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface WebhookEventOption {
  readonly id: string;
  readonly code: string;
  readonly summary: string;
}

export interface WebhookEventGroup {
  readonly id: string;
  readonly title: string;
  readonly events: readonly WebhookEventOption[];
}

export interface WebhookEndpointItem {
  readonly id: string;
  readonly url: string;
  readonly note: string;
  readonly maskedSecret: string;
  readonly active: boolean;
  readonly subscribedEvents: readonly string[];
  readonly lastDelivery: string;
  readonly testLatencyMs: number;
  readonly deliveryFailed?: boolean;
}

export interface WebhookRegistryData {
  readonly title: string;
  readonly subtitle: string;
  readonly clusterBadge: string;
  readonly secretPrefix: string;
  readonly endpoints: readonly WebhookEndpointItem[];
  readonly eventGroups: readonly WebhookEventGroup[];
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface WebhookEndpointDialogLabels {
  readonly addEndpoint: string;
  readonly dialogTitle: string;
  readonly dialogDescription: string;
  readonly urlLabel: string;
  readonly urlPlaceholder: string;
  readonly urlInvalid: string;
  readonly noteLabel: string;
  readonly notePlaceholder: string;
  readonly eventsHeading: string;
  readonly eventsRequired: string;
  readonly cancel: string;
  readonly saveEndpoint: string;
  readonly activeToggleAria: string;
  readonly statusActive: string;
  readonly statusPaused: string;
  readonly sendTest: string;
  readonly rotateSecret: string;
  readonly rotateDialogTitle: string;
  readonly rotateDialogDescription: string;
  readonly confirmRotate: string;
  readonly rotatedBannerTitle: string;
  readonly rotatedBannerHint: string;
  readonly copySecret: string;
  readonly copiedSecret: string;
  readonly dismissBanner: string;
  readonly testDeliveredPrefix: string;
  readonly testPausedNotice: string;
  readonly neverDelivered: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly retryDelivery: string;
}

export interface WebhookEndpointDialogProps {
  readonly registry: WebhookRegistryData;
  readonly labels: WebhookEndpointDialogLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onCreateEndpoint?: (payload: {
    readonly url: string;
    readonly note: string;
    readonly events: readonly string[];
  }) => string | void;
  readonly onRotateSecret?: (endpointId: string) => string | void;
  readonly onRetry?: () => void;
}

const HTTPS_URL_REGEX = /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{2,5})?(?:\/[^\s]*)?$/i;

export function WebhookEndpointDialog({
  registry,
  labels,
  status = "ready",
  onCreateEndpoint,
  onRotateSecret,
  onRetry
}: WebhookEndpointDialogProps) {
  const baseId = useId();
  const urlInputId = `${baseId}-url`;
  const noteInputId = `${baseId}-note`;
  const eventsLabelId = `${baseId}-events`;

  const defaultSelectedEvents = useCallback(() => {
    const first = registry.eventGroups[0]?.events[0]?.code;
    return first ? new Set([first]) : new Set<string>();
  }, [registry.eventGroups]);

  const seqRef = useRef(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [localStatus, setLocalStatus] = useState(status);
  const [endpoints, setEndpoints] = useState<readonly WebhookEndpointItem[]>(
    status === "empty" ? [] : registry.endpoints
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");
  const [draftNote, setDraftNote] = useState("");
  const [urlError, setUrlError] = useState(false);
  const [eventsError, setEventsError] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState<ReadonlySet<string>>(defaultSelectedEvents);

  const [rotateTarget, setRotateTarget] = useState<WebhookEndpointItem | null>(null);
  const [freshSecret, setFreshSecret] = useState<{
    readonly url: string;
    readonly secret: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [pingResults, setPingResults] = useState<
    Readonly<Record<string, { readonly ok: boolean; readonly text: string }>>
  >({});

  useEffect(() => {
    setLocalStatus(status);
    setEndpoints(status === "empty" ? [] : registry.endpoints);
    setFreshSecret(null);
    setCopied(false);
    setPingResults({});
  }, [status, registry]);

  useEffect(() => {
    setSelectedEvents(defaultSelectedEvents());
  }, [defaultSelectedEvents]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const isLoading = localStatus === "loading";
  const isEmptyState =
    localStatus === "empty" || (!isLoading && endpoints.length === 0);

  const openCreateModal = () => {
    setDraftUrl("");
    setDraftNote("");
    setUrlError(false);
    setEventsError(false);
    setSelectedEvents(defaultSelectedEvents());
    setDialogOpen(true);
  };

  const toggleSingleEvent = (code: string, checked: boolean) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      if (checked) next.add(code);
      else next.delete(code);
      if (next.size > 0) setEventsError(false);
      return next;
    });
  };

  const toggleEventGroup = (group: WebhookEventGroup, checked: boolean) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      for (const ev of group.events) {
        if (checked) next.add(ev.code);
        else next.delete(ev.code);
      }
      if (next.size > 0) setEventsError(false);
      return next;
    });
  };

  const handleSaveEndpoint = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanUrl = draftUrl.trim();
    const invalidUrl = !HTTPS_URL_REGEX.test(cleanUrl);
    const emptyEvents = selectedEvents.size === 0;
    setUrlError(invalidUrl);
    setEventsError(emptyEvents);
    if (invalidUrl || emptyEvents) return;

    seqRef.current += 1;
    const suffix = String(6200 + seqRef.current * 149).slice(-4);
    const eventList = [...selectedEvents];
    const cleanNote = draftNote.trim() || eventList[0] || "";

    const customSecret = onCreateEndpoint?.({
      url: cleanUrl,
      note: cleanNote,
      events: eventList
    });
    const issuedSecret =
      typeof customSecret === "string" && customSecret
        ? customSecret
        : `${registry.secretPrefix}8d4e19c7a3b052f6e18c${suffix}`;

    const created: WebhookEndpointItem = {
      id: `ep-${seqRef.current}-${suffix}`,
      url: cleanUrl,
      note: cleanNote,
      maskedSecret: `${registry.secretPrefix}••••${suffix}`,
      active: true,
      subscribedEvents: eventList,
      lastDelivery: labels.neverDelivered,
      testLatencyMs: 112
    };

    setEndpoints((prev) => [created, ...prev]);
    setCopied(false);
    setFreshSecret({ url: cleanUrl, secret: issuedSecret });
    setDialogOpen(false);
    if (localStatus === "empty") setLocalStatus("ready");
  };

  const handleToggleEndpointActive = (id: string, checked: boolean) => {
    setEndpoints((prev) =>
      prev.map((ep) => (ep.id === id ? { ...ep, active: checked } : ep))
    );
  };

  const handleSendTestPing = (ep: WebhookEndpointItem) => {
    seqRef.current += 1;
    const reqTag = `req_${String(7800 + seqRef.current * 73).slice(-4)}`;
    if (!ep.active) {
      setPingResults((prev) => ({
        ...prev,
        [ep.id]: { ok: false, text: labels.testPausedNotice }
      }));
      return;
    }
    setPingResults((prev) => ({
      ...prev,
      [ep.id]: {
        ok: true,
        text: `${labels.testDeliveredPrefix} · HTTP 200 · ${ep.testLatencyMs} ms · ${reqTag}`
      }
    }));
  };

  const handleConfirmRotate = () => {
    if (!rotateTarget) return;
    seqRef.current += 1;
    const suffix = String(5100 + seqRef.current * 163).slice(-4);
    const customSecret = onRotateSecret?.(rotateTarget.id);
    const minted =
      typeof customSecret === "string" && customSecret
        ? customSecret
        : `${registry.secretPrefix}5a9c2e71f408d3b6c92a${suffix}`;

    setEndpoints((prev) =>
      prev.map((ep) =>
        ep.id === rotateTarget.id
          ? { ...ep, maskedSecret: `${registry.secretPrefix}••••${suffix}` }
          : ep
      )
    );
    setCopied(false);
    setFreshSecret({ url: rotateTarget.url, secret: minted });
    setRotateTarget(null);
  };

  const handleCopyFreshSecret = () => {
    if (!freshSecret) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(freshSecret.secret).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section
      className={cn(
        "@container w-full max-w-4xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs"
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 @md:px-6">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="font-heading text-lg font-medium text-balance text-foreground @md:text-xl">
              {registry.title}
            </h2>
            <Badge variant="secondary" className="text-xs tabular-nums">
              {registry.clusterBadge}
            </Badge>
          </div>
          <p className="text-sm text-pretty text-muted-foreground">{registry.subtitle}</p>
        </div>

        {!isEmptyState ? (
          <Button
            type="button"
            size="sm"
            disabled={isLoading}
            onClick={openCreateModal}
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>{labels.addEndpoint}</span>
          </Button>
        ) : null}
      </header>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="@container max-h-[calc(100svh-2rem)] max-w-lg overflow-y-auto">
          <form onSubmit={handleSaveEndpoint} noValidate className="space-y-4">
            <DialogHeader>
              <DialogTitle>{labels.dialogTitle}</DialogTitle>
              <DialogDescription>{labels.dialogDescription}</DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-4">
              <Field data-invalid={urlError || undefined}>
                <FieldLabel htmlFor={urlInputId}>{labels.urlLabel}</FieldLabel>
                <Input
                  id={urlInputId}
                  type="url"
                  value={draftUrl}
                  aria-invalid={urlError}
                  placeholder={labels.urlPlaceholder}
                  onChange={(e) => {
                    setDraftUrl(e.target.value);
                    if (urlError) setUrlError(false);
                  }}
                />
                {urlError ? <FieldError>{labels.urlInvalid}</FieldError> : null}
              </Field>

              <Field>
                <FieldLabel htmlFor={noteInputId}>{labels.noteLabel}</FieldLabel>
                <Input
                  id={noteInputId}
                  value={draftNote}
                  placeholder={labels.notePlaceholder}
                  onChange={(e) => setDraftNote(e.target.value)}
                />
              </Field>

              <Field data-invalid={eventsError || undefined}>
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel id={eventsLabelId}>{labels.eventsHeading}</FieldLabel>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {selectedEvents.size}
                  </span>
                </div>

                <ScrollArea className="h-56 overflow-hidden rounded-lg border border-border">
                  <div
                    role="group"
                    aria-labelledby={eventsLabelId}
                    className="divide-y divide-border"
                  >
                    {registry.eventGroups.map((group) => {
                      const checkedInGroup = group.events.filter((ev) =>
                        selectedEvents.has(ev.code)
                      ).length;
                      const allChecked =
                        group.events.length > 0 && checkedInGroup === group.events.length;
                      const groupState = allChecked
                        ? true
                        : checkedInGroup > 0
                          ? "indeterminate"
                          : false;

                      return (
                        <div key={group.id} className="p-3">
                          <label className="flex cursor-pointer items-center justify-between gap-2 pb-2 select-none">
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                              <Checkbox
                                aria-label={group.title}
                                checked={groupState}
                                onCheckedChange={(v) => toggleEventGroup(group, v === true)}
                              />
                              <span>{group.title}</span>
                            </span>
                            <span className="font-mono text-xs tabular-nums text-muted-foreground">
                              {checkedInGroup}/{group.events.length}
                            </span>
                          </label>

                          <div className="space-y-2 pl-6">
                            {group.events.map((ev) => {
                              const checked = selectedEvents.has(ev.code);
                              return (
                                <label
                                  key={ev.id}
                                  className="flex cursor-pointer items-start gap-2 select-none"
                                >
                                  <Checkbox
                                    aria-label={ev.code}
                                    checked={checked}
                                    onCheckedChange={(v) => toggleSingleEvent(ev.code, v === true)}
                                    className="mt-0.5"
                                  />
                                  <span className="min-w-0 leading-tight">
                                    <span className="block font-mono text-xs text-foreground">
                                      {ev.code}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                      {ev.summary}
                                    </span>
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>

                {eventsError ? <FieldError>{labels.eventsRequired}</FieldError> : null}
              </Field>
            </FieldGroup>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                {labels.cancel}
              </Button>
              <Button type="submit">{labels.saveEndpoint}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {freshSecret ? (
        <div className="space-y-2 border-b border-border bg-chart-2/10 px-4 py-3.5 @md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <ShieldCheck className="size-4 text-chart-2" aria-hidden="true" />
              <span>{labels.rotatedBannerTitle}</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => {
                setCopied(false);
                setFreshSecret(null);
              }}
            >
              {labels.dismissBanner}
            </Button>
          </div>
          <p className="text-xs text-pretty text-muted-foreground">
            {labels.rotatedBannerHint} ·{" "}
            <span className="break-all font-mono">{freshSecret.url}</span>
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-muted px-3 py-2">
            <code className="break-all font-mono text-xs text-foreground">
              {freshSecret.secret}
            </code>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-7 bg-card text-xs"
              onClick={handleCopyFreshSecret}
            >
              {copied ? (
                <Check className="size-3.5 text-chart-2" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              <span>{copied ? labels.copiedSecret : labels.copySecret}</span>
            </Button>
          </div>
        </div>
      ) : null}

      {localStatus === "error" && registry.errorTitle ? (
        <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-6">
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-balance text-foreground">
                  {registry.errorTitle}
                </p>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {registry.errorDetail}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="bg-card"
                onClick={() => {
                  if (onRetry) onRetry();
                  else {
                    setEndpoints((prev) =>
                      prev.map((ep) => ({ ...ep, deliveryFailed: false }))
                    );
                    setLocalStatus("ready");
                  }
                }}
              >
                <RotateCw className="size-3.5" aria-hidden="true" />
                <span>{labels.retryDelivery}</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {isLoading ? (
        <div className="divide-y divide-border">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="flex flex-col gap-3 px-4 py-4 @md:px-6 @2xl:flex-row @2xl:items-start @2xl:justify-between"
            >
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-64 max-w-full rounded-md" />
                  <Skeleton className="h-5 w-16 shrink-0 rounded-md" />
                </div>
                <Skeleton className="h-3.5 w-56 max-w-full rounded-md" />
                <div className="flex flex-wrap gap-1.5">
                  <Skeleton className="h-5 w-32 rounded-md" />
                  <Skeleton className="h-5 w-28 rounded-md" />
                </div>
                <div className="flex items-center gap-3">
                  <Skeleton className="h-3.5 w-28 rounded-md" />
                  <Skeleton className="h-3.5 w-28 rounded-md" />
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Skeleton className="h-5 w-8 rounded-full" />
                <Skeleton className="h-8 w-20 rounded-md @2xl:h-7" />
                <Skeleton className="h-8 w-24 rounded-md @2xl:h-7" />
              </div>
            </div>
          ))}
        </div>
      ) : isEmptyState ? (
        <div className="px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Webhook className="size-4" aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">
                {labels.emptyDescription}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button type="button" size="sm" onClick={openCreateModal}>
                <Plus className="size-4" aria-hidden="true" />
                <span>{labels.addEndpoint}</span>
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {endpoints.map((ep) => {
            const ping = pingResults[ep.id];
            const showFailure = Boolean(ep.deliveryFailed);
            return (
              <div key={ep.id} className="space-y-3 px-4 py-4 @md:px-6">
                <div className="flex flex-col gap-3 @2xl:flex-row @2xl:items-start @2xl:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="min-w-0 truncate font-mono text-xs font-medium text-foreground">
                          {ep.url}
                        </span>
                        <Badge variant="outline" className="shrink-0 gap-1.5 text-xs font-normal">
                          <span
                            className={cn(
                              "size-1.5 shrink-0 rounded-full",
                              ep.active ? "bg-chart-2" : "bg-muted-foreground/50"
                            )}
                            aria-hidden="true"
                          />
                          <span>{ep.active ? labels.statusActive : labels.statusPaused}</span>
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{ep.note}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {ep.subscribedEvents.map((evCode) => (
                        <Badge
                          key={evCode}
                          variant="secondary"
                          className="font-mono text-xs font-normal"
                        >
                          {evCode}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                      <span className="font-mono">{ep.maskedSecret}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={cn(
                          "tabular-nums",
                          showFailure && "font-medium text-destructive"
                        )}
                      >
                        {ep.lastDelivery}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 pt-0.5 @2xl:pt-0">
                    <div className="mr-1 inline-flex items-center gap-2">
                      <Switch
                        size="sm"
                        checked={ep.active}
                        aria-label={`${labels.activeToggleAria} ${ep.url}`}
                        onCheckedChange={(v) => handleToggleEndpointActive(ep.id, v)}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs @2xl:h-7"
                      onClick={() => handleSendTestPing(ep)}
                    >
                      <Send className="size-3.5" aria-hidden="true" />
                      <span>{labels.sendTest}</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-muted-foreground hover:text-foreground @2xl:-mr-2.5 @2xl:h-7"
                      onClick={() => setRotateTarget(ep)}
                    >
                      <KeyRound className="size-3.5" aria-hidden="true" />
                      <span>{labels.rotateSecret}</span>
                    </Button>
                  </div>
                </div>

                {ping ? (
                  <div
                    className={cn(
                      "flex items-center gap-2 border-l-2 pl-3 py-1 text-xs",
                      ping.ok
                        ? "border-chart-2 text-foreground"
                        : "border-chart-4 text-muted-foreground"
                    )}
                  >
                    {ping.ok ? (
                      <Check className="size-3.5 shrink-0 text-chart-2" aria-hidden="true" />
                    ) : (
                      <RefreshCw className="size-3.5 shrink-0 text-chart-4" aria-hidden="true" />
                    )}
                    <span className="font-mono text-xs">{ping.text}</span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      <Dialog
        open={Boolean(rotateTarget)}
        onOpenChange={(open) => {
          if (!open) setRotateTarget(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{labels.rotateDialogTitle}</DialogTitle>
            <DialogDescription>
              {rotateTarget ? (
                <>
                  <span className="break-all font-mono text-foreground">{rotateTarget.url}</span>{" "}
                  <span className="font-mono">({rotateTarget.maskedSecret})</span> —{" "}
                  {labels.rotateDialogDescription}
                </>
              ) : (
                labels.rotateDialogDescription
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setRotateTarget(null)}>
              {labels.cancel}
            </Button>
            <Button type="button" onClick={handleConfirmRotate}>
              {labels.confirmRotate}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
