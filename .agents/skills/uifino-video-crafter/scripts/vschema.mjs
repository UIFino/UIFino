#!/usr/bin/env node
// vschema <entryDir>: validate entry.json against the schema plus cross-checks.
import { resolveEntryDir, parseArgs, isMain } from './lib/paths.mjs';
import { checkEntry } from './lib/entry.mjs';

export function runSchema(dir) {
  return checkEntry(dir);
}

if (isMain(import.meta.url)) {
  try {
    const { pos } = parseArgs(process.argv.slice(2));
    const dir = resolveEntryDir(pos[0]);
    const { errors, warnings } = runSchema(dir);
    for (const e of errors) console.log(`ERROR  ${e}`);
    for (const w of warnings) console.log(`WARN   ${w}`);
    console.log(errors.length ? `vschema: ${errors.length} error(s), ${warnings.length} warning(s)` : `vschema: OK (${warnings.length} warning(s))`);
    process.exit(errors.length ? 1 : 0);
  } catch (e) {
    console.error(`vschema: ${e.message}`);
    process.exit(2);
  }
}
