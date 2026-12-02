// Colour rules: hue buckets (W17/F12), gradients (F5, W9, W26), neutrals (W24).
import { colorsIn, hsl, toHex } from '../css.mjs';

const COLOR_PROPS = ['color', 'background', 'background-color', 'background-image', 'border', 'border-color', 'border-top', 'border-bottom', 'border-left', 'border-right', 'box-shadow', 'text-shadow', 'outline', 'fill', 'stroke', 'caret-color', 'text-decoration-color'];

export function colorRules(ctx, R) {
  const buckets = new Map(); // bucket -> sample
  const neutrals = new Set();
  let gradients = 0;
  const sampleOf = (info, v) => ({ info, v });

  const consider = (c, info) => {
    if (c.a < 0.05) return;
    const { h, s, l } = hsl(c);
    if (s > 0.2 && l > 0.06 && l < 0.96) {
      const b = Math.floor(h / 30) % 12;
      if (!buckets.has(b)) buckets.set(b, { hex: toHex(c), info });
    } else neutrals.add(toHex(c));
  };

  for (const info of ctx.all) {
    if (info.product) continue;
    const s = info.style;
    for (const p of COLOR_PROPS) if (s[p]) for (const c of colorsIn(s[p])) consider(c, info);
    for (const a of ['fill', 'stroke', 'stop-color']) if (info.el.attrs[a]) for (const c of colorsIn(info.el.attrs[a])) consider(c, info);

    const bgi = [s['background-image'], s.background].filter(Boolean).join(' ');
    if (/gradient\(/i.test(bgi)) {
      gradients++;
      const clip = `${s['background-clip'] ?? ''} ${s['-webkit-background-clip'] ?? ''}`;
      if (/text/i.test(clip) || (/transparent|rgba\(0,\s*0,\s*0,\s*0\)/i.test(s['-webkit-text-fill-color'] ?? '') )) R.add('F5', 'fail', 'gradient text (background-clip:text)', { info });
      const hues = colorsIn(bgi).map((c) => ({ ...hsl(c), a: c.a })).filter((x) => x.s > 0.35 && x.a > 0.05);
      const purpleBlue = hues.filter((x) => x.h >= 230 && x.h <= 290);
      if (purpleBlue.length) R.add('W9', 'warn', 'purple/blue gradient', { info });
    }
  }
  // gradients/colours set from scripts (GSAP colour props, inline style strings)
  for (const sc of ctx.scripts) {
    for (const c of colorsIn(sc.text)) consider(c, { file: sc.file, line: sc.line, ignores: [] });
  }
  if (gradients > 1) R.add('W26', 'warn', `${gradients} gradients; the manual allows 1 (a same-hue light-to-dark glow)`, { file: ctx.files[0]?.rel, line: 1 });

  const n = buckets.size;
  const detail = [...buckets.values()].map((x) => x.hex).join(', ');
  const where = { file: ctx.files[0]?.rel, line: 1 };
  if (n >= 4) R.add('F12', 'fail', `${n} saturated hue families outside product UI (${detail}); max 2`, where);
  else if (n === 3) R.add('W17', 'warn', `3 saturated hue families outside product UI (${detail}); max 2`, where);
  if (neutrals.size > 5) R.add('W24', 'warn', `${neutrals.size} distinct neutral colours (${[...neutrals].join(', ')}); max 5`, where);
}
