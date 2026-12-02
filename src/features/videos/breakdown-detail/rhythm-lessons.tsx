import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/primitives/badge";
import type { BreakdownEntry } from "@/registry/videos";
import { SectionBlock } from "../video-detail/sections";

export async function RhythmSection({
  entry,
  isZh
}: {
  readonly entry: BreakdownEntry;
  readonly isZh: boolean;
}) {
  const t = await getTranslations("videos");
  const rhythm = entry.rhythm;
  if (!rhythm) return null;
  const music = rhythm.music ? (isZh ? rhythm.music.zh : rhythm.music.en) : undefined;
  const hasFacts = rhythm.bpm !== null || rhythm.cutOnBeat !== null || Boolean(music);
  if (!hasFacts) return null;
  return (
    <SectionBlock title={t("rhythm")}>
      <div className="flex flex-wrap items-center gap-1.5">
        {rhythm.bpm !== null ? <Badge>{rhythm.bpm} BPM</Badge> : null}
        {rhythm.cutOnBeat ? <Badge>{t("cutOnBeat")}</Badge> : null}
      </div>
      {music ? <p className="m-0 max-w-[720px] text-[14px] leading-[1.6] text-muted">{music}</p> : null}
    </SectionBlock>
  );
}

export async function LessonsSection({
  entry,
  isZh
}: {
  readonly entry: BreakdownEntry;
  readonly isZh: boolean;
}) {
  const t = await getTranslations("videos");
  const items = isZh ? entry.lessons.zh : entry.lessons.en;
  if (items.length === 0) return null;
  return (
    <SectionBlock title={t("lessons")}>
      <ul className="m-0 grid max-w-[820px] list-disc gap-2 pl-5 text-[14px] leading-[1.6] text-body marker:text-subtle">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </SectionBlock>
  );
}
