#!/usr/bin/env node
// vnew <film|shot|motion> <slug>: scaffold content/videos/<layer>s/<slug>/ with a valid
// draft entry and a minimal HyperFrames project that already passes vgate.
import { existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { LAYERS, layerDir, parseArgs, isMain, writeJson, SCRIPTS_DIR, REPO_ROOT } from './lib/paths.mjs';
import * as T from './lib/templates.mjs';

/**
 * `duration` (seconds) and `palette` ({ bg, ink, ... } from plan.json) come from the plan row when vbrief
 * scaffolds; the layer default and a dark ground otherwise.
 */
export function scaffold(layer, slug, { duration, palette } = {}) {
  if (!LAYERS.includes(layer)) throw new Error(`layer must be one of ${LAYERS.join(', ')}`);
  if (!/^(film|shot|motion)-[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error('slug must be kebab-case');
  if (!slug.startsWith(`${layer}-`)) throw new Error(`slug must start with "${layer}-"`);
  const dir = join(layerDir(layer), slug);
  if (existsSync(dir)) throw new Error(`${dir} already exists`);
  const canvas = { width: 1920, height: 1080, fps: 30, duration: duration > 0 ? duration : T.DEFAULTS[layer].duration };
  const p = join(dir, 'project');
  for (const d of [p, join(p, 'compositions'), join(p, 'assets', 'vendor'), join(p, 'assets', 'fonts')]) mkdirSync(d, { recursive: true });
  writeJson(join(dir, 'entry.json'), T.entryJson({ layer, slug, ...canvas }));
  writeFileSync(join(dir, 'BRIEF.md'), T.briefMd(slug, layer, canvas));
  writeFileSync(join(dir, 'SPEC.md'), T.specMd(slug, layer));
  writeFileSync(join(dir, 'PROMPT.md'), T.promptMd(slug));
  writeFileSync(join(dir, 'NOTICE.md'), T.noticeMd(slug));
  const colors = palette ? { ground: palette.bg, ink: palette.ink } : {};
  writeFileSync(join(p, 'index.html'), T.indexHtml({ ...canvas, ...colors }));
  writeFileSync(join(p, 'compositions', 'intro.html'), T.introHtml({ ...canvas, ...colors }));
  writeFileSync(join(p, 'hyperframes.json'), T.hyperframesJson);
  // pinned gsap@3.14.2 build, the same file every render uses
  copyFileSync(join(SCRIPTS_DIR, 'lib', 'gsap.min.js'), join(p, 'assets', 'vendor', 'gsap.min.js'));
  writeFileSync(join(p, 'assets', 'fonts', '.gitkeep'), '');
  return dir;
}

if (isMain(import.meta.url)) {
  try {
    const { pos } = parseArgs(process.argv.slice(2));
    if (pos.length !== 2) { console.error('usage: vnew.mjs <film|shot|motion> <slug>'); process.exit(2); }
    const dir = scaffold(pos[0], pos[1]);
    console.log(`created ${dir.replace(REPO_ROOT, '').replace(/^[\\/]/, '').replace(/\\/g, '/')}`);
    console.log('next: write SPEC.md, build project/, then run vgate.mjs');
  } catch (e) {
    console.error(`vnew: ${e.message}`);
    process.exit(1);
  }
}
