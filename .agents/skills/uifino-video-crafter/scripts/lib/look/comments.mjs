import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { walkFiles } from '../project.mjs';

const BS = String.fromCharCode(92);
const HEADER = /来源：|Source:|SPDX-License-Identifier|Apache-2\.0/i;
const lineOf = (text, i, base) => base + (text.slice(0, i).match(/\n/g) || []).length;

export function scanCssComments(text, base = 1) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < text.length && text[j] !== c && text[j] !== '\n') j += text[j] === BS ? 2 : 1;
      i = j + 1;
    } else if (c === '/' && text[i + 1] === '*') {
      const e = text.indexOf('*/', i + 2);
      const end = e === -1 ? text.length : e + 2;
      out.push({ line: lineOf(text, i, base), text: text.slice(i, end), multiline: text.slice(i, end).includes('\n') });
      i = end;
    } else i++;
  }
  return out;
}

export function scanJsComments(text, base = 1) {
  const out = [];
  let i = 0;
  let prev = '';
  while (i < text.length) {
    const c = text[i];
    const n = text[i + 1];
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < text.length && text[j] !== c) { if (text[j] === BS) j++; else if (c !== '`' && text[j] === '\n') break; j++; }
      i = j + 1; prev = c;
    } else if (c === '/' && n === '/') {
      const e = text.indexOf('\n', i);
      const end = e === -1 ? text.length : e;
      out.push({ line: lineOf(text, i, base), text: text.slice(i, end), multiline: false });
      i = end;
    } else if (c === '/' && n === '*') {
      const e = text.indexOf('*/', i + 2);
      const end = e === -1 ? text.length : e + 2;
      out.push({ line: lineOf(text, i, base), text: text.slice(i, end), multiline: text.slice(i, end).includes('\n') });
      i = end;
    } else if (c === '/' && (prev === '' || '(,=:[!&|?{};+-*%<>~^'.includes(prev))) {
      let j = i + 1, cls = false;
      while (j < text.length && text[j] !== '\n') { if (text[j] === BS) j++; else if (text[j] === '[') cls = true; else if (text[j] === ']') cls = false; else if (text[j] === '/' && !cls) break; j++; }
      i = j + 1; prev = ')';
    } else {
      if (!/\s/.test(c)) prev = c;
      i++;
    }
  }
  return out;
}

export function commentRules(ctx, R) {
  const perFile = new Map();
  const add = (file, c) => { if (!perFile.has(file)) perFile.set(file, []); perFile.get(file).push(c); };
  for (const f of ctx.files) {
    const blocks = [];
    for (const m of f.src.matchAll(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)) {
      const start = m.index + m[0].indexOf('>') + 1;
      blocks.push({ start, end: start + m[2].length });
      const base = lineOf(f.src, start, 1);
      for (const c of (m[1].toLowerCase() === 'style' ? scanCssComments(m[2], base) : scanJsComments(m[2], base))) add(f.rel, c);
    }
    for (const m of f.src.matchAll(/<!--([\s\S]*?)-->/g)) {
      if (blocks.some((b) => m.index >= b.start && m.index < b.end)) continue;
      add(f.rel, { line: lineOf(f.src, m.index, 1), text: m[0], multiline: m[0].includes('\n') });
    }
  }
  for (const rel of walkFiles(ctx.projectDir, ['.css', '.js', '.mjs'])) {
    const text = readFileSync(join(ctx.projectDir, rel), 'utf8');
    for (const c of rel.endsWith('.css') ? scanCssComments(text) : scanJsComments(text)) add(rel, c);
  }
  for (const [file, list] of perFile) {
    list.sort((a, b) => a.line - b.line);
    let headerUsed = false;
    for (const c of list) {
      const isHeader = !c.multiline && HEADER.test(c.text);
      if (isHeader && !headerUsed) { headerUsed = true; continue; }
      const snippet = c.text.replace(/\s+/g, ' ').slice(0, 50);
      R.add('F16', 'fail', isHeader ? `second source/licence comment: ${snippet}` : `comment in entry code: ${snippet} (only one 来源：/Source:/SPDX/Apache-2.0 header line per file is allowed)`, { file, line: c.line });
    }
  }
}
