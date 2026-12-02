#!/usr/bin/env node
// vgate <entryDir> [--no-render] [--at=1.0,1.15]: schema + look in this process, then fonts / impeccable /
// lint / check / snapshot / draft render in the toolchain (lib/runner: this machine by default, one heavy
// job at a time). Results land in <entryDir>/.gate/.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { resolveEntryDir, parseArgs, isMain, entryId, writeJson } from './lib/paths.mjs';
import { checkEntry } from './lib/entry.mjs';
import { runLook } from './vlook.mjs';
import { runner, envHeader } from './lib/runner/index.mjs';
import { fontStepScript } from './lib/fonts.mjs';
import { impeccableStep, impeccableFindings } from './lib/impeccable.mjs';
import { collectHfFindings, stage, buildMarkdown } from './lib/gate-report.mjs';

const now = () => Date.now() / 1000;

function stepScript(id, render, at) {
  const W = `${runner.root}/work/${id}`;
  // --at t1,t2,...: extra stills at exact seconds, for checking seams and motion peaks
  // that the evenly spaced review sheet can miss.
  const atStep = at
    ? `mkdir -p ../out/sheets/at && hyperframes snapshot --at ${at} > ../out/raw/snapshot-at.txt 2>&1
da=$(ls -t .hyperframes/artifacts/snapshots 2>/dev/null | head -1)
if [ -n "$da" ]; then cp .hyperframes/artifacts/snapshots/$da/*.png ../out/sheets/at/ 2>/dev/null; fi
`
    : '';
  return `${envHeader()}
cd ${W}/project || exit 90
rm -rf .hyperframes ../out && mkdir -p ../out/raw
${fontStepScript('../out/raw/fontstep.json')}st() { # st <name> <cmd...>: run one stage, record seconds and exit code
  n=$1; shift; s=$(date +%s)
  "$@" > ../out/raw/$n.json 2> ../out/raw/$n.err < /dev/null; c=$?
  echo "$c $(( $(date +%s) - s ))" > ../out/raw/$n.stat
}
${impeccableStep}st lint hyperframes lint --json
st check hyperframes check --json
s=$(date +%s)
hyperframes snapshot --review > ../out/raw/snapshot.txt 2>&1; echo "$? $(( $(date +%s) - s ))" > ../out/raw/snapshot.stat
d=$(ls -t .hyperframes/artifacts/snapshots 2>/dev/null | head -1)
if [ -n "$d" ]; then mkdir -p ../out/sheets && cp .hyperframes/artifacts/snapshots/$d/*.jpg .hyperframes/artifacts/snapshots/$d/*.png ../out/sheets/ 2>/dev/null; fi
${atStep}${render ? `s=$(date +%s)
hyperframes render --quality draft --output ../out/draft.mp4 > ../out/raw/render.txt 2>&1; echo "$? $(( $(date +%s) - s ))" > ../out/raw/render.stat` : 'echo skipped > ../out/raw/render.stat'}
echo done
`;
}

const readStat = (dir, name) => {
  try { const [c, s] = readFileSync(join(dir, `${name}.stat`), 'utf8').trim().split(/\s+/); return { code: Number(c), seconds: Number(s) || 0, skipped: c === 'skipped' }; } catch { return { code: -1, seconds: 0 }; }
};
const readJsonSafe = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const tail = (f, n = 12) => { try { return readFileSync(f, 'utf8').trim().split('\n').slice(-n).join('\n'); } catch { return ''; } };

