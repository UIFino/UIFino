"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { VIDEO_LAYER_LABELS, type VideoCardData } from "@/registry/videos";
import { formatVideoDuration } from "./format";

export interface VideoCardProps {
  readonly video: VideoCardData;
  readonly className?: string;
}

/**
 * 16:9 cover at rest; while the pointer (or keyboard focus) is on the card the film
 * plays muted in a loop. Each card owns its own hover state, so only the hovered one plays.
 */
export function VideoCard({ video, className }: VideoCardProps) {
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
