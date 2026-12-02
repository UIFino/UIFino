#!/usr/bin/env node
// vindex: rebuild content/videos/index.json and src/registry/videos/library.generated.ts from all entries.
import { isMain, INDEX_FILE, LIBRARY_FILE } from './lib/paths.mjs';
import { writeIndex } from './lib/index-build.mjs';

if (isMain(import.meta.url)) {
  const idx = writeIndex();
  console.log(`vindex: ${idx.count} entr${idx.count === 1 ? 'y' : 'ies'} -> ${INDEX_FILE}, ${LIBRARY_FILE}, cards.generated.ts`);
}
