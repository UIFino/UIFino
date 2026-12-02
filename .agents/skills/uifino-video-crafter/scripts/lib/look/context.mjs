// Builds the static view of a project that every lint rule works from:
// parsed HTML trees, a global rule set (HyperFrames injects every sub-composition's
// styles into one page, so rules apply across files), computed own-style per element,
// and the product-UI / end-card / ignore markers.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { parseHtml, elements, textNodes, ancestors, hasAncestor, walk } from '../html.mjs';
import { parseCss, parseInlineStyle, matches } from '../css.mjs';
import { walkFiles } from '../project.mjs';

const specificity = (sel) => {
  const last = sel.split(/\s+|>|\+|~/).filter(Boolean);
  let s = 0;
  for (const part of last) {
    s += (part.match(/#[\w-]+/g) || []).length * 100;
    s += (part.match(/\.[\w-]+|\[[^\]]+\]/g) || []).length * 10;
    s += /^[a-z]/i.test(part) ? 1 : 0;
  }
  return s;
};

export function buildContext(projectDir, canvas) {
  const files = [];
  const rules = [];
  const fontFaces = [];
  const scripts = []; // {file, line, text}
  const addCss = (css, file, line) => {
    const p = parseCss(css, line);
    for (const r of p.rules) rules.push({ ...r, file });
    for (const f of p.fontFaces) fontFaces.push({ ...f, file });
  };

  for (const rel of walkFiles(projectDir, ['.html'])) {
    const abs = join(projectDir, rel);
    const src = readFileSync(abs, 'utf8');
    const tree = parseHtml(src);
    const els = elements(tree);
    files.push({ rel, src, tree, els });
    for (const el of els) {
      if (el.tag === 'style') for (const t of el.children) if (t.raw) addCss(t.text, rel, el.bodyLine || el.line);
      if (el.tag === 'script') for (const t of el.children) if (t.raw) scripts.push({ file: rel, line: el.bodyLine || el.line, text: t.text });
      if (el.tag === 'link' && /stylesheet/i.test(el.attrs.rel || '') && el.attrs.href && !/^https?:|^\/\//.test(el.attrs.href)) {
        const p = join(dirname(abs), el.attrs.href);
        if (existsSync(p)) addCss(readFileSync(p, 'utf8'), el.attrs.href, 1);
      }
    }
  }
  for (const rel of walkFiles(projectDir, ['.css'])) addCss(readFileSync(join(projectDir, rel), 'utf8'), rel, 1);

  // custom properties: last declaration wins (good enough for single-theme films)
  const vars = {};
  for (const r of rules) for (const [k, v] of Object.entries(r.decls)) if (k.startsWith('--')) vars[k] = v;
  const resolve = (v, depth = 0) =>
    depth > 5 ? v : String(v).replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/g, (m, name, fb) => (vars[name] !== undefined ? resolve(vars[name], depth + 1) : fb ?? m));

  rules.sort((a, b) => specificity(a.selector) - specificity(b.selector));

  const all = [];
  const byEl = new Map();
  for (const f of files) {
    for (const el of f.els) {
      const style = {};
      for (const r of rules) if (matches(r.selector, el)) Object.assign(style, r.decls);
      if (el.attrs.style) Object.assign(style, parseInlineStyle(el.attrs.style));
      for (const k of Object.keys(style)) style[k] = resolve(style[k]);
      const info = {
        el,
        file: f.rel,
        style,
        line: el.line,
        product: el.attrs['data-product-ui'] !== undefined || hasAncestor(el, (a) => a.attrs['data-product-ui'] !== undefined),
        endcard: el.attrs['data-endcard'] !== undefined || hasAncestor(el, (a) => a.attrs['data-endcard'] !== undefined),
        ignores: ignoresOf(el),
      };
      all.push(info);
      byEl.set(el, info);
    }
  }
  // rules that matched at least one element (for colour census of unmatched rules)
  const ruleMatchesProductOnly = (r) => {
    let any = false;
    let nonProduct = false;
    for (const i of all) if (matches(r.selector, i.el)) { any = true; if (!i.product) nonProduct = true; }
    return any && !nonProduct;
  };

  const scale = canvas?.width && canvas?.height ? Math.min(canvas.width, canvas.height) / 1080 : 1;
  const vertical = !!canvas && canvas.height > canvas.width;

  return {
    projectDir, files, rules, fontFaces, scripts, vars, all, byEl, scale, vertical, canvas, resolve,
    info: (el) => byEl.get(el),
    ruleMatchesProductOnly,
    /** nearest declared value of a (inheritable) property, walking up the tree */
    inherited(el, prop) {
      for (let n = el; n && n.type === 'el'; n = n.parent) {
        const v = byEl.get(n)?.style[prop];
        if (v !== undefined) return v;
      }
      return undefined;
    },
    textsOf: (f) => textNodes(f.tree),
  };
}

/** data-lint-ignore="F1:reason; W4:reason" on the element or any ancestor. */
function ignoresOf(el) {
  const out = [];
  for (const n of [el, ...ancestors(el)]) {
    const v = n.attrs?.['data-lint-ignore'];
    if (!v) continue;
    for (const part of v.split(';')) {
      const i = part.indexOf(':');
      const rule = (i === -1 ? part : part.slice(0, i)).trim();
      const reason = i === -1 ? '' : part.slice(i + 1).trim();
      if (rule) out.push({ rule, reason, line: n.line });
    }
  }
  return out;
}

export { walk };
