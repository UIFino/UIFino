import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BLOCKS_DIR = path.join(ROOT, "src/registry/blocks");

const PROVIDED_PACKAGES = new Set(["react", "react-dom", "next"]);
const SOURCE_EXT = /\.(tsx|ts)$/;

/** Every folder src/registry/blocks/<category>/<name>/ that has a meta.ts. */
export function listBlocks() {
  if (!fs.existsSync(BLOCKS_DIR)) return [];
  const blocks = [];
  for (const category of fs.readdirSync(BLOCKS_DIR, { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    const categoryDir = path.join(BLOCKS_DIR, category.name);
    for (const entry of fs.readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dir = path.join(categoryDir, entry.name);
      if (!fs.existsSync(path.join(dir, "meta.ts"))) continue;
      const examplesDir = path.join(dir, "examples");
      const examples = fs.existsSync(examplesDir)
        ? fs
            .readdirSync(examplesDir)
            .filter((f) => f.endsWith(".tsx"))
            .map((f) => f.replace(/\.tsx$/, ""))
            .sort((a, b) => (a === "default" ? -1 : b === "default" ? 1 : a.localeCompare(b)))
        : [];
      blocks.push({ name: entry.name, category: category.name, dir, examples });
    }
  }
  return blocks.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (SOURCE_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

/** Files shipped to users: everything in the block folder except meta.ts. */
export function readBlockFiles(block) {
  return walk(block.dir)
    .filter((full) => path.basename(full) !== "meta.ts")
    .sort()
    .map((full) => {
      const rel = path.relative(block.dir, full).split(path.sep).join("/");
      return {
        full,
        rel,
        content: fs.readFileSync(full, "utf8").replace(/\r\n/g, "\n"),
        registryPath: `src/registry/blocks/${block.category}/${block.name}/${rel}`,
        target: `components/blocks/${block.name}/${rel}`
      };
    });
}

const IMPORT_RE = /(?:import|export)\s[^"']*?from\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)|^import\s*["']([^"']+)["']/gm;

export function importsOf(source) {
  const specs = [];
  for (const m of source.matchAll(IMPORT_RE)) specs.push(m[1] ?? m[2] ?? m[3]);
  return specs;
}

export function collectDependencies(sources) {
  const ui = new Set();
  const packages = new Set();
  for (const source of sources) {
    for (const spec of importsOf(source)) {
      const uiMatch = spec.match(/^@\/components\/ui\/([a-z0-9-]+)$/);
      if (uiMatch) ui.add(uiMatch[1]);
      else if (spec.startsWith(".") || spec.startsWith("@/")) continue;
      else {
        const pkg = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
        if (!PROVIDED_PACKAGES.has(pkg)) packages.add(pkg);
      }
    }
  }
  return { ui: [...ui].sort(), packages: [...packages].sort() };
}

export function findBlockByName(name) {
  return listBlocks().find((b) => b.name === name);
}
