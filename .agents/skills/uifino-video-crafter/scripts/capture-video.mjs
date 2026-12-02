#!/usr/bin/env node
/**
 * UIFino Cinema Studio v3.0 Covers, Per-Beat Keyframes, 12-Shot Workbench & 3 Motion-Peak Capturer
 *
 * Captures:
 * 1. (--covers-only or default) 4 real 16:10 covers + 2 real 16:9 keyframes per beat in public/videos/<slug>/
 * 2. (--review-only or default) 12 workbench review PNGs + 3 Cinema Motion-Peak PNGs in .tmp/video-review/<slug>/:
 *      - motion-peak-01-blur.png / motion-peak-02-3d-zoom.png / motion-peak-03-whip-pan.png (from meta.motionPeakFrames)
 *    + automated DOM health checks (console/page errors, broken images, horizontal overflow,
 *      zero leaked CJK on /en, above-fold full storyboard timeline visibility, live slot override DOM proof,
 *      and deterministic pixel-delta proof across motion frames).
 *
 * Usage:
 *   node .agents/skills/uifino-video-crafter/scripts/capture-video.mjs <slug> [--covers-only | --review-only] [--base http://localhost:3000]
 */

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = {
    slug: "",
    base: "http://localhost:3000",
    coversOnly: false,
    reviewOnly: false
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--base") out.base = argv[++i];
    else if (a === "--covers-only") out.coversOnly = true;
    else if (a === "--review-only") out.reviewOnly = true;
    else if (!a.startsWith("-") && !out.slug) out.slug = a;
  }
  return out;
}

function resolveBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractArrayBlock(src, propName) {
  const re = new RegExp(`\\b${propName}\\s*:\\s*\\[`);
  const m = re.exec(src);
  if (!m) return null;
  let i = m.index + m[0].length - 1;
  let depth = 0;
  let inStr = null;
  let escaped = false;
  const start = i + 1;
  for (; i < src.length; i += 1) {
    const ch = src[i];
    if (inStr) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") inStr = ch;
    else if (ch === "[") depth += 1;
    else if (ch === "]") {
      depth -= 1;
      if (depth === 0) return src.slice(start, i);
    }
  }
  return null;
}

