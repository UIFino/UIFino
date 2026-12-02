"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { toast } from "sonner";
import { DualSwatch } from "@/components/primitives/dual-swatch";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import { SITE_ORIGIN } from "@/core/site";
import type { ThemeMode } from "@/core/tokens";
import {
  parseMotionParamsParam,
  parseSlotOverridesParam,
  resolveVideoMotionParams,
  resolveVideoSlotValues,
  serializeMotionParamsParam,
  serializeSlotOverridesParam
} from "@/core/video-delivery";
import {
  ALL_VIDEO_ASPECTS,
  clampFrame,
  findActiveScene,
  isVideoAspectRatio,
  isVideoExportFormat,
  type VideoAspectRatio,
  type VideoExportFormat
} from "@/core/video-engine";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import {
  findVideoById,
  getActiveVideoCategories,
  getVideoDetailBundle,
  VIDEO_CATEGORIES_ORDER,
  VIDEO_CATEGORY_LABELS,
  VIDEO_ITEMS,
  type VideoCategory,
  type VideoCategoryFilter,
  type VideoTemplateSpec
} from "@/registry/videos";
import { REAL_PRODUCT_MEDIA_PRESETS, resolveProductMediaUrl } from "@/registry/videos/_cinema";
import { VideoBreakdownSections } from "./breakdown-sections";
import { VideoRightInspector } from "./right-inspector";
import { VideoSourceCodeView } from "./source-code-view";
import { VideoTimelinePlayer } from "./timeline-player";

type VideoDetailTab = "player" | "source" | "breakdown";

