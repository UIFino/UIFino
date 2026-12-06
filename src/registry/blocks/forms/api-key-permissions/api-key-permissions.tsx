"use client";

import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CircleAlert,
  Copy,
  KeyRound,
  Plus,
  RotateCw,
  ShieldCheck,
  Trash2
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
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export interface ApiResourceScope {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface ApiKeyRecord {
  readonly id: string;
  readonly name: string;
  readonly maskedToken: string;
  readonly scopes: readonly string[];
  readonly lastUsed: string;
  readonly sourceIp: string;
  readonly expiryNote: string;
  readonly expiringSoon?: boolean;
}

export interface ApiKeyVaultData {
  readonly title: string;
  readonly subtitle: string;
  readonly environmentBadge: string;
  readonly secretPrefix: string;
  readonly keys: readonly ApiKeyRecord[];
  readonly resources: readonly ApiResourceScope[];
  readonly expiryOptions: readonly { readonly value: string; readonly label: string }[];
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface ApiKeyPermissionsLabels {
  readonly createKey: string;
  readonly dialogTitle: string;
  readonly dialogDescription: string;
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly expiryLabel: string;
  readonly matrixLabel: string;
  readonly permRead: string;
  readonly permWrite: string;
  readonly cancel: string;
  readonly confirmCreate: string;
  readonly secretBannerTitle: string;
  readonly secretBannerHint: string;
  readonly copySecret: string;
  readonly copiedSecret: string;
  readonly dismissSecret: string;
  readonly colName: string;
  readonly colToken: string;
  readonly colScopes: string;
  readonly colActivity: string;
  readonly colActions: string;
  readonly revoke: string;
  readonly revokeTitle: string;
  readonly revokeDescription: string;
  readonly confirmRevoke: string;
  readonly justCreated: string;
  readonly neverUsed: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly retrySync: string;
}

export interface ApiKeyCreateResult {
  readonly record?: ApiKeyRecord;
  readonly fullSecret?: string;
}

export interface ApiKeyPermissionsProps {
  readonly vault: ApiKeyVaultData;
  readonly labels: ApiKeyPermissionsLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onCreateKey?: (payload: {
    readonly name: string;
    readonly expiry: string;
    readonly scopes: readonly string[];
  }) => ApiKeyCreateResult | void;
  readonly onRevokeKey?: (id: string) => void;
  readonly onRetry?: () => void;
}

export function ApiKeyPermissions({
  vault,
  labels,
  status = "ready",
  onCreateKey,
  onRevokeKey,
  onRetry
}: ApiKeyPermissionsProps) {
  const baseId = useId();
  const nameInputId = `${baseId}-name`;
  const expirySelectId = `${baseId}-expiry`;

  const buildDefaultPerms = useCallback(() => {
    const map: Record<string, { read: boolean; write: boolean }> = {};
    vault.resources.forEach((res, idx) => {
      map[res.id] = { read: idx === 0, write: false };
    });
    return map;
  }, [vault.resources]);

  const defaultExpiry = vault.expiryOptions[0]?.value ?? "90d";
  const seqRef = useRef(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [liveStatus, setLiveStatus] = useState(status);
  const [keys, setKeys] = useState<readonly ApiKeyRecord[]>(
    status === "empty" ? [] : vault.keys
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [expiry, setExpiry] = useState(defaultExpiry);
  const [selectedPerms, setSelectedPerms] = useState<Record<string, { read: boolean; write: boolean }>>(
    buildDefaultPerms
  );
  const [mintedSecret, setMintedSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<ApiKeyRecord | null>(null);

  useEffect(() => {
    setLiveStatus(status);
    setKeys(status === "empty" ? [] : vault.keys);
  }, [status, vault]);

  useEffect(() => {
    setExpiry(defaultExpiry);
    setSelectedPerms(buildDefaultPerms());
  }, [defaultExpiry, buildDefaultPerms]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const hasAnyPerm = Object.values(selectedPerms).some((p) => p.read || p.write);
  const isEmptyState =
    liveStatus === "empty" || (liveStatus !== "loading" && keys.length === 0);

  const togglePerm = (resId: string, mode: "read" | "write", checked: boolean) => {
    setSelectedPerms((prev) => {
      const cur = prev[resId] ?? { read: false, write: false };
      if (mode === "write" && checked) {
        return { ...prev, [resId]: { read: true, write: true } };
      }
      if (mode === "read" && !checked) {
        return { ...prev, [resId]: { read: false, write: false } };
      }
      return { ...prev, [resId]: { ...cur, [mode]: checked } };
    });
  };

  const handleMint = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = keyName.trim();
    if (!trimmed || !hasAnyPerm) return;

    const scopes: string[] = [];
    vault.resources.forEach((res) => {
      const p = selectedPerms[res.id];
      if (p?.write) scopes.push(`${res.id}:write`);
      else if (p?.read) scopes.push(`${res.id}:read`);
    });

    seqRef.current += 1;
    const suffix = String(4100 + seqRef.current * 137).slice(-4);
    const custom = onCreateKey?.({ name: trimmed, expiry, scopes });
    const fullSecret =
      custom?.fullSecret ?? `${vault.secretPrefix}9f8a4c2d7b1e6035a9c1${suffix}`;
    const expiryOpt = vault.expiryOptions.find((o) => o.value === expiry);

    const record: ApiKeyRecord = custom?.record ?? {
      id: `minted-${seqRef.current}-${suffix}`,
      name: trimmed,
      maskedToken: `${vault.secretPrefix}••••${suffix}`,
      scopes,
      lastUsed: labels.neverUsed,
      sourceIp: "—",
      expiryNote: expiryOpt?.label ?? labels.justCreated
    };

    setKeys((prev) => [record, ...prev]);
    setMintedSecret(fullSecret);
    setKeyName("");
    setExpiry(defaultExpiry);
    setSelectedPerms(buildDefaultPerms());
    setCreateOpen(false);
    if (liveStatus === "empty") setLiveStatus("ready");
  };

  const handleCopySecret = () => {
    if (!mintedSecret) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(mintedSecret).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  const handleConfirmRevoke = () => {
    if (!revokeTarget) return;
    onRevokeKey?.(revokeTarget.id);
    const remaining = keys.filter((k) => k.id !== revokeTarget.id);
    setKeys(remaining);
    setRevokeTarget(null);
    if (remaining.length === 0) setLiveStatus("empty");
  };

  return (
    <section className="@container w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 @md:px-6">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="font-heading text-lg font-medium text-balance text-foreground @md:text-xl">
              {vault.title}
            </h2>
            <Badge variant="secondary" className="font-mono text-xs">
              {vault.environmentBadge}
            </Badge>
          </div>
          <p className="text-sm text-pretty text-muted-foreground">{vault.subtitle}</p>
        </div>

        {!isEmptyState ? (
          <Button
            type="button"
            size="sm"
            disabled={liveStatus === "loading" || liveStatus === "error"}
            onClick={() => setCreateOpen(true)}
          >
            <Plus className="size-4" />
            <span>{labels.createKey}</span>
          </Button>
        ) : null}
      </header>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="@container max-w-lg">
          <form onSubmit={handleMint} className="space-y-4">
            <DialogHeader>
              <DialogTitle>{labels.dialogTitle}</DialogTitle>
              <DialogDescription>{labels.dialogDescription}</DialogDescription>
            </DialogHeader>

            <div className="grid gap-3 @sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor={nameInputId}>{labels.nameLabel}</Label>
                <Input
                  id={nameInputId}
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  placeholder={labels.namePlaceholder}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={expirySelectId}>{labels.expiryLabel}</Label>
                <Select value={expiry} onValueChange={setExpiry}>
                  <SelectTrigger id={expirySelectId} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {vault.expiryOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{labels.matrixLabel}</Label>
              <div className="divide-y divide-border rounded-lg border border-border">
                {vault.resources.map((res) => {
                  const p = selectedPerms[res.id] ?? { read: false, write: false };
                  return (
                    <div
                      key={res.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground">{res.label}</div>
                        <div className="text-xs text-muted-foreground">{res.description}</div>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 select-none">
                          <Checkbox
                            aria-label={`${res.label} — ${labels.permRead}`}
                            checked={p.read}
                            onCheckedChange={(v) => togglePerm(res.id, "read", Boolean(v))}
                          />
                          <span>{labels.permRead}</span>
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-1.5 select-none">
                          <Checkbox
                            aria-label={`${res.label} — ${labels.permWrite}`}
                            checked={p.write}
                            onCheckedChange={(v) => togglePerm(res.id, "write", Boolean(v))}
                          />
                          <span>{labels.permWrite}</span>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                {labels.cancel}
              </Button>
              <Button type="submit" disabled={!keyName.trim() || !hasAnyPerm}>
                {labels.confirmCreate}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {mintedSecret ? (
        <div className="space-y-2.5 border-b border-border bg-chart-2/10 px-4 py-3.5 @md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <ShieldCheck className="size-4 text-chart-2" />
              <span>{labels.secretBannerTitle}</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setMintedSecret(null)}
              className="h-7 text-xs"
            >
              {labels.dismissSecret}
            </Button>
          </div>
          <p className="text-xs text-pretty text-muted-foreground">{labels.secretBannerHint}</p>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-muted px-3 py-2">
            <code className="break-all font-mono text-xs text-foreground">{mintedSecret}</code>
            <Button type="button" size="sm" variant="outline" onClick={handleCopySecret} className="h-7 text-xs">
              {copied ? <Check className="size-3.5 text-chart-2" /> : <Copy className="size-3.5" />}
              <span>{copied ? labels.copiedSecret : labels.copySecret}</span>
            </Button>
          </div>
        </div>
      ) : null}

      {liveStatus === "error" && vault.errorTitle ? (
        <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-6">
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <div className="text-sm font-medium text-foreground">{vault.errorTitle}</div>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {vault.errorDetail}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="bg-card"
                onClick={() => {
                  if (onRetry) {
                    onRetry();
                  } else {
                    if (keys.length === 0) setKeys(vault.keys);
                    setLiveStatus("ready");
                  }
                }}
              >
                <RotateCw className="size-3.5" />
                {labels.retrySync}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {liveStatus === "loading" ? (
        <div>
          <div className="hidden @2xl:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[24%] pl-6 text-xs">{labels.colName}</TableHead>
                  <TableHead className="w-[19%] text-xs">{labels.colToken}</TableHead>
                  <TableHead className="w-[28%] text-xs">{labels.colScopes}</TableHead>
                  <TableHead className="w-[16%] text-xs">{labels.colActivity}</TableHead>
                  <TableHead className="w-[13%] pr-6 text-right text-xs">{labels.colActions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[0, 1, 2].map((row) => (
                  <TableRow key={row}>
                    <TableCell className="py-3 pl-6">
                      <div className="space-y-1.5">
                        <Skeleton className="h-4 w-36 rounded-md" />
                        <Skeleton className="h-3 w-24 rounded-md" />
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <Skeleton className="h-4 w-28 rounded-md" />
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex gap-1.5">
                        <Skeleton className="h-5 w-24 rounded-md" />
                        <Skeleton className="h-5 w-20 rounded-md" />
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="space-y-1.5">
                        <Skeleton className="h-3.5 w-20 rounded-md" />
                        <Skeleton className="h-3 w-24 rounded-md" />
                      </div>
                    </TableCell>
                    <TableCell className="py-3 pr-6 text-right">
                      <Skeleton className="ml-auto h-7 w-16 rounded-md" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="divide-y divide-border @2xl:hidden">
            {[0, 1, 2].map((row) => (
              <div key={row} className="space-y-2.5 px-4 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-36 rounded-md" />
                    <Skeleton className="h-3.5 w-28 rounded-md" />
                  </div>
                  <Skeleton className="h-7 w-16 rounded-md" />
                </div>
                <div className="flex gap-1.5">
                  <Skeleton className="h-5 w-24 rounded-md" />
                  <Skeleton className="h-5 w-20 rounded-md" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-3.5 w-32 rounded-md" />
                  <Skeleton className="h-3.5 w-24 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : isEmptyState ? (
        <div className="px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <KeyRound className="size-4" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">{labels.emptyDescription}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="size-4" />
                {labels.createKey}
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      ) : (
        <div>
          <div className="hidden @2xl:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[24%] pl-6 text-xs">{labels.colName}</TableHead>
                  <TableHead className="w-[19%] text-xs">{labels.colToken}</TableHead>
                  <TableHead className="w-[28%] text-xs">{labels.colScopes}</TableHead>
                  <TableHead className="w-[16%] text-xs">{labels.colActivity}</TableHead>
                  <TableHead className="w-[13%] pr-6 text-right text-xs">{labels.colActions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keys.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="py-3 pl-6">
                      <div className="truncate font-medium text-foreground">{item.name}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                        {item.expiringSoon ? (
                          <span className="size-2 shrink-0 rounded-full bg-chart-4" />
                        ) : null}
                        <span className={item.expiringSoon ? "font-medium text-foreground" : undefined}>
                          {item.expiryNote}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-0 truncate py-3 font-mono text-xs text-muted-foreground">
                      {item.maskedToken}
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.scopes.map((sc) => (
                          <Badge key={sc} variant="outline" className="font-mono text-xs">
                            {sc}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="text-xs tabular-nums text-foreground">{item.lastUsed}</div>
                      <div className="font-mono text-xs text-muted-foreground">{item.sourceIp}</div>
                    </TableCell>
                    <TableCell className="py-3 pr-6 text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={liveStatus === "error"}
                        onClick={() => setRevokeTarget(item)}
                        className="-mr-2.5 h-8 text-xs text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                        <span>{labels.revoke}</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="divide-y divide-border @2xl:hidden">
            {keys.map((item) => (
              <div key={item.id} className="space-y-2.5 px-4 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">{item.name}</div>
                    <div className="font-mono text-xs text-muted-foreground">{item.maskedToken}</div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={liveStatus === "error"}
                    onClick={() => setRevokeTarget(item)}
                    className="h-7 shrink-0 text-xs text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                    <span>{labels.revoke}</span>
                  </Button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.scopes.map((sc) => (
                    <Badge key={sc} variant="outline" className="font-mono text-xs">
                      {sc}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums text-muted-foreground">
                  <span>
                    {item.lastUsed} · <span className="font-mono">{item.sourceIp}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {item.expiringSoon ? (
                      <span className="size-2 shrink-0 rounded-full bg-chart-4" />
                    ) : null}
                    <span className={item.expiringSoon ? "font-medium text-foreground" : undefined}>
                      {item.expiryNote}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Dialog open={Boolean(revokeTarget)} onOpenChange={(open) => !open && setRevokeTarget(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{labels.revokeTitle}</DialogTitle>
            <DialogDescription>
              {revokeTarget
                ? `${revokeTarget.name} (${revokeTarget.maskedToken}) — ${labels.revokeDescription}`
                : labels.revokeDescription}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setRevokeTarget(null)}>
              {labels.cancel}
            </Button>
            <Button type="button" variant="destructive" onClick={handleConfirmRevoke}>
              {labels.confirmRevoke}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