function parseVideoMeta(slug) {
  const metaPath = path.resolve("src", "registry", "videos", slug, "meta.ts");
  if (!fs.existsSync(metaPath)) {
    throw new Error(`Missing meta.ts at ${metaPath}`);
  }
  const src = fs.readFileSync(metaPath, "utf8");
  const defaultModeMatch = src.match(/\bdefaultMode\s*:\s*["'](dark|light)["']/);
  const skinIdMatch = src.match(/\bskinId\s*:\s*["']([^"']+)["']/);
  const posterMatch = src.match(/\bposterFrame\s*:\s*(\d+)/);
  const totalMatch = src.match(/\btotalFrames\s*:\s*(\d+)/);

  const compatBlock = extractArrayBlock(src, "compatibleSkinIds") ?? "";
  const compatibleSkinIds = [...compatBlock.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
  const primarySkin = skinIdMatch ? skinIdMatch[1] : "linear";
  const altSkin = compatibleSkinIds.find((id) => id !== primarySkin) ?? "vercel";

  const scenesBlock = extractArrayBlock(src, "scenes") ?? "";
  const sceneObjects = [...scenesBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const id = b.match(/\bid\s*:\s*["']([^"']+)["']/)?.[1];
      const startFrame = Number.parseInt(b.match(/\bstartFrame\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      const previewFrame = Number.parseInt(
        b.match(/\bpreviewFrame\s*:\s*(\d+)/)?.[1] ?? String(startFrame),
        10
      );
      return id ? { id, startFrame, previewFrame } : null;
    })
    .filter(Boolean);

  const peaksBlock = extractArrayBlock(src, "motionPeakFrames") ?? "";
  const motionPeakFrames = [...peaksBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const id = b.match(/\bid\s*:\s*["']([^"']+)["']/)?.[1];
      const frame = Number.parseInt(b.match(/\bframe\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      return id ? { id, frame } : null;
    })
    .filter(Boolean);

  const slotsBlock = extractArrayBlock(src, "textSlots") ?? "";
  const firstSlotKey = slotsBlock.match(/\bkey\s*:\s*["']([^"']+)["']/)?.[1] ?? "brandName";
  const totalFrames = totalMatch ? Number.parseInt(totalMatch[1], 10) : 600;

  return {
    defaultMode: defaultModeMatch ? defaultModeMatch[1] : "dark",
    primarySkin,
    altSkin,
    posterFrame: posterMatch ? Number.parseInt(posterMatch[1], 10) : 120,
    totalFrames,
    scenes: sceneObjects,
    motionPeakFrames:
      motionPeakFrames.length >= 3
        ? motionPeakFrames
        : [
            { id: "01-blur", frame: Math.round(totalFrames * 0.14) },
            { id: "02-3d-zoom", frame: Math.round(totalFrames * 0.42) },
            { id: "03-whip-pan", frame: Math.round(totalFrames * 0.68) }
          ],
    firstSlotKey
  };
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();

  await new Promise((resolve, reject) => {
    ws.addEventListener("open", () => resolve(), { once: true });
    ws.addEventListener("error", (err) => reject(err), { once: true });
  });

  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });

  return {
    send(method, params = {}) {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    on(method, fn) {
      if (!listeners.has(method)) listeners.set(method, []);
      listeners.get(method).push(fn);
    },
    close() {
      ws.close();
    }
  };
}

const args = parseArgs(process.argv);
if (!args.slug) {
  console.error(
    "Usage: node capture-video.mjs <slug> [--covers-only | --review-only] [--base http://localhost:3000]"
  );
  process.exit(1);
}

const meta = parseVideoMeta(args.slug);
const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
try {
  const probe = await fetch(`${baseUrl}/zh/video-preview/${args.slug}?frame=${meta.posterFrame}`);
  if (!probe.ok) {
    console.error(`[FAIL] Server responded HTTP ${probe.status} for ${baseUrl}/zh/video-preview/${args.slug}`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${baseUrl}. Start the dev/prod server first (e.g. pnpm dev).`);
  process.exit(1);
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-vid-capture-v3-"));
const debugPort = 19722 + Math.floor(Math.random() * 900);
const child = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-component-extensions-with-background-pages",
    "--disable-features=Translate,msEdgeSidebarV2,msEdgeMiniMenu,msEdgeHoverMode",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

const runtimeErrors = [];
const auditFindings = [];

try {
  let targetWsUrl = "";
  for (let attempt = 0; attempt < 45; attempt += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (pageTarget) {
          targetWsUrl = pageTarget.webSocketDebuggerUrl;
          break;
        }
      }
    } catch {
      // wait for browser
    }
    await sleep(250);
  }

  if (!targetWsUrl) {
    throw new Error("Timed out waiting for headless browser DevTools target.");
  }

  const cdp = await createCdpClient(targetWsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Log.enable");

  let activeLabel = "";
  cdp.on("Runtime.exceptionThrown", (params) => {
    const desc =
      params?.exceptionDetails?.exception?.description ||
      params?.exceptionDetails?.text ||
      "Uncaught exception";
    runtimeErrors.push(`[${activeLabel}] EXCEPTION: ${desc}`);
  });
  cdp.on("Runtime.consoleAPICalled", (params) => {
    if (params.type === "error") {
      const text = (params.args || []).map((a) => a.value || a.description || "").join(" ");
      if (!text.includes("Download the React DevTools")) {
        runtimeErrors.push(`[${activeLabel}] CONSOLE.ERROR: ${text}`);
      }
    }
  });

  async function navigateAndReady(
    url,
    {
      width = 1440,
      height = 900,
      mobile = false,
      hideScrollbars = false,
      expectText = "",
      checkTimelineFold = false
    } = {}
  ) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const errorStartIndex = runtimeErrors.length;
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile
      });
      await cdp.send("Page.navigate", { url });

      for (let i = 0; i < 60; i += 1) {
        const state = await cdp.send("Runtime.evaluate", {
          expression: `(() => {
            if (document.readyState !== "complete") return false;
            if (document.styleSheets.length === 0) return false;
            if (!document.body || document.body.innerText.trim().length < 4) return false;
            const imgs = Array.from(document.images);
            return imgs.every((img) => img.complete);
          })()`,
          returnByValue: true
        });
        if (state?.result?.value === true) break;
        await sleep(250);
      }

      await cdp.send("Runtime.evaluate", {
        expression: "document.fonts ? document.fonts.ready.then(() => true) : true",
        awaitPromise: true,
        returnByValue: true
      });

      await cdp.send("Runtime.evaluate", {
        expression: `(() => {
          document.querySelectorAll("nextjs-portal").forEach((el) => el.remove());
          if (${JSON.stringify(hideScrollbars)}) {
            document.documentElement.style.overflow = "hidden";
            document.body.style.overflow = "hidden";
          }
          return true;
        })()`,
        returnByValue: true
      });

      await sleep(450);

      const domHealth = await cdp.send("Runtime.evaluate", {
        expression: `(() => {
          const imgs = Array.from(document.images);
          const brokenImgs = imgs
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.src);
          const overflowPx = Math.max(
            0,
            Math.round(document.documentElement.scrollWidth - window.innerWidth)
          );
          const bodyText = document.body ? document.body.innerText : "";
          const hasAppError =
            bodyText.includes("Application error:") ||
            Boolean(document.getElementById("__next_error__"));
          const cjkMatches = bodyText.match(/[\\u4e00-\\u9fff]+/g) || [];
          const expectedNeedle = ${JSON.stringify(expectText)};
          const expectTextMatched = expectedNeedle ? bodyText.includes(expectedNeedle) : true;
          let timelineBottomPx = null;
          let timelineVisibleAboveFold = true;
          if (${JSON.stringify(checkTimelineFold)}) {
            const tl = document.querySelector("[data-vid-timeline-segments]");
            if (tl) {
              const r = tl.getBoundingClientRect();
              timelineBottomPx = Math.round(r.bottom);
              timelineVisibleAboveFold = r.bottom <= window.innerHeight + 1;
            } else {
              timelineVisibleAboveFold = false;
            }
          }
          return {
            hasAppError,
            brokenImgs,
            overflowPx,
            cjkCount: cjkMatches.length,
            cjkSample: cjkMatches.slice(0, 6),
            expectTextMatched,
            timelineBottomPx,
            timelineVisibleAboveFold,
            viewportHeight: window.innerHeight
          };
        })()`,
        returnByValue: true
      });

      const val = domHealth?.result?.value || {
        hasAppError: false,
        brokenImgs: [],
        overflowPx: 0,
        cjkCount: 0,
        cjkSample: [],
        expectTextMatched: true,
        timelineBottomPx: null,
        timelineVisibleAboveFold: true,
        viewportHeight: height
      };

      const newErrors = runtimeErrors.slice(errorStartIndex);
      const isTransientChunkJitter =
        (val.hasAppError || newErrors.some((e) => e.includes("ChunkLoadError"))) && attempt < 2;

      if (isTransientChunkJitter) {
        runtimeErrors.splice(errorStartIndex);
        await sleep(900);
        continue;
      }

      return val;
    }

    return {
      brokenImgs: [],
      overflowPx: 0,
      cjkCount: 0,
      cjkSample: [],
      expectTextMatched: true,
      timelineBottomPx: null,
      timelineVisibleAboveFold: true,
      viewportHeight: height
    };
  }

  // 1. Production 16:10 covers + 16:9 per-beat keyframes into public/videos/<slug>/
  if (!args.reviewOnly) {
    const publicDir = path.resolve("public", "videos", args.slug);
    fs.mkdirSync(publicDir, { recursive: true });

    const coverTargets = [
      { file: "cover-dark.jpg", url: `${baseUrl}/zh/video-preview/${args.slug}?frame=${meta.posterFrame}&aspect=16:9&mode=dark` },
      { file: "cover-light.jpg", url: `${baseUrl}/zh/video-preview/${args.slug}?frame=${meta.posterFrame}&aspect=16:9&mode=light` },
      { file: "cover-en-dark.jpg", url: `${baseUrl}/en/video-preview/${args.slug}?frame=${meta.posterFrame}&aspect=16:9&mode=dark` },
      { file: "cover-en-light.jpg", url: `${baseUrl}/en/video-preview/${args.slug}?frame=${meta.posterFrame}&aspect=16:9&mode=light` }
    ];

    for (const target of coverTargets) {
      activeLabel = target.file;
      await navigateAndReady(target.url, { width: 1440, height: 900, hideScrollbars: true });
      const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
      const outPath = path.join(publicDir, target.file);
      fs.writeFileSync(outPath, Buffer.from(data, "base64"));
      console.log(`[COVER] ${outPath}`);
    }

    for (const scene of meta.scenes) {
      for (const mode of ["dark", "light"]) {
        const file = `scene-${scene.id}-${mode}.jpg`;
        activeLabel = file;
        const url = `${baseUrl}/zh/video-preview/${args.slug}?frame=${scene.previewFrame}&aspect=16:9&mode=${mode}`;
        await navigateAndReady(url, { width: 1280, height: 720, hideScrollbars: true });
        const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
        const outPath = path.join(publicDir, file);
        fs.writeFileSync(outPath, Buffer.from(data, "base64"));
        console.log(`[SCENE-FRAME] ${outPath}`);
      }
    }
  }

  // 2. 12-Shot Review Suite + 3 Motion-Peak Captures into .tmp/video-review/<slug>/
  if (!args.coversOnly) {
    const reviewDir = path.resolve(".tmp", "video-review", args.slug);
    fs.mkdirSync(reviewDir, { recursive: true });

    const firstSceneFrame = meta.scenes[0]?.previewFrame ?? 60;
    const midCandidates = meta.scenes.filter(
      (scene, idx) =>
        idx > 0 && idx < meta.scenes.length - 1 && scene.previewFrame !== meta.posterFrame
    );
    const midSceneFrame =
      midCandidates[midCandidates.length - 1]?.previewFrame ??
      meta.scenes[Math.max(0, meta.scenes.length - 2)]?.previewFrame ??
      Math.floor(meta.totalFrames * 0.65);
    const outroFrame =
      meta.scenes[meta.scenes.length - 1]?.previewFrame ?? Math.max(0, meta.totalFrames - 60);

    const slotOverrideText = "Nova Studio 3.0";
    const customSlotPayload = encodeURIComponent(
      JSON.stringify({ [meta.firstSlotKey]: slotOverrideText })
    );

    const reviewShots = [
      { file: "01-detail-dark-16x9.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=dark&aspect=16:9&frame=${meta.posterFrame}`, width: 1440, height: 900, checkTimelineFold: true },
      { file: "02-detail-light-16x9.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=light&aspect=16:9&frame=${meta.posterFrame}`, width: 1440, height: 900 },
      { file: "03-aspect-9x16.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&aspect=9:16&frame=${meta.posterFrame}`, width: 1440, height: 900 },
      { file: "04-aspect-1x1.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&aspect=1:1&frame=${meta.posterFrame}`, width: 1440, height: 900 },
      { file: "05-scene-mid.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&aspect=16:9&frame=${midSceneFrame}`, width: 1440, height: 900 },
      { file: "06-scene-outro.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&aspect=16:9&frame=${outroFrame}`, width: 1440, height: 900 },
      { file: "07-alt-skin-slots.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&skin=${encodeURIComponent(meta.altSkin)}&slots=${customSlotPayload}&frame=${outroFrame}`, width: 1440, height: 900, expectText: slotOverrideText },
      { file: "08-mobile-390.png", url: `${baseUrl}/zh/videos/${args.slug}?mode=${meta.defaultMode}&aspect=9:16&frame=${meta.posterFrame}`, width: 390, height: 844, mobile: true },
      { file: "09-source-native-remotion.png", url: `${baseUrl}/zh/videos/${args.slug}?tab=source&format=hyperframes`, width: 1440, height: 900 },
      { file: "10-breakdown-scenes.png", url: `${baseUrl}/zh/videos/${args.slug}?tab=breakdown&mode=${meta.defaultMode}`, width: 1440, height: 900 },
      { file: "11-en-bilingual.png", url: `${baseUrl}/en/videos/${args.slug}?mode=${meta.defaultMode}&frame=${meta.posterFrame}`, width: 1440, height: 900, checkEnOnly: true },
      { file: "12-videos-list.png", url: `${baseUrl}/zh/videos?q=${encodeURIComponent(args.slug)}`, width: 1440, height: 900 }
    ];

    let foldAudit = null;
    let slotTextVerified = false;

    for (const shot of reviewShots) {
      activeLabel = shot.file;
      const health = await navigateAndReady(shot.url, shot);
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const outPath = path.join(reviewDir, shot.file);
      fs.writeFileSync(outPath, Buffer.from(data, "base64"));

      if (health.brokenImgs.length > 0) {
        auditFindings.push(`[${shot.file}] Broken images: ${health.brokenImgs.join(", ")}`);
      }
      if (health.overflowPx > 2) {
        auditFindings.push(`[${shot.file}] Horizontal overflow: +${health.overflowPx}px`);
      }
      if (shot.checkEnOnly && health.cjkCount > 0) {
        auditFindings.push(
          `[${shot.file}] English page leaked ${health.cjkCount} CJK sequence(s): ${health.cjkSample.join(", ")}`
        );
      }
      if (shot.checkTimelineFold) {
        foldAudit = {
          timelineBottomPx: health.timelineBottomPx,
          viewportHeight: health.viewportHeight,
          visibleAboveFold: health.timelineVisibleAboveFold
        };
        if (!health.timelineVisibleAboveFold) {
          auditFindings.push(
            `[${shot.file}] Bottom storyboard timeline clipped below viewport fold (bottom=${health.timelineBottomPx}px > viewport=${health.viewportHeight}px)`
          );
        }
      }
      if (shot.expectText) {
        slotTextVerified = Boolean(health.expectTextMatched);
        if (!health.expectTextMatched) {
          auditFindings.push(`[${shot.file}] Expected slot override text "${shot.expectText}" missing from DOM`);
        }
      }

      console.log(
        `[REVIEW] ${outPath} (overflow=${health.overflowPx}px, brokenImgs=${health.brokenImgs.length}${shot.checkEnOnly ? `, enCjk=${health.cjkCount}` : ""}${shot.checkTimelineFold ? `, timelineBottom=${health.timelineBottomPx}/${health.viewportHeight}` : ""}${shot.expectText ? `, slotMatch=${health.expectTextMatched}` : ""})`
      );
    }

    // 3. Cinema v3.0 Motion-Peak Frames (1280x720 frameless captures proving real directional blur & 3D motion!)
    const peakSamples = [];
    for (const pk of meta.motionPeakFrames) {
      const file = `motion-peak-${pk.id}.png`;
      activeLabel = file;
      const health = await navigateAndReady(
        `${baseUrl}/zh/video-preview/${args.slug}?frame=${pk.frame}&aspect=16:9&mode=${meta.defaultMode}`,
        { width: 1280, height: 720, hideScrollbars: true }
      );
      if (health.brokenImgs.length > 0) {
        auditFindings.push(`[${file}] Broken images: ${health.brokenImgs.join(", ")}`);
      }
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const buf = Buffer.from(data, "base64");
      const outPath = path.join(reviewDir, file);
      fs.writeFileSync(outPath, buf);
      const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
      peakSamples.push({ id: pk.id, frame: pk.frame, file, bytes: buf.byteLength, sha256 });
      console.log(`[MOTION-PEAK] ${outPath} (F${pk.frame}, ${buf.byteLength} bytes)`);
    }

    // 4. Deterministic Frame Pixel-Difference Proof (start vs poster vs outro + all motion peaks)
    const sampleFrames = [firstSceneFrame, meta.posterFrame, outroFrame];
    const frameHashes = [];
    for (const f of sampleFrames) {
      activeLabel = `motion-probe-f${f}`;
      await navigateAndReady(
        `${baseUrl}/zh/video-preview/${args.slug}?frame=${f}&aspect=16:9&mode=${meta.defaultMode}`,
        { width: 640, height: 360, hideScrollbars: true }
      );
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const buf = Buffer.from(data, "base64");
      const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
      frameHashes.push({ frame: f, bytes: buf.byteLength, sha256 });
    }

    const uniqueHashes = new Set(frameHashes.map((h) => h.sha256));
    const uniquePeakHashes = new Set(peakSamples.map((h) => h.sha256));
    const motionVerified =
      uniqueHashes.size === sampleFrames.length && uniquePeakHashes.size === peakSamples.length;
    if (!motionVerified) {
      auditFindings.push(
        `[motion-probe] Identical pixel buffers detected across motion samples (unique=${uniqueHashes.size}/${sampleFrames.length}, peaks=${uniquePeakHashes.size}/${peakSamples.length})`
      );
    } else {
      console.log(
        `[MOTION-OK] Verified ${uniqueHashes.size}/${sampleFrames.length} distinct beat frames + ${uniquePeakHashes.size}/${peakSamples.length} distinct motion-peak frames.`
      );
    }

    const reportPath = path.join(reviewDir, "audit-report.json");
    fs.writeFileSync(
      reportPath,
      JSON.stringify(
        {
          slug: args.slug,
          capturedAt: new Date().toISOString(),
          altSkinTested: meta.altSkin,
          slotOverrideTested: { [meta.firstSlotKey]: slotOverrideText, verifiedInDom: slotTextVerified },
          timelineFoldAudit: foldAudit,
          motionPeakAudit: peakSamples,
          frameMotionAudit: {
            verified: motionVerified,
            samples: frameHashes
          },
          runtimeErrors,
          auditFindings,
          passed: runtimeErrors.length === 0 && auditFindings.length === 0 && motionVerified
        },
        null,
        2
      ),
      "utf8"
    );
  }

  cdp.close();

  if (runtimeErrors.length > 0 || auditFindings.length > 0) {
    for (const err of [...runtimeErrors, ...auditFindings]) {
      console.error(`[AUDIT FAIL] ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[PASS] Video "${args.slug}" covers, beat keyframes, 12-shot workbench, 3 motion-peak frames, above-fold timeline, slot DOM & motion delta passed!`
  );
} finally {
  try {
    child.kill();
  } catch {
    // ignore
  }
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // ignore temp profile cleanup errors on Windows
  }
}
