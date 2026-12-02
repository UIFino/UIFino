"use client";

import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatBytes } from "@/core/ai-delivery";
import type { McpToolCallOutcome } from "@/core/mcp/client";
import { cn } from "@/lib/cn";

interface SandboxResultProps {
  readonly outcome: McpToolCallOutcome | null;
  readonly unreachable: boolean;
  readonly loading: boolean;
  readonly previewLabel: string;
}

const ERROR_CLASS =
  "border border-hairline border-l-2 border-l-accent-text bg-code px-3.5 py-3 text-[13px] leading-[1.55] text-ink";

function ResultBody({ outcome, unreachable, loading, previewLabel }: SandboxResultProps) {
  const t = useTranslations("mcp.sandbox");

  if (unreachable && !outcome) return <p className={ERROR_CLASS}>{t("networkError")}</p>;
  if (!outcome) {
    return loading ? (
      <div className="text-muted flex items-center gap-2 text-[13.5px]">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        {t("running")}
      </div>
    ) : (
      <p className="text-muted text-[13.5px] leading-[1.55]">{t("idle")}</p>
    );
  }

  if (!outcome.ok) {
    return (
      <p className={cn(ERROR_CLASS, "break-words whitespace-pre-wrap")}>
        {outcome.status === 429 ? t("rateLimited") : outcome.text || t("networkError")}
      </p>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {outcome.images.map((image, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={index}
          src={image.src}
          alt={previewLabel}
          className="border-hairline h-auto max-w-full border"
        />
      ))}
      <pre
        tabIndex={0}
        className="border-hairline bg-code text-body m-0 max-h-[520px] overflow-auto border p-4 font-mono text-[12.5px] leading-[1.55] break-words whitespace-pre-wrap"
      >
        {outcome.text}
      </pre>
      <p className="font-mono-ui text-muted text-xs">
        {`≈ ${outcome.tokens} tokens · ${formatBytes(outcome.bytes)} · ${Math.round(outcome.durationMs)} ms`}
      </p>
    </div>
  );
}

export function SandboxResult(props: SandboxResultProps) {
  const t = useTranslations("mcp.sandbox");

  return (
    <div
      role="region"
      aria-label={t("result")}
      aria-live="polite"
      className={cn(
        "min-w-0 transition-opacity duration-150",
        props.loading && props.outcome && "opacity-50"
      )}
    >
      <ResultBody {...props} />
    </div>
  );
}
