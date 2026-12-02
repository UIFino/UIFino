// Value parsers shared by the look rules (radius, shadow, font size, letter-spacing).
import { splitTop, toPx, colorsIn, hsl } from '../css.mjs';

/** Parse border-radius (shorthand and per-corner longhands). */
export function parseRadius(style) {
  const vals = []; // {px?:number, pct?:number}
  const take = (v) => {
    for (const tok of String(v).split('/')[0].trim().split(/\s+/)) {
      if (!tok) continue;
      if (tok.endsWith('%')) vals.push({ pct: parseFloat(tok) });
      else { const px = toPx(tok); if (px !== null) vals.push({ px }); }
    }
  };
  if (style['border-radius'] !== undefined) take(style['border-radius']);
  for (const k of ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-left-radius', 'border-bottom-right-radius']) if (style[k] !== undefined) take(style[k]);
  if (!vals.length) return null;
  const max = Math.max(0, ...vals.map((v) => (v.px ?? 0)));
  const pct = Math.max(0, ...vals.map((v) => v.pct ?? 0));
  return { vals, maxPx: max, maxPct: pct, nonZero: max > 0 || pct > 0 };
}

export function sizeOf(style, canvas) {
  const dim = (v) => {
    if (v === undefined) return null;
    const vw = /^([\d.]+)vw$/.exec(v.trim());
    if (vw && canvas) return (parseFloat(vw[1]) * canvas.width) / 100;
    return toPx(v);
  };
  let w = dim(style.width), h = dim(style.height);
  if (/^\s*1\s*(\/\s*1)?\s*$/.test(style['aspect-ratio'] || '') ) { if (w && !h) h = w; if (h && !w) w = h; }
  return { w, h };
}

/** box-shadow list -> [{x,y,blur,spread,color,raw}] */
export function parseShadows(v) {
  if (!v || /^none$/i.test(v.trim())) return [];
  return splitTop(v, ',').map((raw) => {
    const color = colorsIn(raw)[0] ?? null;
    const nums = raw.replace(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi, '').trim().split(/\s+/).map((t) => toPx(t)).filter((n) => n !== null);
    return { x: nums[0] ?? 0, y: nums[1] ?? 0, blur: nums[2] ?? 0, spread: nums[3] ?? 0, color, raw: raw.trim(), inset: /\binset\b/i.test(raw) };
  });
}

export const saturationOf = (c) => hsl(c).s;

/** font-size in px for a style map (handles font shorthand, rem, vw). */
export function fontSizePx(style, canvas) {
  let v = style['font-size'];
  if (v === undefined && style.font) {
    const m = /(?:^|\s)(\d*\.?\d+(?:px|rem|em|pt))(?:\/|\s|$)/.exec(style.font);
    if (m) v = m[1];
  }
  if (v === undefined) return null;
  const vw = /^([\d.]+)vw$/.exec(v.trim());
  if (vw && canvas) return (parseFloat(vw[1]) * canvas.width) / 100;
  return toPx(v);
}

export function fontFamilyOf(style) {
  let v = style['font-family'];
  if (v === undefined && style.font) {
    const m = /\d(?:px|rem|em|pt)(?:\/[\d.]+\w*)?\s+(.+)$/.exec(style.font);
    if (m) v = m[1];
  }
  return v;
}

export const firstFamily = (v) => {
  const f = splitTop(v, ',')[0]?.trim().replace(/^["']|["']$/g, '');
  return f ? f.toLowerCase() : null;
};
export const isMonoFamily = (name) => /mono|code|courier|consolas|menlo|monaco/i.test(name || '');
