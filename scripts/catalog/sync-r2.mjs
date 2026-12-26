#!/usr/bin/env node
/**
 * UIFino Website Catalog R2 Optimizer & Incremental Sync
 *
 * Converts local website catalog images under `public/catalog/<brand>/`
 * (excluding `public/catalog/apps/`), updates `.jpg` -> `.webp` references in
 * `src/registry/catalog/websites/<brand>/{index,scraped}.ts`, uploads new/changed
 * objects to Cloudflare R2 (`uifino-assets` -> https://assets.uifino.com),
 * verifies every uploaded object against R2, and optionally prunes local copies.
 *
 * Usage:
 *   node scripts/catalog/sync-r2.mjs [--only linear,stripe] [--concurrency 12] [--dry-run] [--prune-local] [--clean-health]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { optimizeCatalogFile } from "./lib/optimize-image.mjs";
import { contentTypeForPath, DEFAULT_CDN_BASE, R2Client } from "./lib/r2-client.mjs";
import { rewriteBrandAssetPaths } from "./lib/rewrite-brand-refs.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PUBLIC_CATALOG_DIR = path.join(ROOT, "public", "catalog");
const STAGE_DIR = path.join(ROOT, ".tmp", "r2-stage");

function parseArgs(argv) {
  const opts = {
    only: null,
    concurrency: 12,
    dryRun: false,
    pruneLocal: false,
    cleanHealth: false
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--prune-local") opts.pruneLocal = true;
    else if (a === "--clean-health") opts.cleanHealth = true;
    else if (a === "--only") opts.only = new Set(argv[++i].split(",").map((s) => s.trim()).filter(Boolean));
    else if (a === "--concurrency") opts.concurrency = Math.max(1, Number(argv[++i]) || 12);
  }
  return opts;
}

function walkFiles(dir, baseDir = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, baseDir));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, full).split(path.sep).join("/");
      out.push({ absPath: full, rel });
    }
  }
  return out;
}

function discoverLocalWebsiteBrands(onlySet) {
  if (!fs.existsSync(PUBLIC_CATALOG_DIR)) return [];
  return fs
    .readdirSync(PUBLIC_CATALOG_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "apps")
    .map((d) => d.name)
    .filter((id) => !onlySet || onlySet.has(id))
    .sort();
}

async function runPool(items, concurrency, worker) {
  let cursor = 0;
  const results = new Array(items.length);
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    for (;;) {
      const idx = cursor++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return results;
}

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function main() {
  const opts = parseArgs(process.argv);
  const brands = discoverLocalWebsiteBrands(opts.only);

  if (brands.length === 0) {
    console.log("[sync-r2] No local website directories found under public/catalog/ (excluding apps/).");
    return;
  }

  console.log(
    `[sync-r2] Found ${brands.length} local website brand(s) | concurrency=${opts.concurrency} | dryRun=${opts.dryRun} | pruneLocal=${opts.pruneLocal}`
  );

  const client = opts.dryRun ? null : new R2Client();
  let remoteObjects = new Map();
  if (client) {
    if (opts.cleanHealth) {
      await client.deleteObject("_health/ping.txt");
    }
    console.log("[sync-r2] Listing existing objects in R2 bucket...");
    remoteObjects = await client.listObjects("catalog/");
    console.log(`[sync-r2] Existing R2 objects under catalog/: ${remoteObjects.size}`);
  }

  // Collect all source files across selected brands
  const tasks = [];
  const brandExpectedKeys = new Map();
  const brandRenames = new Map();

  for (const brandId of brands) {
    const brandPublicDir = path.join(PUBLIC_CATALOG_DIR, brandId);
    const files = walkFiles(brandPublicDir);
    brandExpectedKeys.set(brandId, new Map());
    brandRenames.set(brandId, new Map());
    for (const f of files) {
      if (f.rel === "raw-probe.json") continue;
      tasks.push({ brandId, absPath: f.absPath, relInBrand: f.rel });
    }
  }

  console.log(`[sync-r2] Processing ${tasks.length} files (optimize + upload)...`);
  const tStart = Date.now();
  let completed = 0;
  let uploadedCount = 0;
  let skippedRemoteCount = 0;
  let totalOrigBytes = 0;
  let totalOutBytes = 0;
  const modeCounts = { webp: 0, mozjpeg: 0, "jpg-kept": 0, passthrough: 0 };

  await runPool(tasks, opts.concurrency, async (task) => {
    const oldRelKey = `catalog/${task.brandId}/${task.relInBrand}`;
    const stageCandidateWebp = path.join(STAGE_DIR, oldRelKey.replace(/\.jpe?g$/i, ".webp"));
    const stageCandidateSame = path.join(STAGE_DIR, oldRelKey);

    let optimized;
    // Reuse local stage cache if present from an interrupted run
    if (fs.existsSync(stageCandidateWebp) && /\.jpe?g$/i.test(task.relInBrand)) {
      const buf = fs.readFileSync(stageCandidateWebp);
      const origBytes = fs.statSync(task.absPath).size;
      optimized = {
        targetRelPath: oldRelKey.replace(/\.jpe?g$/i, ".webp"),
        buffer: buf,
        origBytes,
        outBytes: buf.byteLength,
        mode: "webp"
      };
    } else if (fs.existsSync(stageCandidateSame)) {
      const buf = fs.readFileSync(stageCandidateSame);
      const origBytes = fs.statSync(task.absPath).size;
      optimized = {
        targetRelPath: oldRelKey,
        buffer: buf,
        origBytes,
        outBytes: buf.byteLength,
        mode: /\.jpe?g$/i.test(task.relInBrand) ? "mozjpeg" : "passthrough"
      };
    } else {
      optimized = await optimizeCatalogFile(task.absPath, oldRelKey);
      if (!opts.dryRun) {
        const outStagePath = path.join(STAGE_DIR, optimized.targetRelPath);
        fs.mkdirSync(path.dirname(outStagePath), { recursive: true });
        fs.writeFileSync(outStagePath, optimized.buffer);
      }
    }

    totalOrigBytes += optimized.origBytes;
    totalOutBytes += optimized.outBytes;
    modeCounts[optimized.mode] = (modeCounts[optimized.mode] || 0) + 1;

    const r2Key = optimized.targetRelPath;
    brandExpectedKeys.get(task.brandId).set(r2Key, optimized.outBytes);
    if (oldRelKey !== r2Key) {
      brandRenames.get(task.brandId).set(`/${oldRelKey}`, `/${r2Key}`);
    }

    if (client) {
      const existing = remoteObjects.get(r2Key);
      if (existing && existing.size === optimized.outBytes) {
        skippedRemoteCount += 1;
      } else {
        await client.uploadObject(r2Key, optimized.buffer, contentTypeForPath(r2Key));
        uploadedCount += 1;
      }
    }

    completed += 1;
    if (completed % 200 === 0 || completed === tasks.length) {
      const elapsedSec = ((Date.now() - tStart) / 1000).toFixed(1);
      const savedPct = totalOrigBytes > 0 ? (((totalOrigBytes - totalOutBytes) / totalOrigBytes) * 100).toFixed(1) : "0.0";
      console.log(
        `[sync-r2] ${completed}/${tasks.length} (${elapsedSec}s) | ${formatMB(totalOrigBytes)} -> ${formatMB(totalOutBytes)} (-${savedPct}%) | uploaded=${uploadedCount} skipped=${skippedRemoteCount}`
      );
    }
  });

  const savedPct = totalOrigBytes > 0 ? (((totalOrigBytes - totalOutBytes) / totalOrigBytes) * 100).toFixed(1) : "0.0";
  console.log(
    `[sync-r2] Optimization summary: ${formatMB(totalOrigBytes)} -> ${formatMB(totalOutBytes)} (-${savedPct}%) | modes=${JSON.stringify(modeCounts)}`
  );

  if (opts.dryRun) {
    console.log("[sync-r2] Dry-run complete. No TS files rewritten, no R2 uploads, no local files deleted.");
    return;
  }

  // Verify every single expected key is present in R2 with exact size
  console.log("[sync-r2] Verifying full R2 inventory after upload...");
  const verifiedRemote = await client.listObjects("catalog/");
  const missingOrMismatch = [];
  for (const [brandId, keyMap] of brandExpectedKeys.entries()) {
    for (const [key, expectedSize] of keyMap.entries()) {
      const obj = verifiedRemote.get(key);
      if (!obj || obj.size !== expectedSize) {
        missingOrMismatch.push({ brandId, key, expectedSize, actualSize: obj?.size ?? -1 });
      }
    }
  }

  if (missingOrMismatch.length > 0) {
    console.error(`[sync-r2] VERIFICATION FAILED: ${missingOrMismatch.length} object(s) missing or size-mismatched!`);
    for (const m of missingOrMismatch.slice(0, 20)) console.error("  ", m);
    process.exit(1);
  }
  console.log(`[sync-r2] R2 verification PASSED: 100% of ${tasks.length} objects verified in bucket (${verifiedRemote.size} total under catalog/).`);

  // Rewrite website TS files (.jpg -> .webp for converted files)
  let tsFilesModified = 0;
  for (const [brandId, renames] of brandRenames.entries()) {
    tsFilesModified += rewriteBrandAssetPaths(ROOT, brandId, renames);
  }
  console.log(`[sync-r2] Rewrote asset paths in ${tsFilesModified} brand TypeScript file(s).`);

  // Spot-check one live public URL on assets.uifino.com
  const sampleKey = brandExpectedKeys.get(brands[0])?.keys().next().value;
  if (sampleKey) {
    const sampleUrl = `${DEFAULT_CDN_BASE}/${sampleKey}`;
    const headRes = await fetch(sampleUrl, { method: "HEAD" });
    console.log(
      `[sync-r2] CDN spot-check ${sampleUrl} -> HTTP ${headRes.status} | CT=${headRes.headers.get("content-type")} | CC=${headRes.headers.get("cache-control")}`
    );
  }

  if (opts.pruneLocal) {
    let prunedBrands = 0;
    for (const brandId of brands) {
      fs.rmSync(path.join(PUBLIC_CATALOG_DIR, brandId), { recursive: true, force: true });
      prunedBrands += 1;
    }
    if (fs.existsSync(STAGE_DIR)) {
      fs.rmSync(STAGE_DIR, { recursive: true, force: true });
    }
    console.log(`[sync-r2] Pruned ${prunedBrands} verified local website dir(s) + cleaned .tmp/r2-stage/.`);
  }
}

main().catch((err) => {
  console.error("[sync-r2] FATAL:", err);
  process.exit(1);
});
