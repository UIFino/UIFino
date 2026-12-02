import type {
  AssetCard,
  AssetDelivery,
  AssetFile,
  AssetFileRole,
  AssetPreview,
  DeliveryOptions
} from "@/core/ai-delivery";
import {
  parseMotionParamsParam,
  parseSlotOverridesParam,
  serializeMotionParamsParam,
  serializeSlotOverridesParam
} from "@/core/video-delivery";
import {
  isVideoAspectRatio,
  isVideoExportFormat,
  type VideoExportFormat
} from "@/core/video-engine";
import { findVideoById, getVideoDetailBundle, VIDEO_ITEMS, type VideoTemplateSpec } from "../videos";
import { buildAiMarkdownPath, buildInstall, buildPreview, bulletList } from "./shared";

const FORMAT_VALUES: readonly VideoExportFormat[] = ["native", "hyperframes", "remotion"];
const INLINE_DOCS = ["STORYBOARD.md", "MOTION.md"] as const;

function registryName(video: VideoTemplateSpec): string {
  return `vid-${video.id}`;
}

function previewsOf(video: VideoTemplateSpec): AssetPreview[] {
  return [
    ...buildPreview("cover", `${video.name} poster frame`, video.covers.enDark ?? video.covers.dark, {
      theme: "dark"
    }),
    ...video.scenes.flatMap((scene) =>
      buildPreview(`scene-${scene.id}`, `Scene: ${scene.labelEn}`, scene.thumbDark, {
        theme: "dark"
      })
    )
  ];
}

function toCard(video: VideoTemplateSpec): AssetCard {
  const seconds = (video.totalFrames / video.fps).toFixed(1);
  return {
    ref: `video/${video.id}`,
    kind: "video",
    id: video.id,
    name: video.name,
    nameZh: video.nameZh,
    summary: video.descEn,
    summaryZh: video.descZh,
    tags: [video.taglineEn, video.skinLabel, ...video.scenes.map((scene) => scene.labelEn)],
    facets: {
      type: video.assetKind,
      category: video.category,
      aspects: video.supportedAspects,
      length: `${seconds}s at ${video.fps}fps`
    },
    pagePath: `/videos/${video.id}`,
    markdownPath: buildAiMarkdownPath("videos", video.id),
    registryName: registryName(video),
    previews: previewsOf(video)
  };
}

function roleOf(path: string): AssetFileRole {
  if (path.endsWith(".md")) return "doc";
  if (path.endsWith(".css")) return "styles";
  if (/\.(json|mjs|cjs|toml|ya?ml)$/.test(path) || /\.config\.[a-z]+$/.test(path)) return "config";
  return "source";
}

export function listVideoCards(): AssetCard[] {
  return VIDEO_ITEMS.map(toCard);
}

export function deliverVideo(id: string, options: DeliveryOptions = {}): AssetDelivery | undefined {
  const video = findVideoById(id);
  if (!video) {
    return undefined;
  }

  const format: VideoExportFormat = isVideoExportFormat(options.format) ? options.format : "native";
  const mode = options.mode === "light" || options.mode === "dark" ? options.mode : video.defaultMode;
  const aspect = isVideoAspectRatio(options.aspect) ? options.aspect : video.defaultAspect;
  const locale = options.locale === "zh" ? "zh" : "en";
  const slotOverrides = options.slots
    ? parseSlotOverridesParam(video, JSON.stringify(options.slots))
    : {};
  const motionParams = options.params
    ? parseMotionParamsParam(video, JSON.stringify(options.params))
    : {};

  const bundle = getVideoDetailBundle(video, {
    skinId: options.skin?.trim() || undefined,
    mode,
    format,
    aspect,
    locale,
    slotOverrides,
    motionParams
  });

  const files: AssetFile[] = Object.keys(bundle.files)
    .sort((a, b) => a.localeCompare(b))
    .map((path) => ({ path, role: roleOf(path), content: bundle.files[path] ?? "" }));

  const query = new URLSearchParams();
  if (format !== "native") query.set("format", format);
  if (!bundle.activeSkin.isDefault) query.set("skin", bundle.activeSkin.id);
  if (mode !== video.defaultMode) query.set("mode", mode);
  if (aspect !== video.defaultAspect) query.set("aspect", aspect);
  if (locale === "en") query.set("locale", "en");
  const encodedSlots = serializeSlotOverridesParam(video, slotOverrides);
  if (encodedSlots) query.set("slots", encodedSlots);
  const encodedParams = serializeMotionParamsParam(video, motionParams);
  if (encodedParams) query.set("params", encodedParams);

  const scenes = video.scenes.map(
    (scene) =>
      `${scene.labelEn} (frames ${scene.startFrame}-${scene.startFrame + scene.durationInFrames}): ${scene.summaryEn}`
  );
  const slots = video.textSlots.map(
    (slot) => `\`${slot.key}\` ${slot.labelEn}, max ${slot.maxLength} chars. Default: "${slot.defaultEn}"`
  );
  const params = (video.motionParams ?? []).map(
    (param) =>
      `\`${param.key}\` ${param.labelEn}: ${param.min} to ${param.max}${param.unit ?? ""}, default ${param.defaultValue}`
  );

  const brief = [
    video.taglineEn,
    "",
    ...bulletList("Scenes", scenes),
    ...bulletList("Text slots (override with `slots`)", slots),
    ...bulletList("Motion parameters (override with `params`)", params),
    "## Rules",
    "",
    "- Read `STORYBOARD.md` and `MOTION.md` before changing timing, camera paths or copy.",
    "- Every motion is a pure function of `(frame, fps)`. No CSS transitions, keyframes, timers or randomness.",
    ""
  ].join("\n");

  return {
    card: toCard(video),
    appliedOptions: { format, skin: bundle.activeSkin.id, mode, aspect, locale },
    options: [
      {
        name: "format",
        description: "Project flavour: plain React (native), HyperFrames or Remotion.",
        defaultValue: "native",
        values: FORMAT_VALUES
      },
      {
        name: "skin",
        description: "Brand or UI style id applied to the video tokens.",
        defaultValue: video.skinId,
        values: bundle.compatibleSkins.map((candidate) => candidate.id)
      },
      {
        name: "mode",
        description: "Color mode.",
        defaultValue: video.defaultMode,
        values: ["dark", "light"]
      },
      {
        name: "aspect",
        description: "Frame aspect ratio.",
        defaultValue: video.defaultAspect,
        values: video.supportedAspects
      },
      {
        name: "locale",
        description: "Language of the default copy.",
        defaultValue: "en",
        values: ["en", "zh"]
      }
    ],
    brief,
    files,
    primaryPaths: INLINE_DOCS.filter((path) => path in bundle.files),
    dependencies:
      format === "remotion"
        ? [...new Set(["remotion", "@remotion/cli", ...video.dependencies])]
        : format === "hyperframes"
          ? []
          : [...video.dependencies],
    install: buildInstall({
      kind: "video",
      id: video.id,
      registryName: registryName(video),
      query,
      zipPath: `/api/videos/${video.id}/download`
    })
  };
}
