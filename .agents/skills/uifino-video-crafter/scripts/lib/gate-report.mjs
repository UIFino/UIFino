// Turns raw stage results into report.json and a readable report.md.

/** Flatten the sections of `hyperframes check --json` (and lint --json) into one finding list. */
export function collectHfFindings(json, sections) {
  const out = [];
  for (const s of sections) {
    const sec = s === '.' ? json : json?.[s];
    for (const f of sec?.findings || []) {
      if (f.severity === 'info') continue;
      const where = [f.sourceFile || f.file, f.selector, f.time !== undefined ? `t=${f.time}s` : null, f.line ? `line ${f.line}` : null].filter(Boolean).join(' ');
      out.push({ code: f.code || f.rule || s, severity: f.severity === 'error' ? 'error' : 'warning', message: f.message, where, fix: f.fixHint });
    }
  }
  return out;
}

export function stage(name, { findings = [], extraErrors = [], skipped = false, seconds = 0, notes = [] }) {
  const errors = [...extraErrors.map((m) => ({ code: 'stage', severity: 'error', message: m, where: '' })), ...findings.filter((f) => f.severity === 'error')];
  const warnings = findings.filter((f) => f.severity !== 'error');
  return { name, status: skipped ? 'skipped' : errors.length ? 'fail' : 'pass', seconds: Math.round(seconds * 10) / 10, errors, warnings, notes };
}

export function buildMarkdown(report) {
  const L = [];
  L.push(`# Gate report: ${report.id}`, '');
  L.push(`- Result: **${report.ok ? 'PASS' : 'FAIL'}**`);
  L.push(`- Run at: ${report.finishedAt}`);
  L.push(`- Total time: ${report.totalSeconds}s`, '');
  L.push('| Stage | Result | Errors | Warnings | Time |', '| --- | --- | --- | --- | --- |');
  for (const s of report.stages) L.push(`| ${s.name} | ${s.status} | ${s.errors.length} | ${s.warnings.length} | ${s.seconds}s |`);
  L.push('');
  for (const s of report.stages) {
    L.push(`## ${s.name}: ${s.status.toUpperCase()}`, '');
    for (const n of s.notes) L.push(`- ${n}`);
    if (s.notes.length) L.push('');
    if (!s.errors.length && !s.warnings.length) L.push(s.status === 'skipped' ? '(skipped)' : '(no findings)', '');
    if (s.errors.length) {
      L.push('Errors', '');
      for (const e of s.errors) L.push(`- [${e.code}] ${e.message}${e.where ? ` (${e.where})` : ''}${e.fix ? `  Fix: ${e.fix}` : ''}`);
      L.push('');
    }
    if (s.warnings.length) {
      L.push('Warnings', '');
      for (const e of s.warnings) L.push(`- [${e.code}] ${e.message}${e.where ? ` (${e.where})` : ''}`);
      L.push('');
    }
  }
  if (report.artifacts?.length) {
    L.push('## Artifacts', '');
    for (const a of report.artifacts) L.push(`- ${a}`);
    L.push('');
  }
  return L.join('\n');
}
