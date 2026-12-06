#!/usr/bin/env node
/**
 * UIFino v3 Retina 2x HD Zero-Dependency Website Design Harvester
 *
 * Uses native Node 24 WebSocket CDP + local Edge/Chrome + Pillow 4:4:4 Lanczos stitcher (`stitch-hd.py`).
 * Zero npm dependencies (no playwright-core required!).
 *
 * v3 Retina HD Standards:
 *   - cover.jpg:             1440 x 1920 (exact 3:4, Lanczos 2:1 supersampled from 2880x3840 @2x, 4:4:4 q=94)
 *   - pages/*-desktop.jpg:   2880px wide (1440px CSS @2x Retina, seamless tile-stitched, 4:4:4 q=92)
 *   - pages/*-mobile.jpg:    780px wide  (390px CSS @2x Retina, seamless tile-stitched, 4:4:4 q=92)
 *   - sections/*.jpg:        2880px wide (1440px CSS @2x Retina, 4:4:4 q=93)
 *
 * Usage:
 *   node .agents/skills/uifino-catalog-harvester/scripts/harvest-site.mjs --id linear --url https://linear.app [--proxy http://127.0.0.1:7897] [--pages "/pricing,/changelog,/login"]
 *   node .agents/skills/uifino-catalog-harvester/scripts/harvest-site.mjs --from-spec linear [--proxy http://127.0.0.1:7897] [--out <customDir>]
 */

import crypto from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const stitchPyPath = path.join(__dirname, "stitch-hd.py");

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--id") out.id = argv[++i];
    else if (arg === "--url") out.url = argv[++i];
    else if (arg === "--proxy") out.proxy = argv[++i];
    else if (arg === "--pages") out.pages = argv[++i];
    else if (arg === "--from-spec") out.fromSpec = argv[++i];
    else if (arg === "--out") out.outDir = argv[++i];
    else if (arg === "--max-height") out.maxHeight = Number(argv[++i]);
    else if (arg === "--port") out.port = Number(argv[++i]);
    else if (arg === "--sync-bbox") out.syncBbox = true;
    else if (arg === "--clean-probe") out.cleanProbe = true;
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

function runStitchPy(pyArgs) {
  const raw = execFileSync("python", [stitchPyPath, ...pyArgs], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024
  }).trim();
  const lines = raw.split(/\r?\n/).filter(Boolean);
  return JSON.parse(lines[lines.length - 1]);
}

function loadExistingSpec(brandId) {
  const brandDir = path.resolve("src", "registry", "catalog", "websites", brandId);
  const indexPath = path.join(brandDir, "index.ts");
  const scrapedPath = path.join(brandDir, "scraped.ts");
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Brand spec not found: ${indexPath}`);
  }
  const indexSrc = fs.readFileSync(indexPath, "utf8");
  const siteUrlMatch = indexSrc.match(/siteUrl:\s*["']([^"']+)["']/);
  const slugMatch = indexSrc.match(/slug:\s*["']([^"']+)["']/);
  const baseUrl = siteUrlMatch ? siteUrlMatch[1] : slugMatch ? `https://${slugMatch[1]}` : "";
  let pages = [];
  let sections = [];
  if (fs.existsSync(scrapedPath)) {
    const scrapedSrc = fs.readFileSync(scrapedPath, "utf8");
    const jsExpr = scrapedSrc
      .replace(/^import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
      .replace(/\bas\s+const\b/g, "")
      .replace(/export\s+const\s+\w+\s*(?::\s*[^=]+)?\s*=\s*/, "return ");
    try {
      const data = new Function(jsExpr)();
      if (Array.isArray(data?.pages) && data.pages.length > 0) {
        pages = data.pages.map((p) => ({
          id: p.id,
          path: p.path || "/",
          url: p.url || "",
          titleZh: p.titleZh || p.id,
          titleEn: p.titleEn || p.id
        }));
      }
      if (Array.isArray(data?.sections) && data.sections.length > 0) {
        sections = data.sections.map((s, idx) => {
          const m = String(s.bbox || "").match(/(\d+)\s*[×x]\s*(\d+)px(?:\s*\(y:\s*(\d+)px\))?/i);
          return {
            index: String(idx + 1).padStart(2, "0"),
            id: s.id || `${brandId}-sec-${String(idx + 1).padStart(2, "0")}`,
            selector: s.selector || "<section>",
            fileName: path.basename(String(s.img || `${String(idx + 1).padStart(2, "0")}-section.jpg`)),
            img: s.img || "",
            rawBbox: String(s.bbox || ""),
            height: m ? Number(m[2]) : idx === 0 ? 68 : 680,
            y: m && m[3] !== undefined ? Number(m[3]) : idx === 0 ? 0 : idx * 700
          };
        });
      }
    } catch {
      // fallback to auto discovery
    }
  }
  return { id: brandId, url: baseUrl, pages, sections, scrapedPath };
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
    send(method, params = {}, timeoutMs = 60000) {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (pending.has(id)) {
            pending.delete(id);
            reject(new Error(`CDP timeout after ${timeoutMs}ms on ${method}`));
          }
        }, timeoutMs);
        pending.set(id, {
          resolve: (val) => {
            clearTimeout(timer);
            resolve(val);
          },
          reject: (err) => {
            clearTimeout(timer);
            reject(err);
          }
        });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    async eval(expression, awaitPromise = false) {
      const res = await this.send("Runtime.evaluate", {
        expression,
        awaitPromise,
        returnByValue: true
      });
      if (res.exceptionDetails) {
        throw new Error(res.exceptionDetails.text || "Runtime evaluation failed");
      }
      return res.result?.value;
    },
    close() {
      ws.close();
    }
  };
}

async function navigateAndWait(cdp, url, timeoutMs = 35000) {
  await cdp.send("Page.navigate", { url });
  const deadline = Date.now() + timeoutMs;
  await sleep(800);
  while (Date.now() < deadline) {
    try {
      const ready = await cdp.eval(
        `document.readyState === "complete" && (document.body?.innerText?.length || 0) > 20`
      );
      if (ready) break;
    } catch {
      // navigating
    }
    await sleep(300);
  }
  await cdp
    .eval(`document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : true`, true)
    .catch(() => {});
  await sleep(1600);
}

