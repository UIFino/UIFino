#!/usr/bin/env node
// Usage: node build-review.mjs  →  .local/app-catalog/review/index.html
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(SKILL, "../../..");
const WORK = path.join(ROOT, ".local", "app-catalog");
const OUT = path.join(WORK, "review");

const readJson = async (file, fallback) => (existsSync(file) ? JSON.parse(await readFile(file, "utf8")) : fallback);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

async function loadApp(target) {
  const dir = path.join(WORK, target.id);
  const store = await readJson(path.join(dir, "store.json"), null);
  if (!store) return null;
  const cands = await readJson(path.join(dir, "cands.json"), []);
  const picks = await readJson(path.join(dir, "picks.json"), null);
  const manifest = await readJson(path.join(dir, "final", "manifest.json"), null);
  return { target, store, cands, picks, manifest };
}

function stats(app) {
  const screens = app.manifest?.screens ?? [];
  const videoOk = app.store.previews.filter((p) => p.status === "ok").length;
  return {
    shots: app.store.shots.length,
    video: videoOk ? `${videoOk} 条录屏` : app.store.previews.length ? "有，不可用" : "无",
    cands: app.cands.length,
    picked: screens.length,
    full: screens.filter((s) => !s.partial).length,
    fromVideo: screens.filter((s) => s.source === "video").length,
    verdict: app.manifest?.verdict ?? (app.picks ? "待定稿" : "待挑图")
  };
}

function verdictLabel(v) {
  return { pass: "通过", skip: "跳过", 待定稿: "待定稿", 待挑图: "待挑图" }[v] ?? v;
}

function section(app, types) {
  const rel = (f) => `../${app.target.id}/${f}`;
  const s = stats(app);
  const screens = app.manifest?.screens ?? [];
  const originals = app.store.shots.map((f) => `<img class="orig" loading="lazy" src="${rel(`raw/${f}`)}" alt="">`).join("");
  const finals = screens
    .map(
      (sc) => `<figure class="screen${sc.theme === "dark" ? " dark" : ""}">
  <img loading="lazy" src="${rel(sc.file)}" alt="${esc(sc.titleEn)}">
  <figcaption><b>${esc(sc.titleZh)}</b><span>${esc(types[sc.type]?.zh ?? sc.type)} · ${sc.source === "video" ? "录屏" : "商店图"}${sc.partial ? " · 不完整" : ""}</span></figcaption>
</figure>`
    )
    .join("\n");
  const reason = app.manifest?.verdict === "skip" ? app.picks?.skipReason : app.picks?.note;
  return `<section id="${esc(app.target.id)}">
  <header>
    <img class="icon" src="${rel("icon.png")}" alt="">
    <div><h2>${esc(app.target.name)}</h2><p>${esc(app.store.genre)} · <a href="${esc(app.store.storeUrl)}">App Store</a></p></div>
    <span class="verdict ${esc(s.verdict)}">${verdictLabel(s.verdict)}</span>
  </header>
  ${reason ? `<p class="reason">${esc(reason)}</p>` : ""}
  <h3>商店原图 ${s.shots} 张 · 预览视频 ${s.video}</h3>
  <div class="row">${originals}</div>
  <h3>裁出的界面 ${s.picked} 张（完整 ${s.full}，来自录屏 ${s.fromVideo}）</h3>
  <div class="row screens">${finals || '<p class="none">无</p>'}</div>
</section>`;
}

async function main() {
  const targets = await readJson(path.join(SKILL, "targets.json"), []);
  const types = await readJson(path.join(SKILL, "screen-types.json"), {});
  const order = { pass: 0, 待定稿: 1, 待挑图: 2, skip: 3 };
  const apps = (await Promise.all(targets.map(loadApp)))
    .filter(Boolean)
    .sort((a, b) => order[stats(a).verdict] - order[stats(b).verdict] || stats(b).picked - stats(a).picked);
  const rows = apps
    .map((a) => {
      const s = stats(a);
      return `<tr><td><a href="#${esc(a.target.id)}">${esc(a.target.name)}</a></td><td>${s.shots}</td><td>${s.video}</td><td>${s.picked}</td><td>${s.full}</td><td class="verdict ${esc(s.verdict)}">${verdictLabel(s.verdict)}</td></tr>`;
    })
    .join("\n");
  const pass = apps.filter((a) => a.manifest?.verdict === "pass").length;
  const decided = apps.filter((a) => a.manifest).length;
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>App 图鉴取图试验</title>
<style>
:root { --radius: 14px; --bg: #f4f4f5; --ink: #18181b; --muted: #71717a; --line: #e4e4e7; }
* { box-sizing: border-box; }
body { margin: 0; font: 14px/1.5 system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background: var(--bg); color: var(--ink); }
main { max-width: 1440px; margin: 0 auto; padding: 40px 32px 80px; }
h1 { font-size: 28px; margin: 0 0 8px; }
.lead { color: var(--muted); margin: 0 0 24px; }
table { border-collapse: collapse; background: #fff; border-radius: var(--radius); overflow: hidden; margin-bottom: 48px; }
th, td { padding: 8px 16px; text-align: left; border-bottom: 1px solid var(--line); white-space: nowrap; }
th { font-weight: 600; color: var(--muted); }
td a { color: inherit; }
.verdict.pass { color: #15803d; } .verdict.skip { color: #b91c1c; }
section { background: #fff; border-radius: var(--radius); padding: 24px; margin-bottom: 24px; }
section header { display: flex; align-items: center; gap: 12px; }
section header .verdict { margin-left: auto; font-weight: 600; }
.icon { width: 44px; height: 44px; border-radius: 10px; }
h2 { font-size: 18px; margin: 0; } h2 + p { margin: 0; color: var(--muted); }
h2 + p a { color: inherit; }
h3 { font-size: 13px; font-weight: 600; color: var(--muted); margin: 20px 0 8px; }
.reason { margin: 12px 0 0; color: var(--muted); }
.row { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; }
.orig { height: 220px; border-radius: 6px; flex: none; }
.screen { margin: 0; flex: none; width: 230px; }
.screen img { width: 100%; max-height: 500px; object-fit: cover; object-position: top; border-radius: var(--radius); border: 1px solid var(--line); display: block; }
.screen figcaption { padding: 6px 2px 0; display: flex; flex-direction: column; }
.screen figcaption span { color: var(--muted); font-size: 12px; }
.none { color: var(--muted); }
</style>
</head>
<body>
<main>
<h1>App 图鉴取图试验</h1>
<p class="lead">${apps.length} 个 app，已定 ${decided} 个，通过 ${pass} 个。通过标准：至少 5 张干净界面、3 种页面类型。</p>
<table>
<thead><tr><th>App</th><th>商店图</th><th>预览视频</th><th>选中</th><th>完整屏</th><th>结论</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
${apps.map((a) => section(a, types)).join("\n")}
</main>
</body>
</html>
`;
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, "index.html"), html);
  console.log(`review: ${path.join(OUT, "index.html")} (${apps.length} apps, ${pass} pass)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
