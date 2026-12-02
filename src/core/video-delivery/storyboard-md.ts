import type { ThemeMode } from "@/core/tokens";
import {
  formatDurationSeconds,
  formatTimecode,
  type VideoAspectRatio,
  type VideoExportFormat
} from "@/core/video-engine";
import type { VideoTemplateSpec } from "@/registry/videos/_taxonomy";
import type { ResolvedVideoSkin } from "./skins";

export interface CompileStoryboardOptions {
  readonly video: VideoTemplateSpec;
  readonly skin: ResolvedVideoSkin;
  readonly mode: ThemeMode;
  readonly format: VideoExportFormat;
  readonly aspect: VideoAspectRatio;
  readonly slotValuesZh: Readonly<Record<string, string>>;
  readonly slotValuesEn: Readonly<Record<string, string>>;
  readonly motionParams: Readonly<Record<string, number>>;
}

export interface CompileMotionMdOptions {
  readonly video: VideoTemplateSpec;
  readonly skin: ResolvedVideoSkin;
  readonly mode: ThemeMode;
  readonly format: VideoExportFormat;
  readonly motionParams: Readonly<Record<string, number>>;
}

function formatExportLabel(format: VideoExportFormat): string {
  if (format === "hyperframes") return "HyperFrames HTML World (Apache-2.0 Commercial-Free)";
  if (format === "remotion") return "Remotion Compatible (Check Company License)";
  return "Native MIT React Frame-Driven (100% Commercial-Free)";
}

/**
 * Generates a machine- and human-readable `STORYBOARD.md` director beat sheet protocol.
 * Designed so Claude Code, Cursor, or Codex can read shot cadence, camera choreography,
 * breathing pauses, replaceable real media, and live copy slots before touching code.
 */
export function compileStoryboardMd({
  video,
  skin,
  mode,
  format,
  aspect,
  slotValuesZh,
  slotValuesEn,
  motionParams
}: CompileStoryboardOptions): string {
  const totalSec = formatDurationSeconds(video.totalFrames, video.fps);
  const kindLabel =
    video.assetKind === "film"
      ? "Masterpiece Cinema Film (`film`)"
      : "Motion & Camera Primitive (`primitive`)";

  const beatRows = video.scenes
    .map((sc, idx) => {
      const range = `${formatTimecode(sc.startFrame, video.fps)}–${formatTimecode(sc.startFrame + sc.durationInFrames, video.fps)}`;
      const shotScale = sc.shotScaleEn || sc.shotScaleZh || "Medium";
      const cameraPath = sc.cameraPathEn || sc.motionNoteEn || sc.summaryEn;
      const transition = sc.transitionEn || "Continuous overlap";
      const pause = typeof sc.pauseSec === "number" ? `${sc.pauseSec.toFixed(1)}s` : "0.8s";
      return `| #${idx + 1} | **${sc.labelEn}** (${sc.labelZh}) | \`${range}\` (\`${sc.startFrame}..${sc.startFrame + sc.durationInFrames}f\`) | ${shotScale} | ${cameraPath} | ${transition} | ${pause} |`;
    })
    .join("\n");

  const peakRows =
    video.motionPeakFrames && video.motionPeakFrames.length > 0
      ? video.motionPeakFrames
          .map(
            (pk) =>
              `- \`${pk.id}\` @ **Frame ${pk.frame}** (\`${formatTimecode(pk.frame, video.fps)}\`): ${pk.labelEn} / ${pk.labelZh}`
          )
          .join("\n")
      : `- Poster Frame @ **Frame ${video.posterFrame}** (\`${formatTimecode(video.posterFrame, video.fps)}\`)`;

  const paramRows =
    video.motionParams && video.motionParams.length > 0
      ? video.motionParams
          .map((p) => {
            const val = motionParams[p.key] ?? p.defaultValue;
            const unit = p.unit ?? "";
            return `| \`${p.key}\` | ${p.labelEn} (${p.labelZh}) | \`${val}${unit}\` | \`${p.min}${unit}..${p.max}${unit}\` (default \`${p.defaultValue}${unit}\`) |`;
          })
          .join("\n")
      : "| *(none)* | — | — | — |";

  const slotRows = video.textSlots
    .map(
      (s) =>
        `| \`${s.key}\` | ${s.labelEn} (${s.labelZh}) | ${slotValuesZh[s.key] ?? s.defaultZh} | ${slotValuesEn[s.key] ?? s.defaultEn} | <= ${s.maxLength} chars |`
    )
    .join("\n");

  const sfxRows =
    video.sfxCues.length > 0
      ? video.sfxCues
          .map(
            (cue) =>
              `- \`F${cue.frame}\` (${formatTimecode(cue.frame, video.fps)}) · **${cue.kind}**${cue.label ? ` — ${cue.label}` : ""}`
          )
          .join("\n")
      : "- Silent visual primitive (zero forced audio cues)";

  return `# STORYBOARD.md — ${video.name} (${video.nameZh})

> **UIFino Cinema Director Protocol v2.0** · Read this file before editing any beat timing, camera pose, or product screenshot.

## 1. Production Sheet
- **Asset ID**: \`${video.id}\`
- **Asset Kind**: ${kindLabel} · Category \`${video.category}\`
- **Runtime**: \`${totalSec}\` (\`${video.totalFrames}\` frames @ \`${video.fps}fps\`) · Poster Frame \`F${video.posterFrame}\`
- **Active Viewport & Theme**: Aspect \`${aspect}\` (Native Reflow: \`${video.supportedAspects.join(" / ")}\`) · Mode \`${mode}\`
- **Active Skin**: ${skin.name} (\`${skin.id}\`) · Base Radius \`${skin.radiusPx}px\`
- **Export Target**: ${formatExportLabel(format)}
- **Real Product Media**: ${video.supportsUserMedia ? `Supported — Default \`${video.defaultMediaUrl ?? "/catalog/linear/pages/home-desktop.jpg"}\` (replaceable with any high-res PNG/JPG/WebP screenshot)` : "Pure typographic / vector cinema layer"}
- **Visual References**: ${video.references.join(" · ")}

