// Shape rules: corner radius ruler (F1), card nesting (F13/W4), shadows, glass, grids.
import { toPx, parseColor } from '../css.mjs';
import { parseRadius, sizeOf, parseShadows, saturationOf } from './values.mjs';

const SCALE = [0, 8, 16, 24];
const near = (a, b) => Math.abs(a - b) <= 0.6;

function classify(info, ctx) {
  const r = parseRadius(info.style);
  if (!r || !r.nonZero) return null;
  const { w, h } = sizeOf(info.style, ctx.canvas);
  const square = w && h && Math.abs(w - h) <= 2;
  const byPct = r.maxPct >= 50;
  const bySize = square && r.maxPx >= w / 2 - 1;
  const circle = byPct || bySize;
  let pill = false;
  if (!circle && r.maxPx > 0) {
    if (h) pill = r.maxPx >= h / 2 - 1 && (!w || w > h * 1.5);
    else pill = r.maxPx >= 100 / 1; // huge radius with unknown height: 999px style pill
  }
  return { r, circle, pill, px: r.maxPx / ctx.scale };
}

export function shapeRules(ctx, R) {
  // ---- F1 radius ruler -------------------------------------------------
  const tiers = new Map();
  const radiusInfo = new Map();
  for (const info of ctx.all) {
    if (info.product) continue;
    const c = classify(info, ctx);
    if (!c) continue;
    radiusInfo.set(info.el, c);
    if (c.circle) continue;
    if (c.pill) {
      if (!info.endcard) R.add('F1', 'fail', `pill-shaped corners (radius ${Math.round(c.r.maxPx)}px) outside the end card; pills are only for the single CTA inside [data-endcard]`, { info });
      continue;
    }
    for (const t of c.r.vals) {
      if (t.px === undefined || t.px === 0) continue;
      const v = Math.round((t.px / ctx.scale) * 10) / 10;
      tiers.set(v, tiers.get(v) || info);
      if (!SCALE.some((s) => near(s, v))) R.add('F1', 'fail', `border-radius ${v}px is not on the 0/8/16/24 ruler`, { info });
    }
  }
  const used = [...tiers.keys()].filter((v) => v > 0);
  if (used.length > 3) R.add('F1', 'fail', `${used.length} distinct radius tiers (${used.sort((a, b) => a - b).join(', ')}px); at most 3 allowed`, { file: ctx.files[0]?.rel, line: 1 });
  // radii set from scripts (GSAP props or style strings)
  for (const s of ctx.scripts) {
    const re = /(?:borderRadius\s*:\s*["']?|border-radius\s*:\s*)(\d+(?:\.\d+)?)(px)?/g;
    let m;
    while ((m = re.exec(s.text))) {
      const v = parseFloat(m[1]) / ctx.scale;
      if (v > 0 && v < 100 && !SCALE.some((x) => near(x, v))) {
        const line = s.line + (s.text.slice(0, m.index).match(/\n/g) || []).length;
        R.add('F1', 'fail', `border-radius ${v}px set in script is not on the 0/8/16/24 ruler`, { file: s.file, line });
      }
    }
  }
  // inner radius must not exceed outer radius
  for (const info of ctx.all) {
    const c = radiusInfo.get(info.el);
    if (!c || c.circle || c.pill) continue;
    for (let p = info.el.parent; p && p.type === 'el'; p = p.parent) {
      const pc = radiusInfo.get(p);
      if (pc && !pc.circle && !pc.pill) {
        if (c.r.maxPx > pc.r.maxPx + 0.5) R.add('F1', 'fail', `inner radius ${Math.round(c.px)}px is larger than its container's ${Math.round(pc.px)}px`, { info });
        break;
      }
    }
  }
  // ---- card nesting ----------------------------------------------------
  const isCard = (info) => {
    const c = radiusInfo.get(info.el);
    if (!c || c.circle || c.pill) return false;
    const s = info.style;
    const bg = s['background-color'] ?? s.background ?? '';
    const filled = bg && !/^(transparent|none|rgba\(0,\s*0,\s*0,\s*0\))/i.test(bg.trim());
    const border = s.border && !/^(none|0)/i.test(s.border.trim());
    return !!(filled || border || (s['box-shadow'] && s['box-shadow'] !== 'none'));
  };
  for (const info of ctx.all) {
    if (info.product || !isCard(info)) continue;
    let depth = 0;
    for (let p = info.el.parent; p && p.type === 'el'; p = p.parent) { const pi = ctx.info(p); if (pi && isCard(pi)) depth++; }
    if (depth >= 2) R.add('F13', 'fail', `card nested ${depth} levels deep inside other cards`, { info });
    else if (depth === 1) R.add('W4', 'warn', 'card inside a card', { info });
  }
  // ---- shadows ---------------------------------------------------------
  const shadowCount = new Map();
  let blurCount = 0;
  for (const info of ctx.all) {
    if (info.product) continue;
    const sh = parseShadows(info.style['box-shadow']);
    if (sh.length) shadowCount.set(info.style['box-shadow'], (shadowCount.get(info.style['box-shadow']) || 0) + 1);
    if (sh.length > 2) R.add('W5', 'warn', `${sh.length} stacked box-shadows on one element (max 2)`, { info });
    for (const s of sh) {
      if (s.color && s.x === 0 && s.y === 0 && s.blur >= 24 && saturationOf(s.color) > 0.3) R.add('W5', 'warn', `coloured glow shadow: ${s.raw}`, { info });
      if (s.blur === 0 && (s.x !== 0 || s.y !== 0) && !s.inset) R.add('W12', 'warn', `hard offset shadow: ${s.raw}`, { info });
    }
    if (/blur\(/i.test(info.style['backdrop-filter'] || info.style['-webkit-backdrop-filter'] || '')) blurCount++;
    const bgi = info.style['background-image'] || info.style.background || '';
    if (/repeating-(linear|radial)-gradient/i.test(bgi)) R.add('W10', 'warn', 'repeating gradient (decorative grid or stripes)', { info });
    const bs = info.style['background-size'];
    if (bs && /linear-gradient/i.test(bgi)) { const n = toPx(bs.split(/\s+/)[0]); if (n !== null && n < 80) R.add('W10', 'warn', `small repeating gradient tile (${bs})`, { info }); }
    for (const side of ['border-left', 'border-right']) {
      const b = info.style[side];
      if (!b) continue;
      const w = toPx(b.split(/\s+/)[0]);
      const col = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/i.exec(b);
      if (w !== null && w > 1 && col) {
        const m = col[0]; const rgb = parseColor(m);
        if (rgb && saturationOf(rgb) > 0.3) R.add('W11', 'warn', `${side} of ${w}px in an accent colour`, { info });
      }
    }
  }
  for (const [k, n] of shadowCount) if (n >= 4) R.add('W6', 'warn', `the same box-shadow used on ${n} elements: ${k}`, { file: ctx.files[0]?.rel, line: 1 });
  if (shadowCount.size > 2) R.add('W25', 'warn', `${shadowCount.size} different box-shadow values; the manual allows two tiers (near and far)`, { file: ctx.files[0]?.rel, line: 1 });
  if (blurCount > 1) R.add('W8', 'warn', `${blurCount} elements use backdrop-filter blur (frosted glass); max 1`, { file: ctx.files[0]?.rel, line: 1 });
  for (const f of ctx.files) {
    if (/feTurbulence/i.test(f.src)) R.add('W7', 'warn', 'feTurbulence grain overlay (check opacity <= 0.04)', { file: f.rel, line: 1 });
    if (/vignette/i.test(f.src)) R.add('W7', 'warn', 'vignette layer (keep centre alpha <= 0.35)', { file: f.rel, line: 1 });
  }
}