async function detectPageGateOrCrash(cdp, expectedPageId = "home") {
  return cdp.eval(`(() => {
    const pageId = ${JSON.stringify(expectedPageId)};
    const title = (document.title || "").toLowerCase();
    const bodyText = (document.body?.innerText || "").slice(0, 1800).toLowerCase();
    const hasTurnstile = Boolean(
      document.querySelector(
        'iframe[src*="challenges.cloudflare.com"], iframe[src*="hcaptcha.com"], iframe[src*="recaptcha"], #challenge-running, #cf-challenge-running'
      )
    );
    const challengeTitle =
      title.includes("just a moment") ||
      title.includes("attention required") ||
      title.includes("access denied") ||
      title.includes("security check");
    const challengeBody =
      bodyText.includes("verify you are human") ||
      bodyText.includes("checking if the site connection is secure") ||
      bodyText.includes("enable javascript and cookies to continue");

    if (hasTurnstile || challengeTitle || challengeBody) {
      return { blocked: true, kind: "challenge", reason: 'Challenge detected (title="' + document.title + '")' };
    }

    const href = window.location.href || "";
    if (href.startsWith("chrome-error://") || bodyText.includes("err_proxy_connection_failed") || bodyText.includes("err_connection_") || bodyText.includes("err_name_not_resolved")) {
      return { blocked: true, kind: "network_error", reason: 'Browser network error page (' + href + ')' };
    }
    const clientCrash =
      bodyText.includes("application error: a client-side exception has occurred") ||
      bodyText.includes("500 internal server error") ||
      title.includes("404") ||
      title.includes("page not found") ||
      bodyText.startsWith("404\\n") ||
      bodyText.includes("this page could not be found");

    if (clientCrash) {
      return { blocked: true, kind: "crash_or_404", reason: 'Crash or 404 detected (title="' + document.title + '")' };
    }

    if (pageId !== "login") {
      const p = window.location.pathname.toLowerCase();
      if (
        pageId !== "home" &&
        (/^\\/(login|signin|sign-in|signup|sign-up|auth|careers|jobs)(\\/|$)/.test(p) || p === "/")
      ) {
        return { blocked: true, kind: "redirect_mismatch", reason: 'Subpage "' + pageId + '" redirected to "' + window.location.pathname + '"' };
      }
    }
    return { blocked: false, kind: "", reason: "" };
  })()`);
}

async function dismissBlockingOverlays(cdp, isLoginPage = false) {
  await cdp
    .eval(`(() => {
      const allowAuthModal = ${JSON.stringify(isLoginPage)};
      if (!document.getElementById("__uifino_shield_css")) {
        const st = document.createElement("style");
        st.id = "__uifino_shield_css";
        st.textContent = \`
          #onetrust-consent-sdk,
          #CybotCookiebotDialog,
          .cky-consent-container,
          .osano-cm-window,
          #usercentrics-root,
          #transcend-consent-manager,
          #cookie-notice,
          [id*="cookie-banner" i],
          [class*="cookie-banner" i],
          [id*="cookie-consent" i],
          [class*="cookie-consent" i],
          [aria-label*="cookie" i][role="dialog"],
          #intercom-container,
          #intercom-frame,
          .intercom-lightweight-app,
          .crisp-client,
          #hubspot-messages-iframe-container,
          iframe[title*="chat" i],
          iframe[title*="intercom" i],
          iframe[src*="intercom" i],
          [class*="chat-widget" i],
          [id*="chat-widget" i],
          [id*="chat-launcher" i] {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
        \`;
        document.head.appendChild(st);
      }
      // Hide floating bottom-right chat / AI assistant launchers and fixed/sticky cookie consent bars
      const vw0 = window.innerWidth;
      const vh0 = window.innerHeight;
      const cookieRe = /(we use cookies|analytics cookies|storing of cookies|cookie settings|cookie preferences|cookie notice|cookie policy|accept all cookies|consent to the use of|uses cookies|essential cookies|cookies on |personalized advertising)/i;
      const consentBtnRe = /^(accept all|accept|accept cookies|accept all cookies|accept non-essential cookies|reject|reject all|reject non-essential cookies|reject all cookies|decline|decline all|okay|ok|got it|agree|allow all)$/i;
      const roots = [document];
      const visited = new Set([document]);
      for (let ri = 0; ri < roots.length; ri++) {
        const root = roots[ri];
        for (const host of Array.from(root.querySelectorAll("*"))) {
          if (host.shadowRoot && !visited.has(host.shadowRoot)) {
            visited.add(host.shadowRoot);
            roots.push(host.shadowRoot);
          }
        }
      }
      for (const root of roots) {
        for (const el of Array.from(root.querySelectorAll("button, a, iframe, div, aside, section, form, dialog, nav, article"))) {
          const cs = getComputedStyle(el);
          if (cs.position !== "fixed" && cs.position !== "sticky") continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const isBottomRightLauncher =
            cs.position === "fixed" &&
            r.right >= vw0 - 64 &&
            r.bottom >= vh0 - 64 &&
            r.width <= 240 &&
            r.height <= 96 &&
            r.top >= vh0 * 0.6;
          const lbl = (
            (el.getAttribute("aria-label") || "") +
            " " +
            (el.getAttribute("title") || "") +
            " " +
            (el.innerText || el.textContent || "")
          )
            .slice(0, 80)
            .toLowerCase();
          const isChatOrAssistant =
            lbl.includes("ask assistant") ||
            lbl.includes("open chat") ||
            lbl.includes("support chat") ||
            lbl.includes("intercom") ||
            lbl.includes("ai docs") ||
            (isBottomRightLauncher && (r.width <= 84 || lbl.includes("chat") || lbl.includes("assistant") || lbl.includes("help")));
          if (isChatOrAssistant) {
            el.style.setProperty("display", "none", "important");
            continue;
          }
          if (r.height <= 460 && r.height < vh0 * 0.6) {
            const fullTxt = (el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim();
            if (fullTxt.length > 15 && fullTxt.length < 1200 && cookieRe.test(fullTxt)) {
              const btns = Array.from(el.querySelectorAll("button, a[role='button'], input[type='button']"));
              for (const b of btns) {
                const bt = (b.innerText || b.value || b.textContent || "").replace(/\\s+/g, " ").trim();
                if (consentBtnRe.test(bt)) {
                  try { b.click(); } catch {}
                  break;
                }
              }
              el.style.setProperty("display", "none", "important");
              if (root.host) {
                root.host.style.setProperty("display", "none", "important");
              }
            }
          }
        }
      }
      const dialogs = Array.from(
        document.querySelectorAll('[role="dialog"], [aria-modal="true"], [class*="modal" i], [class*="popup" i], [class*="consent" i], [id*="consent" i], [class*="cookie" i], [id*="cookie" i]')
      );
      for (const dlg of dialogs) {
        const rect = dlg.getBoundingClientRect();
        if (rect.width < 120 || rect.height < 40 || rect.height > vh0 * 0.85) continue;
        const cs = getComputedStyle(dlg);
        if (cs.position !== "fixed" && cs.position !== "sticky" && dlg.getAttribute("aria-modal") !== "true") continue;
        const txt = (dlg.innerText || "").slice(0, 600).toLowerCase();
        const isNoiseModal =
          txt.includes("cookie") ||
          txt.includes("privacy") ||
          txt.includes("consent") ||
          txt.includes("select your country") ||
          txt.includes("choose your country") ||
          txt.includes("region") ||
          txt.includes("newsletter") ||
          (!allowAuthModal && (txt.includes("login or sign up") || txt.includes("sign in to")));
        if (isNoiseModal) {
          dlg.style.setProperty("display", "none", "important");
        }
      }
      document.documentElement.style.removeProperty("overflow");
      document.body.style.removeProperty("overflow");
      // Auto-dismiss common bottom cookie consent bars (e.g. "We use cookies" / "Accept non-essential cookies")
      for (const btn of Array.from(document.querySelectorAll("button, a[role='button']"))) {
        const txt = (btn.innerText || "").replace(/\\s+/g, " ").trim().toLowerCase();
        if (
          txt === "reject non-essential cookies" ||
          txt === "accept non-essential cookies" ||
          txt === "accept all cookies" ||
          txt === "reject all cookies" ||
          txt === "accept cookies" ||
          txt === "decline all"
        ) {
          const br = btn.getBoundingClientRect();
          if (br.width > 30 && br.height > 16) {
            try { btn.click(); } catch {}
            break;
          }
        }
      }
      return true;
    })()`)
    .catch(() => {});
}

