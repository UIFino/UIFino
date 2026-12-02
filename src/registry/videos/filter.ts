import type { VideoCardData, VideoLayer, VideoPlatform, VideoPurpose } from "./types";

export interface VideoFilter {
  readonly layer?: VideoLayer | null;
  readonly purpose?: Exclude<VideoPurpose, "any"> | null;
  readonly platform?: Exclude<VideoPlatform, "any"> | null;
  readonly query?: string;
}

/** An entry marked "any" fits every purpose / platform filter. */
export function matchesVideoFilter(entry: VideoCardData, filter: VideoFilter): boolean {
  if (filter.layer && entry.layer !== filter.layer) return false;
  if (filter.purpose && !entry.purposes.includes("any") && !entry.purposes.includes(filter.purpose)) {
    return false;
  }
  if (
    filter.platform &&
    !entry.platforms.includes("any") &&
    !entry.platforms.includes(filter.platform)
  ) {
    return false;
  }
  const q = filter.query?.trim().toLowerCase();
  if (q) {
    const hay = [
      entry.id,
      entry.title.zh,
      entry.title.en,
      entry.summary.zh,
      entry.summary.en,
      ...entry.tags
    ]
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export function filterVideos(
  entries: readonly VideoCardData[],
  filter: VideoFilter
): VideoCardData[] {
  return entries.filter((e) => matchesVideoFilter(e, filter));
}
