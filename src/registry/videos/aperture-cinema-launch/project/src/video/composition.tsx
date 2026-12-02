import { FilmGrade } from "./cinema-layers";
import {
  DEFAULT_MEDIA_URL,
  DEFAULT_MOTION_PARAMS,
  DEFAULT_SLOTS_EN,
  DEFAULT_SLOTS_ZH
} from "./config";
import { clamp } from "./motion";
import { Beat01Opening } from "./scenes/beat-01-opening";
import { Beat0203World } from "./scenes/beat-02-03-world";
import { Beat04WhipMorph } from "./scenes/beat-04-whip-morph";
import { Beat05Outro } from "./scenes/beat-05-outro";

export interface VideoCompositionProps {
  readonly frame: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
  readonly params?: Readonly<Record<string, number>>;
  readonly userMediaUrl?: string;
}

/**
 * Aperture — Continuous Cinema Launch Film (18s / 1080f @ 60fps).
 * Five seamlessly chained cinema beats inside one continuous 3D optical stage,
 * wrapped in 3-layer deterministic FilmGrade with live real-screenshot replacement.
 */
export function VideoComposition({
  frame,
  fps,
  width,
  height,
  aspect,
  mode,
  isZh,
  slots,
  params,
  userMediaUrl
}: VideoCompositionProps) {
  const defaults = isZh ? DEFAULT_SLOTS_ZH : DEFAULT_SLOTS_EN;
  const brandName = slots.brandName || defaults.brandName || "Aperture 2.0";
  const openingLine = slots.openingLine || defaults.openingLine || "Continuous cinema launch";
  const calloutTitle = slots.calloutTitle || defaults.calloutTitle || "Instant command focus";
  const heroMetric = slots.heroMetric || defaults.heroMetric || "60fps";
  const siteUrl = slots.siteUrl || defaults.siteUrl || "aperture.studio";

  const tiltDeg = clamp(params?.tiltDeg ?? DEFAULT_MOTION_PARAMS.tiltDeg ?? 13, 0, 24);
  const zoomScale = clamp(params?.zoomScale ?? DEFAULT_MOTION_PARAMS.zoomScale ?? 2.05, 1.25, 2.5);
  const blurStrength = clamp(
    params?.blurStrength ?? DEFAULT_MOTION_PARAMS.blurStrength ?? 26,
    0,
    40
  );
  const grainPct = clamp(
    params?.grainOpacity ?? DEFAULT_MOTION_PARAMS.grainOpacity ?? 4.2,
    0,
    10
  );

  const mediaUrl = userMediaUrl?.trim() || DEFAULT_MEDIA_URL;
  // Timed global specular sheen across closing end card (F920..F1010)
  const closingSheen = frame >= 920 && frame <= 1010 ? clamp((frame - 920) / 90, 0, 1) : 0;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        background: "var(--vid-canvas)",
        color: "var(--vid-ink)",
        fontFamily: "var(--vid-font-body)"
      }}
    >
      {/* Continuous 3-layer studio cinema film grade across all 1080 frames */}
      <FilmGrade
        frame={frame}
        fps={fps}
        mode={mode}
        grainOpacity={grainPct / 100}
        sheenProgress={closingSheen}
        scopeId="aperture-launch"
      />

      {/* Beat 01: Optical Blur-to-Focus Opening + Zoom-Through Punch-In */}
      <Beat01Opening
        frame={frame}
        aspect={aspect}
        mode={mode}
        isZh={isZh}
        brandName={brandName}
        openingLine={openingLine}
        blurStrength={blurStrength}
      />

      {/* Beat 02 -> 03: Continuous 2.5D Real Product Establishing -> 3D Camera Push-In & Live Click */}
      <Beat0203World
        frame={frame}
        fps={fps}
        width={width}
        height={height}
        aspect={aspect}
        mode={mode}
        isZh={isZh}
        mediaUrl={mediaUrl}
        siteUrl={siteUrl}
        calloutTitle={calloutTitle}
        tiltDeg={tiltDeg}
        zoomScale={zoomScale}
        blurStrength={blurStrength}
      />

      {/* Beat 04: Horizontal Whip-Pan Blur -> Match-Cut Side Product + Single Masked Kinetic Metric */}
      <Beat04WhipMorph
        frame={frame}
        width={width}
        height={height}
        aspect={aspect}
        mode={mode}
        isZh={isZh}
        mediaUrl={mediaUrl}
        siteUrl={siteUrl}
        heroMetric={heroMetric}
        calloutTitle={calloutTitle}
        brandName={brandName}
        blurStrength={blurStrength}
      />

      {/* Beat 05: Specular Light-Wipe Pullback & Minimal Brand End Card */}
      <Beat05Outro
        frame={frame}
        aspect={aspect}
        isZh={isZh}
        brandName={brandName}
        openingLine={openingLine}
        siteUrl={siteUrl}
      />
    </div>
  );
}