async function triggerLazyAndReturnTop(cdp, maxScrollCap = 16000) {
  await cdp
    .eval(
      `(async () => {
        for (const img of Array.from(document.querySelectorAll('img[loading="lazy"]'))) {
          img.setAttribute("loading", "eager");
        }
        const total = Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0, 2400);
        const cap = Math.min(total, ${maxScrollCap});
        for (let y = 0; y <= cap; y += 500) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 340));
        }
        // Wait up to 4.5s for decoded images across the page so avatars & cards don't stay gray placeholders
        const waitImgs = Promise.all(
          Array.from(document.images).map((img) => {
            if (!img.src && !img.srcset) return Promise.resolve();
            if (img.complete && img.naturalWidth > 0) return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
            return new Promise((res) => {
              const done = () => res();
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
              setTimeout(done, 4000);
            });
          })
        );
        await Promise.race([waitImgs, new Promise(r => setTimeout(r, 4500))]);
        await new Promise(r => setTimeout(r, 500));
        window.scrollTo(0, 0);
        if (document.activeElement && typeof document.activeElement.blur === "function") {
          document.activeElement.blur();
        }
        if (document.fonts?.ready) {
          await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
        }
        return true;
      })()`,
      true
    )
    .catch(() => {});
  await sleep(1100);
}

async function normalizeForFullPageCapture(cdp) {
  await cdp
    .eval(`(() => {
      window.scrollTo(0, 0);
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      document.documentElement.style.setProperty("height", "auto", "important");
      document.documentElement.style.setProperty("max-height", "none", "important");
      document.documentElement.style.setProperty("overflow", "visible", "important");
      document.body.style.setProperty("height", "auto", "important");
      document.body.style.setProperty("max-height", "none", "important");
      document.body.style.setProperty("overflow", "visible", "important");

      // Collapse GSAP ScrollTrigger pin-spacers so desktop scroll-jacking leaves zero blank runways
      for (const ps of Array.from(document.querySelectorAll(".pin-spacer, [class*='pin-spacer']"))) {
        ps.style.setProperty("height", "auto", "important");
        ps.style.setProperty("min-height", "0px", "important");
        ps.style.setProperty("padding-bottom", "0px", "important");
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      for (const el of Array.from(document.querySelectorAll("*"))) {
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.position !== "sticky") continue;
        const r = el.getBoundingClientRect();
        const tag = el.tagName.toLowerCase();
        const isTopNav =
          (tag === "header" || tag === "nav" || Boolean(el.querySelector("nav"))) &&
          r.top <= 48 &&
          r.height >= 32 &&
          r.height <= 180;

        if (cs.position === "sticky") {
          const isBottomStickyBar =
            cs.bottom !== "auto" &&
            parseFloat(cs.bottom) <= 32 &&
            r.top >= vh * 0.55 &&
            r.height <= 200;
          if (isBottomStickyBar) {
            el.style.setProperty("display", "none", "important");
            continue;
          }
          if (tag === "th" || tag === "td" || tag === "tr" || tag === "thead" || cs.display === "table-cell") {
            el.style.setProperty("position", "static", "important");
          } else {
            el.style.setProperty("position", "relative", "important");
            el.style.setProperty("top", "auto", "important");
            el.style.setProperty("bottom", "auto", "important");
          }
          const parent = el.parentElement;
          if (parent && parent !== document.body && parent !== document.documentElement) {
            const pr = parent.getBoundingClientRect();
            if (pr.height > vh * 1.6 && r.height > 80 && pr.height > r.height * 1.6) {
              parent.style.setProperty("height", "auto", "important");
              parent.style.setProperty("min-height", "0px", "important");
            }
          }
          continue;
        }

        if (isTopNav && cs.position === "fixed") {
          el.style.setProperty("position", "absolute", "important");
          el.style.setProperty("top", Math.max(0, Math.round(r.top)) + "px", "important");
          if (r.width >= vw * 0.7) {
            el.style.setProperty("left", "0px", "important");
            el.style.setProperty("right", "0px", "important");
          } else {
            el.style.setProperty("left", Math.max(0, Math.round(r.left)) + "px", "important");
            el.style.setProperty("width", Math.round(r.width) + "px", "important");
          }
          el.style.setProperty("z-index", "9999", "important");
          continue;
        }

        if (cs.position === "fixed") {
          const hasInteractiveChild = Boolean(el.querySelector("h1, main, nav, a, button"));
          const isHiddenOverlay =
            cs.opacity === "0" ||
            cs.visibility === "hidden" ||
            (cs.pointerEvents === "none" && !hasInteractiveChild);
          const isBottomAnchored =
            (cs.bottom !== "auto" && parseFloat(cs.bottom) <= 64 && r.height <= 360) ||
            (r.bottom >= vh - 80 && r.top >= vh * 0.45 && r.height <= 360);
          if ((isHiddenOverlay && !hasInteractiveChild) || isBottomAnchored) {
            el.style.setProperty("display", "none", "important");
          } else if (r.width >= vw * 0.85 && r.height >= vh * 0.75 && r.top <= 10) {
            el.style.setProperty("position", "absolute", "important");
            el.style.setProperty("top", "0px", "important");
          } else if (r.top <= 160) {
            // Pin once at top so ZERO position:fixed elements survive into multi-tile capture
            el.style.setProperty("position", "absolute", "important");
            el.style.setProperty("top", Math.max(0, Math.round(r.top)) + "px", "important");
          } else {
            el.style.setProperty("display", "none", "important");
          }
        }
      }

      for (const node of Array.from(
        document.querySelectorAll("section, article, main div, footer, footer div, h1, h2, h3, img, figure")
      )) {
        const ncs = getComputedStyle(node);
        if (
          ncs.opacity === "0" &&
          ncs.display !== "none" &&
          ncs.visibility !== "hidden" &&
          ncs.pointerEvents !== "none" &&
          ncs.position !== "fixed" &&
          ncs.position !== "absolute" &&
          !node.hasAttribute("hidden") &&
          node.getAttribute("data-state") !== "closed" &&
          node.getAttribute("role") !== "dialog" &&
          node.getAttribute("role") !== "tooltip" &&
          node.getAttribute("role") !== "menu" &&
          node.getAttribute("aria-hidden") !== "true" &&
          !node.closest('[role="tooltip"], [role="dialog"], [role="menu"], [data-state="closed"], [aria-hidden="true"], [aria-roledescription="slide"], [class*="carousel" i], [class*="slider" i], [class*="ticker" i], [class*="marquee" i], [class*="swiper" i]') &&
          !/tooltip|popover|dropdown|opt-out|sr-only|skip-to|carousel|slider|slide|ticker|marquee/i.test(String(node.className || "") + " " + String(node.id || ""))
        ) {
          const nr = node.getBoundingClientRect();
          if (nr.width >= 60 && nr.height >= 20) {
            node.style.setProperty("opacity", "1", "important");
            node.style.setProperty("transform", "none", "important");
          }
        }
      }
      return true;
    })()`)
    .catch(() => {});
  await sleep(250);
}

