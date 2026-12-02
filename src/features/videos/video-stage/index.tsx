"use client";

import { type RefObject, useEffect, useId, useRef, useState } from "react";
import type { ThemeMode } from "@/core/tokens";
import { buildScopedVideoSkinCss, type ResolvedVideoSkin } from "@/core/video-delivery";
import {
  computeStageFitScale,
  getVideoGeometry,
  type VideoAspectRatio
} from "@/core/video-engine";
import type { VideoTemplateSpec } from "@/registry/videos";

export interface VideoLiveStageProps {
  readonly video: VideoTemplateSpec;
  readonly frame: number;
  readonly aspect: VideoAspectRatio;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly skin: ResolvedVideoSkin;
  readonly slots: Readonly<Record<string, string>>;
  readonly params?: Readonly<Record<string, number>>;
  readonly userMediaUrl?: string;
  readonly captureRef?: RefObject<HTMLDivElement | null>;
  readonly className?: string;
}

/**
 * Proportionally fits a canonical 1920×1080 / 1080×1920 / 1080×1080 composition
 * into any container box via CSS scale transform, guaranteeing zero clipping or overflow.
 */
export function VideoLiveStage({
  video,
  frame,
  aspect,
  mode,
  isZh,
  skin,
  slots,
  params,
  userMediaUrl,
  captureRef,
  className
}: VideoLiveStageProps) {
  const rawScopeId = useId();
  const scopeId = rawScopeId.replace(/[^a-zA-Z0-9_-]/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ readonly w: number; readonly h: number }>({
    w: 720,
    h: 405
  });

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBox({ w: rect.width, h: rect.height });
      }
    };

    measure();
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setBox({ w: rect.width, h: rect.height });
      }
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, [aspect]);

  const geom = getVideoGeometry(aspect);
  const fit = computeStageFitScale(box.w, box.h, aspect);
  const scopedCss = buildScopedVideoSkinCss(scopeId, skin, mode);
  const Composition = video.CompositionComponent;
  const activeCanvas = mode === "light" ? skin.light.canvas : skin.dark.canvas;

  return (
    <div
      ref={hostRef}
      data-vid-skin-scope={scopeId}
      data-vid-mode={mode}
      className={className ?? "relative flex h-full w-full items-center justify-center overflow-hidden"}
    >
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <div
        className="border-hairline relative shrink-0 overflow-hidden border"
        style={{
          width: Math.max(1, fit.renderedWidth),
          height: Math.max(1, fit.renderedHeight),
          backgroundColor: activeCanvas
        }}
      >
        <div
          ref={captureRef}
          style={{
            width: geom.width,
            height: geom.height,
            transform: `scale(${fit.scale})`,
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
            params={params}
            userMediaUrl={userMediaUrl}
          />
        </div>
      </div>
    </div>
  );
}
