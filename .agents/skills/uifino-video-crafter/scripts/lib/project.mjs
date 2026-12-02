// Reading a HyperFrames project folder: root canvas attributes and source files.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parseHtml, elements } from './html.mjs';

const SKIP_DIRS = new Set(['node_modules', '.hyperframes', 'renders', '.git', 'vendor']);

export function walkFiles(dir, exts, base = dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walkFiles(p, exts, base));
    else if (exts.some((e) => name.toLowerCase().endsWith(e))) out.push(relative(base, p).split(sep).join('/'));
  }
  return out.sort();
}

/** Read project/index.html and return the root composition attributes. */
export function readRoot(projectDir) {
  const file = join(projectDir, 'index.html');
  if (!existsSync(file)) return { error: 'project/index.html is missing' };
  const tree = parseHtml(readFileSync(file, 'utf8'));
  const root = elements(tree).find((e) => 'data-composition-id' in e.attrs && 'data-width' in e.attrs && !('data-composition-src' in e.attrs));
  if (!root) return { error: 'project/index.html has no root element with data-composition-id and data-width' };
  const a = root.attrs;
  const num = (k) => (a[k] === undefined || a[k] === '' ? undefined : Number(a[k]));
  return {
    id: a['data-composition-id'],
    width: num('data-width'),
    height: num('data-height'),
    duration: num('data-duration'),
    fps: num('data-fps') ?? 30, // CLI default when data-fps is absent
    hasFps: a['data-fps'] !== undefined,
    start: a['data-start'],
    attrs: a,
  };
}