/**
 * Captures a full-page screenshot at TRUE 2x Retina DPR (`2880px` desktop or `780px` mobile)
 * by stitching lossless 2x PNG viewport tiles via `stitch-hd.py` (4:4:4 subsampling=0 JPEG).
 * Completely immune to Chromium Skia's 16,384px texture wrap-around!
 */
async function captureRetinaFullPage(cdp, cssWidth, tileCssHeight, outJpgPath, tmpDir, maxCssHeight = 16000, quality = 92) {
  const totalCssH = await cdp.eval(
    `Math.max(document.documentElement.scrollHeight || 0, document.body?.scrollHeight || 0, ${tileCssHeight})`
  );
  const clampedCssH = Math.min(Math.round(totalCssH), maxCssHeight);
  const tileFiles = [];

  for (let y = 0; y < clampedCssH; y += tileCssHeight) {
    const h = Math.min(tileCssHeight, clampedCssH - y);
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: { x: 0, y, width: cssWidth, height: h, scale: 1 }
    });
    const tileFile = path.join(tmpDir, `tile-${String(tileFiles.length).padStart(3, "0")}.png`);
    await fsp.writeFile(tileFile, Buffer.from(data, "base64"));
    tileFiles.push(tileFile);
  }

  let meta;
  if (tileFiles.length === 1) {
    meta = runStitchPy(["encode", tileFiles[0], outJpgPath, "--quality", String(quality)]);
  } else {
    meta = runStitchPy([
      "stitch",
      outJpgPath,
      ...tileFiles,
      "--quality",
      String(quality),
      "--target-height",
      String(clampedCssH * 2)
    ]);
  }

  for (const tf of tileFiles) {
    await fsp.unlink(tf).catch(() => {});
  }
  return { ...meta, cssHeight: clampedCssH };
}

async function discoverSubpages(cdp, baseOrigin, explicitPathsCsv = "") {
  const found = [{ id: "home", path: "/", titleZh: "产品首页", titleEn: "Home" }];
  if (explicitPathsCsv) {
    const labelMap = [
      { id: "pricing", titleZh: "定价方案", titleEn: "Pricing", re: /pricing|plan/i },
      { id: "changelog", titleZh: "更新日志", titleEn: "Changelog", re: /changelog|release|update|whats-new/i },
      { id: "docs", titleZh: "技术文档", titleEn: "Docs", re: /doc|guide|reference/i },
      { id: "login", titleZh: "登录入口", titleEn: "Log in", re: /login|signin|sign-in/i },
      { id: "features", titleZh: "核心特性", titleEn: "Features", re: /feature|product|platform/i }
    ];
    for (const p of explicitPathsCsv.split(",").map((s) => s.trim()).filter(Boolean)) {
      const cleanPath = p.startsWith("/") ? p : `/${p}`;
      if (cleanPath === "/") continue;
      const matched = labelMap.find((m) => m.re.test(cleanPath));
      const fallbackId = cleanPath.replace(/^\/+|\/+$/g, "").split("/")[0] || "subpage";
      found.push({
        id: matched ? matched.id : fallbackId,
        path: cleanPath,
        titleZh: matched ? matched.titleZh : "核心子页",
        titleEn: matched ? matched.titleEn : "Subpage"
      });
    }
    return found.slice(0, 4);
  }

  const discovered = await cdp.eval(`(() => {
    const origin = ${JSON.stringify(baseOrigin)};
    const anchors = Array.from(document.querySelectorAll("a[href]"));
    const rules = [
      { id: "pricing", titleZh: "定价方案", titleEn: "Pricing", re: /^\\/(pricing|plans)\\/?$/i },
      { id: "changelog", titleZh: "更新日志", titleEn: "Changelog", re: /^\\/(changelog|releases|updates|whats-new)\\/?$/i },
      { id: "docs", titleZh: "技术文档", titleEn: "Docs", re: /^\\/(docs|documentation|guides)\\/?$/i },
      { id: "login", titleZh: "登录入口", titleEn: "Log in", re: /^\\/(login|signin|sign-in)\\/?$/i },
      { id: "features", titleZh: "核心特性", titleEn: "Features", re: /^\\/(features|product)\\/?$/i }
    ];
    const items = [];
    for (const rule of rules) {
      for (const a of anchors) {
        try {
          const u = new URL(a.getAttribute("href") || "", origin);
          if (u.origin !== origin) continue;
          if (rule.re.test(u.pathname)) {
            items.push({ id: rule.id, path: u.pathname, titleZh: rule.titleZh, titleEn: rule.titleEn });
            break;
          }
        } catch {}
      }
      if (items.length >= 3) break;
    }
    return items;
  })()`);

  return [...found, ...(discovered || [])].slice(0, 4);
}

