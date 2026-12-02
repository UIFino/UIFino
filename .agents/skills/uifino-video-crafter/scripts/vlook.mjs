#!/usr/bin/env node
// vlook <entryDir> [--json]: static anti-AI-look lint over the entry's HyperFrames project.
// Rules follow docs/调研/视频画面去AI味.md section 4; runtime-only checks (contrast,
// dwell time) are left to `hyperframes check`.
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { resolveEntryDir, parseArgs, isMain } from './lib/paths.mjs';
import { readRoot } from './lib/project.mjs';
import { lintLook } from './lib/look/index.mjs';

export function runLook(entryDir) {
  const projectDir = join(entryDir, 'project');
  if (!existsSync(projectDir)) return { findings: [{ file: '', line: 0, rule: 'F0', severity: 'fail', detail: 'project/ folder is missing', lines: [0] }], waivers: [], files: [] };
  const root = readRoot(projectDir);
  const canvas = root.error ? null : { width: root.width, height: root.height };
  return lintLook(projectDir, canvas);
}

export function formatFindings(res) {
  const lines = [];
  for (const f of res.findings) {
    const loc = f.lines.length > 1 ? `${f.file}:${f.lines[0]} (+${f.lines.length - 1} more: ${f.lines.slice(1, 6).join(', ')}${f.lines.length > 6 ? ', ...' : ''})` : `${f.file}:${f.line}`;
    lines.push(`${f.severity === 'fail' ? 'FAIL' : 'WARN'} ${f.rule.padEnd(4)} ${loc}  ${f.detail}`);
  }
  if (res.waivers.length) {
    lines.push('', 'Waivers (data-lint-ignore):');
    for (const w of res.waivers) lines.push(`  ${w.rule} ${w.file}:${w.line}  reason: ${w.reason}`);
  }
  return lines;
}

if (isMain(import.meta.url)) {
  try {
    const { pos, flags } = parseArgs(process.argv.slice(2));
    const dir = resolveEntryDir(pos[0]);
    const res = runLook(dir);
    const fails = res.findings.filter((f) => f.severity === 'fail').length;
    const warns = res.findings.length - fails;
    if (flags.has('json')) console.log(JSON.stringify({ ...res, summary: { fails, warns } }, null, 2));
    else {
      for (const l of formatFindings(res)) console.log(l);
      console.log(`vlook: ${fails} fail, ${warns} warn (${res.files.length} html file(s) scanned)`);
    }
    process.exit(fails ? 1 : 0);
  } catch (e) {
    console.error(`vlook: ${e.stack || e.message}`);
    process.exit(2);
  }
}
