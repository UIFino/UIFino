"use client";

import { type FormEvent, useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CircleAlert,
  Code2,
  Columns2,
  Copy,
  Database,
  GitCompareArrows,
  RotateCw,
  Table2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroupTextarea } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface SplitThreadMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly text: string;
  readonly timestamp: string;
  readonly linkedRevisionId?: string;
  readonly linkedLabel?: string;
}

export interface ArtifactSchemaColumn {
  readonly name: string;
  readonly dataType: string;
  readonly constraint: string;
  readonly note: string;
}

export interface ArtifactDiffLine {
  readonly kind: "ctx" | "add" | "del";
  readonly text: string;
}

export interface ArtifactRevision {
  readonly id: string;
  readonly versionLabel: string;
  readonly filename: string;
  readonly summary: string;
  readonly tableName: string;
  readonly rowEstimate: string;
  readonly columns: readonly ArtifactSchemaColumn[];
  readonly codeLines: readonly string[];
  readonly diffLines: readonly ArtifactDiffLine[];
}

export interface ArtifactWorkspaceData {
  readonly title: string;
  readonly subtitle: string;
  readonly defaultRevisionId: string;
  readonly messages: readonly SplitThreadMessage[];
  readonly revisions: readonly ArtifactRevision[];
  readonly starters?: readonly { readonly id: string; readonly label: string; readonly prompt: string }[];
  readonly loadingStep?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
  readonly errorLine?: number;
  readonly fixedRevision?: ArtifactRevision;
}

export interface ArtifactSplitPaneLabels {
  readonly previewTab: string;
  readonly codeTab: string;
  readonly diffTab: string;
  readonly revisionAria: string;
  readonly copyCode: string;
  readonly copiedCode: string;
  readonly colField: string;
  readonly colType: string;
  readonly colRule: string;
  readonly colNote: string;
  readonly promptPlaceholder: string;
  readonly sendPrompt: string;
  readonly userRole: string;
  readonly assistantRole: string;
  readonly justNow: string;
  readonly replyAck: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly emptyAction: string;
  readonly fixAction: string;
}

export interface ArtifactSplitPaneProps {
  readonly workspace: ArtifactWorkspaceData;
  readonly labels: ArtifactSplitPaneLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly defaultTab?: "preview" | "code" | "diff";
  readonly onPromptSubmit?: (prompt: string) => void;
  readonly onRetry?: () => void;
}

