import { getTranslations } from "next-intl/server";
import { buildSourceLink, type BreakdownEntry } from "@/registry/videos";
import { formatSeconds } from "../shared/format";
import { SectionBlock, td, th } from "../video-detail/sections";
import { UsesLinks } from "./uses-links";

export async function TechniquesSection({
  entry,
  isZh
}: {
  readonly entry: BreakdownEntry;
  readonly isZh: boolean;
}) {
  const t = await getTranslations("videos");
  if (entry.techniques.length === 0) return null;
  return (
    <SectionBlock title={t("techniques")}>
      <div className="overflow-x-auto border border-hairline">
        <table className="w-full min-w-[560px] border-collapse">
          <thead className="bg-surface">
            <tr>
              <th className={th}>{t("colTechnique")}</th>
              <th className={th}>{t("colTime")}</th>
              <th className={th}>{t("colUses")}</th>
            </tr>
          </thead>
          <tbody>
            {entry.techniques.map((tech) => (
              <tr key={`${tech.at}-${tech.name.en}`}>
                <td className={td}>{isZh ? tech.name.zh : tech.name.en}</td>
                <td className={td}>
                  <a
                    href={buildSourceLink(entry.source, tech.at)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono whitespace-nowrap tabular-nums text-accent-text underline-offset-2 hover:underline"
                  >
                    {formatSeconds(tech.at)}s
                  </a>
                </td>
                <td className={td}>
                  <UsesLinks ids={tech.uses ? [tech.uses] : []} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionBlock>
  );
}
