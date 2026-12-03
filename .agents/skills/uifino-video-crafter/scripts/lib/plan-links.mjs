// Breakdown techniques point at the reference entry that implements them (`techniques[].uses`).
// Plan rows say which techniques their entry implements (`implements: [{ breakdown, at }]`); the link
// is written into the breakdown only once that entry is published, so the site never links to a draft.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { BREAKDOWNS_DIR, PLAN_FILE, PUBLIC_VIDEOS_DIR, readJson, writeJson } from './paths.mjs';

/**
 * Link every published plan row (or only `ids`) to the techniques it implements. A technique that
 * already points at another entry keeps its link and is reported under `kept`.
 */
export function linkTechniques(ids) {
  const result = { linked: [], kept: [], missing: [] };
  if (!existsSync(PLAN_FILE)) return result;
  const rows = readJson(PLAN_FILE).rows.filter((r) => r.implements && (!ids || ids.includes(r.id)));
  const breakdowns = new Map();
  const changed = new Set();
  for (const row of rows) {
    if (!existsSync(join(PUBLIC_VIDEOS_DIR, row.id, 'meta.json'))) continue;
    for (const { breakdown, at } of row.implements) {
      const file = join(BREAKDOWNS_DIR, breakdown, 'entry.json');
      if (!breakdowns.has(file)) breakdowns.set(file, existsSync(file) ? readJson(file) : null);
      const technique = breakdowns.get(file)?.techniques?.find((t) => t.at === at);
      if (!technique) { result.missing.push(`${breakdown} @${at} (${row.id})`); continue; }
      if (technique.uses === row.id) continue;
      if (technique.uses) { result.kept.push(`${breakdown} @${at} keeps ${technique.uses}, plan says ${row.id}`); continue; }
      technique.uses = row.id;
      changed.add(file);
      result.linked.push(`${breakdown} @${at} → ${row.id}`);
    }
  }
  for (const file of changed) writeJson(file, breakdowns.get(file));
  return result;
}