## 2. Continuous Beat Sheet (${video.scenes.length} Beats — Zero PPT Hard Cuts)

| Beat | Title | Time & Frames | Shot Scale | Camera Choreography | Transition Into Next | Hold Pause |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
${beatRows}

## 3. Motion-Peak Verification Frames
${peakRows}

## 4. Live Tunable Cinema Feel Parameters

| Key | Parameter | Active Value | Safe Range |
| :--- | :--- | :---: | :--- |
${paramRows}

## 5. Replaceable Bilingual Copy Slots

| Slot Key | Field | ZH Value | EN Value | Limit |
| :--- | :--- | :--- | :--- | :---: |
${slotRows}

## 6. Deterministic SFX Cue Sheet
${sfxRows}

## 7. Director Replacement Rules
1. Keep **single visual focus per beat** — never add multi-column dashboard walls or extra badges.
2. Preserve **breathing pauses** (\`>= 0.7s\`) after every high-velocity move so typography reads effortlessly.
3. Replace product UI exclusively via real high-resolution product screenshots (\`ProductFrame3D\`) rather than hand-coded wireframe mock rectangles.
`;
}

/**
 * Generates `MOTION.md` codifying Cinema Engine v2.0 easing physics, velocity-derived SVG
 * motion blur thresholds, 3-layer film grade, contrast tokens, and anti-PPT laws.
 */
