#!/usr/bin/env node
// vlink: point breakdown techniques at the published entries that implement them, for every plan row
// (vpublish already does this for the entry it publishes), then rebuild the index.
import { isMain } from './lib/paths.mjs';
import { linkTechniques } from './lib/plan-links.mjs';
import { writeIndex } from './lib/index-build.mjs';

if (isMain(import.meta.url)) {
  const r = linkTechniques();
  for (const l of r.linked) console.log(`linked  ${l}`);
  for (const k of r.kept) console.log(`KEPT    ${k}`);
  for (const m of r.missing) console.log(`MISSING ${m}`);
  if (r.linked.length) console.log(`index lists ${writeIndex().count} entries`);
  console.log(`${r.linked.length} new link(s)`);
  process.exit(r.missing.length ? 1 : 0);
}
