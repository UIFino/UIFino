"use client";

import { Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { formatDurationSeconds } from "@/core/video-engine";
import { Link } from "@/i18n/navigation";
import { VIDEO_CATEGORY_LABELS, VIDEO_ITEMS } from "@/registry/videos";

export function HomeVideosShowcase() {
  const t = useTranslations("home");
  const locale = useLocale();
  const isZh = locale === "zh";

  if (VIDEO_ITEMS.length === 0) return null;

  const featured = VIDEO_ITEMS.slice(0, 3);

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <div className="border-hairline flex flex-wrap items-center justify-between gap-3 border-b px-6 py-[18px]">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="heading-section">{t("homeVideosTitle")}</h2>
            <Badge variant="accent">
              {VIDEO_ITEMS.length} {isZh ? "资产" : "Assets"} · MIT · HyperFrames · Remotion
            </Badge>
          </div>
          <Link href="/videos">
            <Button variant="hairline">{t("homeVideosAll")}</Button>
          </Link>
        </div>

        <div
          className={
            featured.length === 1
              ? "grid grid-cols-1"
              : featured.length === 2
                ? "grid grid-cols-1 md:grid-cols-2"
                : "lined-grid-3"
          }
        >
          {featured.map((vid) => {
            const coverSrc = isZh
              ? vid.defaultMode === "dark"
                ? vid.covers.dark
                : vid.covers.light
              : vid.defaultMode === "dark"
                ? (vid.covers.enDark ?? vid.covers.dark)
                : (vid.covers.enLight ?? vid.covers.light);

            return (
              <div key={vid.id} className="lined-cell">
                <Link
                  href={`/videos/${vid.id}`}
                  className={
                    featured.length === 1
                      ? "group hover:bg-surface/60 grid grid-cols-1 items-center gap-6 p-6 transition-colors lg:grid-cols-[1.15fr_1fr]"
                      : "group hover:bg-surface/60 flex h-full flex-col justify-between gap-3 p-5 transition-colors"
                  }
                >
                  <div className="border-hairline group-hover:border-accent-border relative aspect-[16/10] w-full overflow-hidden border transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={isZh ? `${vid.nameZh} 封面` : `${vid.name} cover`}
                      className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="border-hairline bg-canvas/90 text-ink absolute top-2.5 left-2.5 inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums">
                      <Play className="text-accent-text h-2.5 w-2.5 fill-current" />
                      {formatDurationSeconds(vid.totalFrames, vid.fps)} · {vid.fps}fps
                    </span>
                  </div>

                  <div className="flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-ink group-hover:text-accent-text text-base font-semibold transition-colors">
                          {isZh ? vid.nameZh : vid.name}
                        </span>
                        <Badge variant="accent">
                          {isZh
                            ? VIDEO_CATEGORY_LABELS[vid.category].zh
                            : VIDEO_CATEGORY_LABELS[vid.category].en}
                        </Badge>
                      </div>
                      <p className="text-muted mt-2 text-[13px] leading-[1.6]">
                        {isZh ? vid.descZh : vid.descEn}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {vid.supportedAspects.map((ratio) => (
                          <Badge key={ratio} className="font-mono text-[10.5px]">
                            {ratio}
                          </Badge>
                        ))}
                        <Badge className="font-mono text-[10.5px]">
                          {vid.scenes.length} {isZh ? "分镜" : "scenes"}
                        </Badge>
                      </div>
                    </div>

                    <div className="text-subtle border-hairline flex items-center justify-between border-t pt-3 font-mono text-[11.5px]">
                      <span>{vid.skinLabel}</span>
                      <span className="text-ink group-hover:text-accent-text transition-colors">
                        {isZh ? "60 帧审片与下载 →" : "60fps Studio & Source →"}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