export function compileMotionMd({
  video,
  skin,
  mode,
  format,
  motionParams
}: CompileMotionMdOptions): string {
  const paramSummary =
    video.motionParams && video.motionParams.length > 0
      ? video.motionParams
          .map((p) => `- \`${p.key}\`: **${motionParams[p.key] ?? p.defaultValue}${p.unit ?? ""}** (${p.labelEn})`)
          .join("\n")
      : "- Default studio cinema rig calibration";

  const guardrails = video.guardrailsEn.map((g) => `- ${g}`).join("\n");

  return `# MOTION.md — Cinema Physics & Anti-PPT Protocol (${video.id})

> **Engine**: UIFino Cinema Engine v2.0 · **Active Format**: ${formatExportLabel(format)} · **Mode**: \`${mode}\`

## 1. Cinema Easing Curves (Zero Linear / Zero Flat CSS Ease)
- **\`expoOut(t)\`**: Explosive takeoff with silky zero-jerk deceleration — use for masked typography slams, whip-pan landings, and focal reveals.
- **\`power4Out(t)\`**: Heavyweight studio settle — use for 2.5D architectural product stages arriving into frame.
- **\`power3In(t)\`**: Smooth launch acceleration — use for optical zoom-through exits and whip-pan departures.
- **\`power2InOut(t)\`**: Symmetric virtual camera dolly — use for continuous camera push-ins and pans across a single 3D world.
- **\`anticipate(t, tension = 1.7)\`**: 4-frame reverse pullback (\`< 0\`) before high-energy directional whips.
- **\`cinematicSpring()\`**: Authoritative damped oscillator (\`${video.springPresetSummaryEn}\`) without childish rubber bounce.

## 2. Virtual Camera & Velocity-Derived Directional Motion Blur
- Instantaneous velocity \`(vx, vy, vScale)\` is evaluated via symmetric finite difference \`(frame - 1, frame + 1)\`.
- **Deadzone**: Below \`0.85 px/frame\`, directional blur snaps to exact \`0px\` and SVG filter switches to \`filter: none\`, keeping landed typography 100% razor sharp.
- **Peak Blur**: During rapid whip-pans or camera push-ins, \`<feGaussianBlur stdDeviation="blurX blurY" />\` streaks cleanly along the exact travel axis.

## 3. Three-Layer Cinema Film Grade (\`FilmGrade\`)
1. **Ambient Light Field**: Two slow-drifting radial light plumes bound to \`var(--vid-accent)\` and \`var(--vid-accent-text)\`.
2. **Deterministic Film Grain**: Frame-stepped SVG \`<feTurbulence>\` grain (\`3%–5%\` opacity, updated every 2 frames for organic celluloid cadence, zero \`Math.random()\`).
3. **Optical Vignette & 45° Specular Sheen**: Soft optical edge falloff plus timed diagonal glass reflections on hero reveals.

## 4. Active Motion Calibration
${paramSummary}

## 5. Unified \`--vid-*\` Token & WCAG AA Contrast Contract
- **Active Skin**: ${skin.name} (\`${skin.id}\`)
- **Dark Mode**: Canvas \`${skin.dark.canvas}\` · Ink \`${skin.dark.ink}\` (\`${skin.darkAudit.inkOnCanvas.toFixed(1)}:1\`) · Accent Text \`${skin.darkAccentText}\` (\`${skin.darkAudit.accentTextOnCanvas.toFixed(1)}:1\`)
- **Light Mode**: Canvas \`${skin.light.canvas}\` · Ink \`${skin.light.ink}\` (\`${skin.lightAudit.inkOnCanvas.toFixed(1)}:1\`) · Accent Text \`${skin.lightAccentText}\` (\`${skin.lightAudit.accentTextOnCanvas.toFixed(1)}:1\`)
- **Strict Text Rule**: Never apply \`color: var(--vid-accent)\` directly on neutral backgrounds; always use \`var(--vid-accent-text)\`, \`var(--vid-ink)\`, or \`var(--vid-accent-fg)\` on solid \`var(--vid-accent)\` fills.

## 6. Hard Cinema Iron Laws (Forbidden Patterns)
- **ZERO** CSS \`transition\`, \`@keyframes\`, \`animate-*\`, \`requestAnimationFrame\`, \`setInterval\`, \`Date.now()\`, or \`Math.random()\` inside scenes.
- **ZERO** isolated PPT slide cuts — every beat connects via optical zoom-through, whip-pan blur, camera dolly, or match-cut morph.
- **ZERO** fake wireframe UI boxes when showcasing software — always frame real product screenshots via \`ProductFrame3D\`.
- **ZERO** hardcoded hex colors bypassing \`src/styles/tokens.css\`.
${guardrails}
`;
}
