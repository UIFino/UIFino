import type { AssetCard, AssetDelivery, AssetFile, AssetPreview } from "@/core/ai-delivery";
import { SITE_ORIGIN } from "@/core/site";
import { BREAKDOWN_ITEMS, findBreakdownById, findVideoById, VIDEO_ITEMS } from "../videos/library";
import {
  BREAKDOWN_STRUCTURE_LABELS,
  pickBilingual,
  type BreakdownEntry,
  type VideoLibraryEntry
} from "../videos";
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

function toBreakdownCard(entry: BreakdownEntry): AssetCard {
  const { source } = entry;
  return {
    ref: `video/${entry.id}`,
    kind: "video",
    id: entry.id,
    name: entry.title.en,
    nameZh: entry.title.zh,
    summary: entry.summary.en,
    summaryZh: entry.summary.zh,
    tags: entry.tags,
    facets: {
      layer: entry.layer,
      purpose: entry.purposes,
      platform: entry.platforms,
      brand: source.brand,
      sourcePlatform: source.platform,
      structure: BREAKDOWN_STRUCTURE_LABELS[entry.structure].en,
      length: `${source.duration}s`
    },
    pagePath: `/videos/${entry.id}`,
    markdownPath: buildAiMarkdownPath("videos", entry.id),
    previews: []
  };
}

export function listVideoCards(): AssetCard[] {
  return [...VIDEO_ITEMS.map(toCard), ...BREAKDOWN_ITEMS.map(toBreakdownCard)];
}

const abs = (path: string) => `${SITE_ORIGIN}${path}`;

/**
 * A breakdown is our analysis of somebody else's film: the delivery links to the original
 * (never hosts it) and carries BREAKDOWN.md inline. There is no project to install.
 */
export function deliverBreakdown(entry: BreakdownEntry): AssetDelivery {
  const { source } = entry;
  const at = (seconds: number) => +seconds.toFixed(3);
  const beats = entry.beats.map(
    (beat) =>
      `${at(beat.start)}-${at(beat.start + beat.duration)}s ${beat.purpose.en}: ${beat.visual.en}` +
      `${beat.camera ? ` Camera: ${pickBilingual(beat.camera, false)}.` : ""}` +
      `${beat.transition ? ` Transition: ${pickBilingual(beat.transition, false)}.` : ""}` +
      `${beat.copy ? ` On-screen text: "${beat.copy.en}".` : ""}`
  );
  const techniques = entry.techniques.map(
    (tech) => `${tech.name.en} (at ${at(tech.at)}s${tech.uses ? `, see \`video/${tech.uses}\`` : ""})`
  );

  const brief = [
    entry.summary.en,
    "",
    `Original film: ${source.url} (linked, not hosted)`,
    "",
    ...bulletList("Beats", beats),
    ...bulletList("Techniques", techniques),
    ...bulletList("Lessons", entry.lessons.en),
    ...bulletList("Good for", entry.fit.en),
    ...bulletList("Not for", entry.notFit.en),
    "## How to use",
    "",
    "- Copy the structure and timing of the beats, and fill them with your own product, screens and words.",
    "- Do not reuse the original film's footage, music or copy; this analysis only describes how it is built.",
    "- `BREAKDOWN.md` ends with a prompt you can hand to your AI to write your own version.",
    ""
  ].join("\n");

  return {
    card: toBreakdownCard(entry),
    appliedOptions: {},
    options: [],
    brief,
    files: [{ path: "BREAKDOWN.md", role: "doc", content: entry.markdown }],
    primaryPaths: ["BREAKDOWN.md"],
    dependencies: [],
    install: {}
  };
}

/**
 * A video is a reference to copy, not a shadcn item. The delivery carries the beat sheet, SPEC.md
 * and PROMPT.md inline and lists every source file and the project ZIP by URL.
 */
/** Videos take no delivery options: they are references to copy, not projects compiled to order. */
export function deliverVideo(id: string): AssetDelivery | undefined {
  const breakdown = findBreakdownById(id);
  if (breakdown) {
    return deliverBreakdown(breakdown);
  }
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
