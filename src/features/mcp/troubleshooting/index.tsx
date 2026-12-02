import { useTranslations } from "next-intl";
import { MCP_RATE_LIMIT } from "@/core/mcp/usage";
import { ROW_CELL_CLASS, ROW_CLASS, ROW_GRID_CLASS, SectionFrame } from "../section-frame";

const ROWS = [
  { question: "missingQ", answer: "missingA" },
  { question: "limitQ", answer: "limitA" },
  { question: "networkQ", answer: "networkA" },
  { question: "authQ", answer: "authA" },
  { question: "oldQ", answer: "oldA" },
  { question: "privacyQ", answer: "privacyA" }
] as const;

export function Troubleshooting() {
  const t = useTranslations("mcp.trouble");

  return (
    <SectionFrame title={t("title")}>
      <div className={ROW_GRID_CLASS}>
        {ROWS.map((row) => (
          <div key={row.question} className={ROW_CLASS}>
            <p className={`${ROW_CELL_CLASS} text-ink text-[14px] leading-[1.55]`}>
              {t(row.question)}
            </p>
            <p className={`${ROW_CELL_CLASS} text-muted text-[14px] leading-[1.6]`}>
              {t(row.answer, { limit: MCP_RATE_LIMIT.limit })}
            </p>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
