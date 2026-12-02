"use client";

import type { ReactNode } from "react";
import { Check, Copy, ExternalLink, FileText, Plug } from "lucide-react";
import { useTranslations } from "next-intl";
import { PopoverClose, PopoverContent } from "@/components/primitives/popover";
import type { AiActionLink } from "@/core/ai-delivery";
import { Link } from "@/i18n/navigation";

const ITEM =
  "flex h-8 w-full cursor-pointer items-center gap-2 px-2.5 text-left text-xs text-ink transition-colors hover:bg-surface-hover";
const ICON = "h-3.5 w-3.5 shrink-0 text-muted";

interface AiActionsMenuProps {
  readonly markdownPath: string;
  readonly links: readonly AiActionLink[];
  readonly promptCopied: boolean;
  readonly onCopyPrompt: () => void;
}

function Item({ children }: { readonly children: ReactNode }) {
  return <PopoverClose asChild>{children}</PopoverClose>;
}

export function AiActionsMenu({
  markdownPath,
  links,
  promptCopied,
  onCopyPrompt
}: AiActionsMenuProps) {
  const t = useTranslations("common.aiActions");
  return (
    <PopoverContent align="end" collisionPadding={16} className="w-56 p-1">
      <Item>
        <a href={markdownPath} target="_blank" rel="noreferrer" className={ITEM}>
          <FileText className={ICON} />
          <span className="min-w-0 truncate">{t("viewMarkdown")}</span>
        </a>
      </Item>
      {links.map((link) => (
        <Item key={link.id}>
          <a href={link.href} target="_blank" rel="noreferrer" className={ITEM}>
            <ExternalLink className={ICON} />
            <span className="min-w-0 truncate">{t("openIn", { name: link.name })}</span>
          </a>
        </Item>
      ))}
      <Item>
        <button type="button" onClick={onCopyPrompt} className={ITEM}>
          {promptCopied ? <Check className={ICON} /> : <Copy className={ICON} />}
          <span className="min-w-0 truncate">{t("copyPrompt")}</span>
        </button>
      </Item>
      <div className="my-1 border-t border-hairline" />
      <Item>
        <Link href="/mcp" className={ITEM}>
          <Plug className={ICON} />
          <span className="min-w-0 truncate">{t("connect")}</span>
        </Link>
      </Item>
    </PopoverContent>
  );
}
