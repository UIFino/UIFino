// Builds content/videos/index.json from every entry.json (and public/videos/<id>/meta.json when published).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { listEntryDirs, readJson, writeJson, INDEX_FILE, PUBLIC_VIDEOS_DIR, entryId } from './paths.mjs';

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

export function writeIndex() {
  const idx = buildIndex();
  writeJson(INDEX_FILE, idx);
  return idx;
}
