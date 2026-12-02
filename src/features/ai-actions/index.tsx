"use client";

import { useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/primitives/button";
import { Popover, PopoverTrigger } from "@/components/primitives/popover";
import {
  type AiActionTarget,
  buildAiActionLinks,
  buildAssetPrompt,
  markdownPathOf
} from "@/core/ai-delivery";
import { useClipboard } from "@/hooks/use-clipboard";
import { cn } from "@/lib/cn";
import { AiActionsMenu } from "./menu";

const MARKDOWN_KEY = "ai-actions-markdown";
const PROMPT_KEY = "ai-actions-prompt";

export interface AiActionsProps extends AiActionTarget {
  readonly className?: string;
}

export function AiActions({ kind, id, name, registryName, className }: AiActionsProps) {
  const t = useTranslations("common.aiActions");
  const { copy, copiedKey } = useClipboard();
  const [loading, setLoading] = useState(false);
  const target: AiActionTarget = { kind, id, name, registryName };
  const markdownPath = markdownPathOf(kind, id);

  const copyMarkdown = async () => {
    setLoading(true);
    try {
      const res = await fetch(markdownPath);
      if (!res.ok) throw new Error(String(res.status));
      await copy(await res.text(), t("copied"), MARKDOWN_KEY);
    } catch {
      toast.error(t("copyFailed"));
    } finally {
      setLoading(false);
    }
  };

  const done = copiedKey === MARKDOWN_KEY;
  const Icon = done ? Check : Copy;

  return (
    <Popover>
      <div className={cn("inline-flex shrink-0 items-stretch border border-hairline", className)}>
        <Button
          size="sm"
          disabled={loading}
          onClick={() => void copyMarkdown()}
          className="gap-1.5 border-0 px-2.5 text-[11.5px]"
        >
          <Icon className="h-3.5 w-3.5 shrink-0" />
          <span>{done ? t("copied") : t("copyMarkdown")}</span>
        </Button>
        <PopoverTrigger asChild>
          <Button
            size="sm"
            aria-label={t("more")}
            className="w-[30px] shrink-0 border-0 border-l border-hairline px-0"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
        </PopoverTrigger>
      </div>
      <AiActionsMenu
        markdownPath={markdownPath}
        links={buildAiActionLinks(target)}
        promptCopied={copiedKey === PROMPT_KEY}
        onCopyPrompt={() => void copy(buildAssetPrompt(target), t("promptCopied"), PROMPT_KEY)}
      />
    </Popover>
  );
}
