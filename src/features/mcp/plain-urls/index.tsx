import { useTranslations } from "next-intl";
import { SITE_ORIGIN } from "@/core/site";
import { CopyLine } from "../copy-line";
import { ROW_CELL_CLASS, ROW_CLASS, ROW_GRID_CLASS, SectionFrame } from "../section-frame";

const ROWS = [
  { key: "index", value: `${SITE_ORIGIN}/llms.txt` },
  { key: "markdown", value: `${SITE_ORIGIN}/md/catalog/stripe.md` },
  { key: "shadcn", value: `npx shadcn@latest add "${SITE_ORIGIN}/r/design-stripe.json"` },
  { key: "shadcnNames", value: `"@uifino": "${SITE_ORIGIN}/r/{name}.json"` },
  { key: "cliAdd", value: "npx uifino@latest add brand/stripe" },
  { key: "cliCreate", value: "npx uifino@latest create kestrel-agent-marketing" }
] as const;

export function PlainUrls() {
  const t = useTranslations("mcp.plain");

  return (
    <SectionFrame title={t("title")}>
      <div className={ROW_GRID_CLASS}>
        {ROWS.map((row) => (
          <div key={row.key} className={ROW_CLASS}>
            <p className={`${ROW_CELL_CLASS} text-body text-[14px] leading-[1.55]`}>{t(row.key)}</p>
            <div className={ROW_CELL_CLASS}>
              <CopyLine value={row.value} />
            </div>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