async function extractDomDesignTelemetry(cdp) {
  return cdp.eval(`(() => {
    const colorProbeCtx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    function rgbToHex(raw) {
      if (!raw || raw === "transparent" || raw === "rgba(0, 0, 0, 0)") return null;
      const m = raw.match(/rgba?\\(\\s*(\\d+)[,\\s]+(\\d+)[,\\s]+(\\d+)(?:[,/\\s]+([\\d.]+))?\\)/i);
      if (m) {
        const alpha = m[4] !== undefined ? Number(m[4]) : 1;
        if (alpha < 0.04) return null;
        const toHex = (n) => Number(n).toString(16).padStart(2, "0").toUpperCase();
        return { hex: "#" + toHex(m[1]) + toHex(m[2]) + toHex(m[3]), alpha: Number(alpha.toFixed(2)), raw };
      }
      if (colorProbeCtx) {
        try {
          colorProbeCtx.clearRect(0, 0, 1, 1);
          colorProbeCtx.fillStyle = "rgba(0,0,0,0)";
          colorProbeCtx.fillStyle = raw;
          colorProbeCtx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = colorProbeCtx.getImageData(0, 0, 1, 1).data;
          const alpha = Number((a / 255).toFixed(2));
          if (alpha < 0.04) return null;
          const toHex = (n) => Number(n).toString(16).padStart(2, "0").toUpperCase();
          return { hex: "#" + toHex(r) + toHex(g) + toHex(b), alpha, raw };
        } catch { return null; }
      }
      return null;
    }
    function luminance(hex) {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    }
    const bodyBg =
      rgbToHex(getComputedStyle(document.body).backgroundColor) ||
      rgbToHex(getComputedStyle(document.documentElement).backgroundColor) || {
        hex: "#FFFFFF", alpha: 1, raw: "rgb(255,255,255)"
      };
    const defaultTheme = luminance(bodyBg.hex) < 0.35 ? "dark" : "light";
    const bgBuckets = new Map();
    const textBuckets = new Map();
    const borderBuckets = new Map();
    const els = Array.from(document.querySelectorAll("body, header, main, section, div, article, footer, button, a, h1, h2, p")).slice(0, 600);
    let totalBgArea = 0;
    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) continue;
      const area = Math.min(rect.width, 1440) * Math.min(rect.height, 2400);
      const cs = getComputedStyle(el);
      const bg = rgbToHex(cs.backgroundColor);
      if (bg && bg.alpha >= 0.4) {
        totalBgArea += area;
        bgBuckets.set(bg.hex, (bgBuckets.get(bg.hex) || 0) + area);
      }
      const fg = rgbToHex(cs.color);
      if (fg && (el.textContent || "").trim().length > 0) {
        textBuckets.set(fg.hex, (textBuckets.get(fg.hex) || 0) + 1);
      }
      if (parseFloat(cs.borderTopWidth) > 0) {
        const bd = rgbToHex(cs.borderTopColor);
        if (bd) {
          const key = bd.alpha < 0.9 ? bd.hex + " (" + Math.round(bd.alpha * 100) + "%)" : bd.hex;
          borderBuckets.set(key, (borderBuckets.get(key) || 0) + 1);
        }
      }
    }
    const topBgs = [...bgBuckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([hex, area]) => ({
      hex, sharePct: totalBgArea > 0 ? Math.max(0.5, Number(((area / totalBgArea) * 100).toFixed(1))) + "%" : "1%"
    }));
    const topTexts = [...textBuckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([hex, count]) => ({ hex, count }));
    const topBorders = [...borderBuckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([color, count]) => ({ color, count }));
    function sampleType(selector, level) {
      const el = document.querySelector(selector);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const fam = (cs.fontFamily.split(",")[0] || "Inter").replace(/['"]/g, "").trim();
      return {
        level, detectedFamily: fam, size: cs.fontSize, weight: cs.fontWeight,
        lineHeight: cs.lineHeight, tracking: cs.letterSpacing,
        color: rgbToHex(cs.color)?.hex || null,
        sampleText: (el.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 60)
      };
    }
    const typography = [
      sampleType("h1", "H1 Hero"),
      sampleType("main h2, section h2, h2", "H2 Section"),
      sampleType("main h3, section h3, h3", "H3 Card Title"),
      sampleType("main p, section p, p", "Body Copy"),
      sampleType("code, pre, kbd, [class*='mono' i]", "Code & Meta")
    ].filter(Boolean);
    const headerEl = document.querySelector("header");
    const headerCs = headerEl ? getComputedStyle(headerEl) : null;
    const headerRect = headerEl ? headerEl.getBoundingClientRect() : null;
    const ctaCandidates = Array.from(document.querySelectorAll("header a, header button, main a, main button")).filter((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const bg = rgbToHex(cs.backgroundColor);
      return r.width >= 64 && r.height >= 26 && r.height <= 64 && bg && bg.hex !== bodyBg.hex;
    });
    const primaryBtn = ctaCandidates[0] || null;
    const btnCs = primaryBtn ? getComputedStyle(primaryBtn) : null;
    const btnRect = primaryBtn ? primaryBtn.getBoundingClientRect() : null;
    const containerWidths = Array.from(document.querySelectorAll("main > *, section > div, .container"))
      .map((el) => Math.round(el.getBoundingClientRect().width))
      .filter((w) => w >= 900 && w <= 1380);
    const containerMaxWidth = containerWidths.length ? containerWidths.sort((a, b) => b - a)[0] + "px" : "1200px";
    let logoSvg = null;
    const brandAnchor = Array.from(document.querySelectorAll("header a, nav a")).find((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (/github\\.com|twitter\\.com|x\\.com|discord|linkedin\\.com|youtube\\.com/.test(href)) return false;
      return Boolean(a.querySelector("svg"));
    });
    const headerSvg = brandAnchor ? brandAnchor.querySelector("svg") : null;
    if (headerSvg && headerSvg.outerHTML.length < 5500) {
      logoSvg = headerSvg.outerHTML.replace(/\\s+/g, " ").trim();
    }
    return {
      title: document.title,
      metaDescription: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
      defaultTheme, canvasHex: bodyBg.hex, containerMaxWidth, logoSvg, topBgs, topTexts, topBorders, typography,
      geometry: {
        header: headerCs && headerRect ? {
          height: Math.round(headerRect.height) + "px",
          background: headerCs.backgroundColor,
          backdropFilter: headerCs.backdropFilter,
          borderBottom: headerCs.borderBottomWidth + " " + headerCs.borderBottomStyle + " " + headerCs.borderBottomColor
        } : null,
        primaryButton: btnCs && btnRect ? {
          label: (primaryBtn.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 28),
          height: Math.round(btnRect.height) + "px",
          padding: "0 " + btnCs.paddingRight,
          radius: btnCs.borderRadius,
          background: rgbToHex(btnCs.backgroundColor)?.hex || btnCs.backgroundColor,
          color: rgbToHex(btnCs.color)?.hex || btnCs.color,
          border: btnCs.borderTopWidth + " " + btnCs.borderTopStyle + " " + btnCs.borderTopColor,
          shadow: btnCs.boxShadow,
          transition: btnCs.transition
        } : null
      }
    };
  })()`);
}

