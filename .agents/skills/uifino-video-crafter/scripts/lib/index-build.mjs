// Builds content/videos/index.json (all entries) and src/registry/videos/library.generated.ts
// (published entries only, with SPEC.md / PROMPT.md text and public asset paths) from the entry folders.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { listEntryDirs, readJson, writeJson, INDEX_FILE, LIBRARY_FILE, CARDS_FILE, PUBLIC_VIDEOS_DIR, entryId } from './paths.mjs';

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
  entries.sort((a, b) => a.id.localeCompare(b.id));
  return { generatedBy: 'vindex.mjs', count: entries.length, entries };
}

const readText = (file) => (existsSync(file) ? readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n') : '');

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
      spec: readText(join(dir, 'SPEC.md')),
      prompt: readText(join(dir, 'PROMPT.md')),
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

export function writeLibrary() {
  const lib = buildLibrary();
  writeFileSync(
    LIBRARY_FILE,
    `${HEADER}import type { VideoLibraryEntry } from "./types";\n\nexport const VIDEO_LIBRARY: readonly VideoLibraryEntry[] = ${JSON.stringify(lib, null, 2)};\n`,
  );
  writeFileSync(
    CARDS_FILE,
    `${HEADER}import type { VideoCardData } from "./types";\n\nexport const VIDEO_CARDS: readonly VideoCardData[] = ${JSON.stringify(lib.map(toCard), null, 2)};\n`,
  );
  return lib;
}

export function writeIndex() {
  const idx = buildIndex();
  writeJson(INDEX_FILE, idx);
  writeLibrary();
  return idx;
}
