"use client";

import { type ChangeEvent, type FormEvent, type KeyboardEvent, useRef, useState } from "react";
import { ArrowUp, CircleAlert, FileText, Globe, Paperclip, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputGroupTextarea } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type PromptComposerStatus = "ready" | "loading" | "empty" | "error";

export interface PromptModel { readonly id: string; readonly name: string }
export interface PromptAttachment { readonly id: string; readonly name: string; readonly size: string; readonly invalid?: boolean }
export interface PromptStarter { readonly id: string; readonly label: string; readonly prompt: string }

export interface PromptComposerValue {
  readonly prompt?: string;
  readonly modelId?: string;
  readonly webSearch?: boolean;
  readonly attachments?: readonly PromptAttachment[];
  readonly starters?: readonly PromptStarter[];
  readonly errorMessage?: string;
}

export interface PromptComposerPayload {
  readonly prompt: string;
  readonly modelId: string;
  readonly webSearch: boolean;
  readonly attachments: readonly PromptAttachment[];
}

export interface PromptComposerLabels {
  readonly placeholder: string;
  readonly attach: string;
  readonly removeAttachment: string;
  readonly webSearch: string;
  readonly modelAria: string;
  readonly send: string;
  readonly stop: string;
  readonly loadingStatus: string;
  readonly removeInvalid: string;
}

export interface PromptComposerProps {
  readonly models: readonly PromptModel[];
  readonly defaultValue?: PromptComposerValue;
  readonly status?: PromptComposerStatus;
  readonly labels: PromptComposerLabels;
  readonly onSubmit?: (payload: PromptComposerPayload) => void;
  readonly className?: string;
}