export async function gate(dir, { render = true, at = "" } = {}) {
  const t0 = now();
  const id = entryId(dir);
  const gateDir = join(dir, '.gate');
  const raw = join(gateDir, 'raw');
  rmSync(gateDir, { recursive: true, force: true, maxRetries: 8, retryDelay: 500 });
  mkdirSync(gateDir, { recursive: true });
  const stages = [];

  // ---- local stages ----
  let t = now();
  const sc = checkEntry(dir);
  stages.push(stage('schema', { findings: [...sc.errors.map((m) => ({ code: 'schema', severity: 'error', message: m })), ...sc.warnings.map((m) => ({ code: 'schema', severity: 'warning', message: m }))], seconds: now() - t }));
  t = now();
  const look = runLook(dir);
  stages.push(stage('look', {
    findings: look.findings.map((f) => ({ code: f.rule, severity: f.severity === 'fail' ? 'error' : 'warning', message: f.detail, where: `${f.file}:${f.lines.join(',')}` })),
    seconds: now() - t,
    notes: look.waivers.map((w) => `waiver ${w.rule} at ${w.file}:${w.line}: ${w.reason}`),
  }));

  // ---- toolchain stages ----
  try {
    const W = `work/${id}`;
    t = now();
    await runner.push(dir, W, ['.gate', 'node_modules', '.hyperframes', 'renders']);
    const r = await runner.run(stepScript(id, render, at), `gate ${id}`);
    if (r.code !== 0 || !/done/.test(r.out)) throw new Error(`${runner.name} step script failed (${r.code}): ${r.err.trim() || r.out.trim()}`);
    await runner.pull(`${W}/out`, gateDir);
    const xfer = now() - t;

    const fontStep = readJsonSafe(join(raw, 'fontstep.json'));
    if (fontStep?.hash) await runner.pull(`${W}/project/assets/fonts`, join(dir, 'project', 'assets', 'fonts'));
    stages.push(stage('fonts', { seconds: 0, skipped: !fontStep?.hash, notes: [fontStep?.generated ? `subset fonts written to project/assets/fonts: ${Object.entries(fontStep.generated).map(([k, v]) => `${k} ${(v / 1024).toFixed(0)} KB`).join(', ')} (${fontStep.chars} characters)` : fontStep?.skipped ?? 'no font step output'] }));
    const is = readStat(raw, 'impeccable');
    const imp = readJsonSafe(join(raw, 'impeccable.json'));
    const impMissing = existsSync(join(raw, 'impeccable.stat')) && readFileSync(join(raw, 'impeccable.stat'), 'utf8').startsWith('missing');
    stages.push(stage('impeccable', {
      skipped: impMissing,
      findings: imp ? impeccableFindings(imp) : [],
      extraErrors: impMissing || imp ? [] : [`impeccable detector produced no JSON (exit ${is.code}): ${tail(join(raw, 'impeccable.err'))}`],
      seconds: is.seconds,
      notes: impMissing ? [`detector not installed in the ${runner.name} toolchain (toolchain/impeccable); stage skipped`] : [],
    }));
    const lint = readJsonSafe(join(raw, 'lint.json'));
    const ls = readStat(raw, 'lint');
    stages.push(stage('hf-lint', {
      findings: lint ? collectHfFindings(lint, ['.']) : [],
      extraErrors: lint ? [] : [`hyperframes lint produced no JSON: ${tail(join(raw, 'lint.err'))}`],
      seconds: ls.seconds,
    }));
    const check = readJsonSafe(join(raw, 'check.json'));
    const cs = readStat(raw, 'check');
    stages.push(stage('hf-check', {
      findings: check ? collectHfFindings(check, ['runtime', 'layout', 'motion', 'contrast', 'craft', 'audio']) : [],
      extraErrors: check ? [] : [`hyperframes check produced no JSON: ${tail(join(raw, 'check.err'))}`],
      seconds: cs.seconds,
      notes: check ? [`the lint section of check is reported under hf-lint`] : [],
    }));
    const ss = readStat(raw, 'snapshot');
    const sheets = existsSync(join(gateDir, 'sheets')) ? readdirSync(join(gateDir, 'sheets')) : [];
    stages.push(stage('snapshot', {
      extraErrors: ss.code !== 0 ? [`hyperframes snapshot exited ${ss.code}: ${tail(join(raw, 'snapshot.txt'))}`] : sheets.length ? [] : ['snapshot produced no images'],
      seconds: ss.seconds,
      notes: [`${sheets.length} image(s) in .gate/sheets/ (review-beats.jpg and review-phone.jpg are the contact sheets)`],
    }));
    const rs = readStat(raw, 'render');
    if (!render) stages.push(stage('render', { skipped: true }));
    else {
      const draft = join(gateDir, 'draft.mp4');
      const ok = rs.code === 0 && existsSync(draft);
      stages.push(stage('render', {
        extraErrors: ok ? [] : [`draft render failed (exit ${rs.code}): ${tail(join(raw, 'render.txt'))}`],
        seconds: rs.seconds,
        notes: ok ? [`draft.mp4 ${(statSync(draft).size / 1024).toFixed(0)} KB`] : [],
      }));
    }
    stages.find((s) => s.name === 'hf-lint').notes.push(`${runner.name} toolchain round trip ${Math.round(xfer)}s in total, including any wait for the heavy-job lock`);
  } catch (e) {
    stages.push(stage(runner.name, { extraErrors: [e.message] }));
  }

  const total = Math.round((now() - t0) * 10) / 10;
  const report = {
    id,
    ok: stages.every((s) => s.status !== 'fail'),
    finishedAt: new Date().toISOString(),
    totalSeconds: total,
    stages,
    artifacts: ['.gate/report.md', '.gate/report.json', existsSync(join(gateDir, 'sheets')) ? '.gate/sheets/' : null, existsSync(join(gateDir, 'draft.mp4')) ? '.gate/draft.mp4' : null].filter(Boolean),
  };
  writeJson(join(gateDir, 'report.json'), report);
  writeFileSync(join(gateDir, 'report.md'), buildMarkdown(report));
  return report;
}

if (isMain(import.meta.url)) {
  try {
    const { pos, flags } = parseArgs(process.argv.slice(2));
    const dir = resolveEntryDir(pos[0]);
    // --at=1.0,1.15,1.3 also snapshots those exact seconds into .gate/sheets/at/
    const atFlag = [...flags].find((x) => x.startsWith('at='));
    const at = atFlag ? atFlag.slice(3).replace(/[^0-9.,]/g, '') : '';
    const report = await gate(dir, { render: !flags.has('no-render'), at });
    for (const s of report.stages) {
      console.log(`${s.status.toUpperCase().padEnd(7)} ${s.name.padEnd(9)} ${String(s.errors.length).padStart(3)} error(s) ${String(s.warnings.length).padStart(3)} warning(s)  ${s.seconds}s`);
      for (const e of s.errors) console.log(`        ERROR [${e.code}] ${e.message}${e.where ? ` (${e.where})` : ''}`);
    }
    console.log(`\ngate ${report.ok ? 'PASSED' : 'FAILED'} in ${report.totalSeconds}s. Report: ${join(dir, '.gate', 'report.md')}`);
    process.exit(report.ok ? 0 : 1);
  } catch (e) {
    console.error(`vgate: ${e.stack || e.message}`);
    process.exit(2);
  }
}
