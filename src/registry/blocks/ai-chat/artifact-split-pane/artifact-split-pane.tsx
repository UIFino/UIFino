"use client";

import { type FormEvent, type KeyboardEvent, useState } from "react";
import { ArrowUp, Check, CircleAlert, Copy, FileCode2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type ArtifactSplitPaneStatus = "ready" | "loading" | "empty" | "error";
export type ArtifactTab = "preview" | "code" | "diff";

export interface ArtifactRouteRule { readonly route: string; readonly limit: string; readonly window: string }
export interface ArtifactDiffLine { readonly kind: "ctx" | "add" | "del"; readonly text: string }
export interface ArtifactMessage { readonly id: string; readonly role: "user" | "assistant"; readonly text: string; readonly revisionId?: string }
export interface ArtifactStarter { readonly id: string; readonly label: string; readonly prompt: string }

export interface ArtifactRevision {
  readonly id: string;
  readonly version: string;
  readonly filename: string;
  readonly rules: readonly ArtifactRouteRule[];
  readonly codeLines: readonly string[];
  readonly diffLines: readonly ArtifactDiffLine[];
}

export interface ArtifactWorkspace {
  readonly title: string;
  readonly revisions: readonly ArtifactRevision[];
  readonly defaultRevisionId?: string;
  readonly fixedRevision?: ArtifactRevision;
  readonly messages: readonly ArtifactMessage[];
  readonly starters?: readonly ArtifactStarter[];
  readonly loadingText?: string;
  readonly errorLine?: number;
  readonly errorMessage?: string;
}

export interface ArtifactSplitPaneLabels {
  readonly previewTab: string;
  readonly codeTab: string;
  readonly diffTab: string;
  readonly versionAria: string;
  readonly copy: string;
  readonly copied: string;
  readonly colRoute: string;
  readonly colLimit: string;
  readonly colWindow: string;
  readonly promptPlaceholder: string;
  readonly sendAria: string;
  readonly replyAck: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly emptyAction: string;
  readonly fixAction: string;
}

export interface ArtifactSplitPaneProps {
  readonly workspace: ArtifactWorkspace;
  readonly status?: ArtifactSplitPaneStatus;
  readonly defaultTab?: ArtifactTab;
  readonly labels: ArtifactSplitPaneLabels;
  readonly onSendPrompt?: (prompt: string) => void;
  readonly className?: string;
}

export function ArtifactSplitPane({ workspace, status = "ready", defaultTab = "preview", labels, onSendPrompt, className }: ArtifactSplitPaneProps) {
  const [revisions, setRevisions] = useState<readonly ArtifactRevision[]>(workspace.revisions);
  const [revId, setRevId] = useState(workspace.defaultRevisionId ?? workspace.revisions[0]?.id ?? "");
  const [tab, setTab] = useState<ArtifactTab>(defaultTab);
  const [messages, setMessages] = useState<readonly ArtifactMessage[]>(workspace.messages);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [activated, setActivated] = useState(false);

  const isLoading = status === "loading";
  const isEmpty = status === "empty" && !activated && messages.length === 0;
  const hasError = status === "error" && !fixed;
  const activeRev = revisions.find((item) => item.id === revId) ?? revisions[0];

  const submitPrompt = (rawText: string) => {
    const clean = rawText.trim();
    if (!clean || isLoading) return;
    const latestId = revisions[0]?.id;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: clean },
      { id: `a-${Date.now() + 1}`, role: "assistant", text: labels.replyAck, revisionId: latestId }
    ]);
    if (latestId) setRevId(latestId);
    setActivated(true);
    setDraft("");
    onSendPrompt?.(clean);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitPrompt(draft);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      submitPrompt(draft);
    }
  };

  const handleCopy = () => {
    if (!activeRev) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) void navigator.clipboard.writeText(activeRev.codeLines.join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleFix = () => {
    if (workspace.fixedRevision) {
      const fixedRev = workspace.fixedRevision;
      setRevisions((prev) => prev.map((item) => (item.id === fixedRev.id ? fixedRev : item)));
      setRevId(fixedRev.id);
    }
    setFixed(true);
  };

  return (
    <div className={cn("@container mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs", className)}>
      <div className="grid grid-cols-1 @3xl:grid-cols-[minmax(260px,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col border-b border-border @3xl:border-r @3xl:border-b-0">
          <div className="flex h-11 items-center justify-between border-b border-border px-4">
            <h2 className="truncate text-sm font-medium text-foreground">{workspace.title}</h2>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4">
            {isEmpty ? (
              <div className="flex flex-1 flex-col justify-center gap-2">
                {(workspace.starters ?? []).map((starter) => (
                  <button
                    key={starter.id}
                    type="button"
                    onClick={() => submitPrompt(starter.prompt)}
                    className="rounded-lg bg-muted/60 px-3 py-2 text-left text-xs text-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {starter.label}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((msg) => {
                const linked = msg.revisionId ? revisions.find((r) => r.id === msg.revisionId) : undefined;
                return msg.role === "user" ? (
                  <div key={msg.id} className="ml-auto max-w-[88%] rounded-xl bg-muted px-3 py-2 text-sm leading-relaxed text-foreground">
                    {msg.text}
                  </div>
                ) : (
                  <div key={msg.id} className="flex flex-col items-start gap-2 text-sm leading-relaxed text-foreground">
                    <p>{msg.text}</p>
                    {linked && (
                      <button
                        type="button"
                        onClick={() => setRevId(linked.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                          linked.id === activeRev?.id ? "bg-primary/12 text-primary" : "bg-muted text-foreground hover:bg-accent"
                        )}
                      >
                        <FileCode2 className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-mono">{linked.filename}</span>
                        <span className="opacity-70">· {linked.version}</span>
                      </button>
                    )}
                  </div>
                );
              })
            )}

            {isLoading && workspace.loadingText && (
              <div role="status" aria-live="polite" className="flex items-center gap-2 text-xs text-muted-foreground">
                <Spinner className="size-3.5" />
                <span>{workspace.loadingText}</span>
              </div>
            )}
          </div>

          <form onSubmit={handleFormSubmit} className="border-t border-border p-3">
            <InputGroup className="rounded-lg bg-background">
              <InputGroupTextarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                disabled={isLoading}
                aria-label={labels.promptPlaceholder}
                placeholder={labels.promptPlaceholder}
                className="min-h-9 px-3 py-2 text-sm"
              />
              <InputGroupAddon align="inline-end" className="pr-2">
                <InputGroupButton type="submit" variant="default" size="icon-xs" disabled={isLoading || draft.trim().length === 0} aria-label={labels.sendAria} className="rounded-full">
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </div>

        <div className="flex min-w-0 flex-col">
          {isEmpty || !activeRev ? (
            <Empty className="min-h-72 border-0">
              <EmptyHeader>
                <EmptyMedia variant="icon"><FileCode2 className="size-5" aria-hidden="true" /></EmptyMedia>
                <EmptyTitle className="text-base">{labels.emptyTitle}</EmptyTitle>
                <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button type="button" variant="outline" size="sm" onClick={() => (workspace.starters?.[0] ? submitPrompt(workspace.starters[0].prompt) : setActivated(true))}>
                  {labels.emptyAction}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <Tabs value={tab} onValueChange={(val) => setTab(val as ArtifactTab)} className="flex min-w-0 flex-1 flex-col gap-0">
              <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/20 px-3 py-1.5">
                <div className="flex min-w-0 items-center gap-2">
                  <FileCode2 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="truncate font-mono text-xs font-medium text-foreground">{activeRev.filename}</span>
                  <Select value={activeRev.id} onValueChange={setRevId} disabled={isLoading}>
                    <SelectTrigger size="sm" aria-label={labels.versionAria} className="h-7 gap-1 px-2 text-xs shadow-none"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {revisions.map((rev) => (
                        <SelectItem key={rev.id} value={rev.id} className="text-xs">{rev.version}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <TabsList className="h-7 p-0.5">
                    <TabsTrigger value="preview" className="px-2.5 text-xs text-foreground/75 data-[state=active]:text-foreground">{labels.previewTab}</TabsTrigger>
                    <TabsTrigger value="code" className="px-2.5 text-xs text-foreground/75 data-[state=active]:text-foreground">{labels.codeTab}</TabsTrigger>
                    <TabsTrigger value="diff" className="px-2.5 text-xs text-foreground/75 data-[state=active]:text-foreground">{labels.diffTab}</TabsTrigger>
                  </TabsList>
                  <Button type="button" variant="ghost" size="icon-xs" disabled={isLoading} onClick={handleCopy} aria-label={copied ? labels.copied : labels.copy} className="size-7 text-muted-foreground hover:text-foreground">
                    {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                  </Button>
                </div>
              </div>

              {hasError && workspace.errorMessage && (
                <div role="alert" className="flex items-center justify-between gap-2 border-b border-destructive/20 bg-destructive/10 px-3.5 py-2 text-xs text-destructive">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{workspace.errorMessage}</span>
                  </span>
                  <Button type="button" variant="outline" size="xs" onClick={handleFix} className="shrink-0 text-foreground">{labels.fixAction}</Button>
                </div>
              )}

              {isLoading ? (
                <div className="flex flex-col gap-2.5 p-4">
                  <Skeleton className="h-4 w-2/5" />
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-3/5" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <>
                  <TabsContent value="preview" className="mt-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="px-4 text-xs text-muted-foreground">{labels.colRoute}</TableHead>
                          <TableHead className="px-4 text-xs text-muted-foreground">{labels.colLimit}</TableHead>
                          <TableHead className="px-4 text-right text-xs text-muted-foreground">{labels.colWindow}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {activeRev.rules.map((rule) => (
                          <TableRow key={rule.route}>
                            <TableCell className="px-4 py-2.5 font-mono text-xs text-foreground">{rule.route}</TableCell>
                            <TableCell className="px-4 py-2.5 font-mono text-xs tabular-nums text-foreground">{rule.limit}</TableCell>
                            <TableCell className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted-foreground">{rule.window}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  <TabsContent value="code" className="mt-0">
                    <div className="overflow-x-auto py-3 font-mono text-xs leading-6">
                      {activeRev.codeLines.map((line, index) => {
                        const lineNo = index + 1;
                        return (
                          <div key={`${activeRev.id}-${lineNo}`} className={cn("flex px-3.5", hasError && workspace.errorLine === lineNo && "bg-destructive/15 text-destructive")}>
                            <span className="w-7 shrink-0 pr-3 text-right tabular-nums text-muted-foreground select-none">{lineNo}</span>
                            <span className="whitespace-pre">{line || " "}</span>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="diff" className="mt-0">
                    <div className="overflow-x-auto py-3 font-mono text-xs leading-6">
                      {activeRev.diffLines.map((line, index) => (
                        <div key={`${activeRev.id}-d-${index}`} className={cn("flex px-3.5", line.kind === "add" && "bg-chart-2/15 text-foreground", line.kind === "del" && "bg-destructive/15 text-muted-foreground")}>
                          <span className="w-5 shrink-0 text-muted-foreground select-none">{line.kind === "add" ? "+" : line.kind === "del" ? "-" : " "}</span>
                          <span className="whitespace-pre">{line.text}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </>
              )}
            </Tabs>
          )}
        </div>
      </div>
    </div>
  );
}
