// Builds content/videos/index.json (all entries) and src/registry/videos/library.generated.ts
// (published entries only, with SPEC.md / PROMPT.md text and public asset paths) from the entry folders.
import { existsSync, writeFileSync } from 'node:fs';
import { readText } from './text.mjs';
import { join } from 'node:path';
import { listEntryDirs, listBreakdownDirs, readJson, writeJson, INDEX_FILE, LIBRARY_FILE, CARDS_FILE, PUBLIC_VIDEOS_DIR, entryId } from './paths.mjs';

export function buildIndex() {
  const entries = [];
  for (const dir of listEntryDirs()) {
    let e;
    try { e = readJson(join(dir, 'entry.json')); } catch { continue; }
    const rec = {
      id: e.id ?? entryId(dir),
      layer: e.layer,
      status: e.status,
      title: e.title,
      summary: e.summary,
      purposes: e.purposes,
      platforms: e.platforms,
      tags: e.tags,
      canvas: e.canvas,
      uses: e.uses,
    };
    const metaFile = join(PUBLIC_VIDEOS_DIR, rec.id, 'meta.json');
    if (e.status === 'published' && existsSync(metaFile)) {
      rec.poster = `/videos/${rec.id}/poster.jpg`;
      rec.preview = `/videos/${rec.id}/preview.mp4`;
    }
    entries.push(rec);
  }
  for (const dir of listBreakdownDirs()) {
    let e;
    try { e = readJson(join(dir, 'entry.json')); } catch { continue; }
    entries.push({
      id: e.id ?? entryId(dir),
      layer: e.layer,
      status: e.status,
      title: e.title,
      summary: e.summary,
      purposes: e.purposes,
      platforms: e.platforms,
      tags: e.tags,
      source: { brand: e.source?.brand, platform: e.source?.platform, url: e.source?.url, duration: e.source?.duration },
    });
  }
  entries.sort((a, b) => a.id.localeCompare(b.id));
  return { generatedBy: 'vindex.mjs', count: entries.length, entries };
}

const readDoc = (file) => (existsSync(file) ? readText(file).replace(/^﻿/, '') : '');

/** One library record per published entry that has its public files. */
export function buildLibrary() {
  const out = [];
  for (const dir of listEntryDirs()) {
    let e;
    try { e = readJson(join(dir, 'entry.json')); } catch { continue; }
    if (e.status !== 'published') continue;
    const id = e.id ?? entryId(dir);
    const pub = join(PUBLIC_VIDEOS_DIR, id);
    const metaFile = join(pub, 'meta.json');
    if (!existsSync(metaFile)) continue;
    const meta = readJson(metaFile);
    const base = `/videos/${id}`;
    const filesFile = join(pub, 'files.json');
    const { $schema: _schema, ...fields } = e;
    out.push({
      ...fields,
      beats: e.beats.map((b) => {
        const m = (meta.beats ?? []).find((x) => x.id === b.id);
        return { ...b, frame: m ? `${base}/${m.file}` : `${base}/beats/${b.id}.jpg` };
      }),
      spec: readDoc(join(dir, 'SPEC.md')),
      prompt: readDoc(join(dir, 'PROMPT.md')),
      media: {
        video: `${base}/preview.mp4`,
        poster: `${base}/poster.jpg`,
        zip: `${base}/source.zip`,
        source: `${base}/source`,
      },
      files: existsSync(filesFile) ? readJson(filesFile) : [],
      publishedAt: meta.publishedAt ?? '',
    });
  }
  out.sort((a, b) => a.id.localeCompare(b.id));
  return out;
}

/** Published breakdowns with the BREAKDOWN.md text; nothing is rendered or hosted. */
export function buildBreakdownLibrary() {
  const out = [];
  for (const dir of listBreakdownDirs()) {
    let e;
    try { e = readJson(join(dir, 'entry.json')); } catch { continue; }
    if (e.status !== 'published') continue;
    const { $schema: _schema, ...fields } = e;
    out.push({ ...fields, markdown: readDoc(join(dir, 'BREAKDOWN.md')) });
  }
  out.sort((a, b) => a.id.localeCompare(b.id));
  return out;
}

const HEADER =
  '// 自动生成，勿手改。由 .agents/skills/uifino-video-crafter/scripts/vindex.mjs 从 content/videos 生成。\n' +
  '// Generated file, do not edit by hand. Rebuild: node .agents/skills/uifino-video-crafter/scripts/vindex.mjs\n';

/** Slim projection for cards, search and menus: safe to ship to the browser (no SPEC / PROMPT text). */
export function toCard(e) {
  return {
    id: e.id,
    layer: e.layer,
    title: e.title,
    summary: e.summary,
    purposes: e.purposes,
    platforms: e.platforms,
    tags: e.tags,
    duration: e.canvas.duration,
    width: e.canvas.width,
    height: e.canvas.height,
    poster: e.media.poster,
    video: e.media.video,
  };
}

export function toBreakdownCard(b) {
  const [aw, ah] = /^\d+:\d+$/.test(b.source.aspect) ? b.source.aspect.split(':').map(Number) : [16, 9];
  return {
    id: b.id,
    layer: 'breakdown',
    title: b.title,
    summary: b.summary,
    purposes: b.purposes,
    platforms: b.platforms,
    tags: b.tags,
    duration: b.source.duration,
    width: aw,
    height: ah,
    breakdown: {
      brand: b.source.brand,
      platform: b.source.platform,
      structure: b.structure,
      beats: b.beats.map((x) => ({ start: x.start, duration: x.duration })),
    },
  };
}

export function writeLibrary() {
  const lib = buildLibrary();
  const bd = buildBreakdownLibrary();
  writeFileSync(
    LIBRARY_FILE,
    `${HEADER}import type { BreakdownEntry, VideoLibraryEntry } from "./types";\n\nexport const VIDEO_LIBRARY: readonly VideoLibraryEntry[] = ${JSON.stringify(lib, null, 2)};\n\nexport const BREAKDOWN_LIBRARY: readonly BreakdownEntry[] = ${JSON.stringify(bd, null, 2)};\n`,
  );
  writeFileSync(
    CARDS_FILE,
    `${HEADER}import type { VideoCardData } from "./types";\n\nexport const VIDEO_CARDS: readonly VideoCardData[] = ${JSON.stringify([...lib.map(toCard), ...bd.map(toBreakdownCard)], null, 2)};\n`,
  );
  return lib;
}

export function writeIndex() {
  const idx = buildIndex();
  writeJson(INDEX_FILE, idx);
  writeLibrary();
  return idx;
}
