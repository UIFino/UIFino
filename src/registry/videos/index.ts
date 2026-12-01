import { anvilCliWorkflow } from "./anvil-cli-workflow/meta";
import { atelierCommandSpotlight } from "./atelier-command-spotlight/meta";
import { kestrelLaunchFilm } from "./kestrel-launch-film/meta";
import { meridianV3Changelog } from "./meridian-v3-changelog/meta";
import { monolithKineticManifesto } from "./monolith-kinetic-manifesto/meta";
import { solsticeAnnualMetrics } from "./solstice-annual-metrics/meta";
import type { VideoTemplateSpec } from "./_taxonomy";

export * from "./_taxonomy";
export * from "./details";

/**
 * Only self-contained, verified pure-code videos with real project source
 * and deterministic frame-driven compositions are published on the public shelf.
 * Maintained automatically by `.agents/skills/uifino-video-crafter/scripts/sync-videos-index.mjs`.
 */
export const VIDEO_ITEMS: readonly VideoTemplateSpec[] = [
  kestrelLaunchFilm,
  meridianV3Changelog,
  anvilCliWorkflow,
  atelierCommandSpotlight,
  monolithKineticManifesto,
  solsticeAnnualMetrics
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