async function extractContiguousBands(cdp) {
  return cdp.eval(`(() => {
    const totalH = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0, 1);
    const rawBlocks = [];
    const candidates = Array.from(
      document.querySelectorAll("header, main > section, main > div, body > section, article, footer")
    );
    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      const top = Math.max(0, Math.round(r.top + window.scrollY));
      const height = Math.round(r.height);
      if (height < 52 || r.width < 260) continue;
      if (rawBlocks.some((b) => Math.abs(b.top - top) < 48)) continue;
      const heading = el.querySelector("h1, h2, h3");
      rawBlocks.push({
        tag: el.tagName.toLowerCase(),
        heading: heading ? (heading.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 64) : "",
        top, height
      });
    }
    rawBlocks.sort((a, b) => a.top - b.top);
    const merged = rawBlocks.slice(0, 8);
    if (merged.length === 0) {
      return [{ index: "01", tag: "main", heading: document.title, top: 0, height: totalH, topPct: 0, heightPct: 100 }];
    }
    return merged.map((blk, i) => {
      const prev = i > 0 ? merged[i - 1] : null;
      const isHeaderBar = i === 0 && (blk.tag === "header" || blk.tag === "nav") && blk.height <= 125;
      const prevWasHeaderBar = i === 1 && prev && (prev.tag === "header" || prev.tag === "nav") && prev.height <= 125;
      const startPx = i === 0 ? 0 : prevWasHeaderBar ? prev.top + prev.height : blk.top;
      const endPx = isHeaderBar ? blk.top + blk.height : i === merged.length - 1 ? totalH : merged[i + 1].top;
      const topPct = Number(((startPx / totalH) * 100).toFixed(2));
      const endPct = i === merged.length - 1 && !isHeaderBar ? 100 : Number(((endPx / totalH) * 100).toFixed(2));
      const heightPct = Number(Math.max(0.4, endPct - topPct).toFixed(2));
      return {
        index: String(i + 1).padStart(2, "0"),
        tag: blk.tag,
        heading: blk.heading,
        top: startPx,
        height: Math.max(44, endPx - startPx),
        topPct, heightPct
      };
    });
  })()`);
}

