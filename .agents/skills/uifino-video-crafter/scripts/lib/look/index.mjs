// Runs every look rule against a project folder.
import { buildContext } from './context.mjs';
import { makeReporter } from './reporter.mjs';
import { shapeRules } from './shape.mjs';
import { textRules } from './text.mjs';
import { chromeRules } from './chrome.mjs';
import { colorRules } from './color.mjs';
import { motionRules } from './motion.mjs';
import { commentRules } from './comments.mjs';
import { contentRules } from './content.mjs';

export function lintLook(projectDir, canvas) {
  const ctx = buildContext(projectDir, canvas);
  const R = makeReporter(ctx);
  for (const rules of [shapeRules, textRules, chromeRules, colorRules, motionRules, contentRules, commentRules]) rules(ctx, R);
  const findings = R.findings;
  findings.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === 'fail' ? -1 : 1) || a.file.localeCompare(b.file) || a.line - b.line);
  return { findings: mergeDuplicates(findings), waivers: R.waivers, files: ctx.files.map((f) => f.rel) };
}

/** Same rule + same message in the same file collapses into one finding with all line numbers. */
function mergeDuplicates(list) {
  const out = [];
  const seen = new Map();
  for (const f of list) {
    const key = `${f.rule}|${f.severity}|${f.file}|${f.detail}`;
    const prev = seen.get(key);
    if (prev) { prev.lines.push(f.line); continue; }
    const n = { ...f, lines: [f.line] };
    seen.set(key, n);
    out.push(n);
  }
  return out;
}
