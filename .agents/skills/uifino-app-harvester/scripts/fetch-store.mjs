#!/usr/bin/env node
// Usage: node fetch-store.mjs --id <slug> (--term "<App Store search>" | --app-id <trackId>) [--country us] [--force]
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
const WORK = path.join(ROOT, ".local", "app-catalog");
const FRAME_FPS = 2;

function parseArgs(argv) {
  const out = { id: "", term: "", appId: "", country: "us", force: false };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--id") out.id = argv[++i] ?? "";
    else if (a === "--term") out.term = argv[++i] ?? "";
    else if (a === "--app-id") out.appId = argv[++i] ?? "";
    else if (a === "--country") out.country = argv[++i] ?? "us";
    else if (a === "--force") out.force = true;
  }
  if (!out.id || (!out.term && !out.appId)) {
    console.error('usage: fetch-store.mjs --id <slug> (--term "<name>" | --app-id <trackId>) [--country us] [--force]');
    process.exit(2);
  }
  return out;
}

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function getText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000), redirect: "follow" });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function download(url, file) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
}

function run(cmd, args) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (d) => {
      stderr += String(d);
    });
    child.on("close", (code) => resolve({ code: code ?? 1, stderr }));
  });
}

async function lookup({ term, appId, country }) {
  if (appId) {
    const d = await getJson(`https://itunes.apple.com/lookup?id=${encodeURIComponent(appId)}&country=${country}`);
    return d.results?.[0] ?? null;
  }
  const q = new URLSearchParams({ term, entity: "software", country, limit: "5" });
  const d = await getJson(`https://itunes.apple.com/search?${q}`);
  return d.results?.[0] ?? null;
}

function fullRes(url) {
  return url.replace(/\/\d+x\d+bb\.(jpg|png|webp)$/, "/9999x9999bb.png");
}

function findPreviewPlaylists(html) {
  const urls = new Set();
  for (const m of html.matchAll(/"videoUrl":"(https:\/\/apptrailers\.itunes\.apple\.com\/[^"]+?\.m3u8)"/g)) {
    urls.add(m[1].replace(/\\u002F/g, "/"));
  }
  return [...urls];
}

function pickVariant(masterUrl, playlist) {
  const lines = playlist.split(/\r?\n/);
  const variants = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.startsWith("#EXT-X-STREAM-INF")) continue;
    const res = /RESOLUTION=(\d+)x(\d+)/.exec(line);
    const uri = lines[i + 1]?.trim();
    if (!res || !uri || uri.startsWith("#")) continue;
    variants.push({ w: Number(res[1]), h: Number(res[2]), url: new URL(uri, masterUrl).href });
  }
  variants.sort((a, b) => b.w * b.h - a.w * a.h);
  return variants;
}

async function fetchPreview(masterUrl, index, rawDir, framesDir) {
  const variants = pickVariant(masterUrl, await getText(masterUrl));
  const top = variants[0];
  if (!top) return { index, status: "no-variants" };
  if (top.w / top.h > 0.62) return { index, status: "not-iphone-portrait", w: top.w, h: top.h };
  const mp4 = path.join(rawDir, `preview-${index}.mp4`);
  for (const v of variants.filter((x) => x.w / x.h <= 0.62).slice(0, 3)) {
    const dl = await run("ffmpeg", ["-v", "error", "-y", "-i", v.url, "-map", "0:v:0", "-c", "copy", mp4]);
    if (dl.code !== 0 || !existsSync(mp4)) continue;
    const ex = await run("ffmpeg", [
      "-v", "error", "-y", "-threads", "2", "-i", mp4,
      "-vf", `fps=${FRAME_FPS}`, "-q:v", "2",
      path.join(framesDir, `p${index}-%04d.jpg`)
    ]);
    if (ex.code !== 0) return { index, status: "frame-extract-failed", error: ex.stderr.slice(0, 300) };
    const frames = (await readdir(framesDir)).filter((f) => f.startsWith(`p${index}-`)).length;
    return { index, status: "ok", w: v.w, h: v.h, frames, fps: FRAME_FPS, playlist: masterUrl };
  }
  return { index, status: "download-failed" };
}

async function main() {
  const args = parseArgs(process.argv);
  const dir = path.join(WORK, args.id);
  if (existsSync(path.join(dir, "store.json")) && !args.force) {
    console.log(`${args.id}: already fetched (use --force to refetch)`);
    return;
  }
  await rm(dir, { recursive: true, force: true });
  const rawDir = path.join(dir, "raw");
  const framesDir = path.join(dir, "frames");
  await mkdir(rawDir, { recursive: true });
  await mkdir(framesDir, { recursive: true });

  const app = await lookup(args);
  if (!app) {
    console.error(`${args.id}: no App Store match`);
    process.exit(3);
  }

  const shots = app.screenshotUrls ?? [];
  const shotFiles = [];
  for (let i = 0; i < shots.length; i += 1) {
    const file = `shot-${String(i + 1).padStart(2, "0")}.png`;
    await download(fullRes(shots[i]), path.join(rawDir, file));
    shotFiles.push(file);
  }
  if (app.artworkUrl512) await download(app.artworkUrl512.replace(/\/\d+x\d+bb\.(jpg|png)$/, "/1024x1024bb.png"), path.join(dir, "icon.png"));

  const pageUrl = `https://apps.apple.com/${args.country}/app/id${app.trackId}`;
  let previews = [];
  try {
    const playlists = findPreviewPlaylists(await getText(pageUrl));
    for (let i = 0; i < playlists.length; i += 1) {
      previews.push(await fetchPreview(playlists[i], i + 1, rawDir, framesDir));
    }
  } catch (err) {
    previews = [{ index: 0, status: "page-fetch-failed", error: String(err).slice(0, 200) }];
  }

  const store = {
    id: args.id,
    fetchedAt: new Date().toISOString(),
    country: args.country,
    trackId: app.trackId,
    name: app.trackName,
    seller: app.sellerName ?? app.artistName,
    genre: app.primaryGenreName,
    storeUrl: app.trackViewUrl?.split("?")[0] ?? pageUrl,
    sellerUrl: app.sellerUrl ?? null,
    rating: app.averageUserRating ?? null,
    version: app.version ?? null,
    shots: shotFiles,
    previews
  };
  await writeFile(path.join(dir, "store.json"), `${JSON.stringify(store, null, 2)}\n`);
  const okPreviews = previews.filter((p) => p.status === "ok");
  console.log(
    `${args.id}: ${app.trackName} | ${app.primaryGenreName} | shots ${shotFiles.length} | previews ${okPreviews.length}/${previews.length}` +
      (okPreviews.length ? ` (${okPreviews.map((p) => `${p.w}x${p.h} ${p.frames}f`).join(", ")})` : "")
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
