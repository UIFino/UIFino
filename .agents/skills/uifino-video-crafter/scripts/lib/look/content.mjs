// Content rules: placeholder data (F10), unsourced claims (F14), network resources (F15).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { textNodes } from '../html.mjs';

const PLACEHOLDER = /(lorem ipsum|john doe|jane (doe|smith)|acme( corp)?|sarah chen|alex johnson|example\.com|your (company|name) here)/i;
const FAKE_AVATAR = /(pravatar|randomuser|ui-avatars|dicebear|picsum|placehold|unsplash\.com\/photos)/i;
const METRIC = /\b(99(\.9+)?%|10x|100x|\d+(,\d{3})*\+\s*(users|teams|customers))/i;
const REMOTE = /^(https?:)?\/\//i;

export function contentRules(ctx, R) {
  const hasClaims = existsSync(join(ctx.projectDir, 'claims.json'));
  for (const f of ctx.files) {
    for (const t of textNodes(f.tree)) {
      const info = ctx.info(t.el);
      if (!info) continue;
      const where = { info, line: t.node.line, file: f.rel };
      if (PLACEHOLDER.test(t.text)) R.add('F10', 'fail', `placeholder content: "${t.text.slice(0, 50)}"`, where);
      if (!info.product && METRIC.test(t.text)) R.add('F14', hasClaims ? 'warn' : 'fail', `unsourced-looking metric "${t.text.slice(0, 50)}" (list it in project/claims.json with a source)`, where);
    }
    for (const el of f.els) {
      const info = ctx.info(el);
      for (const [k, v] of Object.entries(el.attrs)) {
        if (!['src', 'href', 'poster', 'srcset', 'data-src'].includes(k)) continue;
        if (FAKE_AVATAR.test(v)) R.add('F10', 'fail', `stock/fake avatar or placeholder image URL: ${v}`, { info });
        if (REMOTE.test(v) && (k !== 'href' || el.tag === 'link')) R.add('F15', 'fail', `remote resource ${v} (renders must not touch the network; copy it into assets/)`, { info });
      }
      if (PLACEHOLDER.test(el.attrs.alt || '')) R.add('F10', 'fail', `placeholder alt text: ${el.attrs.alt}`, { info });
    }
  }
  for (const rule of ctx.rules) {
    for (const [k, v] of Object.entries(rule.decls)) {
      if (/url\(\s*["']?(https?:)?\/\//i.test(v)) R.add('F15', 'fail', `${k} loads a remote URL: ${v.slice(0, 80)}`, { file: rule.file, line: rule.line });
    }
  }
  for (const ff of ctx.fontFaces) {
    const src = ff.decls.src || '';
    if (/url\(\s*["']?(https?:)?\/\//i.test(src)) R.add('F15', 'fail', `@font-face loads a remote font: ${src.slice(0, 80)}`, { file: ff.file, line: ff.line });
  }
  for (const f of ctx.files) {
    const re = /@import\s+(?:url\()?["']?(https?:)?\/\/[^\s"')]+/gi;
    let m;
    while ((m = re.exec(f.src))) R.add('F15', 'fail', `@import of a remote stylesheet: ${m[0]}`, { file: f.rel, line: 1 });
  }
}
