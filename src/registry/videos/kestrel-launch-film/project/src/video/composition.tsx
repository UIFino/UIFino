import { VIDEO_SCENES, type VideoAspect } from "./config";
import { BentoScene } from "./scenes/bento";
import { HookScene } from "./scenes/hook";
import { OutroScene } from "./scenes/outro";
import { ProductScene } from "./scenes/product";
import { RevealScene } from "./scenes/reveal";

export interface VideoCompositionProps {
  readonly frame: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: VideoAspect;
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
}

export function VideoComposition({
  frame,
  fps,
  width,
  height,
  aspect,
  mode,
  isZh,
  slots
}: VideoCompositionProps) {
  const safeFrame = Math.max(0, Math.floor(frame));
  let active = VIDEO_SCENES[0]!;
  for (let i = 0; i < VIDEO_SCENES.length; i += 1) {
    const sc = VIDEO_SCENES[i]!;
    const isLast = i === VIDEO_SCENES.length - 1;
    if (safeFrame >= sc.startFrame && (safeFrame < sc.startFrame + sc.durationInFrames || isLast)) {
      active = sc;
      break;
    }
  }

  const localFrame = Math.max(
    0,
    Math.min(active.durationInFrames - 1, safeFrame - active.startFrame)
  );

  const commonProps = {
    localFrame,
    durationInFrames: active.durationInFrames,
    fps,
    width,
    height,
    aspect,
    isZh,
    slots
  };

  return (
    <div
      data-vid-mode={mode}
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        backgroundColor: "var(--vid-canvas)",
        color: "var(--vid-ink)",
        fontFamily: "var(--vid-font-body)"
      }}
    >
      {/* Subtle 1px Architectural Structural Grid Backdrop (bound strictly to --vid-border) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, var(--vid-border) 1px, transparent 1px), linear-gradient(to bottom, var(--vid-border) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          opacity: mode === "dark" ? 0.24 : 0.34,
          pointerEvents: "none"
        }}
      />

      {/* Restrained top ambient wash tied to --vid-accent-soft */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 42% at 50% 0%, var(--vid-accent-soft) 0%, transparent 72%)",
          pointerEvents: "none"
        }}
      />

      {/* Active Deterministic Scene */}
      <div style={{ position: "relative", zIndex: 1, width, height }}>
        {active.id === "hook" ? (
          <HookScene {...commonProps} />
        ) : active.id === "reveal" ? (
          <RevealScene {...commonProps} />
        ) : active.id === "product" ? (
          <ProductScene {...commonProps} />
        ) : active.id === "bento" ? (
          <BentoScene {...commonProps} />
        ) : (
          <OutroScene {...commonProps} />
        )}
      </div>
    </div>
  );
}
