// Text rules: annotations (F2), numbered eyebrows (F3), emoji (F6), size floor (F7),
// word budget (F8), font families (F9), uppercase tracking (F11/W1), mono misuse (W2).
import { textNodes, hasAncestor } from '../html.mjs';
import { toPx } from '../css.mjs';
import { fontSizePx, fontFamilyOf, firstFamily, isMonoFamily } from './values.mjs';

const ANNOT = [
  /^\s*(\/\/|\/\*|<!--|#\s|>>|--\s)/,
  /\/\/\s*[A-Z][A-Z0-9 _-]{3,}/,
  /\b(STAGE|LAYER|BEAT|SCENE|FRAME|DEBUG|TODO|FIXME|PLACEHOLDER|MOCKUP?|WIP)\b/,
  /\bF\d{2,4}\b/,
  /\b(2\.5D|3D|HUD|DETERMINISTIC|HYPERFRAMES|REMOTION|MIT|SPEC)\b/,
  /(舞台|图层|镜头\s*\d|节拍|占位|调试|施工|示意)/,
];
const NUMBERED = [
  // "01. Feature", "1 — Intro"; a digit right after the separator is a value such as 0.8 or 2.5x
  /^\s*0?\d{1,2}\s*[—–\-·.:|/]\s*(?!\d)\S+/,
  /^\s*0\d\s*$/,
  /^\s*\d{1,2}\s*\/\s*\d{1,2}\s*$/,
  /^\s*(step|phase|chapter|part|feature|scene|第)\s*0?\d+/i,
  // timecodes such as 00:12 or 1:05.20; the portrait aspect ratio 9:16 is copy, not a timecode
  /\b(?!9:16\b)\d{1,2}:\d{2}([:.]\d{1,3})?\b/,
  /\bTC\s*\d/i,
];
const EMOJI = /\p{Extended_Pictographic}/u;
const KEEP = new Set(['⌘', '⌥', '⇧', '⌃', '↵', '→', '←', '↑', '↓', '⌫', '⎋', '©', '®', '™', '✓', '✔', '✕', '✗']);
// families HyperFrames ships by name (fetched over the network at compile time unless declared locally)
const BUNDLED = new Set(['inter', 'montserrat', 'outfit', 'nunito', 'oswald', 'league gothic', 'archivo black', 'space mono', 'ibm plex mono', 'jetbrains mono', 'eb garamond', 'playfair display', 'source code pro', 'noto sans jp', 'noto sans sc', 'roboto', 'open sans', 'lato', 'poppins']);
const GENERIC = new Set(['sans-serif', 'serif', 'system-ui', 'inherit', 'initial', 'unset', 'cursive', 'fantasy', 'ui-sans-serif', 'ui-serif', '-apple-system']);

function words(t) {
  const zh = (t.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const en = t.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return { zh, en };
}

export function textRules(ctx, R) {
  const sizes = new Map(); // normalised px -> first {info}
  const weights = new Set();
  const families = new Map();
  let monoMisuse = [];
  const upper = [];
  const floor = ctx.vertical ? 32 : 28;

  for (const f of ctx.files) {
    const budget = { en: 0, zh: 0 };
    for (const t of textNodes(f.tree)) {
      const info = ctx.info(t.el);
      if (!info) continue;
      const text = t.text;
      const where = { info, line: t.node.line, file: f.rel };
      // placeholders and fake claims apply even inside product UI (see content.mjs)
      if (/[\u200b-\u200f]/.test(text)) {/* ignore invisible */}
      for (const ch of text) if (EMOJI.test(ch) && !KEEP.has(ch)) { R.add('F6', 'fail', `emoji "${ch}" in visible text`, where); break; }
      if (info.product) continue;

      if (ANNOT.some((re) => re.test(text))) R.add('F2', 'fail', `annotation-style text on screen: "${trunc(text)}"`, where);
      if (text.length <= 40 && NUMBERED.some((re) => re.test(text))) R.add('F3', 'fail', `numbered label / timecode: "${trunc(text)}"`, where);

      const w = words(text);
      budget.en += w.en; budget.zh += w.zh;

      // font size
      const own = [];
      for (let n = t.el; n && n.type === 'el'; n = n.parent) { const i = ctx.info(n); if (i) own.push(i); }
      const sizeInfo = own.find((i) => fontSizePx(i.style, ctx.canvas) !== null);
      if (sizeInfo) {
        const px = fontSizePx(sizeInfo.style, ctx.canvas) / ctx.scale;
        const key = Math.round(px);
        if (!sizes.has(key)) sizes.set(key, where);
        if (px < floor - 4) R.add('F7', 'fail', `font-size ${key}px is far below the ${floor}px floor`, { ...where, info: sizeInfo });
        else if (px < floor) R.add('F7', 'warn', `font-size ${key}px is below the ${floor}px floor`, { ...where, info: sizeInfo });
      }
      const wt = ctx.inherited(t.el, 'font-weight');
      if (wt) weights.add(String(wt).trim());

      // font family
      const famDecl = [...own].map((i) => fontFamilyOf(i.style)).find((v) => v !== undefined);
      const fam = famDecl ? firstFamily(famDecl) : null;
      const code = hasAncestor(t.el, (a) => ['pre', 'code', 'kbd', 'samp'].includes(a.tag) || a.attrs['data-code'] !== undefined) || ['pre', 'code', 'kbd'].includes(t.el.tag);
      if (fam) {
        if (BUNDLED.has(fam)) families.set(fam, families.get(fam) || where);
        if (isMonoFamily(fam)) {
          const shortcut = /^[⌘⌥⇧⌃^\s\w+-]{1,8}$/.test(text) && /[⌘⌥⇧⌃]/.test(text);
          if (!code && !shortcut) monoMisuse.push(where);
        } else if (!GENERIC.has(fam)) families.set(fam, families.get(fam) || where);
        else families.set(fam, families.get(fam) || where);
      }

      // uppercase + tracking
      const tt = ctx.inherited(t.el, 'text-transform');
      const caps = (tt && /uppercase/i.test(tt)) || (/[A-Z]{3,}/.test(text) && text === text.toUpperCase() && /[A-Z]/.test(text));
      const ls = ctx.inherited(t.el, 'letter-spacing');
      if (ls) {
        const fs = sizeInfo ? fontSizePx(sizeInfo.style, ctx.canvas) : 16;
        const em = /em$/.test(ls.trim()) ? parseFloat(ls) : (toPx(ls, fs) ?? 0) / (fs || 16);
        if (caps && em >= 0.04) upper.push(where);
        if (em < -0.04 - 1e-6 && (fs / ctx.scale) >= 60) R.add('W28', 'warn', `letter-spacing ${ls} is tighter than -0.04em`, where);
      }
    }
    if (budget.en > 16 || budget.zh > 32) R.add('F8', 'fail', `${f.rel}: ${budget.en} English words / ${budget.zh} Chinese chars of on-screen text (limit 12 / 24 per shot, hard cap 16 / 32)`, { file: f.rel, line: 1 });
    else if (budget.en > 12 || budget.zh > 24) R.add('F8', 'warn', `${f.rel}: ${budget.en} English words / ${budget.zh} Chinese chars of on-screen text (target <= 12 / 24 per shot)`, { file: f.rel, line: 1 });
  }

  const nonGenericFamilies = [...families.keys()];
  if (nonGenericFamilies.length >= 4) R.add('F9', 'fail', `${nonGenericFamilies.length} font families: ${nonGenericFamilies.join(', ')} (max 2, plus one monospace for code)`, firstWhere(families));
  else if (nonGenericFamilies.length === 3) R.add('F9', 'warn', `3 font families: ${nonGenericFamilies.join(', ')} (max 2, plus one monospace for code)`, firstWhere(families));
  const declared = new Set(ctx.fontFaces.map((f) => (f.decls['font-family'] || '').replace(/["']/g, '').trim().toLowerCase()));
  for (const [name, where] of families) {
    if (BUNDLED.has(name) && !declared.has(name)) R.add('W30', 'warn', `bundled font "${name}" is used without a local @font-face; the compile step fetches it over the network. Switch to the local convention (@font-face with assets/fonts/${name === 'inter' ? 'inter' : name.replace(/ /g, '-')}.woff2)`, where);
    if (name === 'inter') R.add('W31', 'warn', 'Inter is a generated-design default; pick a curated local font instead (noto-sans-sc, noto-serif-sc, ibm-plex-sans, hanken-grotesk, instrument-sans, schibsted-grotesk)', where);
  }
  if (sizes.size > 4) R.add('W22', 'warn', `${sizes.size} font-size tiers (${[...sizes.keys()].sort((a, b) => a - b).join(', ')}px); the manual allows 4`, { file: ctx.files[0]?.rel, line: 1 });
  if (weights.size > 3) R.add('W23', 'warn', `${weights.size} font weights (${[...weights].join(', ')}); max 3`, { file: ctx.files[0]?.rel, line: 1 });
  if (monoMisuse.length > 2) R.add('W2', 'warn', `monospace font used for ${monoMisuse.length} non-code texts`, monoMisuse[0]);
  if (upper.length >= 3) for (const w of upper) R.add('F11', 'fail', `${upper.length} uppercase letter-spaced labels (max 2): eyebrow style`, w);
  else for (const w of upper) R.add('W1', 'warn', `uppercase letter-spaced label (${upper.length} of max 2 allowed)`, w);
}

const trunc = (s) => (s.length > 50 ? s.slice(0, 47) + '...' : s);
const firstWhere = (m) => m.values().next().value;
