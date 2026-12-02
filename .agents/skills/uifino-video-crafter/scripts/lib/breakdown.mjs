// Validation and publishing of breakdown entries (拆解): content/videos/breakdowns/<id>/{entry.json, BREAKDOWN.md}.
// A breakdown analyses somebody else's film and only links to it; there is nothing to render.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readJson, writeJson, BREAKDOWN_SCHEMA_FILE, LAYERS, layerDir, entryId, entryLayerFolder } from './paths.mjs';
import { validate } from './schema.mjs';
import { readText } from './text.mjs';

const EPS = 0.01;

export const isBreakdownDir = (dir) => entryLayerFolder(dir) === 'breakdowns';

/** @returns {{errors:string[], warnings:string[], entry:any|null}} */
export function checkBreakdown(dir) {
  const errors = [];
  const warnings = [];
  let entry = null;
  try {
    entry = readJson(join(dir, 'entry.json'));
  } catch (e) {
    return { errors: [`entry.json: cannot parse (${e.message})`], warnings, entry: null };
  }
  for (const m of validate(readJson(BREAKDOWN_SCHEMA_FILE), entry)) errors.push(`schema: ${m}`);

  const id = entryId(dir);
  if (entry.id !== id) errors.push(`id "${entry.id}" must equal the folder name "${id}"`);
  if (!existsSync(join(dir, 'BREAKDOWN.md'))) errors.push('BREAKDOWN.md is missing');
  else if (!/^##\s*照这个结构|^##\s*Write your own/m.test(readText(join(dir, 'BREAKDOWN.md')))) {
    warnings.push('BREAKDOWN.md has no "## 照这个结构写你自己的片" section (the page copy button needs it)');
  }

  const dur = entry.source?.duration;
  if (Array.isArray(entry.beats) && typeof dur === 'number') {
    const seen = new Set();
    let cursor = 0;
    entry.beats.forEach((b, i) => {
      const at = `beats[${i}]${b.id ? ` (${b.id})` : ''}`;
      if (seen.has(b.id)) errors.push(`${at}: duplicate beat id`);
      seen.add(b.id);
      if (typeof b.start !== 'number' || typeof b.duration !== 'number') return;
      if (Math.abs(b.start - cursor) > EPS) errors.push(`${at}: starts at ${b.start}s but the previous beat ends at ${round(cursor)}s (beats must be contiguous)`);
      cursor = b.start + b.duration;
      if (cursor > dur + EPS) errors.push(`${at}: ends at ${round(cursor)}s, past the source duration ${dur}s`);
    });
    if (entry.beats.length && Math.abs(cursor - dur) > 0.5) warnings.push(`beats end at ${round(cursor)}s but the source lasts ${dur}s`);
  }
  if (Array.isArray(entry.techniques) && typeof dur === 'number') {
    entry.techniques.forEach((t, i) => {
      if (typeof t.at === 'number' && t.at > dur + EPS) errors.push(`techniques[${i}]: at ${t.at}s is past the source duration`);
    });
  }

  const known = new Set();
  for (const l of LAYERS) if (existsSync(layerDir(l))) for (const n of readdirSync(layerDir(l))) known.add(n);
  const refs = new Set([...(entry.beats || []).flatMap((b) => b.uses || []), ...(entry.techniques || []).map((t) => t.uses).filter(Boolean)]);
  for (const r of refs) if (!known.has(r)) warnings.push(`uses "${r}" does not exist under content/videos yet`);

  return { errors, warnings, entry };
}

/** Validate, then mark published. No render: the breakdown only links to the source. */
export function publishBreakdown(dir) {
  const { errors, warnings, entry } = checkBreakdown(dir);
  if (errors.length) throw new Error(`breakdown is not valid:\n  ${errors.join('\n  ')}`);
  if (entry.status === 'draft') throw new Error('status is "draft"; set it to "review" first');
  entry.status = 'published';
  writeJson(join(dir, 'entry.json'), entry);
  return { warnings, entry };
}

const round = (n) => Math.round(n * 1000) / 1000;
