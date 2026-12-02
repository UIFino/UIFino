import { useTranslations } from "next-intl";
import { AI_TOOL_NAMES } from "@/core/ai-delivery";
import { ROW_CELL_CLASS, ROW_CLASS, ROW_GRID_CLASS, SectionFrame } from "../section-frame";

const TOOL_NAMES = Object.values(AI_TOOL_NAMES);

export function ToolList() {
  const t = useTranslations("mcp.tools");

  return (
    <SectionFrame title={t("title")}>
      <div className={ROW_GRID_CLASS}>
        {TOOL_NAMES.map((name) => (
          <div key={name} className={ROW_CLASS}>
            <div className={ROW_CELL_CLASS}>
              <code className="font-mono-ui text-ink text-[13px] font-semibold">{name}</code>
            </div>
            <p className={`${ROW_CELL_CLASS} text-muted text-[14px] leading-[1.6]`}>{t(name)}</p>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
