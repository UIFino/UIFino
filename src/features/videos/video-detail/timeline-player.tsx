"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  VolumeX
} from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ThemeMode } from "@/core/tokens";
import type { ResolvedVideoSkin } from "@/core/video-delivery";
import {
  clampFrame,
  findActiveScene,
  formatDurationSeconds,
  formatTimecode,
  type VideoAspectRatio
} from "@/core/video-engine";
import { cn } from "@/lib/cn";
import type { VideoTemplateSpec } from "@/registry/videos";
import { VideoLiveStage } from "../video-stage";
import { exportVideoFramePng } from "../video-stage/export-png";

type PlaybackRate = 0.5 | 1 | 1.5;

export interface VideoTimelinePlayerProps {
  readonly video: VideoTemplateSpec;
  readonly frame: number;
  readonly playing: boolean;
  readonly aspect: VideoAspectRatio;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly skin: ResolvedVideoSkin;
  readonly slots: Readonly<Record<string, string>>;
  readonly params?: Readonly<Record<string, number>>;
  readonly userMediaUrl?: string;
  readonly onFrameChange: (nextFrame: number) => void;
  readonly onPlayingChange: (nextPlaying: boolean) => void;
}

export function VideoTimelinePlayer({
  video,
  frame,
  playing,
  aspect,
  mode,
  isZh,
  skin,
  slots,
  params,
  userMediaUrl,
  onFrameChange,
  onPlayingChange
}: VideoTimelinePlayerProps) {
  const t = useTranslations("videos");
  const [speed, setSpeed] = useState<PlaybackRate>(1);
  const [loop, setLoop] = useState<boolean>(true);
  const [exportingPng, setExportingPng] = useState<boolean>(false);

  const captureRef = useRef<HTMLDivElement>(null);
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
      acc += dt * video.fps * speed;

      if (acc >= video.totalFrames) {
        if (loop) {
          acc = acc % video.totalFrames;
        } else {
          const endFrame = video.totalFrames - 1;
          frameRef.current = endFrame;
          onFrameChange(endFrame);
          onPlayingChange(false);
          return;
        }
      }

      const next = Math.floor(acc);
      if (next !== frameRef.current) {
        frameRef.current = next;
        onFrameChange(next);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, loop, video.fps, video.totalFrames, onFrameChange, onPlayingChange]);

  const activeMatch = findActiveScene(video.scenes, frame);
  const activeCanvas = mode === "light" ? skin.light.canvas : skin.dark.canvas;
  const playheadPct =
    video.totalFrames > 1 ? (frame / (video.totalFrames - 1)) * 100 : 0;

  const handleExportPng = async () => {
    setExportingPng(true);
    try {
      const safeAspect = aspect.replace(":", "x");
      const filename = `${video.id}-${safeAspect}-f${frame}.png`;
      await exportVideoFramePng({
        element: captureRef.current,
        aspect,
        skin,
        mode,
        filename,
        fallbackTitle: isZh ? video.nameZh : video.name,
        fallbackSubtitle: `${aspect} · ${formatTimecode(frame, video.fps)}`
      });
      toast.success(isZh ? `已导出高清封面帧 ${filename}` : `Exported frame PNG ${filename}`);
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Main Proportional Live Stage Viewport */}
      <div
        className={cn(
          "relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden p-3 sm:p-4",
          aspect === "9:16"
            ? "min-h-[340px] xl:min-h-[320px]"
            : "min-h-[240px] sm:min-h-[300px] xl:min-h-[300px]"
        )}
        style={{ backgroundColor: activeCanvas }}
      >
        <VideoLiveStage
          video={video}
          frame={frame}
          aspect={aspect}
          mode={mode}
          isZh={isZh}
          skin={skin}
          slots={slots}
          params={params}
          userMediaUrl={userMediaUrl}
          captureRef={captureRef}
        />
      </div>

      {/* Bottom Persistent Transport & Visual Storyboard Timeline */}
      <div className="border-hairline bg-canvas grid shrink-0 gap-2 border-t px-4 py-2">
        {/* Row 1: Transport Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPlayingChange(!playing)}
              className="bg-accent-fill text-accent-ink inline-flex h-7 cursor-pointer items-center gap-1.5 px-3 text-xs font-semibold transition-opacity hover:opacity-90"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
              <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
            </button>

            <div className="border-hairline bg-code inline-flex items-stretch border">
              <button
                type="button"
                title={isZh ? "上一帧 (-1f)" : "Step Back (-1f)"}
                aria-label={isZh ? "上一帧" : "Previous frame"}
                onClick={() => {
                  onPlayingChange(false);
                  onFrameChange(clampFrame(frame - 1, video.totalFrames));
                }}
                className="border-hairline text-muted hover:bg-surface-hover hover:text-ink inline-flex h-7 w-7 cursor-pointer items-center justify-center border-r transition-colors"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title={isZh ? "下一帧 (+1f)" : "Step Forward (+1f)"}
                aria-label={isZh ? "下一帧" : "Next frame"}
                onClick={() => {
                  onPlayingChange(false);
                  onFrameChange(clampFrame(frame + 1, video.totalFrames));
                }}
                className="text-muted hover:bg-surface-hover hover:text-ink inline-flex h-7 w-7 cursor-pointer items-center justify-center transition-colors"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>

            <SegmentedControl
              ariaLabel={isZh ? "播放倍速" : "Playback speed"}
              options={[
                { value: 0.5 as PlaybackRate, label: "0.5x" },
                { value: 1 as PlaybackRate, label: "1x" },
                { value: 1.5 as PlaybackRate, label: "1.5x" }
              ]}
              value={speed}
              onChange={setSpeed}
              itemClassName="h-[26px] px-2 font-mono text-[11px]"
            />

            <button
              type="button"
              onClick={() => setLoop((v) => !v)}
              title={loop ? t("loopOn") : t("loopOff")}
              className={cn(
                "border-hairline inline-flex h-7 cursor-pointer items-center gap-1 border px-2 font-mono text-[11px] transition-colors",
                loop
                  ? "border-accent-border bg-accent-soft text-accent-text font-semibold"
                  : "bg-surface text-muted hover:text-ink"
              )}
            >
              <Repeat className="h-3 w-3" />
              <span className="hidden sm:inline">{loop ? t("loopOn") : t("loopOff")}</span>
            </button>

            <span className="border-hairline bg-code text-subtle hidden h-7 items-center gap-1 border px-2 font-mono text-[10.5px] md:inline-flex">
              <VolumeX className="h-3 w-3" />
              <span>{t("mutedHint")}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="border-hairline bg-code text-ink inline-flex h-7 items-center gap-1.5 border px-2.5 font-mono text-[11.5px] tabular-nums">
              <span>{formatTimecode(frame, video.fps)}</span>
              <span className="text-subtle">/</span>
              <span className="text-muted">{formatTimecode(video.totalFrames, video.fps)}</span>
              <span className="text-subtle hidden sm:inline">· F{frame}</span>
            </span>

            <button
              type="button"
              disabled={exportingPng}
              onClick={() => void handleExportPng()}
              className="border-hairline bg-surface text-ink hover:border-accent-border hover:text-accent-text inline-flex h-7 cursor-pointer items-center gap-1.5 border px-2.5 text-[11.5px] font-medium transition-colors disabled:opacity-50"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{t("exportFramePng")}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Precision Scrubber Track */}
        <div className="relative flex items-center">
          <div className="border-hairline bg-code relative h-2 w-full overflow-hidden border">
            <div
              className="bg-accent-text h-full"
              style={{ width: `${playheadPct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={video.totalFrames - 1}
            value={frame}
            aria-label={isZh ? "拖动时间轴帧号" : "Scrub video frame"}
            onChange={(e) => {
              onPlayingChange(false);
              onFrameChange(clampFrame(Number(e.target.value), video.totalFrames));
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        {/* Row 3: Visual Storyboard Segment Bar (Click any scene to jump) */}
        <div
          data-vid-timeline-segments="true"
          className="grid grid-cols-2 gap-1 sm:flex sm:items-stretch"
        >
          {video.scenes.map((sc) => {
            const isActive = activeMatch?.scene.id === sc.id;
            const widthPct = (sc.durationInFrames / Math.max(1, video.totalFrames)) * 100;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  onPlayingChange(false);
                  onFrameChange(sc.previewFrame);
                }}
                style={{ flexBasis: `${widthPct}%` }}
                className={cn(
                  "group flex min-w-0 cursor-pointer flex-col justify-between border px-2 py-1 text-left transition-colors sm:flex-1",
                  isActive
                    ? "border-accent-border bg-accent-soft text-ink"
                    : "border-hairline bg-surface text-muted hover:border-strong hover:text-ink"
                )}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={cn(
                      "truncate text-[11.5px]",
                      isActive ? "text-accent-text font-semibold" : "font-medium"
                    )}
                  >
                    {isZh ? sc.labelZh : sc.labelEn}
                  </span>
                  <span className="text-subtle shrink-0 font-mono text-[10px] tabular-nums">
                    {formatDurationSeconds(sc.durationInFrames, video.fps)}
                  </span>
                </div>
                <div className="text-subtle mt-0.5 truncate font-mono text-[9.5px] tabular-nums">
                  {formatTimecode(sc.startFrame, video.fps)}–
                  {formatTimecode(sc.startFrame + sc.durationInFrames, video.fps)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
