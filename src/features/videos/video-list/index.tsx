"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Clapperboard, Download, Play, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { FilterToolbar } from "@/components/patterns/filter-bar";
import { EmptyState } from "@/components/patterns/state-views";
import { Badge } from "@/components/primitives/badge";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ThemeMode } from "@/core/tokens";
import {
  resolveVideoMotionParams,
  resolveVideoSkin,
  resolveVideoSlotValues
} from "@/core/video-delivery";
import {
  ALL_VIDEO_ASPECTS,
  formatDurationSeconds,
  isVideoAspectRatio
} from "@/core/video-engine";
import { Link } from "@/i18n/navigation";
import { findCatalogBrandById } from "@/registry/catalog";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import {
  getActiveVideoCategories,
  VIDEO_ASSET_KIND_LABELS,
  VIDEO_CATEGORY_LABELS,
  VIDEO_ITEMS,
  type VideoAspectFilter,
  type VideoAssetKindFilter,
  type VideoCategoryFilter,
  type VideoTemplateSpec
} from "@/registry/videos";
import { VideoLiveStage } from "../video-stage";

type VideoModeSetting = "auto" | ThemeMode;

function VideoCardPreview({
  video,
  mode,
  isZh,
  hovered
}: {
  readonly video: VideoTemplateSpec;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly hovered: boolean;
}) {
  const [frame, setFrame] = useState<number>(video.posterFrame);
  const skin = useMemo(() => resolveVideoSkin(video, ALL_WORKBENCH_SKINS), [video]);
  const slots = useMemo(() => resolveVideoSlotValues(video, isZh), [video, isZh]);
  const defaultParams = useMemo(() => resolveVideoMotionParams(video), [video]);

  useEffect(() => {
    if (!hovered) {
      setFrame(video.posterFrame);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTs = performance.now();
    let cursor = 0;

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      cursor = (cursor + dt * video.fps) % video.totalFrames;
      setFrame(Math.floor(cursor));
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hovered, video.fps, video.totalFrames, video.posterFrame]);

  const coverSrc = isZh
    ? mode === "dark"
      ? video.covers.dark
      : video.covers.light
    : mode === "dark"
      ? (video.covers.enDark ?? video.covers.dark)
      : (video.covers.enLight ?? video.covers.light);

  const pal = mode === "light" ? skin.light : skin.dark;
  const ribbon = [pal.canvas, pal.surface, pal.elevated, pal.border, pal.accent];

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden select-none"
      style={{ backgroundColor: pal.canvas }}
    >
      <div className="relative flex-1 overflow-hidden">
        {/* Default static 16:10 real captured cover prevents multi-card jank */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverSrc}
          alt={isZh ? `${video.nameZh} 实拍高光帧封面` : `${video.name} captured highlight frame`}
          className="block h-full w-full object-cover object-center"
        />

        {/* Single-card live 60fps preview mounted strictly on pointer hover */}
        {hovered ? (
          <div className="absolute inset-0 z-10" style={{ backgroundColor: pal.canvas }}>
            <VideoLiveStage
              video={video}
              frame={frame}
              aspect={video.defaultAspect}
              mode={mode}
              isZh={isZh}
              skin={skin}
              slots={slots}
              params={defaultParams}
              userMediaUrl={video.defaultMediaUrl}
            />
          </div>
        ) : null}

        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
          <span className="border-hairline bg-canvas/90 text-ink inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10.5px] font-semibold backdrop-blur-sm tabular-nums">
            <Play className="text-accent-text h-2.5 w-2.5 fill-current" />
            <span>{formatDurationSeconds(video.totalFrames, video.fps)}</span>
            <span className="text-subtle">·</span>
            <span>{video.fps}fps</span>
          </span>
        </div>

        <div className="pointer-events-none absolute top-2.5 right-2.5 z-20">
          <span className="border-hairline bg-canvas/90 text-muted border px-1.5 py-0.5 font-mono text-[10px] backdrop-blur-sm tabular-nums">
            {video.scenes.length} {isZh ? "拍分镜" : "beats"}
          </span>
        </div>
      </div>

      {/* Bottom 5-swatch semantic ribbon */}
      <div
        aria-hidden="true"
        className="relative z-20 grid h-1.5 w-full shrink-0 grid-cols-5 border-t"
        style={{ borderColor: pal.border }}
      >
        {ribbon.map((hex, i) => (
          <span key={`${hex}-${i}`} style={{ backgroundColor: hex }} />
        ))}
      </div>
    </div>
  );
}

