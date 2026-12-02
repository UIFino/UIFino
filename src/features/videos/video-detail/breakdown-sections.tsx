"use client";

import { useState } from "react";
import { Clapperboard, FileText, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Badge } from "@/components/primitives/badge";
import { SegmentedControl } from "@/components/primitives/segmented";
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

type ProtocolDocTab = "storyboard" | "motion" | "design";

export function VideoBreakdownSections({
  video,
  bundle,
  activeSceneId,
  mode,
  isZh,
  onPickSceneFrame
}: VideoBreakdownSectionsProps) {
  const guardrails = isZh ? video.guardrailsZh : video.guardrailsEn;
  const [docTab, setDocTab] = useState<ProtocolDocTab>("storyboard");

  const activeDoc =
    docTab === "storyboard"
      ? { title: "STORYBOARD.md", content: bundle.storyboardMd || bundle.aiPrompt }
      : docTab === "motion"
        ? { title: "MOTION.md", content: bundle.motionMd || bundle.aiPrompt }
        : { title: "DESIGN.md", content: bundle.designMd || bundle.aiPrompt };

  return (
    <div className="grid gap-5">
      {/* 1. Real Captured Storyboard Keyframe Matrix + Motion Peak Quick Jumps */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clapperboard className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh
                ? `电影分镜实拍关键帧矩阵 (${video.scenes.length})`
                : `CINEMA STORYBOARD KEYFRAMES (${video.scenes.length})`}
            </h2>
          </div>
          <span className="font-mono-ui text-subtle text-[11px]">
            {isZh ? "点击任意分镜卡直接跳帧播放" : "Click any beat card to seek live player"}
          </span>
        </div>

        {video.motionPeakFrames && video.motionPeakFrames.length > 0 ? (
          <div className="border-hairline bg-canvas mb-4 flex flex-wrap items-center gap-2 border px-3 py-2">
            <span className="text-accent-text inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold">
              <Sparkles className="h-3 w-3" />
              <span>{isZh ? "动态峰值帧直达" : "MOTION PEAK FRAMES"}</span>
            </span>
            {video.motionPeakFrames.map((peak) => (
              <button
                key={peak.id}
                type="button"
                onClick={() => onPickSceneFrame(peak.frame)}
                className="border-hairline bg-surface text-ink hover:border-accent-border hover:text-accent-text inline-flex cursor-pointer items-center gap-1.5 border px-2 py-0.5 font-mono text-[10.5px] transition-colors"
              >
                <span>{isZh ? peak.labelZh : peak.labelEn}</span>
                <span className="text-subtle">F{peak.frame}</span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {video.scenes.map((sc, idx) => {
            const active = sc.id === activeSceneId;
            const thumbSrc =
              mode === "light"
                ? (sc.thumbLight ?? sc.thumbDark)
                : (sc.thumbDark ?? sc.thumbLight);
            const shotScale = isZh ? sc.shotScaleZh : sc.shotScaleEn;
            const cameraPath = isZh
              ? (sc.cameraPathZh ?? sc.motionNoteZh)
              : (sc.cameraPathEn ?? sc.motionNoteEn);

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
                      mode === "light"
                        ? bundle.activeSkin.light.canvas
                        : bundle.activeSkin.dark.canvas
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
                  {shotScale ? (
                    <span className="border-hairline bg-canvas/90 text-ink absolute bottom-1.5 left-1.5 border px-1.5 py-0.5 font-mono text-[9.5px] backdrop-blur-sm">
                      {shotScale}
                    </span>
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
                  {cameraPath ? (
                    <div className="text-subtle mt-1.5 truncate font-mono text-[10px]">
                      {cameraPath}
                    </div>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Cinema Physics & Anti-PPT Guardrails */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh ? "电影曲线物理与去 PPT 护栏" : "CINEMA PHYSICS & ANTI-PPT GUARDRAILS"}
            </h2>
          </div>
          <Badge variant="accent">
            {video.fps}fps · {video.totalFrames} frames
          </Badge>
        </div>

        <div className="border-hairline bg-canvas text-ink mb-3 border px-3.5 py-2.5 font-mono text-xs">
          {isZh ? video.springPresetSummaryZh : video.springPresetSummaryEn}
        </div>

        <ul className="m-0 grid list-none gap-2 p-0 text-xs leading-relaxed">
          {guardrails.map((rule) => (
            <li
              key={rule}
              className="border-hairline bg-canvas text-body flex items-start gap-2 border px-3 py-2"
            >
              <span className="text-accent-text shrink-0 font-mono font-bold">✓</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Director Protocols (STORYBOARD.md / MOTION.md / DESIGN.md) & Multi-File Tree */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <FileText className="text-accent-text h-3.5 w-3.5" />
              <span className="eyebrow-mono">
                {isZh ? "AI 导演协议文档" : "AI DIRECTOR PROTOCOLS"}
              </span>
            </div>
            <SegmentedControl
              ariaLabel={isZh ? "切换导演协议文档" : "Switch protocol document"}
              options={[
                { value: "storyboard" as ProtocolDocTab, label: "STORYBOARD.md" },
                { value: "motion" as ProtocolDocTab, label: "MOTION.md" },
                { value: "design" as ProtocolDocTab, label: "DESIGN.md" }
              ]}
              value={docTab}
              onChange={setDocTab}
              itemClassName="h-[24px] px-2 font-mono text-[10.5px]"
            />
          </div>
          <CodeViewer
            code={activeDoc.content}
            lang="markdown"
            title={activeDoc.title}
            copyLabel={isZh ? `复制 ${activeDoc.title}` : `Copy ${activeDoc.title}`}
            maxHeightClassName="max-h-[420px]"
          />
        </div>

        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <Layers className="text-accent-text h-3.5 w-3.5" />
            <span className="eyebrow-mono">
              {isZh ? "完整多文件工程目录树" : "MULTI-FILE PROJECT TREE"}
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
