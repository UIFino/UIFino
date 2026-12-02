"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Pause, Play, Share2, SkipBack, SkipForward } from "lucide-react";
import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { ThemeMode } from "@/core/tokens";
import {
  buildScopedVideoSkinCss,
  parseMotionParamsParam,
  parseSlotOverridesParam,
  resolveVideoMotionParams,
  resolveVideoSkin,
  resolveVideoSlotValues
} from "@/core/video-delivery";
import {
  ALL_VIDEO_ASPECTS,
  clampFrame,
  formatTimecode,
  getVideoGeometry,
  isVideoAspectRatio,
  type VideoAspectRatio
} from "@/core/video-engine";
import { useClipboard } from "@/hooks/use-clipboard";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";
import { resolveProductMediaUrl } from "@/registry/videos/_cinema";
import { VideoLiveStage } from "../video-stage";

/**
 * Frameless deterministic single-frame viewport for `capture-video.mjs` & headless rendering.
 * Zero header, zero footer, zero player chrome — fills the viewport edge-to-edge cleanly.
 */
export function VideoFramelessPreview({ slug }: { readonly slug: string }) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const video = findVideoById(slug);
  const rawScopeId = useId();
  const scopeId = rawScopeId.replace(/[^a-zA-Z0-9_-]/g, "");

  const [frameParam] = useQueryState("frame", parseAsString.withDefault(""));
  const [aspectParam] = useQueryState("aspect", parseAsString.withDefault(""));
  const [modeParam] = useQueryState("mode", parseAsString.withDefault(""));
  const [skinParam] = useQueryState("skin", parseAsString.withDefault(""));
  const [slotsParam] = useQueryState("slots", parseAsString.withDefault(""));
  const [paramsParam] = useQueryState("params", parseAsString.withDefault(""));
  const [mediaParam] = useQueryState("media", parseAsString.withDefault(""));

  const [viewport, setViewport] = useState<{ readonly w: number; readonly h: number }>({
    w: 1440,
    h: 900
  });

  useEffect(() => {
    const sync = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  if (!video) return null;

  const parsedFrame = Number.parseInt(frameParam, 10);
  const frame = Number.isFinite(parsedFrame)
    ? clampFrame(parsedFrame, video.totalFrames)
    : video.posterFrame;
  const aspect: VideoAspectRatio = isVideoAspectRatio(aspectParam)
    ? aspectParam
    : video.defaultAspect;
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : video.defaultMode;
  const skin = resolveVideoSkin(video, ALL_WORKBENCH_SKINS, skinParam || undefined);
  const overrides = parseSlotOverridesParam(video, slotsParam);
  const slots = resolveVideoSlotValues(video, isZh, overrides);
  const paramOverrides = parseMotionParamsParam(video, paramsParam);
  const resolvedParams = resolveVideoMotionParams(video, paramOverrides);
  const userMediaUrl = mediaParam
    ? resolveProductMediaUrl(mediaParam, video.defaultMediaUrl)
    : video.defaultMediaUrl;
  const geom = getVideoGeometry(aspect);
  const scopedCss = buildScopedVideoSkinCss(scopeId, skin, mode);
  const Composition = video.CompositionComponent;
  const activeCanvas = mode === "light" ? skin.light.canvas : skin.dark.canvas;

  // Cover-fit when capturing 16:10 covers for 16:9, contain-fit otherwise
  const scaleX = viewport.w / geom.width;
  const scaleY = viewport.h / geom.height;
  const is16x10CoverBox =
    aspect === "16:9" && Math.abs(viewport.w / Math.max(1, viewport.h) - 1.6) < 0.05;
  const scale = is16x10CoverBox ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY);
  const scaledW = geom.width * scale;
  const scaledH = geom.height * scale;

  return (
    <div
      data-vid-skin-scope={scopeId}
      data-vid-mode={mode}
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: activeCanvas
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <div
        style={{
          width: scaledW,
          height: scaledH,
          overflow: "hidden",
          flexShrink: 0
        }}
      >
        <div
          style={{
            width: geom.width,
            height: geom.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left"
          }}
        >
          <Composition
            frame={frame}
            fps={video.fps}
            width={geom.width}
            height={geom.height}
            aspect={aspect}
            mode={mode}
            isZh={isZh}
            slots={slots}
            params={resolvedParams}
            userMediaUrl={userMediaUrl}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Fullscreen isolated review theatre (`/preview/videos/[slug]`) with shareable URL sync.
 */
export function VideoIsolatedPreview({ slug }: { readonly slug: string }) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const { copy } = useClipboard();
  const video = findVideoById(slug) ?? VIDEO_ITEMS[0]!;

  const [skinParam, setSkinParam] = useQueryState("skin", parseAsString.withDefault(""));
  const [modeParam, setModeParam] = useQueryState("mode", parseAsString.withDefault(""));
  const [aspectParam, setAspectParam] = useQueryState("aspect", parseAsString.withDefault(""));
  const [frameParam] = useQueryState("frame", parseAsString.withDefault(""));
  const [autoplayParam] = useQueryState("autoplay", parseAsString.withDefault("1"));
  const [slotsParam] = useQueryState("slots", parseAsString.withDefault(""));
  const [paramsParam] = useQueryState("params", parseAsString.withDefault(""));
  const [mediaParam] = useQueryState("media", parseAsString.withDefault(""));

  const aspect: VideoAspectRatio = isVideoAspectRatio(aspectParam)
    ? aspectParam
    : video.defaultAspect;
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : video.defaultMode;
  const skin = useMemo(
    () => resolveVideoSkin(video, ALL_WORKBENCH_SKINS, skinParam || undefined),
    [video, skinParam]
  );
  const overrides = useMemo(
    () => parseSlotOverridesParam(video, slotsParam),
    [video, slotsParam]
  );
  const slots = useMemo(
    () => resolveVideoSlotValues(video, isZh, overrides),
    [video, isZh, overrides]
  );
  const motionParams = useMemo(
    () => resolveVideoMotionParams(video, parseMotionParamsParam(video, paramsParam)),
    [video, paramsParam]
  );
  const userMediaUrl = useMemo(
    () => (mediaParam ? resolveProductMediaUrl(mediaParam, video.defaultMediaUrl) : video.defaultMediaUrl),
    [mediaParam, video.defaultMediaUrl]
  );

  const initialFrame = frameParam
    ? clampFrame(Number.parseInt(frameParam, 10), video.totalFrames)
    : 0;
  const [frame, setFrame] = useState<number>(initialFrame);
  const [playing, setPlaying] = useState<boolean>(autoplayParam !== "0" && !frameParam);
  const frameRef = useRef<number>(frame);
  frameRef.current = frame;

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTs = performance.now();
    let acc = frameRef.current;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      acc = (acc + dt * video.fps) % video.totalFrames;
      const floored = Math.floor(acc);
      frameRef.current = floored;
      setFrame(floored);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, video.fps, video.totalFrames]);

  const activeCanvas = mode === "light" ? skin.light.canvas : skin.dark.canvas;

  return (
    <div
      className="flex h-dvh w-full flex-col overflow-hidden"
      style={{ backgroundColor: activeCanvas }}
    >
      {/* Slim Top Review Bar */}
      <div className="border-hairline bg-canvas/95 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="text-ink font-semibold">{isZh ? video.nameZh : video.name}</span>
          <span className="text-subtle font-mono text-[11px]">
            {skin.name} · {aspect} · {video.fps}fps
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {ALL_VIDEO_ASPECTS.map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => void setAspectParam(ratio === video.defaultAspect ? null : ratio)}
              className={`cursor-pointer border px-2 py-0.5 font-mono text-[11px] ${
                aspect === ratio
                  ? "border-accent-border bg-accent-soft text-accent-text font-semibold"
                  : "border-hairline bg-surface text-muted hover:text-ink"
              }`}
            >
              {ratio}
            </button>
          ))}

          {(["dark", "light"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => void setModeParam(m)}
              className={`cursor-pointer border px-2 py-0.5 text-[11px] ${
                mode === m
                  ? "border-accent-border bg-gray-100 text-ink font-semibold"
                  : "border-hairline bg-surface text-muted hover:text-ink"
              }`}
            >
              {m === "dark" ? (isZh ? "深色" : "Dark") : isZh ? "浅色" : "Light"}
            </button>
          ))}

          <select
            aria-label={isZh ? "切换皮肤" : "Switch skin"}
            value={skin.id}
            onChange={(e) =>
              void setSkinParam(e.target.value === video.skinId ? null : e.target.value)
            }
            className="border-hairline bg-surface text-ink h-[26px] cursor-pointer border px-2 font-mono text-[11px]"
          >
            {(video.compatibleSkinIds.includes(skin.id)
              ? video.compatibleSkinIds
              : [skin.id, ...video.compatibleSkinIds]
            ).map((sid) => (
              <option key={sid} value={sid}>
                {sid === skin.id ? (isZh ? skin.nameZh : skin.name) : sid}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                void copy(
                  window.location.href,
                  isZh ? "已复制全屏审片分享链接" : "Copied shareable review link"
                );
              }
            }}
            className="border-hairline bg-surface text-ink hover:border-accent-border inline-flex h-[26px] cursor-pointer items-center gap-1 border px-2.5 text-[11px]"
          >
            <Share2 className="h-3 w-3" />
            <span>{isZh ? "复制审片链接" : "Share Link"}</span>
          </button>
        </div>
      </div>

      {/* Center Live Stage */}
      <div className="min-h-0 flex-1 p-4 sm:p-6">
        <VideoLiveStage
          video={video}
          frame={frame}
          aspect={aspect}
          mode={mode}
          isZh={isZh}
          skin={skin}
          slots={slots}
          params={motionParams}
          userMediaUrl={userMediaUrl}
        />
      </div>

      {/* Bottom Slim Transport Bar */}
      <div className="border-hairline bg-canvas/95 flex items-center gap-3 border-t px-4 py-2.5">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="bg-accent-fill text-accent-ink inline-flex h-7 cursor-pointer items-center gap-1 px-3 text-xs font-semibold"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
        </button>

        <button
          type="button"
          aria-label="Previous frame"
          onClick={() => {
            setPlaying(false);
            setFrame((f) => clampFrame(f - 1, video.totalFrames));
          }}
          className="border-hairline bg-surface text-muted hover:text-ink inline-flex h-7 w-7 cursor-pointer items-center justify-center border"
        >
          <SkipBack className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          aria-label="Next frame"
          onClick={() => {
            setPlaying(false);
            setFrame((f) => clampFrame(f + 1, video.totalFrames));
          }}
          className="border-hairline bg-surface text-muted hover:text-ink inline-flex h-7 w-7 cursor-pointer items-center justify-center border"
        >
          <SkipForward className="h-3.5 w-3.5" />
        </button>

        <input
          type="range"
          min={0}
          max={video.totalFrames - 1}
          value={frame}
          aria-label="Timeline scrubber"
          onChange={(e) => {
            setPlaying(false);
            setFrame(clampFrame(Number(e.target.value), video.totalFrames));
          }}
          className="accent-[var(--accent-text)] flex-1 cursor-pointer"
        />

        <span className="text-ink shrink-0 font-mono text-xs tabular-nums">
          {formatTimecode(frame, video.fps)} / {formatTimecode(video.totalFrames, video.fps)}
        </span>
      </div>
    </div>
  );
}
