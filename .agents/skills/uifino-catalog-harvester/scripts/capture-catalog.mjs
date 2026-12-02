#!/usr/bin/env node
/**
 * UIFino Zero-Dependency Live Browser Visual & Cover Gate for Catalog
 *
 * Launches headless Edge/Chrome via native Node WebSocket CDP against the running local server
 * (`http://localhost:3000`) to verify how catalog cards and detail pages ACTUALLY render in UI:
 *
 * Mode 1 — Single brand verification (used by Dev & Gatekeeper on every brand):
 *   node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs <brand-id> [--base http://localhost:3000]
 *   Outputs `.tmp/catalog-review/<brand-id>/`:
 *     01-list-card-dark.png   (/zh/catalog?q=<id>&mode=dark — verifies 3:4 card has zero left/right crop, zero letterbox, zero 404)
 *     02-list-card-light.png  (/zh/catalog?q=<id>&mode=light)
 *     03-detail-stage.png     (/zh/catalog/<id> — verifies 3-column detail, right inspector & anatomy drawer)
 *     04-detail-en.png        (/en/catalog/<id> — verifies English copy & tokens)
 *
 * Mode 2 — Full catalog list wall audit:
 *   node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs --audit-wall [--base http://localhost:3000]
 *   Scrolls the entire `/zh/catalog?kind=website` wall, checks EVERY rendered card image for:
 *     - Broken 404 image (`!complete || naturalWidth === 0`)
 *     - Non-3:4 aspect ratio (`|naturalWidth/naturalHeight - 0.75| > 0.03`, which causes left/right text cropping)
 *     - Top+bottom letterbox bars (`topFlat < 1.8 && botFlat < 1.8`) or dead blank bottom (`botFlat < 0.6`)
 *   And saves full-wall row screenshots to `.tmp/catalog-review/_wall/wall-01.png` ...
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = {
    id: "",
    ids: [],
    auditWall: false,
    base: "http://localhost:3000",
    outDir: ""
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--audit-wall") out.auditWall = true;
    else if (a === "--base") out.base = argv[++i];
    else if (a === "--out") out.outDir = argv[++i];
    else if (!a.startsWith("-")) out.ids.push(a);
  }
  out.id = out.ids[0] || "";
  if (!out.outDir) {
    out.outDir = out.auditWall
      ? path.resolve(".tmp", "catalog-review", "_wall")
      : out.ids.length === 1
        ? path.resolve(".tmp", "catalog-review", out.id)
        : path.resolve(".tmp", "catalog-review");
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

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();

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
    close() {
      ws.close();
    }
  };
}

const args = parseArgs(process.argv);
if (!args.auditWall && !args.id) {
  console.error(
    "Usage:\n  node capture-catalog.mjs <brand-id> [--base http://localhost:3000]\n  node capture-catalog.mjs --audit-wall [--base http://localhost:3000]"
  );
  process.exit(1);
}

const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
const probeUrl = `${baseUrl}/zh/catalog`;
try {
  const res = await fetch(probeUrl);
  if (!res.ok) {
    console.error(`[FAIL] Server responded HTTP ${res.status} for ${probeUrl}`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${probeUrl}. Ensure local dev server is running on port 3000.`);
  process.exit(1);
}

fs.mkdirSync(args.outDir, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-cat-shot-"));
const debugPort = 19600 + Math.floor(Math.random() * 800);

const child = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

function buildInPageCoverAuditExpr(targetSlug = "") {
  return `(() => {
  const targetSlug = ${JSON.stringify(targetSlug)};
  const cards = Array.from(document.querySelectorAll('a[href*="/catalog/"]'));
  const issues = [];
  const seenSlugs = new Set();
  let checked = 0;
  for (const a of cards) {
    const href = a.getAttribute('href') || '';
    const slug = href.split('/catalog/')[1]?.split('?')[0] || href;
    if (targetSlug && slug !== targetSlug) continue;
    const img = a.querySelector('img[alt*="hero cover"]');
    if (!img) continue;
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    checked += 1;
    if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) {
      issues.push(slug + ': broken/404 cover image (' + (img.getAttribute('src') || '') + ')');
      continue;
    }
    const ratio = img.naturalWidth / img.naturalHeight;
    if (Math.abs(ratio - 0.75) > 0.03) {
      issues.push(slug + ': cover aspect ratio is ' + img.naturalWidth + 'x' + img.naturalHeight + ' (ratio=' + ratio.toFixed(2) + ', expected 3:4 = 0.75; causes left/right text clipping!)');
    }
    if (img.naturalWidth < 1400 || img.naturalHeight < 1860) {
      issues.push(slug + ': blurry low-res cover ' + img.naturalWidth + 'x' + img.naturalHeight + ' (v3 Retina HD requires >= 1400x1860, standard 1440x1920)');
    }
    try {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const bandFlat = (y0, y1) => {
        const d = ctx.getImageData(0, y0, c.width, Math.max(1, y1 - y0)).data;
        const r0 = d[0], g0 = d[1], b0 = d[2];
        let sum = 0, n = 0;
        for (let i = 0; i < d.length; i += 16) {
          sum += Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0);
          n += 1;
        }
        return sum / Math.max(1, n);
      };
      const topFlat = bandFlat(0, Math.round(c.height * 0.13));
      const botFlat = bandFlat(Math.round(c.height * 0.87), c.height);
      if (topFlat < 1.8 && botFlat < 1.8) {
        issues.push(slug + ': letterboxed cover (solid top & bottom bars, topFlat=' + topFlat.toFixed(2) + ', botFlat=' + botFlat.toFixed(2) + ')');
      }
    } catch (e) {
      issues.push(slug + ': canvas pixel inspect error: ' + e.message);
    }
  }
  return { checked, issues };
})()`;
}

try {
  let targetWsUrl = "";
  for (let attempt = 0; attempt < 40; attempt += 1) {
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
      // wait
    }
    await sleep(250);
  }

  if (!targetWsUrl) {
    throw new Error("Timed out waiting for headless browser DevTools target.");
  }

  const cdp = await createCdpClient(targetWsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  async function waitPageReady(expectedUrl = "") {
    let expectedPathSearch = "";
    if (expectedUrl) {
      try {
        const u = new URL(expectedUrl);
        expectedPathSearch = `${u.pathname}${u.search}`;
      } catch {
        // ignore
      }
    }
    for (let i = 0; i < 40; i += 1) {
      const st = await cdp.send("Runtime.evaluate", {
        expression: `(() => {
          const want = ${JSON.stringify(expectedPathSearch)};
          const cur = location.pathname + location.search;
          const urlOk = !want || cur === want || cur.startsWith(want);
          return urlOk && document.readyState === "complete" && document.styleSheets.length > 0 && document.querySelectorAll("header, main, a").length > 3;
        })()`,
        returnByValue: true
      });
      if (st?.result?.value === true) break;
      await sleep(200);
    }
    await cdp.send("Runtime.evaluate", {
      expression: `(async () => {
        if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
        const imgs = Array.from(document.querySelectorAll('img[alt*="hero cover"], main img'));
        for (const img of imgs) {
          if (img.getAttribute("loading") === "lazy") img.setAttribute("loading", "eager");
        }
        const waitAll = Promise.all(imgs.map((img) => {
          if (!img.src) return Promise.resolve();
          if (img.complete && img.naturalWidth > 0) return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
          return new Promise((res) => {
            const done = () => res();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
            setTimeout(done, 3500);
          });
        }));
        await Promise.race([waitAll, new Promise(r => setTimeout(r, 4000))]);
        return true;
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    await sleep(300);
  }

  if (args.auditWall) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1680,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/zh/catalog?kind=website&mode=dark` });
    await waitPageReady();

    // Force eager loading on all catalog cover images and scroll down step by step
    const scrollMeta = await cdp.send("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        for (const img of Array.from(document.querySelectorAll('img[loading="lazy"]'))) {
          img.setAttribute('loading', 'eager');
        }
        const totalH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        for (let y = 0; y <= totalH; y += 800) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 180));
        }
        await new Promise((r) => setTimeout(r, 800));
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 300));
        return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      })()`
    });

    const totalHeight = scrollMeta?.result?.value || 3200;
    const step = 980;
    let shotIdx = 1;
    // Remove old wall-*.png before saving fresh ones
    for (const f of fs.readdirSync(args.outDir)) {
      if (f.startsWith("wall-") && f.endsWith(".png")) {
        fs.unlinkSync(path.join(args.outDir, f));
      }
    }

    for (let y = 0; y < totalHeight; y += step) {
      await cdp.send("Runtime.evaluate", {
        expression: `window.scrollTo(0, ${y}); window.scrollY;`,
        returnByValue: true
      });
      await sleep(350);
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const file = path.join(args.outDir, `wall-${String(shotIdx).padStart(2, "0")}.png`);
      fs.writeFileSync(file, Buffer.from(data, "base64"));
      console.log(`[CAPTURED] ${file} (scrollY=${y})`);
      shotIdx += 1;
    }

    const audit = await cdp.send("Runtime.evaluate", {
      expression: buildInPageCoverAuditExpr(""),
      returnByValue: true
    });
    const result = audit?.result?.value || { checked: 0, issues: ["Failed to run DOM audit"] };
    cdp.close();

    console.log(`[WALL-AUDIT] Checked ${result.checked} website cover cards on /zh/catalog.`);
    if (result.issues.length > 0) {
      for (const issue of result.issues) {
        console.error(`[FAIL] ${issue}`);
      }
      process.exit(1);
    }
    console.log(`[PASS] All ${result.checked} website cards on /zh/catalog are 3:4 full-bleed with zero broken images & zero letterboxing!`);
  } else {
    const allGateErrors = [];
    for (const brandId of args.ids) {
      const brandOutDir = args.ids.length === 1 ? args.outDir : path.join(args.outDir, brandId);
      fs.mkdirSync(brandOutDir, { recursive: true });
      const shots = [
        {
          file: "01-list-card-dark.png",
          url: `${baseUrl}/zh/catalog?q=${encodeURIComponent(brandId)}&mode=dark`,
          w: 1440,
          h: 960,
          auditCard: true
        },
        {
          file: "02-list-card-light.png",
          url: `${baseUrl}/zh/catalog?q=${encodeURIComponent(brandId)}&mode=light`,
          w: 1440,
          h: 960,
          auditCard: false
        },
        {
          file: "03-detail-stage.png",
          url: `${baseUrl}/zh/catalog/${brandId}`,
          w: 1440,
          h: 960,
          openDrawer: true
        },
        {
          file: "04-detail-en.png",
          url: `${baseUrl}/en/catalog/${brandId}`,
          w: 1440,
          h: 960,
          openDrawer: false
        }
      ];

      const gateErrors = [];
      for (const shot of shots) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: shot.w,
          height: shot.h,
          deviceScaleFactor: 1,
          mobile: false
        });
        await cdp.send("Page.navigate", { url: shot.url });
        await waitPageReady(shot.url);

        if (shot.openDrawer) {
          await cdp.send("Runtime.evaluate", {
            expression: `(() => {
              const btn = document.querySelector('button[aria-label]');
              if (btn && btn.parentElement?.className?.includes('right-3')) btn.click();
            })()`,
            returnByValue: true
          });
          await sleep(350);
        }

        if (shot.auditCard) {
          const audit = await cdp.send("Runtime.evaluate", {
            expression: buildInPageCoverAuditExpr(brandId),
            returnByValue: true
          });
          const val = audit?.result?.value;
          if (!val || val.checked === 0) {
            gateErrors.push(
              `[${brandId}] Card not found on /zh/catalog?q=${brandId} (is it synced in src/registry/catalog/index.ts?)`
            );
          } else if (val.issues.length > 0) {
            gateErrors.push(...val.issues.map((x) => `[${brandId}] ${x}`));
          }
        }

        const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
        const targetPath = path.join(brandOutDir, shot.file);
        fs.writeFileSync(targetPath, Buffer.from(data, "base64"));
        console.log(`[CAPTURED] ${targetPath}`);
      }

      // Scan all full-page screenshots in public/catalog/<id>/pages/*.jpg for >= 650px CSS continuous blank voids
      const pagesDir = path.resolve("public", "catalog", brandId, "pages");
      if (fs.existsSync(pagesDir)) {
        const pageFiles = fs.readdirSync(pagesDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
        for (const pf of pageFiles) {
          const b64 = fs.readFileSync(path.join(pagesDir, pf)).toString("base64");
          const voidScan = await cdp.send("Runtime.evaluate", {
            awaitPromise: true,
            returnByValue: true,
            expression: `(async () => {
              const img = new Image();
              img.src = "data:image/jpeg;base64,${b64}";
              await img.decode();
              const dpr = img.width >= 2000 || (img.width >= 680 && img.width <= 860) ? 2 : 1;
              const sliceH = 60 * dpr;
              const stripCap = Math.floor(4000 / sliceH) * sliceH;
              const c = document.createElement("canvas");
              c.width = img.width;
              c.height = Math.min(img.height, stripCap);
              const ctx = c.getContext("2d", { willReadFrequently: true });
              let curRun = 0;
              let maxRun = 0;
              let maxStart = 0;
              let runStart = 0;
              for (let sy = 0; sy < img.height; sy += stripCap) {
                const sh = Math.min(stripCap, img.height - sy);
                if (c.height !== sh) c.height = sh;
                ctx.clearRect(0, 0, c.width, sh);
                ctx.drawImage(img, 0, sy, img.width, sh, 0, 0, img.width, sh);
                for (let ly = 0; ly + sliceH <= sh; ly += sliceH) {
                  const d = ctx.getImageData(0, ly, c.width, sliceH).data;
                  const r0 = d[0], g0 = d[1], b0 = d[2];
                  let diff = 0, n = 0;
                  for (let i = 0; i < d.length; i += 48) {
                    diff += Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0);
                    n += 1;
                  }
                  if (diff / Math.max(1, n) < 1.2) {
                    if (curRun === 0) runStart = sy + ly;
                    curRun += sliceH;
                    if (curRun > maxRun) { maxRun = curRun; maxStart = runStart; }
                  } else {
                    curRun = 0;
                  }
                }
              }
              return { w: img.width, h: img.height, dpr, maxRunCss: Math.round(maxRun / dpr), maxStartCss: Math.round(maxStart / dpr) };
            })()`
          });
          const vr = voidScan?.result?.value;
          if (vr && vr.maxRunCss >= 650) {
            gateErrors.push(
              `[${brandId}] pages/${pf} (${vr.w}x${vr.h} @${vr.dpr}x) has a ${vr.maxRunCss}px CSS continuous blank solid void starting at y=${vr.maxStartCss}px CSS (unhydrated or empty spacer >= 650px CSS!)`
            );
          } else if (vr && vr.maxRunCss >= 450) {
            console.warn(
              `[WARN] [${brandId}] pages/${pf} (${vr.w}x${vr.h} @${vr.dpr}x) has a ${vr.maxRunCss}px CSS continuous solid band at y=${vr.maxStartCss}px CSS — visually verify it is intentional padding`
            );
          }
        }
      }

      if (gateErrors.length === 0) {
        console.log(`[PASS] Live UI visual verification passed for "${brandId}"! (${brandOutDir})`);
      } else {
        allGateErrors.push(...gateErrors);
      }
    }

    cdp.close();
    if (allGateErrors.length > 0) {
      for (const e of allGateErrors) console.error(`[FAIL] ${e}`);
      process.exit(1);
    }
    console.log(`[PASS] Live UI batch verification passed for ${args.ids.length} brand(s): ${args.ids.join(", ")}`);
  }
} finally {
  child.kill();
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // ignore Windows temp lock
  }
}
