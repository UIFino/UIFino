// CSS helpers for static lint: rule extraction, selector matching, value parsing, colours.

/** Strip /* comments *\/ while keeping line structure. */
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

/** Parse a stylesheet into [{selector, decls:{prop:value}, line}] (flattens @media / @supports). */
export function parseCss(css, lineBase = 1) {
  const src = stripComments(css);
  const rules = [];
  const fontFaces = [];
  const keyframes = [];
  let i = 0;
  const lineAt = (k) => lineBase + (src.slice(0, k).match(/\n/g) || []).length;
  const block = (start) => { // returns index of matching }
    let d = 0;
    for (let k = start; k < src.length; k++) {
      if (src[k] === '{') d++;
      else if (src[k] === '}') { d--; if (d === 0) return k; }
    }
    return src.length - 1;
  };
  const parseDecls = (body) => {
    const o = {};
    for (const part of splitTop(body, ';')) {
      const c = part.indexOf(':');
      if (c === -1) continue;
      const prop = part.slice(0, c).trim().toLowerCase();
      const val = part.slice(c + 1).replace(/!important/i, '').trim();
      if (prop) o[prop] = val;
    }
    return o;
  };
  const run = (from, to) => {
    let k = from;
    while (k < to) {
      const open = src.indexOf('{', k);
      if (open === -1 || open >= to) break;
      const sel = src.slice(k, open).trim();
      const close = block(open);
      const body = src.slice(open + 1, close);
      if (sel.startsWith('@')) {
        if (/^@font-face/i.test(sel)) fontFaces.push({ decls: parseDecls(body), line: lineAt(open) });
        else if (/^@(media|supports|layer|container)/i.test(sel)) run(open + 1, close);
        else if (/^@(-webkit-)?keyframes/i.test(sel)) keyframes.push(sel);
      } else if (sel) {
        for (const s of splitTop(sel, ',')) rules.push({ selector: s.trim(), decls: parseDecls(body), line: lineAt(open) });
      }
      k = close + 1;
    }
  };
  run(0, src.length);
  return { rules, fontFaces, keyframes };
}

/** Split on a delimiter that is not inside parentheses or quotes. */
export function splitTop(s, delim) {
  const out = [];
  let d = 0, q = null, cur = '';
  for (const ch of s) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') d++;
    if (ch === ')') d--;
    if (ch === delim && d === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

export function parseInlineStyle(s) {
  const o = {};
  for (const part of splitTop(s || '', ';')) {
    const c = part.indexOf(':');
    if (c > 0) o[part.slice(0, c).trim().toLowerCase()] = part.slice(c + 1).replace(/!important/i, '').trim();
  }
  return o;
}

/**
 * Does the last compound of `selector` match element `el`? Ancestor combinators are
 * ignored (documented approximation: over-matching is safer than missing a rule).
 */
export function matches(selector, el) {
  let sel = selector.trim();
  if (!sel || /^(from|to|\d+%)$/.test(sel)) return false;
  const parts = sel.split(/\s*[>+~]\s*|\s+(?![^\[]*\])/);
  let last = parts[parts.length - 1] || '';
  last = last.replace(/::?[a-z-]+(\([^)]*\))?/gi, ''); // pseudo classes/elements: match the base element
  if (!last || last === '*') return true;
  const re = /(^[a-z][\w-]*)|#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:([~|^$*]?=)["']?([^\]"']*)["']?)?\]/gi;
  let m, any = false;
  const classes = (el.attrs.class || '').split(/\s+/);
  while ((m = re.exec(last))) {
    any = true;
    if (m[1] && el.tag !== m[1].toLowerCase()) return false;
    if (m[2] && el.attrs.id !== m[2]) return false;
    if (m[3] && !classes.includes(m[3])) return false;
    if (m[4]) {
      const v = el.attrs[m[4].toLowerCase()];
      if (v === undefined) return false;
      if (m[5] === '=' && v !== m[6]) return false;
      if (m[5] === '^=' && !v.startsWith(m[6])) return false;
      if (m[5] === '$=' && !v.endsWith(m[6])) return false;
      if (m[5] === '*=' && !v.includes(m[6])) return false;
    }
  }
  return any;
}

/** Scale-aware length to px. Returns null when it cannot be resolved. */
export function toPx(v, fontSize = 16) {
  const m = /^(-?\d*\.?\d+)(px|rem|em|pt)?$/i.exec(String(v).trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  switch ((m[2] || 'px').toLowerCase()) {
    case 'rem': return n * 16;
    case 'em': return n * fontSize;
    case 'pt': return (n * 4) / 3;
    default: return n;
  }
}

export function parseColor(s) {
  s = String(s).trim().toLowerCase();
  let m = /^#([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length === 6 || h.length === 8) {
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
    }
    return null;
  }
  m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(s);
  if (m) {
    let a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return { r: +m[1], g: +m[2], b: +m[3], a };
  }
  if (s === 'white') return { r: 255, g: 255, b: 255, a: 1 };
  if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 };
  return null;
}

export function hsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}

export const toHex = ({ r, g, b }) => '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');

/** All colour literals inside a value string. */
export function colorsIn(value) {
  const out = [];
  const re = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;
  let m;
  while ((m = re.exec(value))) { const c = parseColor(m[0]); if (c) out.push({ ...c, raw: m[0] }); }
  return out;
}
