// Collects findings; honours data-lint-ignore (reason required) and lists every waiver.
export function makeReporter(ctx) {
  const findings = [];
  const waivers = [];
  return {
    findings,
    waivers,
    /** add(rule, severity, detail, {file, line, info}) severity: 'fail' | 'warn' */
    add(rule, severity, detail, where = {}) {
      const info = where.info;
      const ig = info?.ignores.find((x) => x.rule === rule || x.rule === rule.replace(/[a-z]$/, ''));
      if (ig) {
        if (!ig.reason) findings.push({ file: where.file ?? info.file, line: where.line ?? info.line, rule: 'IGNORE', severity: 'fail', detail: `data-lint-ignore for ${rule} has no reason` });
        else { waivers.push({ rule, reason: ig.reason, file: where.file ?? info.file, line: where.line ?? info.line, detail }); return; }
      }
      findings.push({ file: where.file ?? info?.file ?? '', line: where.line ?? info?.line ?? 0, rule, severity, detail });
    },
  };
}
