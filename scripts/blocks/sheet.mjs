/**
 * Contact sheets for review: one image with every state (sheet-states.png) and one with the
 * stress variants (sheet-stress.png), so a reviewer sees the whole block at a glance before
 * opening single shots.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TILE_MAX_HEIGHT = 900;

function tile(file, label, width) {
  return `<figure style="margin:0;width:${width}px"><figcaption>${label}</figcaption><div class="frame"><img src="${path.basename(file)}"></div></figure>`;
}

function page(title, body) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;padding:24px;background:#e9e9ec;font:13px/1.4 system-ui,sans-serif;color:#222}
h1{font-size:16px;margin:0 0 16px}
.row{display:flex;gap:16px;align-items:flex-start;margin-bottom:22px;flex-wrap:wrap}
figcaption{font-weight:600;margin-bottom:4px}
.frame{max-height:${TILE_MAX_HEIGHT}px;overflow:hidden;border:1px solid #c9c9cf;background:#fff}
img{display:block;width:100%}
</style></head><body><h1>${title}</h1>${body}</body></html>`;
}

async function render(browser, dir, name, html) {
  const htmlPath = path.join(dir, `${name}.html`);
  fs.writeFileSync(htmlPath, html);
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1640, height: 900, deviceScaleFactor: 1 });
  await tab.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
  await tab.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true });
  await tab.close();
  fs.rmSync(htmlPath);
}

export async function buildSheets(browser, dir, block, stressLabels) {
  const rows = block.examples.map((example) => {
    const tiles = [
      ["light", 1280, 560],
      ["dark", 1280, 560],
      ["light", 390, 190],
      ["dark", 390, 190]
    ]
      .map(([mode, width, shown]) => {
        const file = path.join(dir, `${example}-${mode}-${width}.png`);
        return fs.existsSync(file) ? tile(file, `${example} · ${mode} · ${width}`, shown) : "";
      })
      .join("");
    return `<div class="row">${tiles}</div>`;
  });
  await render(browser, dir, "sheet-states", page(`${block.name}: every example, light and dark, 1280 and 390`, rows.join("")));

  const stressTiles = stressLabels
    .map((label) => path.join(dir, `stress-${label}.png`))
    .filter((file) => fs.existsSync(file))
    .map((file) => tile(file, path.basename(file, ".png").replace("stress-", ""), 770));
  if (stressTiles.length) {
    await render(browser, dir, "sheet-stress", page(`${block.name}: default example under other skins, radius, density and Chinese copy`, `<div class="row">${stressTiles.join("")}</div>`));
  }
}
