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
  resolveVideoSlotValues,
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
  readonly files: Readonly<Record<string, string>>;
}

/**
 * Generates the 6-in-1 "AI Director Build Prompt" containing active skin tokens,
 * live copy slot values, shot-by-shot storyboard script, deterministic frame constraints,
 * anti-video-slop guardrails, and direct CLI/ZIP commands.
 */
export function compileVideoAiDirectorPrompt({
  video,
  skin,
  mode,
  format,
  aspect,
  locale = "zh",
  slotOverrides,
  files
}: VideoAiPromptParams): string {
  const slotsZh = resolveVideoSlotValues(video, true, slotOverrides);
  const slotsEn = resolveVideoSlotValues(video, false, slotOverrides);
  const tokensCss = files["src/styles/tokens.css"]?.trim() || compileVideoTokensCss(video, skin);
  const directoryTree = formatVideoDirectoryTree(video.id, files);

  const slotRows = video.textSlots
    .map(
      (s) =>
        `- \`${s.key}\` (${s.labelZh} / ${s.labelEn}): ZH \`${slotsZh[s.key] ?? s.defaultZh}\` · EN \`${slotsEn[s.key] ?? s.defaultEn}\``
    )
    .join("\n");

  const sceneRows = video.scenes
    .map((sc, i) => {
      const startTc = formatTimecode(sc.startFrame, video.fps);
      const endTc = formatTimecode(sc.startFrame + sc.durationInFrames, video.fps);
      const dur = formatDurationSeconds(sc.durationInFrames, video.fps);
      return `${i + 1}. **${sc.labelZh} (${sc.labelEn})** [\`${sc.id}\` · ${startTc}–${endTc} · ${dur}]: ${sc.summaryEn}`;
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
  const qs = queryParams.toString() ? `?${queryParams.toString()}` : "";

  return `# UIFino AI Video Director Specification — ${video.nameZh} (${video.id})

You are editing or generating a deterministic 60fps pure-code product film. Follow this production spec strictly without introducing CSS clock animations, random jitter, or tacky visual clichés.

## 1. Film Brief & Active Skin Contract
- **Template**: ${video.name} (${video.nameZh}) · Category \`${video.category}\`
- **Duration & Cadence**: ${formatDurationSeconds(video.totalFrames, video.fps)} (${video.totalFrames} frames @ ${video.fps}fps) · Active Aspect \`${aspect}\` · Mode \`${mode}\`
- **Export Architecture**: ${format === "native" ? "Native MIT React Frame-Driven Project (zero proprietary license restrictions)" : "Remotion Compatible Project"}
- **Active Skin**: ${skin.name} (\`${skin.id}\` · Base Radius \`${skin.radiusPx}px\` · Contrast Verified >= 4.5:1 AA)
- **Typography**: Display \`${skin.fonts.display}\` / Body \`${skin.fonts.body}\` / Mono \`${skin.fonts.mono}\`
- **Motion Physics**: ${video.springPresetSummaryEn}

## 2. Active Copy Slots (Injected Into Scenes)
${slotRows}

## 3. Shot-by-Shot Storyboard Script (${video.scenes.length} Scenes)
${sceneRows}

## 4. Mandatory Deterministic & Anti-Video-Slop Guardrails
- **Deterministic Frame Math Only**: Every opacity, translate, scale, counter, and cursor coordinate MUST derive strictly from \`(frame, fps)\` via \`spring()\` and \`interpolate()\`. NEVER use CSS \`transition\`, \`@keyframes\`, \`setInterval\`, \`Date.now()\`, or \`Math.random()\`.
- **Native 3-Aspect Reflow**: Keep >= 6% safe margins on every edge; reflow side-by-side panels into vertical stacks in \`9:16\` and compact balanced grids in \`1:1\`—never violently crop text.
- **Pacing & Readability**: Hold every information-bearing scene for >= 1.6s (>= 96 frames @ 60fps); keep headlines concise and enable \`font-variant-numeric: tabular-nums\` on all live counters.
- **Anti-Slop Bans**: No rainbow neon text gradients, no spinning flying slides, no fake cloud SLA tropes, and no hardcoded hex colors bypassing \`--vid-*\` variables.
${guardrails}

## 5. Unified CSS Token Contract (\`src/styles/tokens.css\`)
\`\`\`css
${tokensCss}
\`\`\`

## 6. Multi-File Tree & Direct Delivery (${Object.keys(files).length} files)
\`\`\`
${directoryTree}
\`\`\`
- **shadcn Registry Pull**: \`npx shadcn@latest add ${SITE_ORIGIN}/r/vid-${video.id}.json${qs}\`
- **Direct ZIP Download**: \`/api/videos/${video.id}/download${qs}\`
- **Local MP4 Render**: ${format === "native" ? "\`pnpm install && pnpm render\` (add \`--sfx\` for zero-copyright UI sound effects or \`--aspect 9:16\` for vertical export)" : "\`pnpm install && pnpm build\`"}
`;
}