export function ArtifactSplitPane({
  workspace,
  labels,
  status = "ready",
  defaultTab = "preview",
  onPromptSubmit,
  onRetry
}: ArtifactSplitPaneProps) {
  const [liveStatus, setLiveStatus] = useState(status);
  const [messages, setMessages] = useState<readonly SplitThreadMessage[]>(workspace.messages);
  const [revisions, setRevisions] = useState<readonly ArtifactRevision[]>(workspace.revisions);
  const [revisionId, setRevisionId] = useState(workspace.defaultRevisionId);
  const [tab, setTab] = useState<string>(defaultTab);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLiveStatus(status);
  }, [status]);

  useEffect(() => {
    setTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    setMessages(workspace.messages);
    setRevisions(workspace.revisions);
    setRevisionId(workspace.defaultRevisionId);
  }, [workspace]);

  const activeRevision = revisions.find((r) => r.id === revisionId) ?? revisions[0];

  const seedFromStarter = (promptText: string) => {
    setMessages([
      {
        id: "u-seed",
        role: "user",
        text: promptText,
        timestamp: labels.justNow
      },
      {
        id: "a-seed",
        role: "assistant",
        text: labels.replyAck,
        timestamp: labels.justNow,
        linkedRevisionId: workspace.defaultRevisionId,
        linkedLabel: revisions[0]?.versionLabel
      }
    ]);
    setLiveStatus("ready");
  };

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || liveStatus === "loading") return;
    onPromptSubmit?.(trimmed);
    const nextUser: SplitThreadMessage = {
      id: `u-${messages.length + 1}`,
      role: "user",
      text: trimmed,
      timestamp: labels.justNow
    };
    const nextAssistant: SplitThreadMessage = {
      id: `a-${messages.length + 2}`,
      role: "assistant",
      text: labels.replyAck,
      timestamp: labels.justNow,
      linkedRevisionId: activeRevision?.id,
      linkedLabel: activeRevision?.versionLabel
    };
    setMessages((prev) => [...prev, nextUser, nextAssistant]);
    setDraft("");
    if (liveStatus === "empty") setLiveStatus("ready");
  };

  const handleApplyFix = () => {
    onRetry?.();
    if (workspace.fixedRevision) {
      setRevisions((prev) =>
        prev.map((rev) => (rev.id === workspace.fixedRevision!.id ? workspace.fixedRevision! : rev))
      );
      setRevisionId(workspace.fixedRevision.id);
    }
    setLiveStatus("ready");
  };

  const handleCopy = () => {
    if (!activeRevision) return;
    const raw = activeRevision.codeLines.join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(raw).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const isSplitAligned = liveStatus !== "empty";

  return (
    <section className="@container w-full max-w-6xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs">
      <div
        className={cn(
          "grid divide-y divide-border @3xl:grid-cols-[minmax(280px,5fr)_minmax(0,7fr)] @3xl:divide-x @3xl:divide-y-0",
          isSplitAligned && "@3xl:grid-rows-[auto_1fr]"
        )}
      >
        <div
          className={cn(
            "flex min-w-0 flex-col justify-between bg-card",
            isSplitAligned && "@3xl:row-span-2 @3xl:grid @3xl:grid-cols-[minmax(0,1fr)] @3xl:grid-rows-subgrid @3xl:justify-normal"
          )}
        >
          <header className="flex flex-col justify-center border-b border-border px-4 py-3.5 @md:px-5">
            <h2 className="font-heading text-base font-medium text-balance text-foreground @md:text-lg">
              {workspace.title}
            </h2>
            <p className="text-xs text-pretty text-muted-foreground">{workspace.subtitle}</p>
          </header>

          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div className="divide-y divide-border">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "space-y-2 px-4 py-3.5 text-sm @md:px-5",
                    msg.role === "user" ? "bg-muted/35" : "bg-card"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {msg.role === "user" ? labels.userRole : labels.assistantRole}
                    </span>
                    <span className="font-mono tabular-nums">{msg.timestamp}</span>
                  </div>
                  <p className="leading-relaxed text-pretty text-foreground/90">{msg.text}</p>
                  {msg.linkedRevisionId && msg.linkedLabel ? (
                    <button
                      type="button"
                      onClick={() => {
                        setRevisionId(msg.linkedRevisionId!);
                        if (liveStatus !== "ready") setLiveStatus("ready");
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                        revisionId === msg.linkedRevisionId && liveStatus === "ready"
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Database className="size-3.5" />
                      <span>{msg.linkedLabel}</span>
                    </button>
                  ) : null}
                </div>
              ))}

              {liveStatus === "loading" && workspace.loadingStep ? (
                <div className="flex items-center gap-2 bg-muted/25 px-4 py-3.5 text-xs text-muted-foreground @md:px-5">
                  <Spinner className="size-3.5 text-foreground" />
                  <span>{workspace.loadingStep}</span>
                </div>
              ) : null}

              {liveStatus === "empty" && workspace.starters && workspace.starters.length > 0 ? (
                <div className="divide-y divide-border @3xl:border-b @3xl:border-border">
                  {workspace.starters.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => seedFromStarter(st.prompt)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted/50 @md:px-5"
                    >
                      <span className="text-pretty">{st.label}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              onSubmit={handleSend}
              className="border-t border-border bg-muted/20 px-4 py-3 transition-colors focus-within:bg-muted/35 focus-within:ring-2 focus-within:ring-ring/40 focus-within:ring-inset @md:px-5"
            >
              <InputGroupTextarea
                value={draft}
                disabled={liveStatus === "loading"}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={labels.promptPlaceholder}
                rows={2}
                className="min-h-14 w-full px-0 py-1 text-sm"
              />
              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  size="sm"
                  disabled={liveStatus === "loading" || draft.trim().length === 0}
                  className="h-8 gap-1.5"
                >
                  <span>{labels.sendPrompt}</span>
                  <ArrowUp className="size-3.5" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {liveStatus === "empty" ? (
          <div className="flex min-w-0 items-center justify-center bg-card p-6 @md:p-10">
            <Empty className="rounded-none border-0 px-4 py-8">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Columns2 className="size-4" />
                </EmptyMedia>
                <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
                <EmptyDescription className="text-pretty">
                  {labels.emptyDescription}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    if (messages.length === 0 && workspace.starters?.[0]) {
                      seedFromStarter(workspace.starters[0].prompt);
                    } else {
                      setLiveStatus("ready");
                    }
                  }}
                >
                  {labels.emptyAction}
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        ) : (
          <Tabs
            value={tab}
            onValueChange={setTab}
            className="flex min-w-0 flex-col gap-0 bg-card @3xl:row-span-2 @3xl:grid @3xl:grid-rows-subgrid"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/25 px-4 py-2.5 @md:px-5">
              <div className="flex items-center gap-2">
                {revisions.length > 1 ? (
                  <Select
                    value={revisionId}
                    onValueChange={setRevisionId}
                    disabled={liveStatus === "loading"}
                  >
                    <SelectTrigger size="sm" aria-label={labels.revisionAria} className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {revisions.map((rev) => (
                        <SelectItem key={rev.id} value={rev.id}>
                          {rev.versionLabel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : null}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={liveStatus === "loading"}
                onClick={handleCopy}
                className="h-8 text-xs @xl:order-last"
              >
                {copied ? <Check className="size-3.5 text-chart-2" /> : <Copy className="size-3.5" />}
                <span>{copied ? labels.copiedCode : labels.copyCode}</span>
              </Button>

              <TabsList className="h-8 w-full @xl:ml-auto @xl:w-auto">
                <TabsTrigger
                  value="preview"
                  disabled={liveStatus === "loading"}
                  className="flex-1 gap-1.5 px-2.5 text-xs text-foreground/85 data-[state=active]:text-foreground @xl:flex-none"
                >
                  <Table2 className="size-3.5" />
                  <span>{labels.previewTab}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="code"
                  disabled={liveStatus === "loading"}
                  className="flex-1 gap-1.5 px-2.5 text-xs text-foreground/85 data-[state=active]:text-foreground @xl:flex-none"
                >
                  <Code2 className="size-3.5" />
                  <span>{labels.codeTab}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="diff"
                  disabled={liveStatus === "loading"}
                  className="flex-1 gap-1.5 px-2.5 text-xs text-foreground/85 data-[state=active]:text-foreground @xl:flex-none"
                >
                  <GitCompareArrows className="size-3.5" />
                  <span>{labels.diffTab}</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="min-w-0">
              {liveStatus === "error" && workspace.errorTitle ? (
                <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-5">
                  <div className="flex items-start gap-2.5">
                    <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-foreground">
                          {workspace.errorTitle}
                        </div>
                        <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                          {workspace.errorDetail}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="bg-card"
                        onClick={handleApplyFix}
                      >
                        <RotateCw className="size-3.5" />
                        {labels.fixAction}
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}

              {liveStatus === "loading" ? (
                <div className="space-y-3 p-4 @md:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-5 w-48 rounded-md" />
                    <Skeleton className="h-5 w-28 rounded-md" />
                  </div>
                  <Skeleton className="h-9 w-full rounded-md" />
                  <Skeleton className="h-9 w-full rounded-md" />
                  <Skeleton className="h-9 w-full rounded-md" />
                  <Skeleton className="h-9 w-4/5 rounded-md" />
                </div>
              ) : activeRevision ? (
                <>
                  <div className="flex flex-col items-start gap-2 border-b border-border px-4 py-3 @xl:flex-row @xl:items-start @xl:justify-between @xl:gap-4 @md:px-5">
                    <div className="w-full min-w-0 space-y-0.5 @xl:flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <span className="break-all font-mono text-xs font-semibold text-foreground">
                          {activeRevision.tableName}
                        </span>
                        <span className="max-w-full truncate font-mono text-xs text-muted-foreground">
                          {activeRevision.filename}
                        </span>
                      </div>
                      <p className="text-xs text-pretty text-muted-foreground">
                        {activeRevision.summary}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 font-mono text-xs">
                      {activeRevision.rowEstimate}
                    </Badge>
                  </div>

                  <TabsContent value="preview" className="mt-0">
                    <div className="hidden @md:block">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="pl-5 text-xs">{labels.colField}</TableHead>
                            <TableHead className="text-xs">{labels.colType}</TableHead>
                            <TableHead className="text-xs">{labels.colRule}</TableHead>
                            <TableHead className="pr-5 text-xs">{labels.colNote}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {activeRevision.columns.map((col) => (
                            <TableRow key={col.name}>
                              <TableCell className="py-3 pl-5 font-mono text-xs font-medium text-foreground">
                                {col.name}
                              </TableCell>
                              <TableCell className="py-3 font-mono text-xs text-muted-foreground">
                                {col.dataType}
                              </TableCell>
                              <TableCell className="py-3">
                                <Badge variant="outline" className="font-mono text-xs">
                                  {col.constraint}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-3 pr-5 text-xs text-muted-foreground">
                                {col.note}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="divide-y divide-border @md:hidden">
                      {activeRevision.columns.map((col) => (
                        <div key={col.name} className="space-y-1 px-4 py-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-foreground">
                              {col.name}
                            </span>
                            <Badge variant="outline" className="font-mono text-xs">
                              {col.constraint}
                            </Badge>
                          </div>
                          <div className="font-mono text-xs text-muted-foreground">{col.dataType}</div>
                          <p className="text-xs text-muted-foreground">{col.note}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="code" className="mt-0">
                    <div className="overflow-x-auto py-3 font-mono text-xs leading-6">
                      {activeRevision.codeLines.map((line, idx) => {
                        const isErrLine =
                          liveStatus === "error" && workspace.errorLine === idx + 1;
                        return (
                          <div
                            key={`${activeRevision.id}-l-${idx}`}
                            className={cn(
                              "flex gap-3 px-4 @md:px-5",
                              isErrLine && "bg-destructive/15 font-medium text-foreground"
                            )}
                          >
                            <span className="w-5 shrink-0 text-right text-muted-foreground select-none">
                              {idx + 1}
                            </span>
                            <span className="break-words whitespace-pre-wrap text-foreground @md:break-normal @md:whitespace-pre">
                              {line}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="diff" className="mt-0">
                    <div className="overflow-x-auto py-3 font-mono text-xs leading-6">
                      {activeRevision.diffLines.map((d, idx) => (
                        <div
                          key={`${activeRevision.id}-d-${idx}`}
                          className={cn(
                            "flex gap-2.5 px-4 @md:px-5",
                            d.kind === "add" && "bg-chart-2/15 text-foreground",
                            d.kind === "del" && "bg-destructive/15 text-foreground",
                            d.kind === "ctx" && "text-muted-foreground"
                          )}
                        >
                          <span className="w-3 shrink-0 font-semibold select-none">
                            {d.kind === "add" ? "+" : d.kind === "del" ? "-" : " "}
                          </span>
                          <span className="break-words whitespace-pre-wrap @md:break-normal @md:whitespace-pre">
                            {d.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </>
              ) : null}
            </div>
          </Tabs>
        )}
      </div>
    </section>
  );
}