export function VideoDetailView({ videoId }: { readonly videoId: string }) {
  const video = findVideoById(videoId) ?? VIDEO_ITEMS[0]!;
  const t = useTranslations("videos");
  const locale = useLocale();
  const isZh = locale === "zh";
  const { copy } = useClipboard();

  const [tabParam, setTabParam] = useQueryState("tab", parseAsString);
  const [aspectParam, setAspectParam] = useQueryState("aspect", parseAsString);
  const [modeParam, setModeParam] = useQueryState("mode", parseAsString);
  const [skinParam, setSkinParam] = useQueryState("skin", parseAsString);
  const [formatParam, setFormatParam] = useQueryState("format", parseAsString);
  const [focusParam, setFocusParam] = useQueryState("focus", parseAsString);
  const [frameParam] = useQueryState("frame", parseAsString);
  const [autoplayParam] = useQueryState("autoplay", parseAsString);
  const [slotsParam, setSlotsParam] = useQueryState("slots", parseAsString);
  const [paramsParam, setParamsParam] = useQueryState("params", parseAsString);
  const [mediaParam, setMediaParam] = useQueryState("media", parseAsString);

  const [origin, setOrigin] = useState<string>(SITE_ORIGIN);
  useEffect(() => {
    if (typeof window !== "undefined" && window.location?.origin) {
      setOrigin(window.location.origin);
    }
  }, []);

  const tab: VideoDetailTab =
    tabParam === "source" || tabParam === "breakdown" ? tabParam : "player";
  const aspect: VideoAspectRatio = isVideoAspectRatio(aspectParam)
    ? aspectParam
    : video.defaultAspect;
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : video.defaultMode;
  const format: VideoExportFormat = isVideoExportFormat(formatParam) ? formatParam : "native";
  const isFocusStage = focusParam === "1";

  // Deterministic initial frame: honor ?frame=N (paused), else start at posterFrame playing smoothly
  const parsedUrlFrame =
    frameParam !== null && frameParam.trim() !== "" ? Number.parseInt(frameParam, 10) : NaN;
  const hasLockedUrlFrame = Number.isFinite(parsedUrlFrame);
  const [frame, setFrame] = useState<number>(
    hasLockedUrlFrame ? clampFrame(parsedUrlFrame, video.totalFrames) : video.posterFrame
  );
  const [playing, setPlaying] = useState<boolean>(
    !hasLockedUrlFrame && autoplayParam !== "0"
  );

  useEffect(() => {
    if (hasLockedUrlFrame) {
      setFrame(clampFrame(parsedUrlFrame, video.totalFrames));
      setPlaying(false);
    } else {
      setFrame(video.posterFrame);
      setPlaying(autoplayParam !== "0");
    }
  }, [
    video.id,
    video.posterFrame,
    video.totalFrames,
    hasLockedUrlFrame,
    parsedUrlFrame,
    autoplayParam
  ]);

  // Slot overrides synced cleanly with URL `slots` query param
  const [slotOverrides, setSlotOverrides] = useState<Record<string, string>>(() =>
    parseSlotOverridesParam(video, slotsParam)
  );
  useEffect(() => {
    setSlotOverrides(parseSlotOverridesParam(video, slotsParam));
  }, [video, slotsParam]);

  const resolvedSlots = useMemo(
    () => resolveVideoSlotValues(video, isZh, slotOverrides),
    [video, isZh, slotOverrides]
  );
  const hasCustomSlots = Object.keys(slotOverrides).length > 0;

  // Live numeric motion parameter overrides synced with URL `params` query param
  const [motionOverrides, setMotionOverrides] = useState<Record<string, number>>(() =>
    parseMotionParamsParam(video, paramsParam)
  );
  useEffect(() => {
    setMotionOverrides(parseMotionParamsParam(video, paramsParam));
  }, [video, paramsParam]);

  const resolvedMotionParams = useMemo(
    () => resolveVideoMotionParams(video, motionOverrides),
    [video, motionOverrides]
  );
  const hasCustomParams = Object.keys(motionOverrides).length > 0;

  // Real product screenshot upload (local blob URL cleaned up safely) + preset switcher
  const [uploadedMediaUrl, setUploadedMediaUrl] = useState<string | null>(null);
  const uploadedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedUrlRef.current) {
        URL.revokeObjectURL(uploadedUrlRef.current);
        uploadedUrlRef.current = null;
      }
    };
  }, []);

  const activeMediaPresetId = useMemo(() => {
    const clean = (mediaParam ?? "").trim().toLowerCase();
    if (REAL_PRODUCT_MEDIA_PRESETS.some((p) => p.id === clean)) {
      return clean;
    }
    return "linear";
  }, [mediaParam]);

  const effectiveMediaUrl = useMemo(() => {
    if (uploadedMediaUrl) return uploadedMediaUrl;
    if (mediaParam) return resolveProductMediaUrl(mediaParam, video.defaultMediaUrl);
    return video.defaultMediaUrl;
  }, [uploadedMediaUrl, mediaParam, video.defaultMediaUrl]);

  const handleUploadMediaFile = (file: File) => {
    if (uploadedUrlRef.current) {
      URL.revokeObjectURL(uploadedUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    uploadedUrlRef.current = nextUrl;
    setUploadedMediaUrl(nextUrl);
    void setMediaParam(null);
    toast.success(
      isZh ? `已替换真实产品截图：${file.name}` : `Loaded product screenshot: ${file.name}`
    );
  };

  const handleSelectMediaPreset = (presetId: string) => {
    if (uploadedUrlRef.current) {
      URL.revokeObjectURL(uploadedUrlRef.current);
      uploadedUrlRef.current = null;
    }
    setUploadedMediaUrl(null);
    void setMediaParam(presetId === "linear" ? null : presetId);
  };

  const handleResetMedia = () => {
    if (uploadedUrlRef.current) {
      URL.revokeObjectURL(uploadedUrlRef.current);
      uploadedUrlRef.current = null;
    }
    setUploadedMediaUrl(null);
    void setMediaParam(null);
  };

  const bundle = useMemo(
    () =>
      getVideoDetailBundle(video, {
        skinId: skinParam || undefined,
        mode,
        format,
        aspect,
        slotOverrides,
        motionParams: motionOverrides,
        mediaUrl: effectiveMediaUrl,
        locale: isZh ? "zh" : "en"
      }),
    [video, skinParam, mode, format, aspect, slotOverrides, motionOverrides, effectiveMediaUrl, isZh]
  );

  const activeSkin = bundle.activeSkin;
  const fileCount = Object.keys(bundle.files).length;
  const activeMatch = findActiveScene(video.scenes, frame);

  // Left rail state
  const [railSearch, setRailSearch] = useState("");
  const [railCategory, setRailCategory] = useState<VideoCategoryFilter>("all");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(VIDEO_CATEGORIES_ORDER.map((c) => [c, true]))
  );

  const categoryOptions = getActiveVideoCategories(VIDEO_ITEMS);
  const q = railSearch.trim().toLowerCase();
  const matchesRail = (item: VideoTemplateSpec) => {
    const catOk = railCategory === "all" || item.category === railCategory;
    const qOk =
      !q ||
      `${item.name} ${item.nameZh} ${item.id} ${item.category} ${item.skinLabel}`
        .toLowerCase()
        .includes(q);
    return catOk && qOk;
  };

  const currentIdx = Math.max(
    0,
    VIDEO_ITEMS.findIndex((it) => it.id === video.id)
  );
  const prevVid = VIDEO_ITEMS[(currentIdx - 1 + VIDEO_ITEMS.length) % VIDEO_ITEMS.length] ?? video;
  const nextVid = VIDEO_ITEMS[(currentIdx + 1) % VIDEO_ITEMS.length] ?? video;

  // Build shared query string for download / shadcn / fullscreen links
  const deliveryParams = new URLSearchParams();
  if (format !== "native") deliveryParams.set("format", format);
  if (!activeSkin.isDefault) deliveryParams.set("skin", activeSkin.id);
  if (mode !== video.defaultMode) deliveryParams.set("mode", mode);
  if (aspect !== video.defaultAspect) deliveryParams.set("aspect", aspect);
  if (!isZh) deliveryParams.set("locale", "en");
  const serializedSlots = serializeSlotOverridesParam(video, slotOverrides);
  if (serializedSlots) deliveryParams.set("slots", serializedSlots);
  const serializedParams = serializeMotionParamsParam(video, motionOverrides);
  if (serializedParams) deliveryParams.set("params", serializedParams);
  const deliveryQuery = deliveryParams.toString() ? `?${deliveryParams.toString()}` : "";

  const downloadHref = `/api/videos/${video.id}/download${deliveryQuery}`;
  const shadcnCommand = `npx shadcn@latest add ${origin}/r/vid-${video.id}.json${deliveryQuery}`;

  const previewParams = new URLSearchParams();
  if (!activeSkin.isDefault) previewParams.set("skin", activeSkin.id);
  previewParams.set("mode", mode);
  previewParams.set("aspect", aspect);
  if (serializedSlots) previewParams.set("slots", serializedSlots);
  if (serializedParams) previewParams.set("params", serializedParams);
  if (!uploadedMediaUrl && activeMediaPresetId !== "linear") {
    previewParams.set("media", activeMediaPresetId);
  }
  const isolatedHref = `/preview/videos/${video.id}?${previewParams.toString()}`;

  const handleChangeSlot = (key: string, value: string) => {
    const next = { ...slotOverrides, [key]: value };
    if (!value.trim()) {
      delete next[key];
    }
    setSlotOverrides(next);
    const encoded = serializeSlotOverridesParam(video, next);
    void setSlotsParam(encoded || null);
  };

  const handleResetSlots = () => {
    setSlotOverrides({});
    void setSlotsParam(null);
  };

  const handleChangeMotionParam = (key: string, value: number) => {
    const next = { ...motionOverrides, [key]: value };
    setMotionOverrides(next);
    const encoded = serializeMotionParamsParam(video, next);
    void setParamsParam(encoded || null);
  };

  const handleResetMotionParams = () => {
    setMotionOverrides({});
    void setParamsParam(null);
  };

  const handleSelectSkin = (nextSkinId: string) => {
    void setSkinParam(nextSkinId === video.skinId ? null : nextSkinId);
  };

  const handlePickSceneFrame = (targetFrame: number) => {
    setFrame(clampFrame(targetFrame, video.totalFrames));
    setPlaying(false);
    void setTabParam(null);
  };

  const viewTabs: readonly { readonly id: VideoDetailTab; readonly label: string }[] = [
    { id: "player", label: t("tabPlayer") },
    { id: "source", label: `${t("tabSource")} (${fileCount})` },
    { id: "breakdown", label: t("tabBreakdown") }
  ];

  const groupedVideos = VIDEO_CATEGORIES_ORDER.map((cat: VideoCategory) => ({
    id: cat,
    label: isZh ? VIDEO_CATEGORY_LABELS[cat].zh : VIDEO_CATEGORY_LABELS[cat].en,
    items: VIDEO_ITEMS.filter((item) => item.category === cat && matchesRail(item))
  })).filter((g) => g.items.length > 0);

  return (
    <div className="band-full">
      <div
        className={cn(
          "shell-wrap grid grid-cols-1",
          isFocusStage ? "lg:grid-cols-1" : "lg:grid-cols-[208px_minmax(0,1fr)]"
        )}
      >
        {/* Left Sticky Videos Tree Rail (208px aligned with Templates & Catalog) */}
        {!isFocusStage ? (
          <aside className="border-hairline bg-canvas order-2 border-t pb-3 lg:sticky lg:top-[var(--header-h)] lg:order-1 lg:h-[calc(100dvh-var(--header-h))] lg:overflow-y-auto lg:border-t-0 lg:border-r">
            <div className="border-hairline flex min-h-[44px] items-center border-b px-3">
              <Link
                href="/videos"
                className="group border-hairline bg-surface text-ink hover:border-strong flex h-7 w-full items-center justify-between border px-2.5 text-xs font-medium transition-colors hover:bg-gray-100"
              >
                <span className="flex items-center gap-1.5">
                  <ArrowLeft className="text-muted group-hover:text-ink h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{t("allVideos")}</span>
                </span>
                <span className="text-subtle group-hover:text-muted font-mono text-[10.5px]">
                  {VIDEO_ITEMS.length}
                </span>
              </Link>
            </div>

            <div className="my-3 grid gap-1.5 px-3">
              <SearchInput
                value={railSearch}
                onChange={(e) => setRailSearch(e.target.value)}
                placeholder={isZh ? "搜大片 / 动作原语…" : "Filter videos…"}
                wrapperClassName="h-7 px-2"
                className="text-[11.5px]"
              />

              {categoryOptions.length > 2 ? (
                <select
                  aria-label={isZh ? "按分类筛选" : "Filter by category"}
                  value={railCategory}
                  onChange={(e) => setRailCategory(e.target.value as VideoCategoryFilter)}
                  className="border-hairline bg-surface text-ink h-7 w-full cursor-pointer border px-2 text-[11px]"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {isZh ? VIDEO_CATEGORY_LABELS[cat].zh : VIDEO_CATEGORY_LABELS[cat].en}
                    </option>
                  ))}
                </select>
              ) : null}
            </div>

            {groupedVideos.length === 0 ? (
              <div className="text-muted px-3 py-4 text-center text-[11.5px]">
                <div>{isZh ? "没有匹配资产" : "No matches"}</div>
                <button
                  type="button"
                  onClick={() => {
                    setRailSearch("");
                    setRailCategory("all");
                  }}
                  className="text-accent-text mt-1.5 cursor-pointer font-mono text-[11px] hover:underline"
                >
                  {isZh ? "重置筛选" : "Reset"}
                </button>
              </div>
            ) : (
              groupedVideos.map((group) => {
                const expanded = Boolean(q || railCategory !== "all" || openGroups[group.id]);
                return (
                  <div key={group.id} className="mb-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))
                      }
                      aria-expanded={expanded}
                      className="hover:bg-surface-hover flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left text-[12.5px] transition-colors"
                    >
                      <span
                        className={cn(
                          "flex items-center gap-1.5",
                          expanded ? "text-ink font-semibold" : "text-muted font-medium"
                        )}
                      >
                        {expanded ? (
                          <ChevronDown className="text-muted h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <ChevronRight className="text-subtle h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>{group.label}</span>
                      </span>
                      <span className="text-subtle font-mono text-[11px]">
                        {group.items.length}
                      </span>
                    </button>

                    {expanded ? (
                      <div className="border-hairline ml-[19px] border-l py-0.5">
                        {group.items.map((item) => {
                          const active = item.id === video.id;
                          return (
                            <Link
                              key={item.id}
                              href={`/videos/${item.id}`}
                              className={cn(
                                "flex items-center gap-2 border-r-2 py-1.5 pr-3 pl-3.5 text-[12.5px] transition-colors",
                                active
                                  ? "border-r-accent-text bg-elevated text-ink font-semibold"
                                  : "text-muted hover:bg-surface-hover hover:text-ink border-r-transparent"
                              )}
                            >
                              <DualSwatch swatch={[item.canvas, item.accent]} />
                              <span className="truncate">{isZh ? item.nameZh : item.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })
            )}
          </aside>
        ) : null}

        {/* Center + Right Golden Workbench */}
        <div className="order-1 min-w-0 lg:order-2">
          {/* Top 44px Sticky Control Strip */}
          <div className="border-hairline bg-canvas sticky top-[var(--header-h)] z-20 flex min-h-[44px] flex-wrap items-center justify-between gap-2 border-b px-4">
            <div className="flex flex-wrap items-center gap-1">
              {isFocusStage ? (
                <div className="border-hairline mr-2 flex items-center gap-2 border-r pr-3">
                  <DualSwatch swatch={activeSkin.swatch} />
                  <span className="text-ink text-xs font-semibold">
                    {isZh ? video.nameZh : video.name}
                  </span>
                </div>
              ) : null}

              {viewTabs.map((vt) => {
                const active = tab === vt.id;
                return (
                  <button
                    key={vt.id}
                    type="button"
                    onClick={() => void setTabParam(vt.id === "player" ? null : vt.id)}
                    className={cn(
                      "relative inline-flex h-[43px] cursor-pointer items-center px-2.5 text-xs transition-colors",
                      active
                        ? "text-ink after:bg-accent-text font-semibold after:absolute after:inset-x-2 after:bottom-0 after:h-[2px]"
                        : "text-muted hover:text-ink"
                    )}
                  >
                    {vt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 py-1.5">
              {tab === "player" ? (
                <>
                  <SegmentedControl
                    ariaLabel={isZh ? "三画幅切换" : "Aspect Ratio"}
                    options={ALL_VIDEO_ASPECTS.map((ratio) => ({
                      value: ratio,
                      label: ratio
                    }))}
                    value={aspect}
                    onChange={(nextAspect) =>
                      void setAspectParam(nextAspect === video.defaultAspect ? null : nextAspect)
                    }
                    itemClassName="h-[28px] px-2 font-mono text-[11px]"
                  />

                  <SegmentedControl
                    ariaLabel={isZh ? "明暗主题" : "Theme Mode"}
                    options={[
                      { value: "dark" as ThemeMode, label: "Dark" },
                      { value: "light" as ThemeMode, label: "Light" }
                    ]}
                    value={mode}
                    onChange={(nextMode) => void setModeParam(nextMode)}
                    itemClassName="h-[28px] px-2 text-[11.5px]"
                  />
                </>
              ) : null}

              <button
                type="button"
                onClick={() => void setFocusParam(isFocusStage ? null : "1")}
                title={isFocusStage ? t("exitExpand") : t("expandStage")}
                className={cn(
                  "border-hairline inline-flex h-[30px] cursor-pointer items-center gap-1.5 border px-2.5 text-[11.5px] font-medium transition-colors",
                  isFocusStage
                    ? "border-accent-border bg-elevated text-ink"
                    : "bg-code text-muted hover:bg-surface-hover hover:text-ink"
                )}
              >
                {isFocusStage ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {isFocusStage ? t("exitExpand") : t("expandStage")}
                </span>
              </button>

              <Link
                href={isolatedHref}
                target="_blank"
                rel="noreferrer"
                title={t("openFullscreen")}
                aria-label={t("openFullscreen")}
                className="border-hairline bg-code text-muted hover:border-accent-border hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center border transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>

              {VIDEO_ITEMS.length > 1 ? (
                <div className="border-hairline bg-code inline-flex items-stretch border">
                  <Link
                    href={`/videos/${prevVid.id}`}
                    title={isZh ? `上一套：${prevVid.nameZh}` : `Previous: ${prevVid.name}`}
                    aria-label={`Previous: ${prevVid.name}`}
                    className="border-hairline text-muted hover:bg-surface-hover hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center border-r transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/videos/${nextVid.id}`}
                    title={isZh ? `下一套：${nextVid.nameZh}` : `Next: ${nextVid.name}`}
                    aria-label={`Next: ${nextVid.name}`}
                    className="text-muted hover:bg-surface-hover hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : null}
            </div>
          </div>

          {/* Center Stage + 340px Sticky Right Inspector */}
          <div
            className={cn(
              "grid grid-cols-1 items-stretch",
              isFocusStage ? "xl:grid-cols-1" : "xl:grid-cols-[minmax(0,1fr)_340px]"
            )}
          >
            <div
              className={cn(
                "flex min-w-0 flex-col",
                tab === "player"
                  ? "min-h-[calc(100dvh-var(--header-h)-88px)] xl:h-[calc(100dvh-var(--header-h)-88px)]"
                  : "p-5"
              )}
            >
              {tab === "player" ? (
                <VideoTimelinePlayer
                  video={video}
                  frame={frame}
                  playing={playing}
                  aspect={aspect}
                  mode={mode}
                  isZh={isZh}
                  skin={activeSkin}
                  slots={resolvedSlots}
                  params={resolvedMotionParams}
                  userMediaUrl={effectiveMediaUrl}
                  onFrameChange={setFrame}
                  onPlayingChange={setPlaying}
                />
              ) : tab === "source" ? (
                <VideoSourceCodeView
                  video={video}
                  files={bundle.files}
                  format={format}
                  downloadHref={downloadHref}
                  activeSkinLabel={isZh ? activeSkin.nameZh : activeSkin.name}
                  isZh={isZh}
                />
              ) : (
                <VideoBreakdownSections
                  video={video}
                  bundle={bundle}
                  activeSceneId={activeMatch?.scene.id}
                  mode={mode}
                  isZh={isZh}
                  onPickSceneFrame={handlePickSceneFrame}
                />
              )}
            </div>

            {!isFocusStage ? (
              <VideoRightInspector
                video={video}
                bundle={bundle}
                stageMode={mode}
                format={format}
                isZh={isZh}
                slotValues={resolvedSlots}
                hasCustomSlots={hasCustomSlots}
                motionParamValues={resolvedMotionParams}
                hasCustomParams={hasCustomParams}
                activeMediaId={activeMediaPresetId}
                hasUploadedMedia={Boolean(uploadedMediaUrl)}
                isolatedHref={isolatedHref}
                downloadHref={downloadHref}
                shadcnCommand={shadcnCommand}
                onChangeFormat={(nextFmt) =>
                  void setFormatParam(nextFmt === "native" ? null : nextFmt)
                }
                onChangeSlot={handleChangeSlot}
                onResetSlots={handleResetSlots}
                onChangeMotionParam={handleChangeMotionParam}
                onResetMotionParams={handleResetMotionParams}
                onSelectMediaPreset={handleSelectMediaPreset}
                onUploadMediaFile={handleUploadMediaFile}
                onResetMedia={handleResetMedia}
                onSelectSkin={handleSelectSkin}
                onCopyAiPrompt={() =>
                  void copy(
                    bundle.aiPrompt,
                    isZh ? "已复制电影导演施工指令" : "Copied Cinema Director prompt"
                  )
                }
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