const formatBytes = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export function PromptComposer({ models, defaultValue, status = "ready", labels, onSubmit, className }: PromptComposerProps) {
  const [prompt, setPrompt] = useState(defaultValue?.prompt ?? "");
  const [modelId, setModelId] = useState(defaultValue?.modelId ?? models[0]?.id ?? "");
  const [webSearch, setWebSearch] = useState(defaultValue?.webSearch ?? false);
  const [attachments, setAttachments] = useState<readonly PromptAttachment[]>(defaultValue?.attachments ?? []);
  const [stopped, setStopped] = useState(false);
  const [errorDismissed, setErrorDismissed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isLoading = status === "loading" && !stopped;
  const hasInvalidFile = attachments.some((item) => item.invalid);
  const showError = !isLoading && (hasInvalidFile || (status === "error" && !errorDismissed)) && Boolean(defaultValue?.errorMessage);
  const validAttachments = attachments.filter((item) => !item.invalid);
  const canSend = !isLoading && !hasInvalidFile && (prompt.trim().length > 0 || validAttachments.length > 0);
  const starters = defaultValue?.starters ?? [];
  const showStarters = !isLoading && starters.length > 0 && (status === "empty" || (prompt.trim().length === 0 && attachments.length === 0));

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files?.length) return;
    const added = Array.from(files).map((file, i) => ({
      id: `file-${Date.now()}-${i}`,
      name: file.name,
      size: formatBytes(file.size),
      invalid: file.size > 25 * 1024 * 1024
    }));
    setAttachments((prev) => [...prev, ...added]);
    event.target.value = "";
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (!next.some((item) => item.invalid)) setErrorDismissed(true);
      return next;
    });
  };

  const handleRemoveInvalid = () => {
    setAttachments((prev) => prev.filter((item) => !item.invalid));
    setErrorDismissed(true);
  };

  const submitDraft = () => {
    if (!canSend) return;
    onSubmit?.({ prompt: prompt.trim(), modelId, webSearch, attachments: validAttachments });
    setPrompt("");
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitDraft();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      submitDraft();
    }
  };

  return (
    <div className={cn("@container mx-auto flex w-full max-w-2xl flex-col gap-3", className)}>
      <form
        onSubmit={handleFormSubmit}
        className="rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-shadow focus-within:ring-2 focus-within:ring-ring/30"
      >
        <input ref={fileInputRef} type="file" multiple onChange={handleFilesChange} className="sr-only" tabIndex={-1} aria-hidden="true" />

        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-3 pt-3">
            {attachments.map((file) => (
              <span
                key={file.id}
                className={cn("inline-flex max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-xs", file.invalid ? "border border-destructive/40 bg-destructive/8 text-foreground" : "bg-muted text-foreground")}
              >
                <FileText className={cn("size-3.5 shrink-0", file.invalid ? "text-destructive" : "text-muted-foreground")} aria-hidden="true" />
                <span className="truncate font-mono">{file.name}</span>
                <span className="shrink-0 text-muted-foreground">· {file.size}</span>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleRemoveAttachment(file.id)}
                  aria-label={`${labels.removeAttachment}: ${file.name}`}
                  className="inline-flex size-4 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        )}

        <InputGroupTextarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          disabled={isLoading}
          aria-label={labels.placeholder}
          placeholder={labels.placeholder}
          className="min-h-20 w-full px-3.5 py-3 text-sm leading-relaxed"
        />

        {showError && defaultValue?.errorMessage && (
          <div role="alert" className="mx-3 mb-2 flex items-center justify-between gap-2 rounded-md border border-destructive/30 bg-destructive/8 px-2.5 py-1.5 text-xs text-foreground">
            <span className="flex min-w-0 items-center gap-1.5">
              <CircleAlert className="size-3.5 shrink-0 text-destructive" aria-hidden="true" />
              <span className="truncate">{defaultValue.errorMessage}</span>
            </span>
            <button type="button" onClick={handleRemoveInvalid} className="shrink-0 font-medium underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              {labels.removeInvalid}
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 px-3 pb-2.5">
          <div className="flex min-w-0 items-center gap-1">
            <Button type="button" variant="ghost" size="icon-sm" disabled={isLoading} aria-label={labels.attach} onClick={() => fileInputRef.current?.click()} className="text-muted-foreground hover:text-foreground">
              <Paperclip className="size-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={isLoading}
              aria-pressed={webSearch}
              onClick={() => setWebSearch((prev) => !prev)}
              className={cn("h-8 gap-1.5 rounded-full px-2.5 text-xs font-medium", webSearch ? "bg-primary/12 text-primary hover:bg-primary/18 hover:text-primary" : "text-muted-foreground hover:text-foreground")}
            >
              <Globe className="size-3.5" aria-hidden="true" />
              <span>{labels.webSearch}</span>
            </Button>

            <Select value={modelId} onValueChange={setModelId} disabled={isLoading}>
              <SelectTrigger size="sm" aria-label={labels.modelAria} className="h-8 gap-1 border-transparent bg-transparent px-2 text-xs font-medium text-muted-foreground shadow-none hover:bg-accent hover:text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="start">
                {models.map((model) => (
                  <SelectItem key={model.id} value={model.id} className="text-xs">{model.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isLoading ? (
            <div className="flex shrink-0 items-center gap-2">
              <Spinner aria-label={labels.loadingStatus} className="size-3.5 text-muted-foreground" />
              <Button type="button" variant="secondary" size="icon-sm" onClick={() => setStopped(true)} aria-label={labels.stop} className="size-8 rounded-full">
                <Square className="size-3 fill-current" aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <Button type="submit" size="icon-sm" disabled={!canSend} aria-label={labels.send} className="size-8 shrink-0 rounded-full">
              <ArrowUp className="size-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </form>

      {showStarters && (
        <div className="flex flex-wrap gap-2">
          {starters.map((starter) => (
            <Button key={starter.id} type="button" variant="outline" size="sm" onClick={() => setPrompt(starter.prompt)} className="h-8 rounded-full px-3 text-xs font-normal text-muted-foreground hover:text-foreground">
              {starter.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
