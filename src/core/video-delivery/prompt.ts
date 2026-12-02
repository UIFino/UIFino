import { SITE_ORIGIN } from "@/core/site";
import type { ThemeMode } from "@/core/tokens";
import {
  formatDurationSeconds,
  formatTimecode,
  type VideoAspectRatio,
  type VideoExportFormat
} from "@/core/video-engine";
import type { VideoTemplateSpec } from "@/registry/videos/_taxonomy";
import {
  formatVideoDirectoryTree,
  resolveVideoMotionParams,
  resolveVideoSlotValues,
  serializeMotionParamsParam,
  serializeSlotOverridesParam
} from "./files";
import { compileVideoTokensCss, type ResolvedVideoSkin } from "./skins";

export interface VideoAiPromptParams {
  readonly video: VideoTemplateSpec;
  readonly skin: ResolvedVideoSkin;
  readonly mode: ThemeMode;
  readonly format: VideoExportFormat;
  readonly aspect: VideoAspectRatio;
  readonly locale?: "zh" | "en";
  readonly slotOverrides?: Readonly<Record<string, string>>;
  readonly motionParams?: Readonly<Record<string, number>>;
  readonly files: Readonly<Record<string, string>>;
}

function describeExportArchitecture(format: VideoExportFormat): string {
  if (format === "hyperframes") {
    return "HyperFrames Continuous HTML World (Apache-2.0 — 100% open-source commercializable, zero seat limits)";
  }
  if (format === "remotion") {
    return "Remotion Compatible Project (free for individuals & teams <= 3; company license required for 4+)";
  }
  return "Native MIT React Frame-Driven Cinema Project (100% open-source commercializable, zero license lock)";
}

/**
 * Generates the comprehensive Cinema v2.0 "AI Director Build Prompt" containing active skin tokens,
 * live copy slots, calibrated motion parameters, beat-by-beat camera choreography,
 * Cinema Engine v2.0 anti-PPT guardrails, and direct CLI/ZIP commands.
 */
