"use client";

import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { FilterToolbar } from "@/components/patterns/filter-bar";
import { EmptyState } from "@/components/patterns/state-views";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import { NativeSelect } from "@/components/primitives/select";
import {
  filterVideos,
  isVideoLayer,
  isVideoPlatform,
  isVideoPurpose,
  VIDEO_LAYER_LABELS,
  VIDEO_LAYERS,
  VIDEO_PLATFORM_LABELS,
  VIDEO_PLATFORMS,
  VIDEO_PURPOSE_LABELS,
  VIDEO_PURPOSES,
  type VideoCardData,
  type VideoLayer
} from "@/registry/videos";
import { VideoCard } from "../shared/video-card";

type LayerFilter = "all" | VideoLayer;

export interface VideosListViewProps {
  readonly items: readonly VideoCardData[];
}

export function VideosListView({ items }: VideosListViewProps) {
  const t = useTranslations("videos");
  const tCommon = useTranslations("common");
  const isZh = useLocale() === "zh";

  const [layerRaw, setLayer] = useQueryState("layer", parseAsString.withDefault("all"));
  const [purposeRaw, setPurpose] = useQueryState("purpose", parseAsString.withDefault("all"));
  const [platformRaw, setPlatform] = useQueryState("platform", parseAsString.withDefault("all"));
  const [search, setSearch] = useQueryState("q", parseAsString.withDefault(""));

  const layer: LayerFilter = isVideoLayer(layerRaw) ? layerRaw : "all";
  const purpose = isVideoPurpose(purposeRaw) ? purposeRaw : null;
  const platform = isVideoPlatform(platformRaw) ? platformRaw : null;

  const filtered = filterVideos(items, {
    layer: layer === "all" ? null : layer,
    purpose,
    platform,
    query: search
  });

  const resetFilters = () => {
    void setLayer(null);
    void setPurpose(null);
    void setPlatform(null);
    void setSearch(null);
  };

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <FilterToolbar
          left={
            <>
              <SegmentedControl<LayerFilter>
                ariaLabel={t("filterLayer")}
                options={[
                  { value: "all", label: t("layerAll") },
                  ...VIDEO_LAYERS.map((l) => ({
                    value: l,
                    label: isZh ? VIDEO_LAYER_LABELS[l].zh : VIDEO_LAYER_LABELS[l].en
                  }))
                ]}
                value={layer}
                onChange={(v) => void setLayer(v === "all" ? null : v)}
              />
              <NativeSelect
                aria-label={t("filterPurpose")}
                value={purpose ?? "all"}
                onChange={(e) => void setPurpose(e.target.value === "all" ? null : e.target.value)}
              >
                <option value="all">{t("purposeAll")}</option>
                {VIDEO_PURPOSES.map((p) => (
                  <option key={p} value={p}>
                    {isZh ? VIDEO_PURPOSE_LABELS[p].zh : VIDEO_PURPOSE_LABELS[p].en}
                  </option>
                ))}
              </NativeSelect>
              <NativeSelect
                aria-label={t("filterPlatform")}
                value={platform ?? "all"}
                onChange={(e) => void setPlatform(e.target.value === "all" ? null : e.target.value)}
              >
                <option value="all">{t("platformAll")}</option>
                {VIDEO_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {isZh ? VIDEO_PLATFORM_LABELS[p].zh : VIDEO_PLATFORM_LABELS[p].en}
                  </option>
                ))}
              </NativeSelect>
              <SearchInput
                value={search}
                onChange={(e) => void setSearch(e.target.value || null)}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
                wrapperClassName="w-full sm:w-[200px]"
              />
            </>
          }
          right={
            <span className="font-mono-ui text-xs text-muted tabular-nums">
              {t("count", { count: filtered.length })}
            </span>
          }
        />

        {items.length === 0 ? (
          <EmptyState title={t("empty")} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={tCommon("emptyResult")}
            actionLabel={tCommon("resetFilter")}
            onReset={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 px-5 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
            {filtered.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
