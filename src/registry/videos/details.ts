import type { ThemeMode } from "@/core/tokens";
import {
  buildVideoProjectFiles,
  compileVideoAiDirectorPrompt,
  formatVideoDirectoryTree,
  type ResolvedVideoSkin,
  resolveVideoSkin,
  resolveVideoSkinOptions
} from "@/core/video-delivery";
import type { VideoAspectRatio, VideoExportFormat } from "@/core/video-engine";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import type { VideoTemplateSpec } from "./_taxonomy";

export interface ResolvedVideoDetailBundle {
  readonly activeSkin: ResolvedVideoSkin;
  readonly compatibleSkins: readonly ResolvedVideoSkin[];
  readonly files: Readonly<Record<string, string>>;
  readonly directoryTree: string;
  readonly cssVariables: string;
  readonly designMd: string;
  readonly storyboardMd: string;
  readonly motionMd: string;
  readonly aiPrompt: string;
}

export function getVideoDetailBundle(
  video: VideoTemplateSpec,
  options: {
    readonly skinId?: string;
    readonly mode?: ThemeMode;
    readonly format?: VideoExportFormat;
    readonly aspect?: VideoAspectRatio;
    readonly slotOverrides?: Readonly<Record<string, string>>;
    readonly motionParams?: Readonly<Record<string, number>>;
    readonly mediaUrl?: string;
    readonly locale?: "zh" | "en";
  } = {}
): ResolvedVideoDetailBundle {
  const compatibleSkins = resolveVideoSkinOptions(video, ALL_WORKBENCH_SKINS);
  const activeSkin = resolveVideoSkin(video, ALL_WORKBENCH_SKINS, options.skinId);
  const mode = options.mode ?? video.defaultMode;
  const format = options.format ?? "native";
  const aspect = options.aspect ?? video.defaultAspect;

  const files = buildVideoProjectFiles({
    video,
    skin: activeSkin,
    mode,
    format,
    aspect,
    slotOverrides: options.slotOverrides,
    motionParams: options.motionParams,
    mediaUrl: options.mediaUrl,
    locale: options.locale ?? "zh"
  });

  const directoryTree = formatVideoDirectoryTree(video.id, files);
  const cssVariables = files["src/styles/tokens.css"]?.trim() ?? "";
  const designMd = files["DESIGN.md"]?.trim() ?? "";
  const storyboardMd = files["STORYBOARD.md"]?.trim() ?? "";
  const motionMd = files["MOTION.md"]?.trim() ?? "";
  const aiPrompt = compileVideoAiDirectorPrompt({
    video,
    skin: activeSkin,
    mode,
    format,
    aspect,
    locale: options.locale ?? "zh",
    slotOverrides: options.slotOverrides,
    motionParams: options.motionParams,
    files
  });

  return {
    activeSkin,
    compatibleSkins,
    files,
    directoryTree,
    cssVariables,
    designMd,
    storyboardMd,
    motionMd,
    aiPrompt
  };
}
