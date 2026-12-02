// Runs inside the video toolchain (copied there by vgate / vpublish, local or on the mac). Usage: node subset-fonts.mjs <projectDir>
// Builds subset woff2 files of the curated variable fonts (toolchain/fonts/<slug>/font.ttf + OFL.txt), containing only the characters
// the project can show, and keeps the weight axis. Skips work when the character set is unchanged.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const TC = dirname(fileURLToPath(import.meta.url));
const FONT_DIR = join(TC, 'fonts');
const PUNCT = '，。、；：？！“”‘’（）《》【】—…·「」『』〈〉～－％＋×÷°·•';
const project = process.argv[2];

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    if (['node_modules', '.hyperframes', 'renders', 'vendor', 'fonts'].includes(n)) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (n.endsWith('.html')) out.push(p);
  }
  return out;
}
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') { const cp = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(cp) ? String.fromCodePoint(cp) : m; }
  return ({ nbsp: '\u00a0', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", mdash: '—', ndash: '–', hellip: '…' })[e.toLowerCase()] ?? m;
});

const files = walk(project);
const sources = files.map((f) => readFileSync(f, 'utf8'));
const slugs = new Set();
for (const src of sources) for (const m of src.matchAll(/assets\/fonts\/([a-z0-9-]+)\.woff2/g)) slugs.add(m[1]);
const available = readdirSync(FONT_DIR).filter((n) => existsSync(join(FONT_DIR, n, 'font.ttf')));
const unknown = [...slugs].filter((x) => !available.includes(x));
if (unknown.length) { console.error('unknown local font(s): ' + unknown.join(', ') + '. Available: ' + available.join(', ')); process.exit(2); }
const wanted = [...slugs].sort().map((x) => ({ woff2: x + '.woff2', slug: x }));
if (!wanted.length) { console.log(JSON.stringify({ skipped: 'no local font references' })); process.exit(0); }

let text = '';
for (let c = 0x20; c <= 0x7e; c++) text += String.fromCharCode(c);
text += PUNCT;
for (const src of sources) {
  // visible text and string literals in scripts (text built by JS)
  text += decode(src.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, (m) => (m.match(/(["'`])((?:\.|(?!\1)[^\\n])*)\1/g) || []).join(' ')).replace(/<[^>]*>/g, ' '));
  // attribute values that carry copy: variable defaults and bound text
  for (const m of src.matchAll(/data-composition-variables\s*=\s*(["'])([\s\S]*?)\1/g)) {
    try { for (const v of JSON.parse(decode(m[2]))) if (typeof v.default === 'string') text += v.default; } catch { text += decode(m[2]); }
  }
  for (const m of src.matchAll(/data-(?:var-text|variable-values)\s*=\s*(["'])([\s\S]*?)\1/g)) text += decode(m[2]);
}
const chars = [...new Set([...text])].filter((c) => c.trim() !== '' || c === ' ').sort().join('');

const outDir = join(project, 'assets', 'fonts');
mkdirSync(outDir, { recursive: true });
const hashFile = join(outDir, '.subset-hash');
const hash = createHash('sha256').update('v2|' + wanted.map((f) => f.woff2).join(',') + '|' + chars).digest('hex').slice(0, 16);
if (existsSync(hashFile) && readFileSync(hashFile, 'utf8').trim() === hash && wanted.every((f) => existsSync(join(outDir, f.woff2))) && existsSync(join(outDir, 'OFL.txt'))) {
  console.log(JSON.stringify({ skipped: 'character set unchanged', chars: [...chars].length, hash }));
  process.exit(0);
}
const sizes = {};
for (const f of wanted) {
  const buf = await subsetFont(readFileSync(join(FONT_DIR, f.slug, 'font.ttf')), chars, { targetFormat: 'woff2' });
  writeFileSync(join(outDir, f.woff2), buf);
  sizes[f.woff2] = buf.length;
}
const licenses = wanted.map((f) => '=== ' + f.slug + ' (SIL Open Font License 1.1) ===\n\n' + readFileSync(join(FONT_DIR, f.slug, 'OFL.txt'), 'utf8'));
writeFileSync(join(outDir, 'OFL.txt'), licenses.join('\n\n'));
writeFileSync(hashFile, hash + '\n');
console.log(JSON.stringify({ generated: sizes, chars: [...chars].length, hash }));
