#!/usr/bin/env node
// UIFino Zero-Empty-Shell Templates Barrel Synchronizer (v2.0)
// Scans src/registry/templates/<slug>/ and ONLY registers fully crafted, self-contained templates
// (requiring meta.ts + sandbox.tsx + source.ts + project/DESIGN.md) into src/registry/templates/index.ts.

import fs from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const tplRoot = path.resolve("src", "registry", "templates");

const PINNED_ORDER = [
  "kestrel-agent-marketing",
  "parchment-agent-desk",
  "ledger-telemetry-admin",
  "monochrome-docs-hub",
  "swiss-studio-portfolio",
  "minimal-tech-weekly",
  "devtools-launch-page",
  "tiered-pricing-page",
  "passkey-auth-page",
  "observability-console-page",
  "release-changelog-page",
  "workspace-settings-page"
];

function isPublishedTemplate(slug) {
  const dir = path.join(tplRoot, slug);
  return (
    fs.existsSync(path.join(dir, "meta.ts")) &&
    fs.existsSync(path.join(dir, "sandbox.tsx")) &&
    fs.existsSync(path.join(dir, "source.ts")) &&
    fs.existsSync(path.join(dir, "project", "DESIGN.md"))
  );
}

const dirs = fs
  .readdirSync(tplRoot, { withFileTypes: true })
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
  if (!isPublishedTemplate(slug)) {
    skippedDrafts.push(slug);
    continue;
  }
  const metaPath = path.join(tplRoot, slug, "meta.ts");
  const src = fs.readFileSync(metaPath, "utf8");
  const m = src.match(/export\s+const\s+([A-Za-z0-9_]+)\s*:\s*StarterTemplateSpec\b/);
  if (m) items.push({ slug, exportName: m[1] });
}

const imports = items
  .slice()
  .sort((a, b) => a.slug.localeCompare(b.slug))
  .map((it) => `import { ${it.exportName} } from "./${it.slug}/meta";`)
  .join("\n");

const out = `${imports}
import type { StarterTemplateSpec } from "./_taxonomy";

export * from "./_taxonomy";
export * from "./details";
export * from "./specimen";
export * from "./live-sandbox";

/**
 * Only self-contained, verified multi-file templates with real project source
 * and live sandbox components are published on the public shelf.
 * Maintained automatically by \`.agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs\`.
 */
export const TEMPLATE_ITEMS: readonly StarterTemplateSpec[] = [
${items.map((it) => `  ${it.exportName}`).join(",\n")}
];

export function findTemplateById(id: string): StarterTemplateSpec | undefined {
  return TEMPLATE_ITEMS.find((tpl) => tpl.id === id);
}

export function findTemplatesForSkin(skinId: string): readonly StarterTemplateSpec[] {
  const clean = skinId.trim();
  if (!clean) return [];
  const exact = TEMPLATE_ITEMS.filter((tpl) => tpl.skinId === clean);
  const compatible = TEMPLATE_ITEMS.filter(
    (tpl) => tpl.skinId !== clean && Boolean(tpl.compatibleSkinIds?.includes(clean))
  );
  return [...exact, ...compatible];
}

export function findTemplatesForBlock(blockId: string): readonly StarterTemplateSpec[] {
  const clean = blockId.trim();
  if (!clean) return [];
  return TEMPLATE_ITEMS.filter((tpl) =>
    Boolean(tpl.detailOverride?.includedBlocks?.some((b) => b.id === clean))
  );
}
`;

const target = path.join(tplRoot, "index.ts");
if (dryRun) {
  console.log(
    `[dry-run] Published: ${items.length} (${items.map((i) => i.slug).join(", ")}) | Skipped drafts: ${skippedDrafts.length}`
  );
} else {
  fs.writeFileSync(target, out, "utf8");
  console.log(
    `[sync] Updated ${target} (${items.length} published templates; ${skippedDrafts.length} uncrafted drafts kept off public shelf).`
  );
}
