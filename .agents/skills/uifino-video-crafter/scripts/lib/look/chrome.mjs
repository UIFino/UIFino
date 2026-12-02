// Fake browser / window chrome (F4a-d, W21).
import { parseColor } from '../css.mjs';
import { textNodes } from '../html.mjs';
import { parseRadius, sizeOf } from './values.mjs';

const CHROME_NAME = /(chrome|traffic|titlebar|title-bar|window-?(controls?|bar|frame)|url-?bar|address-?bar|omnibox|browser-?(frame|bar|chrome|mock|window)|tab-?strip|mac-?dots?|fake-?(browser|window))/i;
const SRC_PROPS = /(showChrome|chromeTitle|ChromeBar|BrowserFrame)/;
const TRAFFIC = ['ff5f57', 'febc2e', '28c840', 'ff605c', 'ffbd44', '00ca4e', 'fc605c', 'fdbc40', '34c749'];
const URLISH = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

export function chromeRules(ctx, R) {
  for (const info of ctx.all) {
    const names = `${info.el.attrs.class || ''} ${info.el.attrs.id || ''} ${info.el.attrs['data-name'] || ''}`;
    if (CHROME_NAME.test(names)) R.add('F4a', 'fail', `class/id "${names.trim()}" names a fake window chrome`, { info });
    // F4c: three or more equal small circles under one parent
    const circles = info.el.children.filter((c) => {
      if (c.type !== 'el') return false;
      const ci = ctx.info(c);
      if (!ci) return false;
      const { w, h } = sizeOf(ci.style, ctx.canvas);
      const r = parseRadius(ci.style);
      return w && h && w === h && w >= 6 && w <= 16 && r && (r.maxPct >= 50 || r.maxPx >= w / 2 - 1);
    });
    if (circles.length >= 3 && new Set(circles.map((c) => ctx.info(c).style.width)).size === 1) {
      R.add('F4c', 'fail', `${circles.length} equal small circles side by side (window traffic-light dots)`, { info });
    }
    // F4d: traffic-light colours
    for (const v of [...Object.values(info.style), info.el.attrs.fill, info.el.attrs.stroke]) {
      if (!v) continue;
      const re = /#[0-9a-f]{6}\b|rgba?\([^)]*\)/gi;
      let m;
      while ((m = re.exec(v))) {
        const c = parseColor(m[0]);
        if (!c) continue;
        const hex = [c.r, c.g, c.b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
        if (TRAFFIC.includes(hex)) R.add('F4d', 'fail', `traffic-light colour ${m[0]} (red/yellow/green window dots)`, { info });
      }
    }
  }
  for (const f of ctx.files) {
    if (SRC_PROPS.test(f.src)) R.add('F4b', 'fail', 'source mentions a browser-frame prop (showChrome / chromeTitle / ChromeBar / BrowserFrame)', { file: f.rel, line: 1 });
    for (const t of textNodes(f.tree)) {
      if (!URLISH.test(t.text)) continue;
      const info = ctx.info(t.el);
      if (!info || info.endcard) continue;
      const parent = t.el.parent?.type === 'el' ? ctx.info(t.el.parent) : null;
      const pr = (parent && parseRadius(parent.style)) || parseRadius(info.style);
      if (pr?.nonZero && !info.product) R.add('F4d', 'fail', `URL "${t.text}" inside a rounded bar (fake address bar)`, { info, line: t.node.line });
      else R.add('W21', 'warn', `URL-style text "${t.text}" outside the end card`, { info, line: t.node.line });
    }
  }
}
