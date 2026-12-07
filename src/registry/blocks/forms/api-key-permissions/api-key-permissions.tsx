"use client";

import { type FormEvent, useId, useState } from "react";
import { Check, CircleAlert, Copy, KeyRound, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type ApiKeyPermissionsStatus = "ready" | "loading" | "empty" | "error";

export interface ApiKeyResource { readonly id: string; readonly label: string }
export interface ApiKeyExpiryOption { readonly value: string; readonly label: string }

export interface ApiKeyRecord {
  readonly id: string;
  readonly name: string;
  readonly maskedToken: string;
  readonly permission: string;
  readonly lastUsed: string;
}

export interface ApiKeyVaultData {
  readonly secretPrefix?: string;
  readonly resources: readonly ApiKeyResource[];
  readonly expiryOptions: readonly ApiKeyExpiryOption[];
  readonly keys: readonly ApiKeyRecord[];
  readonly errorMessage?: string;
}

export interface ApiKeyPermissionsLabels {
  readonly title: string;
  readonly createKey: string;
  readonly dialogTitle: string;
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly permissionsLabel: string;
  readonly permRead: string;
  readonly permWrite: string;
  readonly expiryLabel: string;
  readonly cancel: string;
  readonly confirmCreate: string;
  readonly secretOnce: string;
  readonly copySecret: string;
  readonly copiedSecret: string;
  readonly dismissSecret: string;
  readonly colName: string;
  readonly colToken: string;
  readonly colPermission: string;
  readonly colLastUsed: string;
  readonly revoke: string;
  readonly revokeTitle: string;
  readonly revokeDescription: string;
  readonly confirmRevoke: string;
  readonly permFull: string;
  readonly permReadWrite: string;
  readonly permReadOnly: string;
  readonly neverUsed: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly retry: string;
}

export interface ApiKeyPermissionsProps {
  readonly vault: ApiKeyVaultData;
  readonly status?: ApiKeyPermissionsStatus;
  readonly labels: ApiKeyPermissionsLabels;
  readonly onCreateKey?: (draft: { readonly name: string; readonly expiration: string; readonly scopes: readonly string[] }) => void;
  readonly onRevokeKey?: (keyId: string) => void;
  readonly className?: string;
}

type ResourceAccess = Record<string, { read: boolean; write: boolean }>;

const buildDefaultMatrix = (resources: readonly ApiKeyResource[]): ResourceAccess =>
  Object.fromEntries(resources.map((res, idx) => [res.id, { read: true, write: idx === 0 }]));

export function ApiKeyPermissions({ vault, status = "ready", labels, onCreateKey, onRevokeKey, className }: ApiKeyPermissionsProps) {
  const baseId = useId();
  const [keys, setKeys] = useState<readonly ApiKeyRecord[]>(status === "empty" ? [] : vault.keys);
  const [createOpen, setCreateOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<ApiKeyRecord | null>(null);
  const [keyName, setKeyName] = useState("");
  const [expiration, setExpiration] = useState(vault.expiryOptions[0]?.value ?? "never");
  const [matrix, setMatrix] = useState<ResourceAccess>(() => buildDefaultMatrix(vault.resources));
  const [mintedSecret, setMintedSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorCleared, setErrorCleared] = useState(false);

  const isLoading = status === "loading";
  const showError = status === "error" && !errorCleared && Boolean(vault.errorMessage);
  const canCreate = keyName.trim().length > 0 && Object.values(matrix).some((row) => row.read || row.write);

  const toggleAccess = (id: string, level: "read" | "write", checked: boolean) => {
    setMatrix((prev) => {
      const cur = prev[id] ?? { read: false, write: false };
      const next = level === "write" ? { read: checked ? true : cur.read, write: checked } : { read: checked, write: checked ? cur.write : false };
      return { ...prev, [id]: next };
    });
  };

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canCreate) return;
    const prefix = vault.secretPrefix ?? "sk_live_";
    const suffix = String(1840 + keys.length * 137).slice(-4);
    const fullSecret = `${prefix}9f2c7a4e1b8d30${suffix}`;
    const rows = vault.resources.map((res) => matrix[res.id] ?? { read: false, write: false });
    const permission =
      rows.length > 0 && rows.every((r) => r.write)
        ? labels.permFull
        : rows.some((r) => r.write)
          ? labels.permReadWrite
          : labels.permReadOnly;
    const scopes = vault.resources.flatMap((res) => {
      const row = matrix[res.id];
      if (!row) return [];
      return row.write ? [`${res.id}:write`] : row.read ? [`${res.id}:read`] : [];
    });

    setKeys((prev) => [
      { id: `key-${Date.now()}`, name: keyName.trim(), maskedToken: `${prefix}••••${suffix}`, permission, lastUsed: labels.neverUsed },
      ...prev
    ]);
    setMintedSecret(fullSecret);
    setCopied(false);
    setCreateOpen(false);
    onCreateKey?.({ name: keyName.trim(), expiration, scopes });
    setKeyName("");
    setMatrix(buildDefaultMatrix(vault.resources));
  };

  const handleCopySecret = () => {
    if (!mintedSecret) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) void navigator.clipboard.writeText(mintedSecret);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleConfirmRevoke = () => {
    if (!revokeTarget) return;
    setKeys((prev) => prev.filter((item) => item.id !== revokeTarget.id));
    onRevokeKey?.(revokeTarget.id);
    setRevokeTarget(null);
  };

  return (
    <section className={cn("@container mx-auto w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{labels.title}</h2>
          {!isLoading && <span className="text-xs tabular-nums text-muted-foreground">{keys.length}</span>}
        </div>
        <Button type="button" size="sm" disabled={isLoading} onClick={() => setCreateOpen(true)}>
          <Plus className="size-3.5" aria-hidden="true" />
          <span>{labels.createKey}</span>
        </Button>
      </div>

      {showError && vault.errorMessage && (
        <div role="alert" className="flex items-center justify-between gap-2 border-b border-destructive/20 bg-destructive/10 px-4 py-2 text-xs text-destructive">
          <span className="flex min-w-0 items-center gap-1.5">
            <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{vault.errorMessage}</span>
          </span>
          <Button type="button" variant="outline" size="xs" onClick={() => setErrorCleared(true)} className="shrink-0 text-foreground">
            {labels.retry}
          </Button>
        </div>
      )}

      {mintedSecret && (
        <div role="status" aria-live="polite" className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <KeyRound className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <code className="truncate font-mono text-foreground select-all">{mintedSecret}</code>
            <span className="hidden text-muted-foreground @sm:inline">· {labels.secretOnce}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button type="button" variant="secondary" size="xs" onClick={handleCopySecret}>
              {copied ? <Check className="size-3" aria-hidden="true" /> : <Copy className="size-3" aria-hidden="true" />}
              <span>{copied ? labels.copiedSecret : labels.copySecret}</span>
            </Button>
            <Button type="button" variant="ghost" size="icon-xs" aria-label={labels.dismissSecret} onClick={() => setMintedSecret(null)}>
              <X className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="divide-y divide-border">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-center justify-between gap-4 px-4 py-3.5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="hidden h-5 w-20 @sm:block" />
              <Skeleton className="h-6 w-14" />
            </div>
          ))}
        </div>
      ) : keys.length === 0 ? (
        <Empty className="border-0 py-10">
          <EmptyHeader>
            <EmptyMedia variant="icon"><KeyRound className="size-5" aria-hidden="true" /></EmptyMedia>
            <EmptyTitle className="text-base">{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" variant="outline" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="size-3.5" aria-hidden="true" />
              <span>{labels.createKey}</span>
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="px-4 text-xs text-muted-foreground">{labels.colName}</TableHead>
              <TableHead className="text-xs text-muted-foreground">{labels.colToken}</TableHead>
              <TableHead className="hidden text-xs text-muted-foreground @sm:table-cell">{labels.colPermission}</TableHead>
              <TableHead className="hidden text-xs text-muted-foreground @md:table-cell">{labels.colLastUsed}</TableHead>
              <TableHead className="px-4 text-right text-xs text-muted-foreground"><span className="sr-only">{labels.revoke}</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="px-4 py-3 font-medium text-foreground">{item.name}</TableCell>
                <TableCell className="py-3 font-mono text-xs text-muted-foreground">{item.maskedToken}</TableCell>
                <TableCell className="hidden py-3 @sm:table-cell">
                  <Badge variant="outline" className="font-normal">{item.permission}</Badge>
                </TableCell>
                <TableCell className="hidden py-3 text-xs tabular-nums text-muted-foreground @md:table-cell">{item.lastUsed}</TableCell>
                <TableCell className="px-4 py-3 text-right">
                  <Button type="button" variant="ghost" size="xs" onClick={() => setRevokeTarget(item)} className="text-muted-foreground hover:text-destructive">
                    {labels.revoke}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base">{labels.dialogTitle}</DialogTitle>
            <DialogDescription className="sr-only">{labels.dialogTitle}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor={`${baseId}-name`}>{labels.nameLabel}</Label>
              <Input id={`${baseId}-name`} value={keyName} onChange={(event) => setKeyName(event.target.value)} placeholder={labels.namePlaceholder} autoComplete="off" />
            </div>

            <div className="grid gap-1.5">
              <span className="text-sm font-medium text-foreground">{labels.permissionsLabel}</span>
              <div className="divide-y divide-border rounded-lg border border-border">
                {vault.resources.map((res) => {
                  const row = matrix[res.id] ?? { read: false, write: false };
                  return (
                    <div key={res.id} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
                      <span className="text-foreground">{res.label}</span>
                      <div className="flex items-center gap-4">
                        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
                          <Checkbox checked={row.read} onCheckedChange={(val) => toggleAccess(res.id, "read", val === true)} />
                          <span>{labels.permRead}</span>
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
                          <Checkbox checked={row.write} onCheckedChange={(val) => toggleAccess(res.id, "write", val === true)} />
                          <span>{labels.permWrite}</span>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor={`${baseId}-expiry`}>{labels.expiryLabel}</Label>
              <Select value={expiration} onValueChange={setExpiration}>
                <SelectTrigger id={`${baseId}-expiry`} className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {vault.expiryOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>{labels.cancel}</Button>
              <Button type="submit" disabled={!canCreate}>{labels.confirmCreate}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={revokeTarget !== null} onOpenChange={(open) => !open && setRevokeTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base">{labels.revokeTitle}</DialogTitle>
            <DialogDescription>
              {revokeTarget ? `${revokeTarget.name} — ${labels.revokeDescription}` : labels.revokeDescription}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setRevokeTarget(null)}>{labels.cancel}</Button>
            <Button type="button" variant="destructive" onClick={handleConfirmRevoke}>{labels.confirmRevoke}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
