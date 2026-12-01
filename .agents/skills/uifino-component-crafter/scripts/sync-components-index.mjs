#!/usr/bin/env node
/**
 * UIFino v2 Admission-Controlled Components Barrel Synchronizer
 *
 * Scans src/registry/components/{sections,blocks,motion}/<category>/<slug>/
 * and ONLY registers genuinely crafted cartridges that contain:
 *   - component.tsx
 *   - demo.tsx
 *   - source.ts
 *   - meta.ts (exporting ComponentAssetMeta with DemoComponent & filesSource)
 *
 * Placeholder draft folders (meta.ts only) are excluded from storefront barrels
 * so 100% of published components are real, installable, and WYSIWYG.
 * Categories with 0 crafted components are written with items: [] and automatically
 * filtered out of public group exports.
 *
 * Usage:
 *   node .agents/skills/uifino-component-crafter/scripts/sync-components-index.mjs [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const compRoot = path.resolve("src", "registry", "components");

let activeCategories = 0;
let hiddenCategories = 0;
let totalAdmitted = 0;
let totalExcludedDrafts = 0;

for (const group of ["sections", "blocks", "motion"]) {
  const groupDir = path.join(compRoot, group);
  if (!fs.existsSync(groupDir)) continue;

  for (const catEntry of fs.readdirSync(groupDir, { withFileTypes: true })) {
    if (!catEntry.isDirectory()) continue;
    const catDir = path.join(groupDir, catEntry.name);
    const catMetaPath = path.join(catDir, "_category.ts");
    if (!fs.existsSync(catMetaPath)) continue;

    const itemDirs = fs
      .readdirSync(catDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b));

    const admitted = [];
    for (const slug of itemDirs) {
      const slugDir = path.join(catDir, slug);
      const metaPath = path.join(slugDir, "meta.ts");
      if (!fs.existsSync(metaPath)) continue;

      const hasCartridge =
        fs.existsSync(path.join(slugDir, "component.tsx")) &&
        fs.existsSync(path.join(slugDir, "demo.tsx")) &&
        fs.existsSync(path.join(slugDir, "source.ts"));

      const mSrc = fs.readFileSync(metaPath, "utf8");
      const hasBindings = mSrc.includes("DemoComponent:") && mSrc.includes("filesSource:");
      const exp = mSrc.match(/export\s+const\s+([A-Za-z0-9_]+)\s*:\s*ComponentAssetMeta\b/);

      if (hasCartridge && hasBindings && exp) {
        admitted.push({ slug, exportName: exp[1] });
      } else {
        totalExcludedDrafts += 1;
      }
    }

    if (admitted.length > 0) {
      activeCategories += 1;
      totalAdmitted += admitted.length;
    } else {
      hiddenCategories += 1;
    }

    const origCatSrc = fs.readFileSync(catMetaPath, "utf8");
    const catConstMatch = origCatSrc.match(
      /export\s+const\s+([A-Za-z0-9_]+)\s*:\s*RegisteredComponentCategory\s*=\s*\{([\s\S]*?)\n\};/
    );
    if (!catConstMatch) continue;

    const catConstName = catConstMatch[1];
    let body = catConstMatch[2];
    body = body
      .replace(/totalCount\s*:\s*\d+/, `totalCount: ${admitted.length}`)
      .replace(
        /items\s*:\s*\[[\s\S]*?\]/,
        `items: [${admitted.map((d) => d.exportName).join(", ")}]`
      );

    const importLines = [
      `import type { RegisteredComponentCategory } from "../../_taxonomy";`,
      ...admitted.map((d) => `import { ${d.exportName} } from "./${d.slug}/meta";`)
    ].join("\n");

    const nextSrc = `${importLines}\n\nexport const ${catConstName}: RegisteredComponentCategory = {${body}\n};\n`;
    if (!dryRun) {
      fs.writeFileSync(catMetaPath, nextSrc, "utf8");
    }
  }
}

console.log(
  `${dryRun ? "[dry-run]" : "[sync]"} Admitted ${totalAdmitted} real components across ${activeCategories} active categories (hid ${hiddenCategories} empty categories, excluded ${totalExcludedDrafts} draft placeholders).`
);
