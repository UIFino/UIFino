import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/primitives/badge";
import { buttonVariants } from "@/components/primitives/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import {
  BREAKDOWN_PLATFORM_LABELS,
  BREAKDOWN_STRUCTURE_LABELS,
  extractBreakdownPrompt,
  VIDEO_LAYER_LABELS,
  VIDEO_PLATFORM_LABELS,
  VIDEO_PURPOSE_LABELS,
  type BreakdownEntry
} from "@/registry/videos";
import { getBreakdownNeighbors } from "@/registry/videos/library";
import { formatVideoDuration } from "../shared/format";
import { CopyBlock } from "../video-detail/replicate-panel";
import { FitLists, NeighborNav, SectionBlock } from "../video-detail/sections";
import { BeatsSection } from "./beats-section";
import { LessonsSection, RhythmSection } from "./rhythm-lessons";
import { TechniquesSection } from "./techniques-section";

export interface BreakdownDetailViewProps {
  readonly entry: BreakdownEntry;
  readonly locale: string;
}

/** Our written analysis of someone else's film: links to the original, never hosts it. */
export async function BreakdownDetailView({ entry, locale }: BreakdownDetailViewProps) {
  const isZh = locale === "zh";
  const t = await getTranslations("videos");
  const tCommon = await getTranslations("common");

  const { source } = entry;
  const prompt = extractBreakdownPrompt(entry.markdown);
  const { prev, next } = getBreakdownNeighbors(entry.id);

  const purposes = entry.purposes
    .filter((p) => p !== "any")
    .map((p) => (isZh ? VIDEO_PURPOSE_LABELS[p].zh : VIDEO_PURPOSE_LABELS[p].en));
  const platforms = entry.platforms
    .filter((p) => p !== "any")
    .map((p) => (isZh ? VIDEO_PLATFORM_LABELS[p].zh : VIDEO_PLATFORM_LABELS[p].en));
  const structure = BREAKDOWN_STRUCTURE_LABELS[entry.structure];

  return (
    <div className="band-full">
      <article className="shell-wrap grid gap-10 px-5 py-6 sm:px-6 sm:py-8">
        <header className="grid min-w-0 gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-[7px] font-mono text-xs text-subtle"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/videos" className="transition-colors hover:text-ink">
              {tCommon("navVideos")}
            </Link>
          </nav>
          <h1 className="m-0 text-[clamp(24px,3vw,34px)] leading-[1.15] font-bold tracking-[-0.03em] break-words text-ink">
            {isZh ? entry.title.zh : entry.title.en}
          </h1>
          <p className="m-0 max-w-[720px] text-[15px] leading-[1.6] text-muted">
            {isZh ? entry.summary.zh : entry.summary.en}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="accent">
              {isZh ? VIDEO_LAYER_LABELS.breakdown.zh : VIDEO_LAYER_LABELS.breakdown.en}
            </Badge>
            <Badge>{source.brand}</Badge>
            <Badge>{BREAKDOWN_PLATFORM_LABELS[source.platform]}</Badge>
            <Badge>{formatVideoDuration(source.duration)}</Badge>
            <Badge>{source.aspect}</Badge>
            <Badge>{isZh ? structure.zh : structure.en}</Badge>
            {purposes.map((p) => (
              <Badge key={p}>{p}</Badge>
            ))}
            {platforms.map((p) => (
              <Badge key={p}>{p}</Badge>
            ))}
          </div>
          <div className="pt-1">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "contrast", size: "lg" }))}
            >
              <ExternalLink className="h-4 w-4" />
              {t("watchOriginal")}
            </a>
          </div>
        </header>

        <BeatsSection entry={entry} isZh={isZh} />
        <TechniquesSection entry={entry} isZh={isZh} />
        <RhythmSection entry={entry} isZh={isZh} />
        <LessonsSection entry={entry} isZh={isZh} />
        <FitLists entry={entry} isZh={isZh} />

        {prompt ? (
          <SectionBlock title={t("writeYourOwn")}>
            <div className="max-w-[820px]">
              <CopyBlock label={t("promptLabel")} text={prompt} toastLabel={t("copiedToast")} />
            </div>
          </SectionBlock>
        ) : null}

        <NeighborNav prev={prev} next={next} isZh={isZh} />

        <p className="m-0 text-[12px] leading-[1.6] text-subtle">{t("breakdownLicense")}</p>
      </article>
    </div>
  );
}
