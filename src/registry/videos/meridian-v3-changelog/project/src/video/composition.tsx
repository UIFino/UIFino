import { VIDEO_SCENES, type VideoAspect } from "./config";
import { BadgeScene } from "./scenes/badge";
import { ReconcileScene } from "./scenes/reconcile";
import { SpeedupScene } from "./scenes/speedup";
import { UpgradeScene } from "./scenes/upgrade";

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
      {/* Stripe-inspired crisp 1px architectural column & grid hairlines */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, var(--vid-border) 1px, transparent 1px), linear-gradient(to bottom, var(--vid-border) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          opacity: mode === "light" ? 0.55 : 0.28,
          pointerEvents: "none"
        }}
      />

      {/* Restrained top accent wash */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 36% at 50% 0%, var(--vid-accent-soft) 0%, transparent 72%)",
          pointerEvents: "none"
        }}
      />

      {/* Active Deterministic Scene */}
      <div style={{ position: "relative", zIndex: 1, width, height }}>
        {active.id === "badge" ? (
          <BadgeScene {...commonProps} />
        ) : active.id === "reconcile" ? (
          <ReconcileScene {...commonProps} />
        ) : active.id === "speedup" ? (
          <SpeedupScene {...commonProps} />
        ) : (
          <UpgradeScene {...commonProps} />
        )}
      </div>
    </div>
  );
}
