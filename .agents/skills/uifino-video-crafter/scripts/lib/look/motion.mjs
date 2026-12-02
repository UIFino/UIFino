// Motion rules read from GSAP calls and CSS animations (W18, W27).
export function motionRules(ctx, R) {
  const pairs = new Map();
  const eases = new Set();
  let tweens = 0;
  for (const sc of ctx.scripts) {
    const lineOf = (i) => sc.line + (sc.text.slice(0, i).match(/\n/g) || []).length;
    const objRe = /\{[^{}]*\}/g;
    let m;
    while ((m = objRe.exec(sc.text))) {
      const o = m[0];
      const ease = /ease\s*:\s*["']([^"']+)["']/.exec(o);
      const dur = /duration\s*:\s*([\d.]+)/.exec(o);
      if (ease && dur) { tweens++; eases.add(ease[1]); const k = `${ease[1]}|${dur[1]}`; pairs.set(k, (pairs.get(k) || 0) + 1); }
      if (ease && /^(back|elastic|bounce)/i.test(ease[1])) R.add('W27', 'warn', `bouncy ease "${ease[1]}" (UI bounce is a generated-look tell)`, { file: sc.file, line: lineOf(m.index) });
      if (/yoyo\s*:\s*true/.test(o)) R.add('W27', 'warn', 'yoyo loop (breathing / pulsing loop instead of a real action)', { file: sc.file, line: lineOf(m.index) });
    }
  }
  if (tweens >= 6) {
    const [k, n] = [...pairs.entries()].sort((a, b) => b[1] - a[1])[0];
    if (n / tweens > 0.7) R.add('W18', 'warn', `${n} of ${tweens} tweens use the same ease and duration (${k.replace('|', ', ')}s)`, { file: ctx.scripts[0].file, line: ctx.scripts[0].line });
  }
  if (eases.size > 4) R.add('W18', 'warn', `${eases.size} distinct eases (${[...eases].join(', ')}); keep it to a small set`, { file: ctx.scripts[0].file, line: ctx.scripts[0].line });
  for (const info of ctx.all) {
    const a = info.style.animation ?? info.style['animation-iteration-count'] ?? '';
    if (/\binfinite\b/.test(a)) R.add('W27', 'warn', 'CSS animation with infinite iterations (loop instead of a real action)', { info });
  }
}
