#!/usr/bin/env node
// UIFino Zero-Empty-Shell Code Videos Barrel Synchronizer (v3.0 Cinema Studio)
// Scans src/registry/videos/<slug>/ (skipping _cinema and other _-prefixed folders)
// and registers only fully crafted, self-contained cinema films & motion primitives
// into src/registry/videos/index.ts.

import fs from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const videoRoot = path.resolve("src", "registry", "videos");

const PINNED_ORDER = [
  "aperture-cinema-launch",
  "cam-context-zoom",
  "cam-continuous-pan",
  "tr-whip-pan-blur",
  "tr-match-cut-morph",
  "type-mask-slam",
  "type-blur-focus",
  "ui-product-stage",
  "film-atmosphere-grade"
];

function isPublishedVideo(slug) {
  const dir = path.join(videoRoot, slug);
  return (
    fs.existsSync(path.join(dir, "meta.ts")) &&
    fs.existsSync(path.join(dir, "composition.tsx")) &&
    fs.existsSync(path.join(dir, "source.ts")) &&
    fs.existsSync(path.join(dir, "project", "DESIGN.md"))
  );
}

const dirs = fs
  .readdirSync(videoRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
  .map((d) => d.name)
  .sort((a, b) => {
    const ia = PINNED_ORDER.indexOf(a);
    const ib = PINNED_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

const items = [];
const skippedDrafts = [];
for (const slug of dirs) {
  if (!isPublishedVideo(slug)) {
    skippedDrafts.push(slug);
    continue;
  }
  const metaPath = path.join(videoRoot, slug, "meta.ts");
  const src = fs.readFileSync(metaPath, "utf8");
  const m = src.match(/export\s+const\s+([A-Za-z0-9_]+)\s*:\s*VideoTemplateSpec\b/);
  if (m) items.push({ slug, exportName: m[1] });
}

const imports = items
  .slice()
  .sort((a, b) => a.slug.localeCompare(b.slug))
  .map((it) => `import { ${it.exportName} } from "./${it.slug}/meta";`)
  .join("\n");

const out = `${imports ? `${imports}\n` : ""}import type { VideoTemplateSpec } from "./_taxonomy";

export * from "./_taxonomy";
export * from "./details";

/**
 * Only self-contained, verified Cinema Studio v2.0 films and motion primitives
 * with real project source and deterministic frame-driven compositions are published.
 * Maintained automatically by \`.agents/skills/uifino-video-crafter/scripts/sync-videos-index.mjs\`.
 */
export const VIDEO_ITEMS: readonly VideoTemplateSpec[] = [
${items.map((it) => `  ${it.exportName}`).join(",\n")}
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
`;

const target = path.join(videoRoot, "index.ts");
if (dryRun) {
  console.log(
    `[dry-run] Published: ${items.length} (${items.map((i) => i.slug).join(", ")}) | Skipped drafts: ${skippedDrafts.length}`
  );
} else {
  fs.writeFileSync(target, out, "utf8");
  console.log(
    `[sync-videos] Updated ${target} (${items.length} published video assets; ${skippedDrafts.length} drafts kept off shelf).`
  );
}