export function compileVideoAiDirectorPrompt({
  video,
  skin,
  mode,
  format,
  aspect,
  locale = "zh",
  slotOverrides,
  motionParams,
  files
}: VideoAiPromptParams): string {
  const slotsZh = resolveVideoSlotValues(video, true, slotOverrides);
  const slotsEn = resolveVideoSlotValues(video, false, slotOverrides);
  const resolvedParams = resolveVideoMotionParams(video, motionParams);
  const tokensCss = files["src/styles/tokens.css"]?.trim() || compileVideoTokensCss(video, skin);
  const directoryTree = formatVideoDirectoryTree(video.id, files);

  const slotRows = video.textSlots
    .map(
      (s) =>
        `- \`${s.key}\` (${s.labelZh} / ${s.labelEn}): ZH \`${slotsZh[s.key] ?? s.defaultZh}\` · EN \`${slotsEn[s.key] ?? s.defaultEn}\``
    )
    .join("\n");

  const paramRows =
    video.motionParams && video.motionParams.length > 0
      ? video.motionParams
          .map(
            (p) =>
              `- \`${p.key}\` (${p.labelZh} / ${p.labelEn}): **${resolvedParams[p.key] ?? p.defaultValue}${p.unit ?? ""}**`
          )
          .join("\n")
      : "- Default studio cinema calibration";

  const sceneRows = video.scenes
    .map((sc, i) => {
      const startTc = formatTimecode(sc.startFrame, video.fps);
      const endTc = formatTimecode(sc.startFrame + sc.durationInFrames, video.fps);
      const dur = formatDurationSeconds(sc.durationInFrames, video.fps);
      const cam = sc.cameraPathEn ? ` · Camera: ${sc.cameraPathEn}` : "";
      const tr = sc.transitionEn ? ` · Transition: ${sc.transitionEn}` : "";
      return `${i + 1}. **${sc.labelZh} (${sc.labelEn})** [\`${sc.id}\` · ${startTc}–${endTc} · ${dur}]: ${sc.summaryEn}${cam}${tr}`;
    })
    .join("\n");

  const guardrails = video.guardrailsEn.map((g) => `- ${g}`).join("\n");

  const queryParams = new URLSearchParams();
  if (format !== "native") queryParams.set("format", format);
  if (!skin.isDefault) queryParams.set("skin", skin.id);
  if (mode !== video.defaultMode) queryParams.set("mode", mode);
  if (aspect !== video.defaultAspect) queryParams.set("aspect", aspect);
  if (locale === "en") queryParams.set("locale", "en");
  const encodedSlots = slotOverrides ? serializeSlotOverridesParam(video, slotOverrides) : "";
  if (encodedSlots) queryParams.set("slots", encodedSlots);
  const encodedParams = motionParams ? serializeMotionParamsParam(video, motionParams) : "";
  if (encodedParams) queryParams.set("params", encodedParams);
  const qs = queryParams.toString() ? `?${queryParams.toString()}` : "";

  const renderHint =
    format === "hyperframes"
      ? "`npm run render` (renders directly via Apache-2.0 HyperFrames CLI)"
      : format === "remotion"
        ? "`pnpm install && pnpm build`"
        : "`pnpm install && pnpm render` (add `--sfx` for zero-copyright UI sound effects or `--aspect 9:16` for vertical export)";

  return `# UIFino Cinema Director Protocol v2.0 — ${video.nameZh} (${video.id})

You are editing or generating a deterministic 60fps cinema-grade pure-code video. Follow \`STORYBOARD.md\`, \`MOTION.md\`, and this specification strictly — ZERO flat PPT slides, ZERO CSS clock animations, ZERO fake hand-coded wireframe mockups.

## 1. Production Brief & Active Skin Contract
- **Asset**: ${video.name} (${video.nameZh}) · Kind \`${video.assetKind}\` · Category \`${video.category}\`
- **Duration & Cadence**: ${formatDurationSeconds(video.totalFrames, video.fps)} (${video.totalFrames} frames @ ${video.fps}fps) · Active Aspect \`${aspect}\` · Mode \`${mode}\`
- **Export Architecture**: ${describeExportArchitecture(format)}
- **Active Skin**: ${skin.name} (\`${skin.id}\` · Base Radius \`${skin.radiusPx}px\` · Contrast Verified >= 4.5:1 AA)
- **Typography**: Display \`${skin.fonts.display}\` / Body \`${skin.fonts.body}\` / Mono \`${skin.fonts.mono}\`
- **Motion Physics**: ${video.springPresetSummaryEn}

## 2. Active Copy Slots & Tuned Cinema Parameters
${slotRows}

### Motion Feel Calibration
${paramRows}

## 3. Continuous Beat-by-Beat Storyboard (${video.scenes.length} Beats)
${sceneRows}

## 4. Mandatory Cinema & Anti-PPT Guardrails
- **Deterministic Frame Math Only**: Derive every camera pose, directional blur vector, zoom-through, whip-pan, and counter strictly from \`(frame, fps)\` via Cinema Engine v2.0 (\`expoOut\`, \`power4Out\`, \`power2InOut\`, \`anticipate\`, \`evaluateCameraRig\`, \`evaluateWhipPan\`). NEVER use CSS \`transition\`, \`@keyframes\`, \`setInterval\`, \`Date.now()\`, or \`Math.random()\`.
- **Single Visual Focus & Continuous Camera**: Never slice scenes into isolated PPT cards. Connect beats continuously via 3D camera push-ins, whip-pan directional blur, zoom-throughs, or match-cut morphs, holding >= 0.7s breathing pauses on settled beats.
- **Real Product Media + 3-Layer Film Grade**: Showcase real high-res screenshots inside \`ProductFrame3D\` under \`FilmGrade\` (ambient light field + deterministic film grain + optical vignette).
- **WCAG AA & Native 3-Aspect Reflow**: Bind all colors to \`--vid-*\` tokens, use \`--vid-accent-text\` (never raw \`--vid-accent\`) for text on neutral surfaces, and maintain >= 6% safe margins across \`16:9\`, \`9:16\`, and \`1:1\`.
${guardrails}

## 5. Unified CSS Token Contract (\`src/styles/tokens.css\`)
\`\`\`css
${tokensCss}
\`\`\`

## 6. Multi-File Tree & Direct Delivery (${Object.keys(files).length} files incl. STORYBOARD.md & MOTION.md)
\`\`\`
${directoryTree}
\`\`\`
- **shadcn Registry Pull**: \`npx shadcn@latest add ${SITE_ORIGIN}/r/vid-${video.id}.json${qs}\`
- **Direct ZIP Download**: \`/api/videos/${video.id}/download${qs}\`
- **Local MP4 Render**: ${renderHint}
`;
}