async function main() {
  const args = parseArgs(process.argv);
  let brandId = args.id;
  let rawUrl = args.url;
  let presetPages = null;
  let presetSections = null;
  let scrapedSpecPath = "";

  if (args.fromSpec) {
    const loaded = loadExistingSpec(args.fromSpec);
    brandId = loaded.id;
    rawUrl = rawUrl || loaded.url;
    scrapedSpecPath = loaded.scrapedPath || "";
    if (loaded.pages.length > 0 && !args.pages) {
      presetPages = loaded.pages;
    }
    if (loaded.sections && loaded.sections.length > 0) {
      presetSections = loaded.sections;
    }
  }

  if (!brandId || !rawUrl) {
    console.error(
      'Usage:\n  node harvest-site.mjs --id <brand-id> --url <https://example.com> [--proxy <url>] [--pages "/pricing,/docs"]\n  node harvest-site.mjs --from-spec <brand-id> [--port 19810] [--sync-bbox] [--clean-probe]'
    );
    process.exit(1);
  }

  const browserPath = resolveBrowserExecutable();
  if (!browserPath) {
    console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
    process.exit(1);
  }

  const baseUrl = rawUrl.replace(/\/+$/, "");
  const origin = new URL(baseUrl).origin;
  const proxyServer = args.proxy || process.env.HTTPS_PROXY || process.env.HTTP_PROXY || "";
  const maxHeightCap = args.maxHeight || 16000;

  const outRoot = args.outDir ? path.resolve(args.outDir) : path.resolve("public", "catalog", brandId);
  const pagesDir = path.join(outRoot, "pages");
  const sectionsDir = path.join(outRoot, "sections");
  await fsp.mkdir(pagesDir, { recursive: true });
  await fsp.mkdir(sectionsDir, { recursive: true });

  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-hd-${brandId}-`));
  const tileTmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-tiles-${brandId}-`));
  const debugPort = args.port || 19800 + Math.floor(Math.random() * 900);

  const launchArgs = [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--force-color-profile=srgb",
    "--lang=en-US",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    ...(proxyServer ? [`--proxy-server=${proxyServer}`] : []),
    "about:blank"
  ];

  console.log(`[harvest-v3-2x] Launching headless Edge/Chrome (${browserPath})`);
  const child = spawn(browserPath, launchArgs, { stdio: "ignore" });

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
    await cdp.send("Network.enable");
    await cdp.send("Network.setUserAgentOverride", {
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Edg/134.0.0.0",
      acceptLanguage: "en-US,en;q=0.9"
    });

    // 1. Capture 2x Retina 3:4 Cover (1440x1920 CSS @ 2x -> 2880x3840 PNG -> Lanczos 2:1 -> 1440x1920 4:4:4 JPEG)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 1920,
      deviceScaleFactor: 2,
      mobile: false
    });
    await navigateAndWait(cdp, `${baseUrl}/`);
    const homeGate = await detectPageGateOrCrash(cdp, "home");
    if (homeGate.blocked) {
      console.error(`[BLOCKED_BY_CHALLENGE] ${baseUrl} -> ${homeGate.reason}`);
      cdp.close();
      process.exit(4);
    }

    await dismissBlockingOverlays(cdp, false);
    await triggerLazyAndReturnTop(cdp, maxHeightCap);
    await dismissBlockingOverlays(cdp, false);
    await sleep(350);

    const coverPngTmp = path.join(tileTmpDir, "cover-2x.png");
    const { data: coverPngB64 } = await cdp.send("Page.captureScreenshot", {
      format: "png",
      clip: { x: 0, y: 0, width: 1440, height: 1920, scale: 1 }
    });
    await fsp.writeFile(coverPngTmp, Buffer.from(coverPngB64, "base64"));
    const coverMeta = runStitchPy(["cover", coverPngTmp, path.join(outRoot, "cover.jpg"), "--quality", "94"]);
    await fsp.unlink(coverPngTmp).catch(() => {});
    console.log(
      `[harvest-v3-2x] cover.jpg -> ${coverMeta.width}x${coverMeta.height} (${Math.round(coverMeta.bytes / 1024)}KB, 4:4:4)`
    );

    // Switch to 1440x900 @2x for telemetry & subpage discovery
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false
    });
    await sleep(250);

    const telemetry = await extractDomDesignTelemetry(cdp);
    const targetPages =
      presetPages && presetPages.length > 0
        ? presetPages
        : await discoverSubpages(cdp, origin, args.pages || "");

    const pageCaptures = [];
    const sectionSlices = [];
    const seenSliceHashes = new Set();

    for (const pg of targetPages) {
      const fullUrl = pg.url && /^https?:\/\//i.test(pg.url) ? pg.url : `${origin}${pg.path}`;
      const isLogin = pg.id === "login";
      const canReuseHome =
        pg.id === "home" && fullUrl.replace(/\/+$/, "") === baseUrl.replace(/\/+$/, "");
      console.log(`[harvest-v3-2x] Capturing ${pg.id} (2x Retina) -> ${fullUrl}`);

      // --- Desktop 2x Retina (2880px wide) ---
      if (!canReuseHome) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: 1440,
          height: 900,
          deviceScaleFactor: 2,
          mobile: false
        });
        await navigateAndWait(cdp, fullUrl);

        const subGate = await detectPageGateOrCrash(cdp, pg.id);
        if (subGate.blocked) {
          if (pg.id === "home") {
            console.error(`[BLOCKED_BY_CHALLENGE] ${fullUrl} -> ${subGate.reason}`);
            cdp.close();
            process.exit(4);
          }
          console.warn(`[skip] Subpage ${fullUrl} skipped: ${subGate.reason}`);
          continue;
        }

        await dismissBlockingOverlays(cdp, isLogin);
        await triggerLazyAndReturnTop(cdp, maxHeightCap);
      }
      await dismissBlockingOverlays(cdp, isLogin);

      if (pg.id === "changelog") {
        await cdp.eval(`(() => {
          const articles = Array.from(document.querySelectorAll("article"));
          if (articles.length > 4) articles.slice(4).forEach((el) => el.remove());
          return true;
        })()`);
      }

      await normalizeForFullPageCapture(cdp);
      const desktopBands = await extractContiguousBands(cdp);

      const deskOutPath = path.join(pagesDir, `${pg.id}-desktop.jpg`);
      const deskMeta = await captureRetinaFullPage(cdp, 1440, 1200, deskOutPath, tileTmpDir, maxHeightCap, 92);
      console.log(
        `[harvest-v3-2x]   ${pg.id}-desktop.jpg -> ${deskMeta.width}x${deskMeta.height} (${Math.round(deskMeta.bytes / 1024)}KB)`
      );

      if (pg.id === "home") {
        if (presetSections && presetSections.length > 0) {
          const totalCssH = deskMeta.cssHeight;
          const liveHeaderH =
            desktopBands[0] && desktopBands[0].top === 0 && desktopBands[0].height >= 44 && desktopBands[0].height <= 185
              ? desktopBands[0].height
              : null;
          let prevEnd = 0;
          for (let i = 0; i < presetSections.length; i += 1) {
            const ps = presetSections[i];
            const isHeader = i === 0 && (ps.selector === "<header>" || ps.fileName.includes("header"));
            const isFooter = i === presetSections.length - 1 && (ps.selector === "<footer>" || ps.fileName.includes("footer"));
            let sliceH = Math.min(Math.max(56, ps.height || 680), 840);
            let sliceY = Math.max(0, ps.y || 0);

            if (isHeader) {
              sliceY = 0;
              if (liveHeaderH !== null && Math.abs(liveHeaderH - sliceH) <= 60) {
                sliceH = Math.min(Math.max(56, liveHeaderH), 185);
              }
            } else if (i === 1 && prevEnd > 0 && ps.y > 0 && Math.abs(ps.y - prevEnd) <= 80) {
              sliceY = prevEnd;
            } else if (isFooter) {
              const footBand = desktopBands[desktopBands.length - 1];
              if (footBand && footBand.tag === "footer" && footBand.height >= 120) {
                sliceH = Math.min(Math.max(120, footBand.height), 840);
                sliceY = Math.max(0, Math.min(footBand.top, totalCssH - sliceH));
              } else {
                sliceY = Math.max(0, totalCssH - sliceH);
              }
            }

            if (sliceY + sliceH > totalCssH) {
              sliceY = Math.max(0, totalCssH - sliceH);
            }
            if (sliceH > totalCssH) {
              sliceH = Math.max(56, totalCssH);
              sliceY = 0;
            }
            prevEnd = sliceY + sliceH;

            const { data: slicePngB64 } = await cdp.send("Page.captureScreenshot", {
              format: "png",
              captureBeyondViewport: true,
              clip: { x: 0, y: sliceY, width: 1440, height: sliceH, scale: 1 }
            });
            const slicePngTmp = path.join(tileTmpDir, `slice-${ps.index}.png`);
            await fsp.writeFile(slicePngTmp, Buffer.from(slicePngB64, "base64"));
            const sliceOutPath = path.join(sectionsDir, ps.fileName);
            runStitchPy(["encode", slicePngTmp, sliceOutPath, "--quality", "93"]);
            await fsp.unlink(slicePngTmp).catch(() => {});

            sectionSlices.push({
              index: ps.index,
              id: ps.id,
              selector: ps.selector,
              rawBbox: ps.rawBbox,
              bbox: `1440 × ${sliceH}px (y: ${sliceY}px)`,
              img: `/catalog/${brandId}/sections/${ps.fileName}`
            });
          }
        } else {
          const sliceCandidates = desktopBands.slice(0, 6);
          for (let i = 0; i < sliceCandidates.length; i += 1) {
            const b = sliceCandidates[i];
            const code = String(sectionSlices.length + 1).padStart(2, "0");
            const fileName = `${code}-${b.tag}.jpg`;
            const sliceCssH = Math.min(Math.max(56, b.height), 840);
            const { data: slicePngB64 } = await cdp.send("Page.captureScreenshot", {
              format: "png",
              captureBeyondViewport: true,
              clip: { x: 0, y: b.top, width: 1440, height: sliceCssH, scale: 1 }
            });
            const slicePngTmp = path.join(tileTmpDir, `slice-${code}.png`);
            await fsp.writeFile(slicePngTmp, Buffer.from(slicePngB64, "base64"));
            const sliceOutPath = path.join(sectionsDir, fileName);
            const sliceMeta = runStitchPy(["encode", slicePngTmp, sliceOutPath, "--quality", "93"]);
            await fsp.unlink(slicePngTmp).catch(() => {});

            const sha = crypto.createHash("sha256").update(fs.readFileSync(sliceOutPath)).digest("hex");
            if (seenSliceHashes.has(sha) || sliceMeta.bytes < 6000) {
              await fsp.unlink(sliceOutPath).catch(() => {});
              console.warn(`[skip] Dropped duplicate or blank slice at y=${b.top}px`);
              continue;
            }
            seenSliceHashes.add(sha);
            sectionSlices.push({
              index: code,
              selector: `<${b.tag}>`,
              heading: b.heading,
              bbox: `1440 × ${sliceCssH}px (y: ${b.top}px)`,
              img: `/catalog/${brandId}/sections/${fileName}`
            });
          }
        }
      }

      // --- Mobile 2x Retina (780px wide) ---
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true
      });
      await navigateAndWait(cdp, fullUrl);

      const mobGate = await detectPageGateOrCrash(cdp, pg.id);
      if (mobGate.blocked) {
        console.warn(`[skip] Mobile subpage ${fullUrl} blocked (${mobGate.reason}); dropping page pair.`);
        await fsp.unlink(deskOutPath).catch(() => {});
        continue;
      }

      await dismissBlockingOverlays(cdp, isLogin);
      await triggerLazyAndReturnTop(cdp, maxHeightCap);
      await dismissBlockingOverlays(cdp, isLogin);

      if (pg.id === "changelog") {
        await cdp.eval(`(() => {
          const articles = Array.from(document.querySelectorAll("article"));
          if (articles.length > 4) articles.slice(4).forEach((el) => el.remove());
          return true;
        })()`);
      }

      await normalizeForFullPageCapture(cdp);
      const mobileBands = await extractContiguousBands(cdp);

      const mobOutPath = path.join(pagesDir, `${pg.id}-mobile.jpg`);
      const mobMeta = await captureRetinaFullPage(cdp, 390, 1200, mobOutPath, tileTmpDir, maxHeightCap, 92);
      console.log(
        `[harvest-v3-2x]   ${pg.id}-mobile.jpg -> ${mobMeta.width}x${mobMeta.height} (${Math.round(mobMeta.bytes / 1024)}KB)`
      );

      pageCaptures.push({
        id: pg.id,
        titleZh: pg.titleZh,
        titleEn: pg.titleEn,
        path: pg.path,
        url: fullUrl,
        desktopImg: `/catalog/${brandId}/pages/${pg.id}-desktop.jpg`,
        mobileImg: `/catalog/${brandId}/pages/${pg.id}-mobile.jpg`,
        desktopCssHeight: deskMeta.cssHeight,
        mobileCssHeight: mobMeta.cssHeight,
        desktopBands,
        mobileBands
      });
    }

    const probeReport = {
      id: brandId,
      baseUrl,
      capturedAt: new Date().toISOString().slice(0, 10),
      retinaStandard: "v3-2x-444",
      coverImg: `/catalog/${brandId}/cover.jpg`,
      telemetry,
      pages: pageCaptures,
      sections: sectionSlices
    };

    if (args.syncBbox && scrapedSpecPath && fs.existsSync(scrapedSpecPath) && sectionSlices.length > 0) {
      let src = fs.readFileSync(scrapedSpecPath, "utf8");
      let updatedCount = 0;
      for (const s of sectionSlices) {
        if (!s.rawBbox || s.rawBbox === s.bbox) continue;
        const escapedRaw = s.rawBbox.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const escapedImg = s.img.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        // Prefer replacing bbox inside the exact section block referencing s.img
        const blockRe = new RegExp(`(bbox:\\s*["'])${escapedRaw}(["'][\\s\\S]{0,600}?img:\\s*["']${escapedImg}["'])`);
        const revBlockRe = new RegExp(`(img:\\s*["']${escapedImg}["'][\\s\\S]{0,600}?bbox:\\s*["'])${escapedRaw}(["'])`);
        if (blockRe.test(src)) {
          src = src.replace(blockRe, `$1${s.bbox}$2`);
          updatedCount += 1;
        } else if (revBlockRe.test(src)) {
          src = src.replace(revBlockRe, `$1${s.bbox}$2`);
          updatedCount += 1;
        }
      }
      if (updatedCount > 0) {
        await fsp.writeFile(scrapedSpecPath, src, "utf8");
        console.log(`[harvest-v3-2x] Synced ${updatedCount} section bbox value(s) in ${path.basename(scrapedSpecPath)}`);
      }
    }

    const probePath = path.join(outRoot, "raw-probe.json");
    if (args.cleanProbe) {
      await fsp.unlink(probePath).catch(() => {});
      console.log(`[done] v3 2x Retina harvest complete (clean-probe mode, zero temp probe left).`);
    } else {
      await fsp.writeFile(probePath, JSON.stringify(probeReport, null, 2), "utf8");
      console.log(`[done] v3 2x Retina harvest complete! Raw probe written to ${probePath}`);
    }
    cdp.close();
  } finally {
    child.kill();
    try {
      fs.rmSync(profileDir, { recursive: true, force: true });
      fs.rmSync(tileTmpDir, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup errors on Windows
    }
  }
}

main().catch((err) => {
  console.error("[harvest-v3:error]", err);
  process.exit(1);
});