export function VideosListView() {
  const t = useTranslations("videos");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const isZh = locale === "zh";

  const [kindRaw, setKind] = useQueryState("kind", parseAsString.withDefault("all"));
  const [catRaw, setCat] = useQueryState("category", parseAsString.withDefault("all"));
  const [aspectRaw, setAspect] = useQueryState("aspect", parseAsString.withDefault("all"));
  const [search, setSearch] = useQueryState("q", parseAsString.withDefault(""));
  const [modeRaw, setMode] = useQueryState("mode", parseAsString.withDefault("auto"));
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const assetKind: VideoAssetKindFilter =
    kindRaw === "film" || kindRaw === "primitive" ? kindRaw : "all";
  const categoryOptions = getActiveVideoCategories(VIDEO_ITEMS);
  const category: VideoCategoryFilter = categoryOptions.includes(catRaw as VideoCategoryFilter)
    ? (catRaw as VideoCategoryFilter)
    : "all";
  const aspectFilter: VideoAspectFilter = isVideoAspectRatio(aspectRaw) ? aspectRaw : "all";
  const modeSetting: VideoModeSetting =
    modeRaw === "dark" || modeRaw === "light" ? modeRaw : "auto";

  const hasBothKinds =
    VIDEO_ITEMS.some((v) => v.assetKind === "film") &&
    VIDEO_ITEMS.some((v) => v.assetKind === "primitive");

  const q = search.trim().toLowerCase();
  const filtered = VIDEO_ITEMS.filter((item) => {
    const kindOk = assetKind === "all" || item.assetKind === assetKind;
    const catOk = category === "all" || item.category === category;
    const aspectOk = aspectFilter === "all" || item.supportedAspects.includes(aspectFilter);
    const qOk =
      !q ||
      [
        item.id,
        item.name,
        item.nameZh,
        item.assetKind,
        item.category,
        item.skinId,
        item.skinLabel,
        ...item.compatibleSkinIds,
        item.descEn,
        item.descZh,
        ...item.scenes.map((s) => `${s.labelZh} ${s.labelEn}`)
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return kindOk && catOk && aspectOk && qOk;
  });

  const films = filtered.filter((v) => v.assetKind === "film");
  const primitives = filtered.filter((v) => v.assetKind === "primitive");

  const renderStandardCard = (vid: VideoTemplateSpec, featuredWide = false) => {
    const cardMode: ThemeMode = modeSetting === "auto" ? vid.defaultMode : modeSetting;
    const skinHref = findCatalogBrandById(vid.skinId)
      ? `/catalog/${vid.skinId}`
      : `/styles/${vid.skinId}`;
    const isHovered = hoveredId === vid.id;

    return (
      <article
        key={vid.id}
        onMouseEnter={() => setHoveredId(vid.id)}
        onMouseLeave={() => setHoveredId((prev) => (prev === vid.id ? null : prev))}
        className={
          featuredWide
            ? "border-hairline bg-surface/40 group grid grid-cols-1 gap-6 border p-5 lg:grid-cols-[1.28fr_1fr]"
            : "group flex min-w-0 flex-col justify-between gap-3.5"
        }
      >
        <Link
          href={`/videos/${vid.id}`}
          className="border-hairline bg-surface group-hover:border-accent-border relative block overflow-hidden border transition-colors duration-160"
        >
          <VideoCardPreview video={vid} mode={cardMode} isZh={isZh} hovered={isHovered} />
        </Link>

        <div className="flex min-w-0 flex-col justify-between gap-4 px-0.5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/videos/${vid.id}`}
                className={
                  featuredWide
                    ? "text-ink group-hover:text-accent-text text-xl font-semibold tracking-tight transition-colors"
                    : "text-ink group-hover:text-accent-text truncate text-[15px] font-semibold transition-colors"
                }
              >
                {isZh ? vid.nameZh : vid.name}
              </Link>
              <Badge variant="accent">
                {isZh
                  ? VIDEO_CATEGORY_LABELS[vid.category].zh
                  : VIDEO_CATEGORY_LABELS[vid.category].en}
              </Badge>
            </div>

            <p
              className={
                featuredWide
                  ? "text-muted mt-2.5 text-[13.5px] leading-[1.6]"
                  : "text-muted mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5]"
              }
            >
              {isZh ? vid.descZh : vid.descEn}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {vid.supportedAspects.map((ratio) => (
                <Badge key={ratio} className="text-muted font-mono text-[10.5px]">
                  {ratio}
                </Badge>
              ))}
              <Badge className="text-muted font-mono text-[10.5px]">
                MIT · HyperFrames · Remotion
              </Badge>
              {vid.supportsUserMedia ? (
                <Badge className="text-accent-text font-mono text-[10.5px]">
                  {isZh ? "支持上传真实产品图" : "Real Media Upload"}
                </Badge>
              ) : null}
            </div>
          </div>

          <div className="border-hairline flex items-center justify-between gap-2 border-t pt-3">
            <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
              <Link
                href={skinHref}
                className="text-muted hover:text-accent-text truncate transition-colors"
              >
                {vid.skinLabel}
              </Link>
              <span className="text-subtle shrink-0">
                ·{" "}
                {isZh
                  ? `全站 ${ALL_WORKBENCH_SKINS.length} 皮肤`
                  : `${ALL_WORKBENCH_SKINS.length} skins`}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <a
                href={`/api/videos/${vid.id}/download`}
                download
                title={t("downloadProjectZip")}
                className="border-hairline bg-surface text-muted hover:border-accent-border hover:text-ink inline-flex h-7 items-center gap-1 border px-2 font-mono text-[11px] transition-colors"
              >
                <Download className="h-3 w-3" />
                <span>.zip</span>
              </a>
              <Link
                href={`/videos/${vid.id}`}
                className="border-hairline bg-canvas text-ink hover:border-accent-border hover:text-accent-text inline-flex h-7 items-center gap-1 border px-2.5 text-[11.5px] font-medium transition-colors"
              >
                <span>{isZh ? "进入电影工坊" : "Open Studio"}</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <FilterToolbar
          left={
            <>
              {hasBothKinds ? (
                <SegmentedControl
                  options={(["all", "film", "primitive"] as VideoAssetKindFilter[]).map((k) => ({
                    value: k,
                    label: isZh ? VIDEO_ASSET_KIND_LABELS[k].zh : VIDEO_ASSET_KIND_LABELS[k].en
                  }))}
                  value={assetKind}
                  onChange={(v) => void setKind(v)}
                />
              ) : null}
              {categoryOptions.length > 2 ? (
                <SegmentedControl
                  options={categoryOptions.map((c) => ({
                    value: c,
                    label: isZh ? VIDEO_CATEGORY_LABELS[c].zh : VIDEO_CATEGORY_LABELS[c].en
                  }))}
                  value={category}
                  onChange={(v) => void setCat(v)}
                />
              ) : null}
              <SegmentedControl
                options={[
                  { value: "all" as VideoAspectFilter, label: t("aspectAll") },
                  ...ALL_VIDEO_ASPECTS.map((a) => ({
                    value: a as VideoAspectFilter,
                    label: a
                  }))
                ]}
                value={aspectFilter}
                onChange={(v) => void setAspect(v)}
              />
              <SearchInput
                value={search}
                onChange={(e) => void setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                wrapperClassName="w-[210px]"
              />
            </>
          }
          right={
            <>
              <span className="font-mono-ui text-muted text-xs">
                {t("videosCount", { count: filtered.length })}
              </span>
              <SegmentedControl
                options={[
                  { value: "auto" as VideoModeSetting, label: t("modeAuto") },
                  { value: "dark" as VideoModeSetting, label: "Dark" },
                  { value: "light" as VideoModeSetting, label: "Light" }
                ]}
                value={modeSetting}
                onChange={(v) => void setMode(v)}
              />
            </>
          }
        />

        {filtered.length === 0 ? (
          <EmptyState
            title={tCommon("emptyResult")}
            actionLabel={tCommon("resetFilter")}
            onReset={() => {
              void setKind("all");
              void setCat("all");
              void setAspect("all");
              void setSearch("");
            }}
          />
        ) : (
          <div className="grid gap-8 px-6 py-7">
            {films.length > 0 ? (
              <div className="grid gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clapperboard className="text-accent-text h-4 w-4" />
                    <h2 className="eyebrow-mono text-ink m-0">
                      {isZh
                        ? `电影级标杆分镜大片 (${films.length})`
                        : `MASTERPIECE CINEMA FILMS (${films.length})`}
                    </h2>
                  </div>
                  <span className="font-mono-ui text-subtle hidden text-[11px] sm:inline">
                    {t("hoverPreviewHint")}
                  </span>
                </div>
                <div
                  className={
                    films.length === 1
                      ? "grid grid-cols-1 gap-6"
                      : "grid grid-cols-1 gap-6 lg:grid-cols-2"
                  }
                >
                  {films.map((vid) => renderStandardCard(vid, films.length === 1))}
                </div>
              </div>
            ) : null}

            {primitives.length > 0 ? (
              <div className="grid gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="text-accent-text h-4 w-4" />
                    <h2 className="eyebrow-mono text-ink m-0">
                      {isZh
                        ? `动作与运镜原语库 (${primitives.length})`
                        : `MOTION & CAMERA PRIMITIVES (${primitives.length})`}
                    </h2>
                  </div>
                  <span className="font-mono-ui text-subtle hidden text-[11px] sm:inline">
                    {t("hoverPreviewHint")}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                  {primitives.map((vid) => renderStandardCard(vid, false))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
