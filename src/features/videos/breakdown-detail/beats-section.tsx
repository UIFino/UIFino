import { getTranslations } from "next-intl/server";
import { buildSourceLink, type BreakdownEntry } from "@/registry/videos";
import { formatSeconds } from "../shared/format";
import { BeatStrip } from "../shared/beat-strip";
import { localizeTerm, SectionBlock, td, th } from "../video-detail/sections";
import { UsesLinks } from "./uses-links";

interface BeatsSectionProps {
  readonly entry: BreakdownEntry;
  readonly isZh: boolean;
}

const timeLink =
  "font-mono whitespace-nowrap tabular-nums text-accent-text underline-offset-2 hover:underline";

export async function BeatsSection({ entry, isZh }: BeatsSectionProps) {
  const t = await getTranslations("videos");
  const { source, beats } = entry;
  return (
    <SectionBlock title={t("beats")}>
      <BeatStrip beats={beats} heightClassName="h-2" />
      <div className="overflow-x-auto border border-hairline">
        <table className="w-full min-w-[960px] border-collapse">
          <thead className="bg-surface">
            <tr>
              <th className={th}>{t("colTime")}</th>
              <th className={th}>{t("colPurpose")}</th>
              <th className={th}>{t("colVisual")}</th>
              <th className={th}>{t("colCamera")}</th>
              <th className={th}>{t("colTransition")}</th>
              <th className={th}>{t("colCopy")}</th>
              <th className={th}>{t("colUses")}</th>
            </tr>
          </thead>
          <tbody>
            {beats.map((b) => (
              <tr key={b.id}>
                <td className={td}>
                  <a
                    href={buildSourceLink(source, b.start)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={timeLink}
                  >
                    {formatSeconds(b.start)}–{formatSeconds(b.start + b.duration)}s
                  </a>
                </td>
                <td className={td}>{isZh ? b.purpose.zh : b.purpose.en}</td>
                <td className={td}>{isZh ? b.visual.zh : b.visual.en}</td>
                <td className={`${td} text-muted`}>{localizeTerm(b.camera, isZh)}</td>
                <td className={`${td} text-muted`}>{localizeTerm(b.transition, isZh)}</td>
                <td className={td}>{b.copy ? (isZh ? b.copy.zh : b.copy.en) : "—"}</td>
                <td className={td}>
                  <UsesLinks ids={b.uses ?? []} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionBlock>
  );
}
