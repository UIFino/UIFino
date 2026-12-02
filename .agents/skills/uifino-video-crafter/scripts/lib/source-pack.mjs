// Source delivery for a published entry: public/videos/<id>/source/ (text files for the page's
// code viewer), files.json (manifest) and source.zip (the whole project, Apache-2.0 LICENSE inside).
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { SCRIPTS_DIR, writeJson } from './paths.mjs';
import { buildZip } from './zip.mjs';

const SKIP_DIRS = new Set(['node_modules', '.hyperframes', 'renders', '.git', '.gate']);
const TEXT_EXTS = ['.html', '.css', '.json', '.md', '.js', '.mjs', '.ts', '.svg', '.txt'];
const ROOT_DOCS = ['SPEC.md', 'PROMPT.md', 'NOTICE.md'];

function walk(dir, base = dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, base));
    else out.push(relative(base, p).split(sep).join('/'));
  }
  return out;
}

/** Third-party bundles (gsap.min.js, anything under assets/vendor) are not shown as source. */
const isThirdParty = (rel) => /(^|\/)vendor\//.test(rel) || /\.min\.(js|css)$/.test(rel);
const isText = (rel) => TEXT_EXTS.some((e) => rel.toLowerCase().endsWith(e));
/** Text is delivered with LF line endings whatever the working copy uses; binaries pass through. */
const readOut = (file, rel) => {
  const data = readFileSync(file);
  return isText(rel) ? Buffer.from(data.toString('utf8').replaceAll('\r\n', '\n')) : data;
};

/** Paths are relative to the entry folder: project/..., SPEC.md, PROMPT.md, NOTICE.md. */
export function listSourceFiles(entryDir) {
  const files = [];
  for (const d of ROOT_DOCS) if (existsSync(join(entryDir, d))) files.push(d);
  for (const rel of walk(join(entryDir, 'project'))) {
    const p = `project/${rel}`;
    if (isText(p) && !isThirdParty(p)) files.push(p);
  }
  return files;
}

export function packSource(entryDir, id, outDir) {
  const srcDir = join(outDir, 'source');
  const manifest = [];
  for (const rel of listSourceFiles(entryDir)) {
    const data = readOut(join(entryDir, rel), rel);
    const dest = join(srcDir, rel);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, data);
    manifest.push({ path: rel, size: data.length });
  }
  writeJson(join(outDir, 'files.json'), manifest);

  const zipFiles = [];
  for (const d of ROOT_DOCS) {
    if (existsSync(join(entryDir, d))) zipFiles.push({ name: `${id}/${d}`, data: readOut(join(entryDir, d), d) });
  }
  for (const rel of walk(join(entryDir, 'project'))) {
    zipFiles.push({ name: `${id}/project/${rel}`, data: readOut(join(entryDir, 'project', rel), rel) });
  }
  const license = readFileSync(join(SCRIPTS_DIR, 'lib', 'apache-2.0.txt'), 'utf8').replace(/\r\n/g, '\n');
  zipFiles.push({ name: `${id}/LICENSE`, data: Buffer.from(`${license}\n\nCopyright 2026 UIFino\n`) });
  writeFileSync(join(outDir, 'source.zip'), buildZip(zipFiles));
  return { files: manifest.length, zipBytes: statSync(join(outDir, 'source.zip')).size };
}
