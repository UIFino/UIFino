import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/primitives/badge";
import { Link } from "@/i18n/navigation";
import {
  getVideoNeighbors,
  resolveVideoRefs,
  splitVideoPrompt
} from "@/registry/videos/library";
import {
  VIDEO_LAYER_LABELS,
  VIDEO_PLATFORM_LABELS,
  VIDEO_PURPOSE_LABELS,
  type VideoLibraryEntry
} from "@/registry/videos";
import { formatVideoDuration } from "../shared/format";
import { ReplicatePanel } from "./replicate-panel";
import {
  BeatsTable,
  FitLists,
  NeighborNav,
  ParamsTable,
  SectionBlock,
  UsesList
} from "./sections";
import { SourceViewer } from "./source-viewer";
import { VideoPlayer } from "./video-player";

export interface VideoDetailViewProps {
  readonly entry: VideoLibraryEntry;
  readonly locale: string;
}

export async function VideoDetailView({ entry, locale }: VideoDetailViewProps) {
  const isZh = locale === "zh";
  const t = await getTranslations("videos");
  const tCommon = await getTranslations("common");

  const prompts = splitVideoPrompt(entry.prompt);
  const refIds = [...new Set([...entry.uses, ...entry.beats.flatMap((b) => b.uses ?? [])])];
  const refs = resolveVideoRefs(refIds);
  const { prev, next } = getVideoNeighbors(entry.id);

  const purposes = entry.purposes
    .filter((p) => p !== "any")
    .map((p) => (isZh ? VIDEO_PURPOSE_LABELS[p].zh : VIDEO_PURPOSE_LABELS[p].en));
  const platforms = entry.platforms
    .filter((p) => p !== "any")
    .map((p) => (isZh ? VIDEO_PLATFORM_LABELS[p].zh : VIDEO_PLATFORM_LABELS[p].en));
  const { width, height, fps, duration } = entry.canvas;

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
          <h1 className="m-0 text-[clamp(24px,3vw,34px)] leading-[1.15] font-bold tracking-[-0.03em] text-ink">
            {isZh ? entry.title.zh : entry.title.en}
          </h1>
          <p className="m-0 max-w-[720px] text-[15px] leading-[1.6] text-muted">
            {isZh ? entry.summary.zh : entry.summary.en}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="accent">
              {isZh ? VIDEO_LAYER_LABELS[entry.layer].zh : VIDEO_LAYER_LABELS[entry.layer].en}
            </Badge>
            <Badge>{formatVideoDuration(duration)}</Badge>
            <Badge>
              {width}×{height} · {fps}fps
            </Badge>
            {purposes.map((p) => (
              <Badge key={p}>{p}</Badge>
            ))}
            {platforms.map((p) => (
              <Badge key={p}>{p}</Badge>
            ))}
          </div>
        </header>

        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)]">
          <VideoPlayer entry={entry} />
          <ReplicatePanel
            id={entry.id}
            copyPrompt={prompts.copy}
            learnPrompt={prompts.learn}
            zipHref={entry.media.zip}
          />
        </div>

        <SectionBlock title={t("beats")}>
          <BeatsTable beats={entry.beats} isZh={isZh} />
        </SectionBlock>

        {entry.params.length > 0 ? (
          <SectionBlock title={t("params")}>
            <ParamsTable params={entry.params} isZh={isZh} />
          </SectionBlock>
        ) : null}

        <FitLists entry={entry} isZh={isZh} />

        {refIds.length > 0 ? (
          <SectionBlock title={t("uses")}>
            <UsesList found={refs.found} missing={refs.missing} isZh={isZh} />
          </SectionBlock>
        ) : null}

        {entry.files.length > 0 ? (
          <SectionBlock title={t("source")}>
            <SourceViewer sourceBase={entry.media.source} files={entry.files} />
          </SectionBlock>
        ) : null}

        <NeighborNav prev={prev} next={next} isZh={isZh} />
      </article>
    </div>
  );
}
