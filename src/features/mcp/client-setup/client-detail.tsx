"use client";

import { useLocale, useTranslations } from "next-intl";
import { buttonVariants } from "@/components/primitives/button";
import { type McpClientSpec, VERIFY_PROMPT } from "@/core/ai-delivery";
import { MCP_ENDPOINT_URL } from "@/core/site";
import { cn } from "@/lib/cn";
import { CopyLine } from "../copy-line";
import { pickLocalized } from "../locale-text";
import { ConfigFiles } from "./config-files";

interface ClientDetailProps {
  readonly client: McpClientSpec;
}

const SUBHEADING_CLASS = "text-[15px] font-semibold leading-[1.4] text-ink";
const HINT_CLASS = "text-[13.5px] leading-[1.55] text-muted";

export function ClientDetail({ client }: ClientDetailProps) {
  const t = useTranslations("mcp.setup");
  const locale = useLocale();

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className={HINT_CLASS}>{t("serverUrl")}</div>
        <CopyLine value={MCP_ENDPOINT_URL} />
      </div>

      {client.installLink ? (
        <a
          href={client.installLink}
          className={cn(
            buttonVariants({ variant: "contrast", size: "md" }),
            "h-10 w-fit max-w-full"
          )}
        >
          {t("addTo", { name: client.name })}
        </a>
      ) : null}

      {client.command ? <CopyLine value={client.command} /> : null}

      {client.configFiles.length > 0 ? (
        <ConfigFiles key={client.id} files={client.configFiles} />
      ) : null}

      {client.uiSteps ? (
        <ol className="text-body marker:text-subtle flex list-decimal flex-col gap-1.5 pl-5 text-[14px] leading-[1.6]">
          {pickLocalized(client.uiSteps, locale).map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}

      {client.note ? <p className={HINT_CLASS}>{pickLocalized(client.note, locale)}</p> : null}

      <div className="flex flex-col gap-3">
        <h3 className={SUBHEADING_CLASS}>{t("verifyTitle")}</h3>
        {client.verify ? (
          <p className="text-body text-[14px] leading-[1.6]">
            {pickLocalized(client.verify, locale)}
          </p>
        ) : null}
        <CopyLine value={VERIFY_PROMPT} />
        <p className={HINT_CLASS}>{t("verifyHint")}</p>
      </div>

      <a
        href={client.docsUrl}
        target="_blank"
        rel="noreferrer"
        className="text-ink hover:text-accent-text w-fit text-[13px] font-medium underline underline-offset-4 transition-colors"
      >
        {t("docs")}
      </a>
    </div>
  );
}
