// Entry-level validation shared by vschema (and re-used by vgate / vpublish).
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readJson, SCHEMA_FILE, VIDEOS_DIR, LAYERS, layerDir, entryId, entryLayerFolder } from './paths.mjs';
import { validate } from './schema.mjs';
import { readRoot } from './project.mjs';
import { checkBreakdown, isBreakdownDir } from './breakdown.mjs';

const EPS = 0.001;

/** @returns {{errors:string[], warnings:string[], entry:any|null}} */
export function checkEntry(dir) {
  if (isBreakdownDir(dir)) return checkBreakdown(dir);
  const errors = [];
  const warnings = [];
  let entry = null;
  try {
    entry = readJson(join(dir, 'entry.json'));
  } catch (e) {
    return { errors: [`entry.json: cannot parse (${e.message})`], warnings, entry: null };
  }
  const schema = readJson(SCHEMA_FILE);
  for (const m of validate(schema, entry)) errors.push(`schema: ${m}`);

  const id = entryId(dir);
  const folder = entryLayerFolder(dir);
  if (entry.id !== id) errors.push(`id "${entry.id}" must equal the folder name "${id}"`);
  const expectFolder = `${entry.layer}s`;
  if (entry.layer && folder !== expectFolder) errors.push(`layer "${entry.layer}" must live under content/videos/${expectFolder}/ (found ${folder}/)`);
  if (entry.layer && id && !id.startsWith(`${entry.layer}-`)) errors.push(`folder name "${id}" must start with "${entry.layer}-"`);

  // the scaffold's placeholders must be gone once a writer hands the entry over
  if (entry.status && entry.status !== 'draft') {
    const left = (JSON.stringify(entry).match(/待填写|To be written/g) || []).length;
    if (left) errors.push(`${left} scaffold placeholder(s) ("待填写" / "To be written") are still in entry.json`);
  }

  // canvas vs project root
  const root = readRoot(join(dir, 'project'));
  if (root.error) errors.push(`project: ${root.error}`);
  else if (entry.canvas) {
    const c = entry.canvas;
    const diff = (name, a, b) => { if (a !== b) errors.push(`canvas.${name}=${a} but project root has ${name}=${b}`); };
    diff('width', c.width, root.width);
    diff('height', c.height, root.height);
    diff('fps', c.fps, root.fps);
    if (typeof c.duration === 'number' && Math.abs(c.duration - root.duration) > EPS) errors.push(`canvas.duration=${c.duration} but project root has data-duration=${root.duration}`);
    if (!root.hasFps) warnings.push('project root has no data-fps (CLI falls back to 30); write it explicitly');
  }

  // beats
  const dur = entry.canvas?.duration;
  if (Array.isArray(entry.beats) && typeof dur === 'number') {
    let prev = -Infinity;
    const seen = new Set();
    entry.beats.forEach((b, i) => {
      const at = `beats[${i}]${b.id ? ` (${b.id})` : ''}`;
      if (seen.has(b.id)) errors.push(`${at}: duplicate beat id`);
      seen.add(b.id);
      if (typeof b.start !== 'number' || typeof b.duration !== 'number') return;
      if (b.start < prev - EPS) errors.push(`${at}: start ${b.start} is earlier than the previous beat (${prev}); beats must be sorted`);
      prev = b.start;
      if (b.start + b.duration > dur + EPS) errors.push(`${at}: ends at ${round(b.start + b.duration)}s, past the ${dur}s duration`);
    });
  }
  if (typeof entry.poster === 'number' && typeof dur === 'number' && (entry.poster < 0 || entry.poster > dur)) {
    errors.push(`poster ${entry.poster}s is outside 0..${dur}s`);
  }

  // uses (warning only: referenced entries may not exist yet)
  const known = new Set();
  for (const l of LAYERS) if (existsSync(layerDir(l))) for (const n of readdirSync(layerDir(l))) known.add(n);
  const refs = new Set([...(entry.uses || []), ...(entry.beats || []).flatMap((b) => b.uses || [])]);
  for (const r of refs) if (!known.has(r)) warnings.push(`uses "${r}" does not exist under content/videos yet`);

  return { errors, warnings, entry };
}

const round = (n) => Math.round(n * 1000) / 1000;
