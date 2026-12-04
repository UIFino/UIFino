#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { GENERATORS_DIR, ROOT, errorMessage, escapeHtml, isKebabId, loadToolsRegistry } from "./lib.mjs";

const OUT_DIR = path.join(ROOT, ".tmp/tool-sheets");
const THEMES = { dark: "深色", light: "浅色" };

function style(declarations) {
  return escapeHtml(declarations.map(([property, value]) => `${property}: ${value};`).join(" "));
}

function renderTile(tool, preset, engine, resolveParams) {
  try {
    const { stage, subject } = engine.render(resolveParams(engine.params, preset.values));
    if (!Array.isArray(stage) || !stage.length) throw new Error("stage 不能为空");
    const subjectHtml = subject
      ? `<div class="center"><div style="${style(subject.declarations)}">${escapeHtml(subject.text ?? "")}</div></div>`
      : "";
    const label = `${preset.name.zh} · ${preset.id}`;
    return `      <figure>
        <div class="frame"><div class="stage" style="${style(stage)}">${subjectHtml}</div></div>
        <figcaption title="${escapeHtml(label)}">${escapeHtml(preset.name.zh)} <code>${escapeHtml(preset.id)}</code></figcaption>
      </figure>`;
  } catch (error) {
    throw new Error(`${GENERATORS_DIR}/${tool.id}/index.ts: 预设 ${preset.id} 渲染失败：${errorMessage(error)}`);
  }
}

function html(title, theme, width, body) {
  return `<!doctype html>
<html lang="zh-CN" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    :root { color-scheme: light; --canvas: #f5f4f0; --ink: #242424; --muted: #575650; --line: #cbc9c2; }
    :root[data-theme="dark"] { color-scheme: dark; --canvas: #161618; --ink: #f2f2f3; --muted: #bcbcc0; --line: #3d3d42; }
    body { margin: 0; background: var(--canvas); color: var(--ink); font: 14px/1.5 system-ui, sans-serif; }
    main { max-width: ${width}px; margin: 0 auto; padding: 24px clamp(8px, 2vw, 24px); }
    h1 { margin: 10px 0 16px; font-size: 24px; }
    h2 { margin: 0 0 4px; font-size: 16px; }
    a { color: inherit; text-underline-offset: 3px; }
    nav a + a { margin-inline-start: 16px; }
    .grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px clamp(4px, 1vw, 16px); }
    figure { min-width: 0; margin: 0; }
    .frame { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border: 1px solid var(--line); }
    .stage, .center { position: absolute; inset: 0; }
    .center { display: grid; place-items: center; }
    figcaption { padding-top: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    code { color: var(--muted); font-size: 12px; }
    .overview { padding: 12px 0; border-top: 1px solid var(--line); }
  </style>
</head>
<body>
  <main>
${body}
  </main>
</body>
</html>
`;
}

function buildPages(tools, engines, resolveParams, width) {
  const pages = new Map();
  const overview = [];
  for (const tool of tools) {
    if (!isKebabId(tool.id) || pages.has(`${tool.id}-dark`)) {
      throw new Error(`${GENERATORS_DIR}/index.ts: 工具 ID 无效或重复：${JSON.stringify(tool.id)}`);
    }
    const engine = Object.hasOwn(engines, tool.engine) ? engines[tool.engine] : undefined;
    if (!engine) throw new Error(`${GENERATORS_DIR}/${tool.id}/index.ts: 引擎 ${JSON.stringify(tool.engine)} 未登记`);
    const tiles = tool.presets.map((preset) => renderTile(tool, preset, engine, resolveParams)).join("\n");
    const name = escapeHtml(tool.name.zh);
    for (const [theme, label] of Object.entries(THEMES)) {
      const other = theme === "dark" ? "light" : "dark";
      pages.set(`${tool.id}-${theme}`, html(`${tool.name.zh} · ${label}`, theme, width, `    <nav aria-label="对照页"><a href="index.html">总览</a><a href="${tool.id}-${other}.html">${THEMES[other]}</a></nav>
    <section aria-labelledby="tool-title">
      <h1 id="tool-title">${name}</h1>
      <div class="grid">
${tiles}
      </div>
    </section>`));
    }
    overview.push(`    <section class="overview">
      <h2>${name} <code>${tool.id}</code></h2>
      <nav aria-label="${name}"><a href="${tool.id}-dark.html">${THEMES.dark}</a><a href="${tool.id}-light.html">${THEMES.light}</a></nav>
    </section>`);
  }
  return { pages, index: html("工具预设对照", "light", width, `    <h1>工具预设对照</h1>\n${overview.join("\n")}`) };
}

async function shoot(names, width) {
  const executablePath = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  if (!fs.existsSync(executablePath)) throw new Error(`找不到 Chrome：${executablePath}。请设置 CHROME_PATH。`);
  const { default: puppeteer } = await import("puppeteer-core");
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--hide-scrollbars"] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    for (const name of names) {
      const url = pathToFileURL(path.join(OUT_DIR, `${name}.html`));
      await page.goto(url.href, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(OUT_DIR, `${name}.png`), fullPage: true });
    }
  } finally {
    await browser.close();
  }
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { shot: { type: "boolean" }, width: { type: "string", default: "1440" } }
  });
  const width = Number(values.width);
  if (!/^[0-9]+$/.test(values.width) || !Number.isSafeInteger(width) || width < 1) {
    throw new Error("--width 必须是正整数。");
  }
  const { GENERATOR_TOOLS, TOOL_ENGINES, resolveParams } = await loadToolsRegistry();
  const selected = new Set(positionals);
  for (const id of selected) {
    if (!GENERATOR_TOOLS.some((tool) => tool.id === id)) throw new Error(`未知工具 ${JSON.stringify(id)}`);
  }
  const tools = GENERATOR_TOOLS.filter((tool) => !selected.size || selected.has(tool.id));
  const { pages, index } = buildPages(tools, TOOL_ENGINES, resolveParams, width);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [name, content] of pages) fs.writeFileSync(path.join(OUT_DIR, `${name}.html`), content);
  fs.writeFileSync(path.join(OUT_DIR, "index.html"), index);
  console.log(`已生成 ${pages.size} 个对照页和总览：.tmp/tool-sheets/index.html`);
  if (values.shot) {
    await shoot(pages.keys(), width);
    console.log(`已截图 ${pages.size} 张：.tmp/tool-sheets/`);
  }
}

try {
  await main();
} catch (error) {
  console.error(errorMessage(error));
  process.exitCode = 1;
}
