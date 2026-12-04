"use client";

import { type ChangeEvent, type FormEvent, type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  CircleAlert,
  FileSpreadsheet,
  FileText,
  Paperclip,
  RotateCw,
  Square,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroupTextarea } from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface PromptModelOption {
  readonly id: string;
  readonly name: string;
  readonly badge: string;
  readonly contextWindow: string;
}

export interface PromptAttachment {
  readonly id: string;
  readonly name: string;
  readonly size: string;
  readonly kind: "pdf" | "sheet" | "doc";
  readonly pagesOrRows?: string;
  readonly tokens?: number;
  readonly invalid?: boolean;
}

export interface PromptStarterItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly prompt: string;
}

export interface PromptComposerInitial {
  readonly heading: string;
  readonly subheading: string;
  readonly defaultModelId: string;
  readonly defaultPrompt?: string;
  readonly citeStandards?: boolean;
  readonly baseTokens: number;
  readonly attachments: readonly PromptAttachment[];
  readonly sampleAttachment?: PromptAttachment;
  readonly loadingNote?: string;
  readonly errorTitle?: string;
  readonly errorDetail?: string;
}

export interface PromptComposerLabels {
  readonly placeholder: string;
  readonly attach: string;
  readonly removeAttachment: string;
  readonly citeToggle: string;
  readonly modelAria: string;
  readonly send: string;
  readonly stop: string;
  readonly startersHeading: string;
  readonly sentNotice: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
  readonly loadTemplate: string;
  readonly removeInvalid: string;
  readonly removeAndSend: string;
  readonly retrySend: string;
}

export interface PromptComposerProps {
  readonly models: readonly PromptModelOption[];
  readonly initial: PromptComposerInitial;
  readonly starters: readonly PromptStarterItem[];
  readonly labels: PromptComposerLabels;
  readonly status?: "ready" | "loading" | "empty" | "error";
  readonly onSubmit?: (payload: {
    readonly prompt: string;
    readonly modelId: string;
    readonly citeStandards: boolean;
    readonly attachmentIds: readonly string[];
  }) => void;
}

