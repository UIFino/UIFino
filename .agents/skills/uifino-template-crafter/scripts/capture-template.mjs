#!/usr/bin/env node
/**
 * UIFino Template Real 16:10 Cover, Per-Route Thumbnail & 10-Shot Review Capturer (v2.0)
 *
 * Uses a single headless Edge/Chrome CDP session to:
 * 1. (--covers or default) Capture production 1440x900 (16:10) JPEGs into public/templates/<slug>/:
 *    - cover-dark.jpg, cover-light.jpg, cover-en-dark.jpg, cover-en-light.jpg
 *    - route-<safeKey>-dark.jpg & route-<safeKey>-light.jpg for every route in meta.ts routePages
 * 2. (--review or default) Capture 10 full review PNGs into .tmp/template-review/<slug>/
 *    + run automated DOM health checks (zero console/page errors, zero broken images,
 *      zero desktop/390px horizontal overflow, zero leaked CJK on /en).
 *
 * Usage:
 *   node .agents/skills/uifino-template-crafter/scripts/capture-template.mjs <slug> [--covers-only | --review-only] [--base http://localhost:3000]
 */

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

function toRouteFileKey(routePath) {
  if (routePath === "/") return "home";
  return routePath
    .replace(/^\//, "")
    .replace(/#/g, "-")
    .replace(/[^a-zA-Z0-9-]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "home";
}

function parseTemplateMeta(slug) {
  const metaPath = path.resolve("src", "registry", "templates", slug, "meta.ts");
  if (!fs.existsSync(metaPath)) {
    throw new Error(`Missing meta.ts at ${metaPath}`);
  }
  const src = fs.readFileSync(metaPath, "utf8");
  const kindMatch = src.match(/kind\s*:\s*["'](starter|page)["']/);
  const defaultModeMatch = src.match(/defaultMode\s*:\s*["'](dark|light)["']/);
  const skinIdMatch = src.match(/skinId\s*:\s*["']([^"']+)["']/);
  const compatMatch = src.match(/compatibleSkinIds\s*:\s*\[([^\]]*)\]/);

  const compatibleSkinIds = compatMatch
    ? [...compatMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1])
    : [];
  const primarySkin = skinIdMatch ? skinIdMatch[1] : "linear";
  const preferredAlt = compatibleSkinIds.find(
    (id) => id !== primarySkin && (id === "linear" || id === "stripe" || id === "claude")
  );
  const altSkin = preferredAlt ?? compatibleSkinIds.find((id) => id !== primarySkin) ?? "clean-saas";

  // Extract routePages paths
  const routePagesBlock = src.match(/routePages\s*:\s*\[([\s\S]*?)\]\s*,?\s*\n\s*includedBlocks/);
  const routePaths = routePagesBlock
    ? [...routePagesBlock[1].matchAll(/path\s*:\s*["'](\/[^"']*)["']/g)].map((m) => m[1])
    : ["/"];

  return {
    kind: kindMatch ? kindMatch[1] : "starter",
    defaultMode: defaultModeMatch ? defaultModeMatch[1] : "dark",
    primarySkin,
    altSkin,
    routePaths: routePaths.length > 0 ? routePaths : ["/"]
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
      for (const fn of listeners.get(msg.method)) {
        fn(msg.params);
      }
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
  console.error("Usage: node capture-template.mjs <slug> [--covers-only | --review-only] [--base http://localhost:3000]");
  process.exit(1);
}

const meta = parseTemplateMeta(args.slug);
const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
try {
  const probe = await fetch(`${baseUrl}/zh/template-preview/${args.slug}`);
  if (!probe.ok) {
    console.error(`[FAIL] Server responded HTTP ${probe.status} for ${baseUrl}/zh/template-preview/${args.slug}`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${baseUrl}. Start the dev/prod server first (e.g. pnpm dev).`);
  process.exit(1);
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-tpl-capture-"));
const debugPort = 19622 + Math.floor(Math.random() * 1000);
const child = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--disable-extensions",
    "--disable-component-extensions-with-background-pages",
    "--disable-default-apps",
    "--disable-sync",
    "--no-first-run",
    "--no-default-browser-check",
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
      // Wait for browser startup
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
    const desc = params?.exceptionDetails?.exception?.description || params?.exceptionDetails?.text || "Uncaught exception";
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

  async function navigateAndReady(url, { width = 1440, height = 900, mobile = false, anchorId = "", scrollY = 0, hideScrollbars = false } = {}) {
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
          if (!document.body || document.body.innerText.trim().length < 20) return false;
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
        const anchor = ${JSON.stringify(anchorId)};
        if (anchor) {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
        } else if (${Number(scrollY)} > 0) {
          window.scrollTo(0, ${Number(scrollY)});
        }
        return true;
      })()`,
      returnByValue: true
    });

    await sleep(500);

    const domHealth = await cdp.send("Runtime.evaluate", {
      expression: `(() => {
        const scopeEl = document.querySelector("[data-tpl-skin-scope]");
        const imgs = Array.from(document.images);
        const brokenImgs = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
        const docOverflow = Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth));
        const stageOverflow = scopeEl ? Math.max(0, Math.round(scopeEl.scrollWidth - scopeEl.clientWidth)) : 0;
        const overflowPx = Math.max(docOverflow, stageOverflow);
        const targetText = scopeEl ? (scopeEl.innerText || "") : (document.body ? document.body.innerText : "");
        const cjkMatches = targetText.match(/[\\u4e00-\\u9fff]+/g) || [];
        return {
          brokenImgs,
          overflowPx,
          cjkCount: cjkMatches.length,
          cjkSample: cjkMatches.slice(0, 6)
        };
      })()`,
      returnByValue: true
    });

    return domHealth?.result?.value || { brokenImgs: [], overflowPx: 0, cjkCount: 0, cjkSample: [] };
  }

  // 1. Production 16:10 covers + per-route thumbnails into public/templates/<slug>/
  if (!args.reviewOnly) {
    const publicDir = path.resolve("public", "templates", args.slug);
    fs.mkdirSync(publicDir, { recursive: true });

    const coverTargets = [
      { file: "cover-dark.jpg", url: `${baseUrl}/zh/template-preview/${args.slug}?mode=dark` },
      { file: "cover-light.jpg", url: `${baseUrl}/zh/template-preview/${args.slug}?mode=light` },
      { file: "cover-en-dark.jpg", url: `${baseUrl}/en/template-preview/${args.slug}?mode=dark` },
      { file: "cover-en-light.jpg", url: `${baseUrl}/en/template-preview/${args.slug}?mode=light` }
    ];

    for (const target of coverTargets) {
      activeLabel = target.file;
      await navigateAndReady(target.url, { width: 1440, height: 900, hideScrollbars: true });
      const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
      const outPath = path.join(publicDir, target.file);
      fs.writeFileSync(outPath, Buffer.from(data, "base64"));
      console.log(`[COVER] ${outPath}`);
    }

    // Per-route 16:10 thumbnails (Dark & Light)
    for (const routePath of meta.routePaths) {
      const routeKey = toRouteFileKey(routePath);
      const anchorId = routePath.includes("#") ? routePath.split("#")[1] : "";
      for (const mode of ["dark", "light"]) {
        const file = `route-${routeKey}-${mode}.jpg`;
        activeLabel = file;
        const url = `${baseUrl}/zh/template-preview/${args.slug}?route=${encodeURIComponent(routePath)}&mode=${mode}`;
        await navigateAndReady(url, {
          width: 1440,
          height: 900,
          anchorId,
          hideScrollbars: !anchorId
        });
        const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
        const outPath = path.join(publicDir, file);
        fs.writeFileSync(outPath, Buffer.from(data, "base64"));
        console.log(`[ROUTE-THUMB] ${outPath}`);
      }
    }
  }

  // 2. 10-Shot Review Suite + Automated DOM Audit into .tmp/template-review/<slug>/
  if (!args.coversOnly) {
    const reviewDir = path.resolve(".tmp", "template-review", args.slug);
    fs.mkdirSync(reviewDir, { recursive: true });

    const secondRoute = meta.routePaths[1] ?? meta.routePaths[0] ?? "/";
    const secondAnchor = secondRoute.includes("#") ? secondRoute.split("#")[1] : "";
    const reviewShots = [
      {
        file: "01-detail-dark-3col.png",
        url: `${baseUrl}/zh/templates/${args.slug}?mode=dark`,
        width: 1440,
        height: 900
      },
      {
        file: "02-detail-light-3col.png",
        url: `${baseUrl}/zh/templates/${args.slug}?mode=light`,
        width: 1440,
        height: 900
      },
      {
        file: "03-detail-focus.png",
        url: `${baseUrl}/zh/templates/${args.slug}?focus=1&mode=${meta.defaultMode}`,
        width: 1440,
        height: 900
      },
      {
        file: "04-alt-skin.png",
        url: `${baseUrl}/zh/templates/${args.slug}?skin=${encodeURIComponent(meta.altSkin)}&mode=${meta.defaultMode}`,
        width: 1440,
        height: 900
      },
      {
        file: "05-mobile-390.png",
        url: `${baseUrl}/zh/template-preview/${args.slug}?vp=mobile&mode=${meta.defaultMode}`,
        width: 390,
        height: 844,
        mobile: true
      },
      {
        file: "06-secondary-route.png",
        url: `${baseUrl}/zh/template-preview/${args.slug}?route=${encodeURIComponent(secondRoute)}&mode=${meta.defaultMode}`,
        width: 1440,
        height: 900,
        anchorId: secondAnchor,
        scrollY: secondRoute === meta.routePaths[0] ? 700 : 0
      },
      {
        file: "07-source-tree.png",
        url: `${baseUrl}/zh/templates/${args.slug}?tab=source`,
        width: 1440,
        height: 900
      },
      {
        file: "08-breakdown-matrix.png",
        url: `${baseUrl}/zh/templates/${args.slug}?tab=breakdown&mode=${meta.defaultMode}`,
        width: 1440,
        height: 900
      },
      {
        file: "09-en-bilingual.png",
        url: `${baseUrl}/en/templates/${args.slug}?mode=${meta.defaultMode}`,
        width: 1440,
        height: 900,
        checkEnOnly: true
      },
      {
        file: "10-templates-list.png",
        url: `${baseUrl}/zh/templates?q=${encodeURIComponent(args.slug)}`,
        width: 1440,
        height: 900
      }
    ];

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

      console.log(
        `[REVIEW] ${outPath} (overflow=${health.overflowPx}px, brokenImgs=${health.brokenImgs.length}${shot.checkEnOnly ? `, enCjk=${health.cjkCount}` : ""})`
      );
    }

    // 3. v3.0 Full-Page Band-by-Band Pixel Parity Captures (pure 1440x900 canvas from top to footer)
    const bandUrls = [
      { prefix: "11-band-en", url: `${baseUrl}/en/template-preview/${args.slug}?mode=${meta.defaultMode}`, fullFile: "12-fullpage-en.png", checkEnOnly: true },
      { prefix: "11-band-zh", url: `${baseUrl}/zh/template-preview/${args.slug}?mode=${meta.defaultMode}`, fullFile: "12-fullpage-zh.png", checkEnOnly: false }
    ];
    for (const bandSet of bandUrls) {
      activeLabel = bandSet.prefix;
      const health = await navigateAndReady(bandSet.url, { width: 1440, height: 900, hideScrollbars: false });
      const metrics = await cdp.send("Runtime.evaluate", {
        expression: `(() => ({
          scrollHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
          viewportHeight: window.innerHeight
        }))()`,
        returnByValue: true
      });
      const totalH = metrics?.result?.value?.scrollHeight || 900;
      const step = 800;
      const maxBands = 14;
      let bandIdx = 1;
      for (let y = 0; y < totalH && bandIdx <= maxBands; y += step) {
        const clampedY = Math.min(y, Math.max(0, totalH - 900));
        await cdp.send("Runtime.evaluate", {
          expression: `window.scrollTo(0, ${clampedY}); true;`,
          returnByValue: true
        });
        await sleep(500);
        const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
        const fileName = `${bandSet.prefix}-${String(bandIdx).padStart(2, "0")}.png`;
        const outPath = path.join(reviewDir, fileName);
        fs.writeFileSync(outPath, Buffer.from(data, "base64"));
        console.log(`[BAND] ${outPath} (y=${clampedY}/${totalH})`);
        bandIdx += 1;
        if (clampedY >= totalH - 900) break;
      }

      // Full-page overview after every whileInView animation has settled
      await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 0); true;", returnByValue: true });
      await sleep(300);
      if (totalH <= 14000) {
        const { data: fullData } = await cdp.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true
        });
        const fullOut = path.join(reviewDir, bandSet.fullFile);
        fs.writeFileSync(fullOut, Buffer.from(fullData, "base64"));
        console.log(`[FULLPAGE] ${fullOut} (height=${totalH}px)`);
      }

      if (health.brokenImgs.length > 0) {
        auditFindings.push(`[${bandSet.prefix}] Broken images: ${health.brokenImgs.join(", ")}`);
      }
      if (health.overflowPx > 2) {
        auditFindings.push(`[${bandSet.prefix}] Horizontal overflow: +${health.overflowPx}px`);
      }
      if (bandSet.checkEnOnly && health.cjkCount > 0) {
        auditFindings.push(
          `[${bandSet.prefix}] English full-page leaked ${health.cjkCount} CJK sequence(s): ${health.cjkSample.join(", ")}`
        );
      }
    }

    const reportPath = path.join(reviewDir, "audit-report.json");
    fs.writeFileSync(
      reportPath,
      JSON.stringify(
        {
          slug: args.slug,
          capturedAt: new Date().toISOString(),
          altSkinTested: meta.altSkin,
          secondaryRouteTested: secondRoute,
          runtimeErrors,
          auditFindings,
          passed: runtimeErrors.length === 0 && auditFindings.length === 0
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
    if (runtimeErrors.length > 0) {
      console.error(
        `[HINT] If a runtime error stack originates outside src/registry/templates/${args.slug}, it may be transient HMR jitter from another parallel track on the shared dev server—re-run once compilation stabilizes.`
      );
    }
    process.exit(1);
  }

  console.log(`[PASS] Template "${args.slug}" real captures & DOM health audit passed cleanly!`);
} finally {
  child.kill();
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // Ignore temp profile cleanup errors on Windows
  }
}
