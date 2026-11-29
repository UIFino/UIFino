#!/usr/bin/env node
/**
 * UIFino Lightweight CLI
 * Usage:
 *   node scripts/uifino-cli.mjs init [--brand linear] [--url http://localhost:3000]
 *   node scripts/uifino-cli.mjs create <template-id> [target-dir] [--url http://localhost:3000]
 *   node scripts/uifino-cli.mjs add <style/hairline-grid | design/linear | tpl/obsidian-saas-kit | section/hero-telemetry-counter>
 */
import fs from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const command = args[0] || "help";

function getFlag(name, fallback) {
  const idx = args.indexOf(name);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return fallback;
}

function getPositionalArgs() {
  const result = [];
  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--url" || args[i] === "--brand") {
      i += 1;
      continue;
    }
    if (args[i].startsWith("--")) continue;
    result.push(args[i]);
  }
  return result;
}

const baseUrl = getFlag("--url", process.env.UIFINO_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);

async function fetchRegistryItem(slug) {
  const res = await fetch(`${baseUrl}/r/${encodeURIComponent(slug)}.json`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${baseUrl}/r/${slug}.json (${res.status})`);
  }
  return res.json();
}

async function writeRegistryFiles(item, rootDir = process.cwd()) {
  const written = [];
  for (const file of item.files || []) {
    const rawRel = (file.target || file.path || "").replace(/\\/g, "/");
    const safeSegments = rawRel
      .split("/")
      .filter((s) => s.length > 0 && s !== "." && s !== "..");
    if (safeSegments.length === 0) continue;

    const targetPath = path.resolve(rootDir, ...safeSegments);
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, file.content || "", "utf8");
    written.push(path.relative(rootDir, targetPath));
  }
  return written;
}

async function writeMcpConfig(rootDir) {
  const mcpConfigPath = path.resolve(rootDir, ".mcp.json");
  const mcpPayload = {
    mcpServers: {
      uifino: {
        url: `${baseUrl}/api/mcp`
      }
    }
  };
  await fs.writeFile(mcpConfigPath, JSON.stringify(mcpPayload, null, 2) + "\n", "utf8");
  return ".mcp.json";
}

async function main() {
  const positional = getPositionalArgs();

  if (command === "init") {
    const brand = getFlag("--brand", "linear");
    const item = await fetchRegistryItem(`design-${brand}`);
    const written = await writeRegistryFiles(item);
    written.push(await writeMcpConfig(process.cwd()));

    console.log(`[uifino] Initialized "${brand}" DESIGN.md + .mcp.json:`);
    for (const w of written) console.log(`  + ${w}`);
    return;
  }

  if (command === "create" && positional[0]) {
    const rawId = positional[0].replace(/^(tpl\/|tpl-)/, "");
    const targetDirArg = positional[1] || rawId;
    const outputRoot = path.resolve(process.cwd(), targetDirArg);

    const item = await fetchRegistryItem(`tpl-${rawId}`);
    await fs.mkdir(outputRoot, { recursive: true });
    const written = await writeRegistryFiles(item, outputRoot);
    written.push(await writeMcpConfig(outputRoot));

    console.log(`[uifino] Created multi-file project "${rawId}" in ${targetDirArg}/ (${written.length} files):`);
    for (const w of written) console.log(`  + ${w}`);
    console.log(`\nNext steps:\n  cd ${targetDirArg}\n  npm install\n  npm run dev`);
    return;
  }

  if (command === "add" && positional[0]) {
    const rawTarget = positional[0].replace(/^(style|design|section|block|motion|tpl)\//, (m, prefix) => {
      if (prefix === "style") return "style-";
      if (prefix === "design") return "design-";
      if (prefix === "tpl") return "tpl-";
      return "";
    });
    const item = await fetchRegistryItem(rawTarget);
    const written = await writeRegistryFiles(item);
    console.log(`[uifino] Installed "${item.name}":`);
    for (const w of written) console.log(`  + ${w}`);
    return;
  }

  console.log(`UIFino CLI (Registry & Multi-File Project Scaffolder)
Commands:
  init [--brand linear] [--url http://localhost:3000]         Write DESIGN.md + .mcp.json
  create <template-id> [target-dir] [--url ...]               Scaffold complete multi-file template project
  add <style/slug | design/id | tpl/id | component-id>        Install registry item files`);
}

main().catch((err) => {
  console.error("[uifino] Error:", err.message);
  process.exit(1);
});
