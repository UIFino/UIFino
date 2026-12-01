import { kestrelLaunchFilm } from "./kestrel-launch-film/meta";
import type { VideoTemplateSpec } from "./_taxonomy";

export * from "./_taxonomy";
export * from "./details";

/**
 * Only self-contained, verified pure-code videos with real project source
 * and deterministic frame-driven compositions are published on the public shelf.
 * Maintained automatically by `.agents/skills/uifino-video-crafter/scripts/sync-videos-index.mjs`.
 */
export const VIDEO_ITEMS: readonly VideoTemplateSpec[] = [
  kestrelLaunchFilm
];

export function findVideoById(id: string): VideoTemplateSpec | undefined {
  return VIDEO_ITEMS.find((vid) => vid.id === id);
}

export function findVideosForSkin(skinId: string): readonly VideoTemplateSpec[] {
  const clean = skinId.trim();
  if (!clean) return [];
  const exact = VIDEO_ITEMS.filter((vid) => vid.skinId === clean);
  const compatible = VIDEO_ITEMS.filter(
    (vid) => vid.skinId !== clean && vid.compatibleSkinIds.includes(clean)
  );
  return [...exact, ...compatible];
}
