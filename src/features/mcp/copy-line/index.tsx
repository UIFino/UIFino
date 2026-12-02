"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/primitives/button";
import { useClipboard } from "@/hooks/use-clipboard";
import { cn } from "@/lib/cn";

interface CopyLineProps {
  readonly value: string;
  readonly emphasis?: "primary" | "quiet";
  readonly className?: string;
}

export function CopyLine({ value, emphasis = "quiet", className }: CopyLineProps) {
  const t = useTranslations("mcp");
  const { copy, copiedKey } = useClipboard();
  const copied = copiedKey === value;

  return (
    <div className={cn("border-hairline bg-code flex min-w-0 items-stretch border", className)}>
      <code className="font-mono-ui text-body min-w-0 flex-1 px-3 py-2.5 text-[12.5px] leading-[1.55] [overflow-wrap:anywhere]">
        {value}
      </code>
      <Button
        variant={emphasis === "primary" ? "contrast" : "hairline"}
        size="sm"
        className="m-1.5 shrink-0 self-start"
        onClick={() => void copy(value, t("copied"), value)}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {copied ? t("copied") : t("copy")}
      </Button>
    </div>
  );
}
