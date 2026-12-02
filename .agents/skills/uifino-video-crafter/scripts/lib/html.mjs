// Small tolerant HTML tokenizer and tree builder. Enough for static lint of
// HyperFrames compositions (including <template> contents); not a full HTML5 parser.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style']);
const ENT = { nbsp: '\u00a0', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", mdash: '—', ndash: '–', hellip: '…' };

export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const cp = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    return ENT[e.toLowerCase()] ?? m;
  });
}

const lineAt = (src, i) => {
  let n = 1;
  for (let k = 0; k < i && k < src.length; k++) if (src.charCodeAt(k) === 10) n++;
  return n;
};

/**
 * Parse html into a tree. Node: {type:'el', tag, attrs, children, parent, line} or
 * {type:'text', text, parent, line}. Script/style bodies are kept as one text child
 * with raw=true so callers can inspect but never treat them as visible text.
 */
export function parseHtml(src) {
  const root = { type: 'el', tag: '#root', attrs: {}, children: [], parent: null, line: 1 };
  let cur = root;
  let i = 0;
  const push = (n) => { n.parent = cur; cur.children.push(n); return n; };
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt === -1) { if (i < src.length) push({ type: 'text', text: src.slice(i), line: lineAt(src, i) }); break; }
    if (lt > i) push({ type: 'text', text: src.slice(i, lt), line: lineAt(src, i) });
    if (src.startsWith('<!--', lt)) { const e = src.indexOf('-->', lt + 4); i = e === -1 ? src.length : e + 3; continue; }
    if (src[lt + 1] === '!' || src[lt + 1] === '?') { const e = src.indexOf('>', lt); i = e === -1 ? src.length : e + 1; continue; }
    if (src[lt + 1] === '/') {
      const e = src.indexOf('>', lt);
      const name = src.slice(lt + 2, e === -1 ? undefined : e).trim().toLowerCase();
      let p = cur;
      while (p && p !== root && p.tag !== name) p = p.parent;
      if (p && p !== root) cur = p.parent;
      i = e === -1 ? src.length : e + 1;
      continue;
    }
    const m = /^<([a-zA-Z][\w:-]*)/.exec(src.slice(lt, lt + 80));
    if (!m) { push({ type: 'text', text: '<', line: lineAt(src, lt) }); i = lt + 1; continue; }
    const tag = m[1].toLowerCase();
    // attributes
    let j = lt + m[0].length;
    const attrs = {};
    let selfClose = false;
    for (;;) {
      while (j < src.length && /\s/.test(src[j])) j++;
      if (j >= src.length) break;
      if (src[j] === '>') { j++; break; }
      if (src[j] === '/' && src[j + 1] === '>') { selfClose = true; j += 2; break; }
      if (src[j] === '/') { j++; continue; }
      const am = /^([^\s=>/]+)/.exec(src.slice(j, j + 200));
      if (!am) { j++; continue; }
      const name = am[1].toLowerCase();
      j += am[1].length;
      while (j < src.length && /\s/.test(src[j])) j++;
      let val = '';
      if (src[j] === '=') {
        j++;
        while (j < src.length && /\s/.test(src[j])) j++;
        if (src[j] === '"' || src[j] === "'") {
          const q = src[j];
          const e = src.indexOf(q, j + 1);
          val = src.slice(j + 1, e === -1 ? undefined : e);
          j = e === -1 ? src.length : e + 1;
        } else {
          const vm = /^[^\s>]+/.exec(src.slice(j));
          val = vm ? vm[0] : '';
          j += val.length;
        }
      }
      attrs[name] = decodeEntities(val);
    }
    const el = push({ type: 'el', tag, attrs, children: [], line: lineAt(src, lt) });
    i = j;
    if (RAW.has(tag) && !selfClose) {
      const re = new RegExp(`</${tag}\\s*>`, 'i');
      const rest = src.slice(i);
      const em = re.exec(rest);
      const body = em ? rest.slice(0, em.index) : rest;
      if (body) el.children.push({ type: 'text', text: body, raw: true, parent: el, line: lineAt(src, i) });
      el.bodyLine = lineAt(src, i);
      i += em ? em.index + em[0].length : rest.length;
      continue;
    }
    if (!VOID.has(tag) && !selfClose) cur = el;
  }
  return root;
}

export function* walk(node) {
  yield node;
  if (node.children) for (const c of node.children) yield* walk(c);
}

export const elements = (root) => [...walk(root)].filter((n) => n.type === 'el' && n.tag !== '#root');
export const ancestors = function* (n) { for (let p = n.parent; p; p = p.parent) yield p; };
export const hasAncestor = (n, pred) => { for (const a of ancestors(n)) if (a.type === 'el' && pred(a)) return true; return false; };

/** Visible text nodes: not script/style/head/title contents. */
export function textNodes(root) {
  const out = [];
  for (const n of walk(root)) {
    if (n.type !== 'text' || n.raw) continue;
    if (hasAncestor(n, (a) => ['head', 'title', 'script', 'style', 'noscript'].includes(a.tag))) continue;
    const t = decodeEntities(n.text).replace(/\s+/g, ' ').trim();
    if (t) out.push({ text: t, node: n, el: n.parent });
  }
  return out;
}
