import { useLocale, useTranslations } from "next-intl";
import { memo } from "react";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { buildToolExports, declarationsToStyle } from "@/core/tools/exports";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import type { ToolCardItem } from "@/registry/tools";

export const ToolCard = memo(function ToolCard({ card }: { readonly card: ToolCardItem }) {
  const t = useTranslations("tools");
  const language = useLocale() === "zh" ? "zh" : "en";
  const { copy } = useClipboard();
  const { cover, exportName, href, kind } = card;
  const title = card.title[language];
  const toolName = card.toolName[language];

  const handleCopy = () => {
    if (!exportName) return;
    const css = buildToolExports(exportName, cover).find((item) => item.id === "css");
    if (css) void copy(css.code, t("wall.copied"));
  };

  return (
    <article className="group min-w-0">
      <Link
        href={href}
        prefetch={false}
        aria-label={title}
        tabIndex={-1}
        className="relative block aspect-[4/3] overflow-hidden border border-hairline transition-colors duration-160 group-hover:border-accent-border group-focus-within:border-accent-border"
        style={{ backgroundColor: cover.backdrop }}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0" style={declarationsToStyle(cover.stage)} />
          {cover.subject ? (
            <div className="absolute -inset-1/6 flex scale-75 items-center justify-center">
              <div
                className="max-h-full max-w-full flex-none text-center leading-tight wrap-anywhere"
                style={declarationsToStyle(cover.subject.declarations)}
              >
                {cover.subject.text}
              </div>
            </div>
          ) : null}
        </div>
      </Link>
      <div className="mt-2 flex items-center justify-between gap-2">
        <Link
          href={href}
          prefetch={false}
          title={title}
          className="min-w-0 truncate text-sm font-semibold text-ink"
        >
          {title}
        </Link>
        {kind === "studio" ? (
          <Badge className="shrink-0">{t("wall.studio")}</Badge>
        ) : exportName ? (
          <Button
            variant="ghost"
            size="xs"
            className="font-mono-ui h-auto shrink-0 border-0 p-0 text-xs font-normal hover:bg-transparent"
            onClick={handleCopy}
          >
            {t("wall.copyCss")}
          </Button>
        ) : null}
      </div>
      <div title={toolName} className="truncate text-[12.5px] text-muted">
        {toolName}
      </div>
    </article>
  );
});
