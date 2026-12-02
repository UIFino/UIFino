"use client";

import { Check, Copy, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/primitives/button";
import { useClipboard } from "@/hooks/use-clipboard";
import { cn } from "@/lib/cn";

interface CopyBlockProps {
  readonly label: string;
  readonly text: string;
  readonly toastLabel: string;
  readonly tall?: boolean;
}

function CopyBlock({ label, text, toastLabel, tall = true }: CopyBlockProps) {
  const t = useTranslations("videos");
  const { copy, copiedKey } = useClipboard();
  const copied = copiedKey === text;
  return (
    <div className="min-w-0 border border-hairline bg-code">
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-3 py-1.5">
        <span className="truncate text-xs font-semibold text-ink">{label}</span>
        <button
          type="button"
          onClick={() => void copy(text, toastLabel, text)}
          className="inline-flex h-6 cursor-pointer items-center gap-1 border border-hairline bg-surface px-2 font-mono text-[10.5px] font-medium text-ink transition-colors hover:border-accent-border"
        >
          {copied ? <Check className="h-3 w-3 text-accent-text" /> : <Copy className="h-3 w-3" />}
          {copied ? t("copied") : t("copy")}
        </button>
      </div>
      <pre
        className={cn(
          "m-0 overflow-auto px-3 py-2.5 font-mono text-[12px] leading-[1.6] break-words whitespace-pre-wrap text-body",
          tall ? "max-h-[168px]" : "max-h-[96px]"
        )}
      >
        {text}
      </pre>
    </div>
  );
}

export interface ReplicatePanelProps {
  readonly id: string;
  readonly copyPrompt: string;
  readonly learnPrompt: string;
  readonly zipHref: string;
}

/** The part of the page a visitor came for: take the prompt, or take the project. */
export function ReplicatePanel({ id, copyPrompt, learnPrompt, zipHref }: ReplicatePanelProps) {
  const t = useTranslations("videos");
  const mcpExample = `get_video({ "id": "${id}" })`;
  return (
    <div className="grid min-w-0 content-start gap-3">
      {copyPrompt ? (
        <CopyBlock label={t("copyPrompt")} text={copyPrompt} toastLabel={t("copiedToast")} />
      ) : null}
      {learnPrompt ? (
        <CopyBlock
          label={t("learnPrompt")}
          text={learnPrompt}
          toastLabel={t("copiedToast")}
          tall={false}
        />
      ) : null}
      <CopyBlock label={t("mcpExample")} text={mcpExample} toastLabel={t("copiedToast")} tall={false} />
      <a
        href={zipHref}
        download
        className={cn(buttonVariants({ variant: "contrast", size: "lg" }), "w-full")}
      >
        <Download className="h-4 w-4" />
        {t("downloadProject")}
      </a>
    </div>
  );
}
