"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import {
  BREAKDOWN_PLATFORM_LABELS,
  VIDEO_LAYER_LABELS,
  type VideoCardData
} from "@/registry/videos";
import { BeatStrip } from "./beat-strip";
import { formatVideoDuration } from "./format";

export interface VideoCardProps {
  readonly video: VideoCardData;
  readonly className?: string;
}

/** Cards for an analysed film, which we only link to: typography and a beat strip instead of a player. */
function BreakdownCard({ video, className }: VideoCardProps) {
  const isZh = useLocale() === "zh";
  const info = video.breakdown;
  const title = isZh ? video.title.zh : video.title.en;
  const summary = isZh ? video.summary.zh : video.summary.en;
  const layerLabel = isZh ? VIDEO_LAYER_LABELS.breakdown.zh : VIDEO_LAYER_LABELS.breakdown.en;
  // "Arc / The Browser Company": the first part is the name people recognise.
  const brand = info?.brand.split(" / ")[0] ?? title;

  return (
    <article className={cn("group flex min-w-0 flex-col gap-3", className)}>
      <Link
        href={`/videos/${video.id}`}
        aria-label={title}
        className="flex aspect-video min-w-0 flex-col justify-between gap-3 overflow-hidden border border-hairline bg-code p-4 transition-colors duration-150 group-hover:border-accent-border focus-visible:border-accent-border"
      >
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-subtle uppercase">
          {info ? BREAKDOWN_PLATFORM_LABELS[info.platform] : layerLabel}
        </span>
        <span className="line-clamp-2 text-[clamp(22px,2.4vw,30px)] leading-[1.1] font-bold tracking-[-0.03em] break-words text-ink">
          {brand}
        </span>
        <span className="grid gap-2">
          {info ? <BeatStrip beats={info.beats} /> : null}
          <span className="font-mono text-[10.5px] font-medium text-muted tabular-nums">
            {formatVideoDuration(video.duration)}
            {info ? ` · ${info.beats.length}` : ""}
          </span>
        </span>
      </Link>

      <div className="min-w-0">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <Link
            href={`/videos/${video.id}`}
            className="truncate text-[15px] font-semibold text-ink transition-colors hover:text-accent-text"
          >
            {title}
          </Link>
          <Badge variant="accent" className="shrink-0">
            {layerLabel}
          </Badge>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.55] text-muted">{summary}</p>
      </div>
    </article>
  );
}

export function VideoCard(props: VideoCardProps) {
  return props.video.breakdown ? <BreakdownCard {...props} /> : <MediaVideoCard {...props} />;
}

/**
 * 16:9 cover at rest; while the pointer (or keyboard focus) is on the card the film
 * plays muted in a loop. Each card owns its own hover state, so only the hovered one plays.
 */
function MediaVideoCard({ video, className }: VideoCardProps) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const [active, setActive] = useState(false);
  const [playFailed, setPlayFailed] = useState(false);

  const title = isZh ? video.title.zh : video.title.en;
  const summary = isZh ? video.summary.zh : video.summary.en;
  const layerLabel = isZh ? VIDEO_LAYER_LABELS[video.layer].zh : VIDEO_LAYER_LABELS[video.layer].en;
  const isWide = video.width / video.height >= 1.6;

  return (
    <article className={cn("group flex min-w-0 flex-col gap-3", className)}>
      <Link
        href={`/videos/${video.id}`}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="relative block aspect-video overflow-hidden border border-hairline bg-code transition-colors duration-150 group-hover:border-accent-border focus-visible:border-accent-border"
        aria-label={title}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.poster}
          alt=""
          loading="lazy"
          className={cn("h-full w-full", isWide ? "object-cover" : "object-contain")}
        />
        {active && !playFailed ? (
          <video
            src={video.video}
            poster={video.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setPlayFailed(true)}
            className={cn(
              "absolute inset-0 h-full w-full bg-code motion-reduce:hidden",
              isWide ? "object-cover" : "object-contain"
            )}
          />
        ) : null}
        <span className="absolute right-2 bottom-2 border border-hairline bg-canvas/90 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-ink tabular-nums">
          {formatVideoDuration(video.duration)}
        </span>
      </Link>

      <div className="min-w-0">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <Link
            href={`/videos/${video.id}`}
            className="truncate text-[15px] font-semibold text-ink transition-colors hover:text-accent-text"
          >
            {title}
          </Link>
          <Badge variant="accent" className="shrink-0">
            {layerLabel}
          </Badge>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.55] text-muted">{summary}</p>
      </div>
    </article>
  );
}
