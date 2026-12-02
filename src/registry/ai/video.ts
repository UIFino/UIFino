import type {
  AssetCard,
  AssetDelivery,
  AssetFile,
  AssetPreview,
  DeliveryOptions
} from "@/core/ai-delivery";
import { SITE_ORIGIN } from "@/core/site";
import { findVideoById, VIDEO_ITEMS } from "../videos/library";
import type { VideoLibraryEntry } from "../videos";
import { buildAiMarkdownPath, buildPreview, bulletList } from "./shared";

function previewsOf(video: VideoLibraryEntry): AssetPreview[] {
  return [
    ...buildPreview("cover", `${video.title.en} poster frame`, video.media.poster),
    ...video.beats.flatMap((beat) =>
      buildPreview(`beat-${beat.id}`, `Beat: ${beat.purpose.en}`, beat.frame)
    )
  ];
}

function toCard(video: VideoLibraryEntry): AssetCard {
  return {
    ref: `video/${video.id}`,
    kind: "video",
    id: video.id,
    name: video.title.en,
    nameZh: video.title.zh,
    summary: video.summary.en,
    summaryZh: video.summary.zh,
    tags: video.tags,
    facets: {
      layer: video.layer,
      purpose: video.purposes,
      platform: video.platforms,
      length: `${video.canvas.duration}s at ${video.canvas.fps}fps`
    },
    pagePath: `/videos/${video.id}`,
    markdownPath: buildAiMarkdownPath("videos", video.id),
    previews: previewsOf(video)
  };
}

export function listVideoCards(): AssetCard[] {
  return VIDEO_ITEMS.map(toCard);
}

const abs = (path: string) => `${SITE_ORIGIN}${path}`;

/**
 * A video is a reference to copy, not a shadcn item. The delivery carries the beat sheet, SPEC.md
 * and PROMPT.md inline and lists every source file and the project ZIP by URL.
 */
export function deliverVideo(id: string, _options: DeliveryOptions = {}): AssetDelivery | undefined {
  const video = findVideoById(id);
  if (!video) {
    return undefined;
  }

  const beats = video.beats.map(
    (beat) =>
      `${beat.start}-${+(beat.start + beat.duration).toFixed(3)}s ${beat.purpose.en}: ${beat.visual.en}` +
      `${beat.camera ? ` Camera: ${beat.camera}.` : ""}${beat.transition ? ` Transition: ${beat.transition}.` : ""}` +
      `${beat.copy ? ` On-screen text: "${beat.copy.en}".` : ""}`
  );
  const params = video.params.map(
    (param) =>
      `\`${param.id}\` ${param.label.en}: default ${String(param.default)}${param.unit ?? ""}` +
      `${param.min !== undefined && param.max !== undefined ? `, range ${param.min} to ${param.max}${param.unit ?? ""}` : ""}`
  );
  const sourceUrls = video.files.map((file) => `${abs(`${video.media.source}/${file.path}`)}`);

  const brief = [
    video.summary.en,
    "",
    `Rendered video: ${abs(video.media.video)}`,
    "",
    ...bulletList("Beats", beats),
    ...bulletList("Parameters", params),
    ...bulletList("Good for", video.fit.en),
    ...bulletList("Not for", video.notFit.en),
    ...bulletList("Source files (plain text)", sourceUrls),
    "## How to use",
    "",
    "- Copy the beats and parameters; replace only the copy, the accent color and the product screenshots.",
    "- `PROMPT.md` has two prompts: one to reproduce this video exactly, one to learn only the technique.",
    "- Build with HyperFrames (`/hyperframes`); the project in the ZIP is a ready starting point.",
    ""
  ].join("\n");

  const files: AssetFile[] = [
    { path: "PROMPT.md", role: "doc", content: video.prompt },
    { path: "SPEC.md", role: "doc", content: video.spec }
  ];

  return {
    card: toCard(video),
    appliedOptions: {},
    options: [],
    brief,
    files,
    primaryPaths: ["PROMPT.md", "SPEC.md"],
    dependencies: [],
    install: { zipUrl: abs(video.media.zip) }
  };
}
