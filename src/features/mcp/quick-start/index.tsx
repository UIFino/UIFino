import { useTranslations } from "next-intl";
import { CLI_COMMANDS, SELF_SETUP_PROMPT } from "@/core/ai-delivery";
import { CopyLine } from "../copy-line";
import { CELL_CLASS } from "../section-frame";

export function QuickStart() {
  const t = useTranslations("mcp.quickStart");

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <div className="bg-hairline grid gap-px md:grid-cols-2">
          <div className={`${CELL_CLASS} flex flex-col gap-3`}>
            <h2 className="heading-section">{t("agentTitle")}</h2>
            <CopyLine value={SELF_SETUP_PROMPT} emphasis="primary" />
            <p className="text-muted text-[13.5px] leading-[1.55]">{t("agentHint")}</p>
          </div>
          <div className={`${CELL_CLASS} flex flex-col gap-3`}>
            <h2 className="heading-section">{t("terminalTitle")}</h2>
            <CopyLine value={CLI_COMMANDS.init} />
            <p className="text-muted text-[13.5px] leading-[1.55]">{t("terminalHint")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
