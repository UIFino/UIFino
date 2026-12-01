"use client";

import { Clapperboard, FileText, Layers, ShieldCheck } from "lucide-react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Badge } from "@/components/primitives/badge";
import type { ThemeMode } from "@/core/tokens";
import { formatDurationSeconds, formatTimecode } from "@/core/video-engine";
import { cn } from "@/lib/cn";
import type { ResolvedVideoDetailBundle, VideoTemplateSpec } from "@/registry/videos";

export interface VideoBreakdownSectionsProps {
  readonly video: VideoTemplateSpec;
  readonly bundle: ResolvedVideoDetailBundle;
  readonly activeSceneId: string | undefined;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onPickSceneFrame: (frame: number) => void;
}

export function VideoBreakdownSections({
  video,
  bundle,
  activeSceneId,
  mode,
  isZh,
  onPickSceneFrame
}: VideoBreakdownSectionsProps) {
  const guardrails = isZh ? video.guardrailsZh : video.guardrailsEn;

  return (
    <div className="grid gap-5">
      {/* 1. Real Captured Storyboard Keyframe Matrix */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clapperboard className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh
                ? `全部分镜实拍关键帧矩阵 (${video.scenes.length})`
                : `STORYBOARD KEYFRAMES (${video.scenes.length})`}
            </h2>
          </div>
          <span className="font-mono-ui text-subtle text-[11px]">
            {isZh ? "点击任意分镜卡直接跳帧播放" : "Click any scene to seek live player"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {video.scenes.map((sc, idx) => {
            const active = sc.id === activeSceneId;
            const thumbSrc =
              mode === "light"
                ? (sc.thumbLight ?? sc.thumbDark)
                : (sc.thumbDark ?? sc.thumbLight);

            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onPickSceneFrame(sc.startFrame)}
                className={cn(
                  "group flex cursor-pointer flex-col gap-2.5 border p-2.5 text-left transition-colors",
                  active
                    ? "border-accent-border bg-accent-soft/35"
                    : "border-hairline bg-canvas hover:border-accent-border"
                )}
              >
                <div
                  className="border-hairline relative aspect-[16/9] w-full overflow-hidden border"
                  style={{
                    backgroundColor:
                      mode === "light" ? bundle.activeSkin.light.canvas : bundle.activeSkin.dark.canvas
                  }}
                >
                  {thumbSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbSrc}
                      alt={isZh ? `${sc.labelZh} 关键帧实拍` : `${sc.labelEn} keyframe`}
                      className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : null}
                </div>

                <div className="min-w-0 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span className="border-hairline bg-surface text-muted shrink-0 border px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums">
                        #{idx + 1}
                      </span>
                      <span className="text-ink truncate text-xs font-semibold">
                        {isZh ? sc.labelZh : sc.labelEn}
                      </span>
                    </span>
                    <span className="text-muted shrink-0 font-mono text-[10px] tabular-nums">
                      {formatDurationSeconds(sc.durationInFrames, video.fps)}
                    </span>
                  </div>
                  <div className="text-accent-text mt-1 font-mono text-[10px] tabular-nums">
                    {formatTimecode(sc.startFrame, video.fps)}–
                    {formatTimecode(sc.startFrame + sc.durationInFrames, video.fps)}
                  </div>
                  <p className="text-muted mt-1 line-clamp-2 text-[11.5px] leading-[1.45]">
                    {isZh ? sc.summaryZh : sc.summaryEn}
                  </p>
                  {(isZh ? sc.motionNoteZh : sc.motionNoteEn) ? (
                    <div className="text-subtle mt-1.5 font-mono text-[10px]">
                      {isZh ? sc.motionNoteZh : sc.motionNoteEn}
                    </div>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Motion Physics & Anti-Slop Guardrails */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh ? "物理弹簧参数与防土味护栏" : "SPRING PHYSICS & ANTI-SLOP GUARDRAILS"}
            </h2>
          </div>
          <Badge variant="accent">
            {video.fps}fps · {video.totalFrames} frames
          </Badge>
        </div>

        <div className="border-hairline bg-canvas mb-3 border px-3.5 py-2.5 font-mono text-xs text-ink">
          {isZh ? video.springPresetSummaryZh : video.springPresetSummaryEn}
        </div>

        <ul className="m-0 grid list-none gap-2 p-0 text-xs leading-relaxed">
          {guardrails.map((rule) => (
            <li
              key={rule}
              className="border-hairline bg-canvas flex items-start gap-2 border px-3 py-2 text-body"
            >
              <span className="text-accent-text shrink-0 font-mono font-bold">✓</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Root DESIGN.md & Multi-File Tree */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <FileText className="text-accent-text h-3.5 w-3.5" />
            <span className="eyebrow-mono">
              {isZh ? "根目录 DESIGN.md（AI 导演护栏）" : "ROOT DESIGN.MD (AI DIRECTOR SPEC)"}
            </span>
          </div>
          <CodeViewer
            code={bundle.designMd || bundle.aiPrompt}
            lang="markdown"
            title="DESIGN.md"
            copyLabel={isZh ? "复制 DESIGN.md" : "Copy DESIGN.md"}
            maxHeightClassName="max-h-[420px]"
          />
        </div>

        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <Layers className="text-accent-text h-3.5 w-3.5" />
            <span className="eyebrow-mono">
              {isZh ? "真实多文件工程目录树" : "MULTI-FILE PROJECT TREE"}
            </span>
          </div>
          <CodeViewer
            code={bundle.directoryTree}
            lang="bash"
            title={`${video.id}/ (${Object.keys(bundle.files).length} files)`}
            copyLabel={isZh ? "复制目录" : "Copy Tree"}
            maxHeightClassName="max-h-[420px]"
          />
        </div>
      </section>
    </div>
  );
}