function AttachmentIcon({
  kind,
  invalid
}: {
  readonly kind: PromptAttachment["kind"];
  readonly invalid?: boolean;
}) {
  if (invalid) return <CircleAlert className="size-4 shrink-0 text-destructive" />;
  if (kind === "sheet") return <FileSpreadsheet className="size-4 shrink-0 text-chart-2" />;
  return <FileText className="size-4 shrink-0 text-muted-foreground" />;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function PromptComposer({
  models,
  initial,
  starters,
  labels,
  status = "ready",
  onSubmit
}: PromptComposerProps) {
  const [liveStatus, setLiveStatus] = useState(status);
  const [prompt, setPrompt] = useState(initial.defaultPrompt ?? "");
  const [modelId, setModelId] = useState(initial.defaultModelId);
  const [citeStandards, setCiteStandards] = useState(Boolean(initial.citeStandards));
  const [files, setFiles] = useState<readonly PromptAttachment[]>(initial.attachments);
  const [lastSubmitted, setLastSubmitted] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadSeqRef = useRef(0);

  useEffect(() => {
    setLiveStatus(status);
  }, [status]);

  useEffect(() => {
    setPrompt(initial.defaultPrompt ?? "");
    setModelId(initial.defaultModelId);
    setCiteStandards(Boolean(initial.citeStandards));
    setFiles(initial.attachments);
    setLastSubmitted(null);
  }, [initial]);

  const selectedModel = models.find((m) => m.id === modelId) ?? models[0];
  const hasInvalidFile = files.some((f) => f.invalid);
  const isBusy = liveStatus === "loading";
  const canSend = !isBusy && !hasInvalidFile && prompt.trim().length > 0;

  const formattedTokens = useMemo(() => {
    const attachmentTokens = files.reduce((sum, f) => sum + (f.invalid ? 0 : (f.tokens ?? 1200)), 0);
    const promptTokens = prompt.trim().length > 0 ? Math.max(12, Math.ceil(prompt.trim().length / 3.5)) : 0;
    const total = initial.baseTokens + attachmentTokens + promptTokens;
    return new Intl.NumberFormat("en-US").format(total);
  }, [files, initial.baseTokens, prompt]);

  const submitWithFiles = (activeFiles: readonly PromptAttachment[]) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    onSubmit?.({
      prompt: trimmed,
      modelId,
      citeStandards,
      attachmentIds: activeFiles.map((f) => f.id)
    });
    setLastSubmitted(trimmed);
    setLiveStatus("ready");
  };

  const handleSubmit = (event?: FormEvent) => {
    event?.preventDefault();
    if (!canSend) return;
    submitWithFiles(files);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleAttachClick = () => {
    if (
      initial.sampleAttachment &&
      !files.some((f) => f.id === initial.sampleAttachment?.id)
    ) {
      setFiles((prev) => [...prev, initial.sampleAttachment!]);
      if (liveStatus === "empty") setLiveStatus("ready");
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? []);
    if (picked.length === 0) return;
    const mapped: PromptAttachment[] = picked.map((file) => {
      uploadSeqRef.current += 1;
      const lower = file.name.toLowerCase();
      const kind: PromptAttachment["kind"] =
        lower.endsWith(".csv") || lower.endsWith(".xlsx")
          ? "sheet"
          : lower.endsWith(".pdf")
            ? "pdf"
            : "doc";
      return {
        id: `local-${uploadSeqRef.current}`,
        name: file.name,
        size: formatBytes(file.size),
        kind,
        tokens: Math.max(400, Math.round(file.size / 320))
      };
    });
    setFiles((prev) => [...prev, ...mapped]);
    if (liveStatus === "empty") setLiveStatus("ready");
    event.target.value = "";
  };

  const handleRemoveFile = (id: string) => {
    const next = files.filter((f) => f.id !== id);
    setFiles(next);
    if (liveStatus === "error" && !next.some((f) => f.invalid)) {
      setLiveStatus("ready");
    }
  };

  const handleRemoveInvalid = () => {
    setFiles((prev) => prev.filter((f) => !f.invalid));
    setLiveStatus("ready");
  };

  const handleResolveAndSend = () => {
    const cleanFiles = files.filter((f) => !f.invalid);
    setFiles(cleanFiles);
    setLiveStatus("ready");
    if (prompt.trim().length > 0) {
      submitWithFiles(cleanFiles);
    }
  };

  return (
    <section className="@container w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="sr-only"
        onChange={handleFileChange}
      />

      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 @md:px-6">
        <div className="min-w-0 space-y-1">
          <h2 className="font-heading text-lg font-medium text-balance text-foreground @md:text-xl">
            {initial.heading}
          </h2>
          <p className="text-sm text-pretty text-muted-foreground">{initial.subheading}</p>
        </div>
        {selectedModel ? (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono tabular-nums">
              {formattedTokens} / {selectedModel.contextWindow}
            </span>
          </div>
        ) : null}
      </header>

      {liveStatus === "error" && initial.errorTitle ? (
        <div role="alert" className="border-b border-border bg-destructive/5 px-4 py-3.5 @md:px-6">
          <div className="flex items-start gap-2.5">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="space-y-1">
                <div className="text-sm font-medium text-foreground">{initial.errorTitle}</div>
                <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {initial.errorDetail}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {hasInvalidFile ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="bg-card"
                    onClick={handleRemoveInvalid}
                  >
                    <X className="size-3.5" />
                    {labels.removeInvalid}
                  </Button>
                ) : null}
                <Button type="button" size="sm" disabled={prompt.trim().length === 0} onClick={handleResolveAndSend}>
                  <RotateCw className="size-3.5" />
                  {hasInvalidFile ? labels.removeAndSend : labels.retrySend}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {lastSubmitted && liveStatus === "ready" ? (
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5 text-sm @md:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Check className="size-4 shrink-0 text-chart-2" />
            <span className="truncate text-foreground">{labels.sentNotice}</span>
            {selectedModel ? (
              <Badge variant="secondary" className="shrink-0">
                {selectedModel.name}
              </Badge>
            ) : null}
          </div>
          <span className="hidden max-w-52 truncate font-mono text-xs text-muted-foreground @md:inline">
            {lastSubmitted}
          </span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="bg-background/40">
        {files.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-1 @md:px-6">
            {files.map((file) => (
              <div
                key={file.id}
                className={cn(
                  "inline-flex max-w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs",
                  file.invalid ? "bg-destructive/15 text-foreground" : "bg-muted text-foreground"
                )}
              >
                <AttachmentIcon kind={file.kind} invalid={file.invalid} />
                <span className="max-w-60 truncate font-medium @md:max-w-72">{file.name}</span>
                <span className="shrink-0 font-mono text-muted-foreground">{file.size}</span>
                {file.pagesOrRows ? (
                  <span
                    className={cn(
                      "shrink-0",
                      file.invalid ? "font-medium text-foreground" : "text-muted-foreground",
                      !file.invalid && !isBusy && "hidden @sm:inline"
                    )}
                  >
                    · {file.pagesOrRows}
                  </span>
                ) : null}
                <button
                  type="button"
                  disabled={isBusy}
                  aria-label={`${labels.removeAttachment} ${file.name}`}
                  onClick={() => handleRemoveFile(file.id)}
                  className="rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-background/80 hover:text-foreground disabled:opacity-40"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : null}

        <div className="px-4 pt-3 pb-1.5 @md:px-6">
          <InputGroupTextarea
            value={prompt}
            disabled={isBusy}
            onChange={(event) => {
              setPrompt(event.target.value);
              if (lastSubmitted) setLastSubmitted(null);
            }}
            onKeyDown={handleKeyDown}
            placeholder={labels.placeholder}
            rows={3}
            className="min-h-24 w-full px-0 py-1 text-sm"
          />
        </div>

        {isBusy && initial.loadingNote ? (
          <div className="flex items-center gap-2 px-4 pb-2.5 text-xs text-muted-foreground @md:px-6">
            <Spinner className="size-3.5 text-foreground" />
            <span>{initial.loadingNote}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 @md:px-6">
          <div className="contents @md:flex @md:items-center @md:gap-2">
            <Select value={modelId} onValueChange={setModelId} disabled={isBusy}>
              <SelectTrigger size="sm" aria-label={labels.modelAria} className="h-8 gap-1.5 text-xs">
                <span>{selectedModel?.name}</span>
              </SelectTrigger>
              <SelectContent>
                {models.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    <span>{m.name}</span>
                    <span className="ml-1.5 text-xs text-muted-foreground">· {m.badge}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isBusy}
              onClick={handleAttachClick}
              className="h-8 text-xs"
            >
              <Paperclip className="size-3.5" />
              <span>{labels.attach}</span>
            </Button>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-xs text-muted-foreground select-none hover:text-foreground">
              <Switch checked={citeStandards} disabled={isBusy} onCheckedChange={setCiteStandards} />
              <span>{labels.citeToggle}</span>
            </label>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <KbdGroup className="hidden @md:inline-flex">
              <Kbd>⌘</Kbd>
              <Kbd>↵</Kbd>
            </KbdGroup>

            {isBusy ? (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setLiveStatus("ready")}
                className="h-8 gap-1.5"
              >
                <Square className="size-3 fill-current" />
                <span>{labels.stop}</span>
              </Button>
            ) : (
              <Button type="submit" size="sm" disabled={!canSend} className="h-8 gap-1.5">
                <span>{labels.send}</span>
                <ArrowUp className="size-3.5" />
              </Button>
            )}
          </div>
        </div>
      </form>

      {liveStatus === "loading" ? (
        <div className="space-y-2.5 border-t border-border bg-muted/15 px-4 py-4 @md:px-6">
          <Skeleton className="h-4 w-44 rounded-md" />
          <Skeleton className="h-3.5 w-full rounded-md" />
          <Skeleton className="h-3.5 w-11/12 rounded-md" />
          <Skeleton className="h-3.5 w-3/5 rounded-md" />
        </div>
      ) : liveStatus === "empty" ? (
        <div className="border-t border-border px-4 py-2 @md:px-6">
          <Empty className="rounded-none border-0 py-8">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText className="size-4" />
              </EmptyMedia>
              <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
              <EmptyDescription className="text-pretty">{labels.emptyDescription}</EmptyDescription>
            </EmptyHeader>
            {starters[0] ? (
              <EmptyContent>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setPrompt(starters[0]!.prompt);
                    if (initial.sampleAttachment) {
                      setFiles([initial.sampleAttachment]);
                    }
                    setLiveStatus("ready");
                  }}
                >
                  {labels.loadTemplate}
                </Button>
              </EmptyContent>
            ) : null}
          </Empty>
        </div>
      ) : (
        <div className="border-t border-border bg-muted/20">
          <div className="px-4 pt-3 pb-1.5 text-xs font-medium text-muted-foreground @md:px-6">
            {labels.startersHeading}
          </div>
          <div className="grid divide-y divide-border @md:grid-cols-3 @md:divide-x @md:divide-y-0">
            {starters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPrompt(item.prompt);
                  setLastSubmitted(null);
                }}
                className="flex flex-col items-start gap-1 px-4 py-3.5 text-left transition-colors hover:bg-muted/60 @md:px-5"
              >
                <span className="line-clamp-1 text-sm font-medium text-foreground">{item.title}</span>
                <span className="text-xs leading-relaxed text-pretty text-muted-foreground">
                  {item.summary}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
