import { useLocale, useTranslations } from "next-intl";
import { CLI_COMMANDS, getAiRulePacks } from "@/core/ai-delivery";
import { SITE_ORIGIN } from "@/core/site";
import { CopyLine } from "../copy-line";
import { CELL_CLASS, GRID_CLASS, SectionFrame } from "../section-frame";
import { PackTabs } from "./pack-tabs";

export function RulePacks() {
  const t = useTranslations("mcp.rulePacks");
  const locale = useLocale();
  const packs = getAiRulePacks().map((pack) => ({
    id: pack.id,
    label: pack.label,
    targetPath: pack.targetPath,
    description: locale === "zh" ? pack.descZh : pack.descEn,
    content: pack.content
  }));

  return (
    <SectionFrame title={t("title")}>
      <div className={`${GRID_CLASS} md:grid-cols-2`}>
        <div className={`${CELL_CLASS} md:col-span-2`}>
          <PackTabs packs={packs} />
        </div>
        <div className={`${CELL_CLASS} flex flex-col gap-3`}>
          <CopyLine value={CLI_COMMANDS.init} />
          <p className="text-muted text-[13.5px] leading-[1.55]">{t("both")}</p>
        </div>
        <div className={`${CELL_CLASS} flex flex-col gap-3`}>
          <CopyLine value={`npx skills add ${SITE_ORIGIN}`} />
          <p className="text-muted text-[13.5px] leading-[1.55]">{t("skillOnly")}</p>
        </div>
      </div>
    </SectionFrame>
  );
}
