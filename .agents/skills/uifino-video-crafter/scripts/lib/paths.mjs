// Shared path and small file helpers. Repo root is found from this file's location,
// so the scripts work from any cwd.
import { existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const SCRIPTS_DIR = resolve(here, '..');
export const REPO_ROOT = resolve(SCRIPTS_DIR, '..', '..', '..', '..');
export const VIDEOS_DIR = join(REPO_ROOT, 'content', 'videos');
export const SCHEMA_FILE = join(VIDEOS_DIR, 'entry.schema.json');
export const INDEX_FILE = join(VIDEOS_DIR, 'index.json');
export const LIBRARY_FILE = join(REPO_ROOT, 'src', 'registry', 'videos', 'library.generated.ts');
export const CARDS_FILE = join(REPO_ROOT, 'src', 'registry', 'videos', 'cards.generated.ts');
export const PUBLIC_VIDEOS_DIR = join(REPO_ROOT, 'public', 'videos');
export const BREAKDOWNS_DIR = join(VIDEOS_DIR, 'breakdowns');
export const BREAKDOWN_SCHEMA_FILE = join(VIDEOS_DIR, 'breakdown.schema.json');
export const PLAN_FILE = join(VIDEOS_DIR, '_plan', 'plan.json');
export const LAYERS = ['film', 'shot', 'motion'];
export const layerDir = (layer) => join(VIDEOS_DIR, `${layer}s`);

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}
export function writeJson(file, data) {
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

/** Resolve an entry directory argument (absolute, or relative to cwd or the repo root). */
export function resolveEntryDir(arg) {
  if (!arg) throw new Error('missing <entryDir> argument');
  for (const base of [process.cwd(), REPO_ROOT]) {
    const p = resolve(base, arg);
    if (existsSync(join(p, 'entry.json'))) return p;
  }
  throw new Error(`entry.json not found under "${arg}"`);
}

export const entryId = (dir) => basename(dir);
export const entryLayerFolder = (dir) => basename(dirname(dir));

/** All entry directories under content/videos/{films,shots,motions}. */
export function listEntryDirs() {
  const out = [];
  for (const layer of LAYERS) {
    const base = layerDir(layer);
    if (!existsSync(base)) continue;
    for (const name of readdirSync(base).sort()) {
      const p = join(base, name);
      if (statSync(p).isDirectory() && existsSync(join(p, 'entry.json'))) out.push(p);
    }
  }
  return out;
}

/** All breakdown directories under content/videos/breakdowns (entry.json + BREAKDOWN.md, no project). */
export function listBreakdownDirs() {
  if (!existsSync(BREAKDOWNS_DIR)) return [];
  return readdirSync(BREAKDOWNS_DIR)
    .sort()
    .map((n) => join(BREAKDOWNS_DIR, n))
    .filter((p) => statSync(p).isDirectory() && existsSync(join(p, 'entry.json')));
}

/** Tiny argv parser: positional args plus --flag booleans. */
export function parseArgs(argv) {
  const pos = [];
  const flags = new Set();
  for (const a of argv) (a.startsWith('--') ? flags.add(a.slice(2)) : pos.push(a));
  return { pos, flags };
}

/** True when the module is the process entry point (so scripts can also be imported). */
export function isMain(metaUrl) {
  return !!process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(metaUrl));
}
