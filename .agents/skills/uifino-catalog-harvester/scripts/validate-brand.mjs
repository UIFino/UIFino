#!/usr/bin/env node
/**
 * UIFino Catalog Brand Quality Gate Validator (v2 — Full 8-Dimension Hard Gate)
 *
 * Enforces:
 *   1. File & asset completeness + zero raw-probe.json residue
 *   2. Real bitmap dimensions, genuine mobile viewport width (blocks 540px desktop crops), SHA-256 duplicate slice check
 *   3. Desktop AND mobile 0%–100% contiguous anatomy bounds, navbar height sanity, anti-copy-paste check
 *   4. UI drawer badge & short-tag length caps (layoutZh 2–6 chars, layoutEn <= 18 chars, tags 2–6 chars)
 *   5. Dual-mode light/dark 16-hex palette polarity & WCAG contrast (ink/canvas >= 4.5, muted/canvas >= 3.0, accentFg/accent >= 3.0)
 *   6. Strict open-source font whitelist & "+" format (no "/" multi-choice or proprietary fonts)
 *   7. Guardrail rules (>= 4 each), real vector logo check, and telemetry array completeness
 *
 * Usage:
 *   node .agents/skills/uifino-catalog-harvester/scripts/validate-brand.mjs <brand-id> [--kind website|app]
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const brandId = process.argv[2];
const kindFlagIdx = process.argv.indexOf("--kind");
const kindDir =
  kindFlagIdx !== -1 && process.argv[kindFlagIdx + 1] === "app" ? "apps" : "websites";

if (!brandId) {
  console.error("Usage: node validate-brand.mjs <brand-id> [--kind website|app]");
  process.exit(1);
}

const ALLOWED_OPEN_FONTS = new Set([
  // Sans-Serif
  "Inter",
  "Geist",
  "Plus Jakarta Sans",
  "DM Sans",
  "Work Sans",
  "Public Sans",
  "Space Grotesk",
  "Outfit",
  "Figtree",
  "Manrope",
  "IBM Plex Sans",
  "Instrument Sans",
  "Sora",
  "Bricolage Grotesque",
  "Rubik",
  "Archivo",
  "Syne",
  // Editorial Serif
  "Newsreader",
  "Source Serif 4",
  "Lora",
  "Cormorant Garamond",
  "Instrument Serif",
  "Playfair Display",
  "Fraunces",
  "Merriweather",
  "EB Garamond",
  "Libre Baskerville",
  // Monospace
  "JetBrains Mono",
  "Geist Mono",
  "IBM Plex Mono",
  "Fira Code",
  "Source Code Pro",
  "Silkscreen",
  "Space Mono"
]);

const repoRoot = process.cwd();
const brandDir = path.join(repoRoot, "src", "registry", "catalog", kindDir, brandId);
const indexFile = path.join(brandDir, "index.ts");
const scrapedFile = path.join(brandDir, "scraped.ts");
const publicRoot = path.join(repoRoot, "public");

const errors = [];
const warnings = [];

/** Read real bitmap dimensions (width, height) from JPEG, PNG, or WebP without external deps */
function readImageDimensions(diskPath) {
  const buf = fs.readFileSync(diskPath);

  // PNG
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), buf };
  }

  // JPEG
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = buf[i + 1];
      if (
        marker === 0xc0 ||
        marker === 0xc1 ||
        marker === 0xc2 ||
        marker === 0xc3 ||
        marker === 0xc9 ||
        marker === 0xca
      ) {
        const height = buf.readUInt16BE(i + 5);
        const width = buf.readUInt16BE(i + 7);
        const comps = i + 11 < buf.length ? buf[i + 9] : 0;
        const ySamp = comps >= 3 && i + 11 < buf.length ? buf[i + 11] : 0;
        const chroma =
          ySamp === 0x11 ? "4:4:4" : ySamp === 0x21 ? "4:2:2" : ySamp === 0x22 ? "4:2:0" : "unknown";
        return { height, width, chroma, buf };
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const segLen = buf.readUInt16BE(i + 2);
      if (segLen < 2) break;
      i += 2 + segLen;
    }
  }

  // WebP (VP8 / VP8L / VP8X)
  if (
    buf.length >= 30 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      const w = 1 + buf.readUIntLE(24, 3);
      const h = 1 + buf.readUIntLE(27, 3);
      return { width: w, height: h, buf };
    }
    if (chunk === "VP8 " && buf.length >= 30) {
      return {
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
        buf
      };
    }
    if (chunk === "VP8L" && buf.length >= 25) {
      const b0 = buf[21];
      const b1 = buf[22];
      const b2 = buf[23];
      const b3 = buf[24];
      return {
        width: 1 + (((b1 & 0x3f) << 8) | b0),
        height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
        buf
      };
    }
  }

  return null;
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function hexLuminance(hex) {
  if (typeof hex !== "string" || !/^#[0-9A-Fa-f]{6}$/.test(hex)) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(hexA, hexB) {
  const la = hexLuminance(hexA);
  const lb = hexLuminance(hexB);
  if (la === null || lb === null) return null;
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function charLen(str) {
  return [...String(str || "").trim()].length;
}

function checkAssetPath(webPath, label, minBytes = 4096) {
  if (!webPath || !webPath.startsWith("/")) {
    errors.push(`${label}: invalid asset path "${webPath}"`);
    return null;
  }
  const diskPath = path.join(publicRoot, webPath.replace(/^\/+/, ""));
  if (!fs.existsSync(diskPath)) {
    errors.push(`${label}: file missing on disk -> ${diskPath}`);
    return null;
  }
  const stat = fs.statSync(diskPath);
  if (stat.size < minBytes) {
    errors.push(`${label}: suspiciously small image (${stat.size} bytes < ${minBytes}) -> ${webPath}`);
  }
  return diskPath;
}

function validatePalette(modeName, palette) {
  if (!palette || typeof palette !== "object") {
    errors.push(`index.ts missing "${modeName}" palette object`);
    return;
  }
  const requiredKeys = ["canvas", "surface", "elevated", "border", "ink", "muted", "accent", "accentFg"];
  for (const k of requiredKeys) {
    if (typeof palette[k] !== "string" || !/^#[0-9A-Fa-f]{6}$/.test(palette[k])) {
      errors.push(`palette.${modeName}.${k} must be a 6-digit #RRGGBB hex (got "${palette[k]}")`);
    }
  }

  const canvasLum = hexLuminance(palette.canvas);
  if (canvasLum !== null) {
    if (modeName === "light" && canvasLum <= 0.45) {
      errors.push(`palette.light.canvas (${palette.canvas}) is too dark for a light palette (luminance=${canvasLum.toFixed(2)})`);
    }
    if (modeName === "dark" && canvasLum >= 0.25) {
      errors.push(`palette.dark.canvas (${palette.canvas}) is too bright for a dark palette (luminance=${canvasLum.toFixed(2)})`);
    }
  }

  const inkCanvas = contrastRatio(palette.ink, palette.canvas);
  if (inkCanvas !== null && inkCanvas < 4.5) {
    errors.push(`palette.${modeName}: ink (${palette.ink}) vs canvas (${palette.canvas}) contrast is ${inkCanvas.toFixed(2)}:1 (< 4.5:1 WCAG AA)`);
  }

  const inkSurface = contrastRatio(palette.ink, palette.surface);
  if (inkSurface !== null && inkSurface < 4.2) {
    errors.push(`palette.${modeName}: ink (${palette.ink}) vs surface (${palette.surface}) contrast is ${inkSurface.toFixed(2)}:1 (< 4.2:1)`);
  }

  const mutedCanvas = contrastRatio(palette.muted, palette.canvas);
  if (mutedCanvas !== null && mutedCanvas < 3.0) {
    errors.push(`palette.${modeName}: muted (${palette.muted}) vs canvas (${palette.canvas}) contrast is ${mutedCanvas.toFixed(2)}:1 (< 3.0:1)`);
  }

  const accentPair = contrastRatio(palette.accentFg, palette.accent);
  if (accentPair !== null) {
    if (accentPair < 3.0) {
      errors.push(`palette.${modeName}: accentFg (${palette.accentFg}) vs accent (${palette.accent}) contrast is ${accentPair.toFixed(2)}:1 (< 3.0:1 unreadable CTA)`);
    } else if (accentPair < 4.5) {
      warnings.push(`palette.${modeName}: accentFg (${palette.accentFg}) vs accent (${palette.accent}) contrast is ${accentPair.toFixed(2)}:1 (recommend >= 4.5:1)`);
    }
  }
}

function validateShortTagList(fieldName, list, minItems = 3) {
  if (!Array.isArray(list) || list.length < minItems) {
    errors.push(`index.ts "${fieldName}" must be an array with >= ${minItems} items`);
    return;
  }
  for (const item of list) {
    const len = charLen(item);
    if (len < 2 || len > 6) {
      errors.push(`index.ts ${fieldName} item "${item}" is ${len} chars (must be 2–6 concise chars)`);
    }
  }
}

if (!fs.existsSync(indexFile)) {
  errors.push(`Missing brand spec file: ${indexFile}`);
}
if (kindDir === "websites" && !fs.existsSync(scrapedFile)) {
  errors.push(`Missing scraped telemetry file: ${scrapedFile}`);
}

let scrapedData = null;
if (fs.existsSync(scrapedFile)) {
  const scrapedSrc = fs.readFileSync(scrapedFile, "utf8");
  const jsExpr = scrapedSrc
    .replace(/^import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/\bas\s+const\b/g, "")
    .replace(/export\s+const\s+\w+\s*(?::\s*[^=]+)?\s*=\s*/, "return ");
  try {
    scrapedData = new Function(jsExpr)();
  } catch (err) {
    errors.push(`Failed to parse scraped.ts data object: ${err.message}`);
  }
}

let spec = null;
if (fs.existsSync(indexFile)) {
  const indexSrc = fs.readFileSync(indexFile, "utf8");
  const specExpr = indexSrc
    .replace(/^import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/\bas\s+const\b/g, "")
    .replace(/scraped\s*:\s*[A-Za-z0-9_]+/g, "scraped: __scraped")
    .replace(/export\s+const\s+\w+\s*(?::\s*[^=]+)?\s*=\s*/, "return ");
  try {
    spec = new Function("__scraped", specExpr)(scrapedData);
  } catch (err) {
    errors.push(`Failed to parse index.ts spec object: ${err.message}`);
  }
}

if (spec) {
  if (spec.id !== brandId) {
    errors.push(`index.ts id "${spec.id}" does not match directory "${brandId}"`);
  }
  if (spec.defaultTheme !== "dark" && spec.defaultTheme !== "light") {
    errors.push(`index.ts defaultTheme must be "dark" or "light" (got "${spec.defaultTheme}")`);
  }

  if (kindDir === "websites") {
    const coverDisk = checkAssetPath(spec.coverImg, "coverImg", 24576);
    if (coverDisk) {
      const coverDim = readImageDimensions(coverDisk);
      if (!coverDim || coverDim.width < 1400 || coverDim.height < 1860) {
        errors.push(
          `coverImg dimensions invalid (${coverDim ? `${coverDim.width}x${coverDim.height}` : "unreadable"}; v3 Retina HD requires 3:4 >= 1400x1860, standard 1440x1920 supersampled 2:1 from 2880x3840)`
        );
      } else {
        const coverRatio = coverDim.width / coverDim.height;
        if (Math.abs(coverRatio - 0.75) > 0.025) {
          errors.push(
            `coverImg aspect ratio is ${coverDim.width}x${coverDim.height} (ratio=${coverRatio.toFixed(3)}); must be 3:4 portrait (1440x1920, ratio=0.750) to match catalog list cards without side cropping`
          );
        }
        if (coverDim.chroma === "4:2:0") {
          errors.push(
            `coverImg uses blurry 4:2:0 JPEG chroma subsampling; re-encode via stitch-hd.py (subsampling=0 4:4:4) for razor-sharp UI typography`
          );
        }
      }
    }
  }

  if (!spec.logoSvg && !spec.logoUrl) {
    errors.push(`index.ts must include either "logoSvg" or "logoUrl"`);
  } else if (spec.logoSvg) {
    const hasRealGeometry = /<(path|polygon|polyline|text)\b/i.test(spec.logoSvg);
    if (!hasRealGeometry && spec.logoSvg.length < 160) {
      errors.push(
        `index.ts logoSvg looks like a synthetic placeholder (only basic circle/rect without <path>/<polygon>); extract the real brand SVG mark`
      );
    }
    if (!/currentColor/i.test(spec.logoSvg)) {
      const hexFills = [...spec.logoSvg.matchAll(/(?:fill|stroke)\s*=\s*["'](#[0-9A-Fa-f]{3,6}|black)["']/gi)].map(
        (m) => {
          const raw = m[1].toLowerCase();
          if (raw === "black") return "#000000";
          if (raw.length === 4) return `#${raw[1]}${raw[1]}${raw[2]}${raw[2]}${raw[3]}${raw[3]}`;
          return raw;
        }
      );
      if (hexFills.length > 0) {
        const lums = hexFills.map((h) => hexLuminance(h)).filter((v) => v !== null);
        const maxLum = lums.length ? Math.max(...lums) : 1;
        if (maxLum < 0.08) {
          warnings.push(
            `index.ts logoSvg only uses hardcoded near-black fill/stroke (${[...new Set(hexFills)].join(", ")}) which disappears in Dark UI; prefer fill="currentColor" unless it sits on an explicit bright backing badge`
          );
        }
      }
    }
  }

  validateShortTagList("shortTagsZh", spec.shortTagsZh, 3);
  validateShortTagList("goodForZh", spec.goodForZh, 3);
  validateShortTagList("notForZh", spec.notForZh, 3);

  if (!Array.isArray(spec.goodForEn) || spec.goodForEn.length < 3) {
    errors.push(`index.ts "goodForEn" must have >= 3 items`);
  }
  if (!Array.isArray(spec.notForEn) || spec.notForEn.length < 3) {
    errors.push(`index.ts "notForEn" must have >= 3 items`);
  }

  validatePalette("light", spec.light);
  validatePalette("dark", spec.dark);

  // Open-source font whitelist & "+" format check
  if (typeof spec.openFontAlt !== "string" || !spec.openFontAlt.includes("+") || spec.openFontAlt.includes("/")) {
    errors.push(
      `index.ts openFontAlt "${spec.openFontAlt}" must join 2–3 open-source fonts with " + " and never use "/"`
    );
  } else {
    const parts = spec.openFontAlt.split("+").map((s) => s.trim());
    if (parts.length < 2 || parts.length > 3) {
      errors.push(`index.ts openFontAlt "${spec.openFontAlt}" must have 2 or 3 font parts separated by " + "`);
    }
    for (const f of parts) {
      if (!ALLOWED_OPEN_FONTS.has(f)) {
        errors.push(
          `index.ts openFontAlt font "${f}" is not in references/font-alternatives.md approved open-source list`
        );
      }
    }
  }

  for (const ruleKey of ["rules", "rulesZh", "antiAiRulesEn", "antiAiRulesZh"]) {
    if (!Array.isArray(spec[ruleKey]) || spec[ruleKey].length < 4) {
      errors.push(`index.ts "${ruleKey}" must have >= 4 concrete rules (found ${spec[ruleKey]?.length ?? 0})`);
    }
  }
}

if (scrapedData) {
  if (!Array.isArray(scrapedData.measuredColors) || scrapedData.measuredColors.length < 6) {
    errors.push(`scraped.ts measuredColors must have >= 6 entries`);
  }
  if (!Array.isArray(scrapedData.measuredTypography) || scrapedData.measuredTypography.length < 3) {
    errors.push(`scraped.ts measuredTypography must have >= 3 entries`);
  } else {
    for (const t of scrapedData.measuredTypography) {
      const alt = String(t.freeAlternative || "").trim();
      if (!alt || alt.includes("/") || !ALLOWED_OPEN_FONTS.has(alt)) {
        errors.push(
          `scraped.ts measuredTypography[${t.level}].freeAlternative "${alt}" must be a single font from references/font-alternatives.md (no "/" multi-choice)`
        );
      }
    }
  }
  if (!Array.isArray(scrapedData.measuredGeometry) || scrapedData.measuredGeometry.length < 3) {
    errors.push(`scraped.ts measuredGeometry must have >= 3 entries`);
  }
  if (!Array.isArray(scrapedData.hoverDiffs) || scrapedData.hoverDiffs.length < 2) {
    errors.push(`scraped.ts hoverDiffs must have >= 2 entries`);
  }
  if (!Array.isArray(scrapedData.sections) || scrapedData.sections.length < 2) {
    errors.push(`scraped.ts sections must have >= 2 slices`);
  }

  let measuredHeaderPx = null;
  const sliceHashes = new Map();
  for (const sec of scrapedData.sections || []) {
    const disk = checkAssetPath(sec.img, `section slice ${sec.id}`, 4096);
    if (disk) {
      const dim = readImageDimensions(disk);
      if (!dim) {
        errors.push(`section slice ${sec.id}: unable to decode image ${sec.img}`);
        continue;
      }
      const h = sha256(dim.buf);
      if (sliceHashes.has(h)) {
        errors.push(
          `section slice ${sec.id} (${sec.img}) is byte-for-byte identical to ${sliceHashes.get(h)} (duplicate slice)`
        );
      } else {
        sliceHashes.set(h, sec.img);
      }
      if (dim.width < 2160) {
        errors.push(
          `section slice ${sec.id} (${sec.img}) width is ${dim.width}px; v3 Retina HD requires 2x width >= 2160px (standard 2880px)`
        );
      }
      if (dim.chroma === "4:2:0") {
        errors.push(
          `section slice ${sec.id} (${sec.img}) uses blurry 4:2:0 JPEG subsampling; re-encode via stitch-hd.py (4:4:4)`
        );
      }
      const secDpr = dim.width >= 2600 ? 2 : dim.width >= 2000 ? 1.5 : 1;
      const cssW = Math.round(dim.width / secDpr);
      const cssH = Math.round(dim.height / secDpr);
      const bboxMatch = String(sec.bbox || "").match(/(\d+)\s*[×x]\s*(\d+)px/i);
      if (bboxMatch) {
        const bw = Number(bboxMatch[1]);
        const bh = Number(bboxMatch[2]);
        if (Math.abs(cssW - bw) > 10 || Math.abs(cssH - bh) > 10) {
          errors.push(
            `section slice ${sec.id} bbox states ${bw}x${bh}px (CSS), but actual image is ${cssW}x${cssH}px CSS (${dim.width}x${dim.height}px @${secDpr}x)`
          );
        }
      }
      if (/[\u4e00-\u9fff]/.test(`${sec.nameEn || ""} ${sec.noteEn || ""}`)) {
        errors.push(`section slice ${sec.id}: English fields (nameEn/noteEn) contain Chinese characters`);
      }
      if (sec.selector === "<header>") {
        measuredHeaderPx = cssH;
      }
    }
  }

  const pageHashes = new Map();
  if (!Array.isArray(scrapedData.pages) || scrapedData.pages.length === 0) {
    errors.push(`scraped.ts pages array must have >= 1 captured page`);
  }

  for (const pg of scrapedData.pages || []) {
    const deskDisk = checkAssetPath(pg.desktopImg, `page[${pg.id}].desktopImg`, 8192);
    const mobDisk = checkAssetPath(pg.mobileImg, `page[${pg.id}].mobileImg`, 6144);
    const deskDim = deskDisk ? readImageDimensions(deskDisk) : null;
    const mobDim = mobDisk ? readImageDimensions(mobDisk) : null;

    if (!deskDim || !mobDim) {
      errors.push(`page[${pg.id}]: unable to read desktop or mobile image dimensions`);
      continue;
    }

    if (deskDim.width < 2160 || deskDim.height < 1500) {
      errors.push(
        `page[${pg.id}].desktopImg invalid dimensions ${deskDim.width}x${deskDim.height} (v3 Retina HD requires >= 2160x1500, standard 2880px @2x Retina; 1x 1440px/1200px blurry shots are forbidden)`
      );
    }
    if (deskDim.chroma === "4:2:0") {
      errors.push(
        `page[${pg.id}].desktopImg uses blurry 4:2:0 JPEG subsampling; re-encode via stitch-hd.py (4:4:4)`
      );
    }

    const validMobWidth = mobDim.width >= 720 && mobDim.width <= 860;
    if (!validMobWidth || mobDim.height < 1300) {
      errors.push(
        `page[${pg.id}].mobileImg invalid dimensions ${mobDim.width}x${mobDim.height} (v3 Retina HD requires 2x mobile width 720–860px, standard 780px @2x, height >= 1300px; 390px @1x blurry shots and 540px desktop crops are forbidden)`
      );
    }
    if (mobDim.chroma === "4:2:0") {
      errors.push(
        `page[${pg.id}].mobileImg uses blurry 4:2:0 JPEG subsampling; re-encode via stitch-hd.py (4:4:4)`
      );
    }
    if (mobDim.height >= 35900 || deskDim.height >= 35900) {
      warnings.push(
        `page[${pg.id}] height (${deskDim.height}px desktop / ${mobDim.height}px mobile) is near/at capture ceiling (>=35900px); visually inspect bottom to verify zero mid-card truncation and complete footer`
      );
    }

    for (const [label, dim, webP] of [
      [`page[${pg.id}].desktopImg`, deskDim, pg.desktopImg],
      [`page[${pg.id}].mobileImg`, mobDim, pg.mobileImg]
    ]) {
      const ph = sha256(dim.buf);
      if (pageHashes.has(ph)) {
        errors.push(`${label} (${webP}) is byte-for-byte identical to ${pageHashes.get(ph)}`);
      } else {
        pageHashes.set(ph, webP);
      }
    }

    const deskDpr = deskDim.width >= 2600 ? 2 : deskDim.width >= 2000 ? 1.5 : 1;
    const mobDpr = mobDim.width >= 680 ? 2 : 1;
    const deskCssH = deskDim.height / deskDpr;
    const mobCssH = mobDim.height / mobDpr;

    const anatomy = pg.anatomy || [];
    if (anatomy.length === 0) {
      errors.push(`page[${pg.id}]: anatomy array is empty`);
      continue;
    }

    let prevDeskEnd = 0;
    let prevMobEnd = 0;
    let identicalBodyCount = 0;

    for (let i = 0; i < anatomy.length; i += 1) {
      const item = anatomy[i];
      const lZhLen = charLen(item.layoutZh);
      const lEnLen = String(item.layoutEn || "").trim().length;
      if (lZhLen < 2 || lZhLen > 6) {
        errors.push(
          `page[${pg.id}]#${item.index}: layoutZh "${item.layoutZh}" is ${lZhLen} chars (must be 2–6 chars so 304px drawer badge never overflows)`
        );
      }
      if (lEnLen < 2 || lEnLen > 18) {
        errors.push(
          `page[${pg.id}]#${item.index}: layoutEn "${item.layoutEn}" is ${lEnLen} chars (must be 2–18 chars)`
        );
      }
      if (/[\u4e00-\u9fff]/.test(`${item.nameEn || ""} ${item.layoutEn || ""} ${item.noteEn || ""}`)) {
        errors.push(
          `page[${pg.id}]#${item.index}: English fields (nameEn/layoutEn/noteEn) contain Chinese characters`
        );
      }

      const db = item.bounds?.desktop;
      const mb = item.bounds?.mobile;
      if (!db || !mb) {
        errors.push(`page[${pg.id}]#${item.index}: missing desktop or mobile bounds`);
        continue;
      }

      if (i >= 1 && Math.abs(db.topPct - mb.topPct) < 0.05 && Math.abs(db.heightPct - mb.heightPct) < 0.05) {
        identicalBodyCount += 1;
      }

      for (const [vpName, b] of [
        ["desktop", db],
        ["mobile", mb]
      ]) {
        if (b.topPct < 0 || b.heightPct <= 0 || b.topPct + b.heightPct > 100.5) {
          errors.push(
            `page[${pg.id}]#${item.index}: out-of-range ${vpName} bounds (${b.topPct}% + ${b.heightPct}%)`
          );
        }
      }

      if (anatomy.length > 1) {
        if (i === 0 && db.topPct > 1.0) {
          errors.push(`page[${pg.id}]#01: desktop bounds must start at 0% (got ${db.topPct}%)`);
        }
        if (i === 0 && mb.topPct > 1.0) {
          errors.push(`page[${pg.id}]#01: mobile bounds must start at 0% (got ${mb.topPct}%)`);
        }

        const dGap = db.topPct - prevDeskEnd;
        if (dGap > 5.0) {
          errors.push(
            `page[${pg.id}]#${item.index}: desktop dead-zone gap of ${dGap.toFixed(2)}% (prev ended ${prevDeskEnd}%, starts ${db.topPct}%)`
          );
        }
        if (dGap < -0.5) {
          errors.push(
            `page[${pg.id}]#${item.index}: desktop overlaps previous section by ${Math.abs(dGap).toFixed(2)}%`
          );
        }
        prevDeskEnd = Number((db.topPct + db.heightPct).toFixed(2));

        const mGap = mb.topPct - prevMobEnd;
        if (mGap > 5.0) {
          errors.push(
            `page[${pg.id}]#${item.index}: mobile dead-zone gap of ${mGap.toFixed(2)}% (prev ended ${prevMobEnd}%, starts ${mb.topPct}%)`
          );
        }
        if (mGap < -0.5) {
          errors.push(
            `page[${pg.id}]#${item.index}: mobile overlaps previous section by ${Math.abs(mGap).toFixed(2)}%`
          );
        }
        prevMobEnd = Number((mb.topPct + mb.heightPct).toFixed(2));
      }

      const renderedDeskPx = Math.round((db.heightPct / 100) * deskCssH);
      const renderedMobPx = Math.round((mb.heightPct / 100) * mobCssH);

      const combinedTitle = `${item.nameZh} ${item.nameEn}`;
      const mentionsNav = /导航栏|顶栏|navbar|sticky.*bar|sticky.*header|\bheader\b|\bnav\b/i.test(combinedTitle);
      const mentionsHeroOnly = /首屏|主视觉|套餐|头部|hero|tiers|pricing/i.test(combinedTitle) && !mentionsNav;
      const isNavbar = (i === 0 && anatomy.length >= 3 && !mentionsHeroOnly) || (mentionsNav && !/页脚|footer/i.test(combinedTitle));
      const hasAnnouncementStrip = /公告|跑马灯|通告|banner|marquee|strip/i.test(
        `${combinedTitle} ${item.noteZh} ${item.noteEn}`
      );

      if (isNavbar) {
        const maxDeskNav = hasAnnouncementStrip ? 155 : 120;
        const maxMobNav = hasAnnouncementStrip ? 145 : 115;
        if (renderedDeskPx < 36 || renderedDeskPx > maxDeskNav) {
          errors.push(
            `page[${pg.id}]#${item.index} "${item.nameZh}": desktop navbar converts to ${renderedDeskPx}px on ${deskCssH}px page (expected 36px–${maxDeskNav}px; do not swallow hero top whitespace)`
          );
        }
        if (renderedMobPx < 36 || renderedMobPx > maxMobNav) {
          errors.push(
            `page[${pg.id}]#${item.index} "${item.nameZh}": mobile navbar converts to ${renderedMobPx}px on ${mobCssH}px page (expected 36px–${maxMobNav}px)`
          );
        }
        if (pg.id === "home" && measuredHeaderPx !== null && !hasAnnouncementStrip && Math.abs(renderedDeskPx - measuredHeaderPx) > 22) {
          errors.push(
            `page[${pg.id}]#${item.index} "${item.nameZh}": desktop red-box is ${renderedDeskPx}px, disagreeing with measured <header> slice (${measuredHeaderPx}px)`
          );
        }
      }

      const statedHeightMatch =
        `${item.noteZh} ${item.noteEn}`.match(/高度\s*(\d{2,4})px/i) ||
        `${item.noteZh} ${item.noteEn}`.match(/\b(\d{2,4})px\s+height\b/i);
      if (statedHeightMatch) {
        const statedPx = Number(statedHeightMatch[1]);
        if (Math.abs(renderedDeskPx - statedPx) > Math.max(20, statedPx * 0.25)) {
          errors.push(
            `page[${pg.id}]#${item.index} "${item.nameZh}": note states ${statedPx}px height, but bounds.desktop.heightPct (${db.heightPct}%) renders as ${renderedDeskPx}px on ${deskCssH}px image`
          );
        }
      }
    }

    if (anatomy.length > 1) {
      if (prevDeskEnd < 95) {
        errors.push(`page[${pg.id}]: desktop anatomy stops at ${prevDeskEnd}% instead of covering to 100%`);
      }
      if (prevMobEnd < 95) {
        errors.push(`page[${pg.id}]: mobile anatomy stops at ${prevMobEnd}% instead of covering to 100%`);
      }
    }

    const bodySectionCount = Math.max(0, anatomy.length - 1);
    if (
      anatomy.length >= 3 &&
      Math.abs(deskCssH - mobCssH) > 250 &&
      identicalBodyCount >= Math.max(2, Math.ceil(bodySectionCount * 0.66))
    ) {
      errors.push(
        `page[${pg.id}]: ${identicalBodyCount}/${bodySectionCount} body sections in bounds.mobile are copy-pasted verbatim from bounds.desktop despite different page heights (${Math.round(deskCssH)}px vs ${Math.round(mobCssH)}px); calibrate mobile bounds independently`
      );
    }
  }

  if (kindDir === "websites") {
    const referencedSections = new Set(
      (scrapedData.sections || []).map((s) => path.basename(String(s.img || "")))
    );
    const sectionsDirDisk = path.join(publicRoot, "catalog", brandId, "sections");
    if (fs.existsSync(sectionsDirDisk)) {
      for (const f of fs.readdirSync(sectionsDirDisk)) {
        if (!referencedSections.has(f)) {
          errors.push(
            `Orphan unreferenced file in sections/: public/catalog/${brandId}/sections/${f} (not referenced by scraped.ts; delete stale files before commit)`
          );
        }
      }
    }

    const referencedPages = new Set();
    for (const pg of scrapedData.pages || []) {
      if (pg.desktopImg) referencedPages.add(path.basename(String(pg.desktopImg)));
      if (pg.mobileImg) referencedPages.add(path.basename(String(pg.mobileImg)));
    }
    const pagesDirDisk = path.join(publicRoot, "catalog", brandId, "pages");
    if (fs.existsSync(pagesDirDisk)) {
      for (const f of fs.readdirSync(pagesDirDisk)) {
        if (!referencedPages.has(f)) {
          errors.push(
            `Orphan unreferenced file in pages/: public/catalog/${brandId}/pages/${f} (not referenced by scraped.ts; delete stale files before commit)`
          );
        }
      }
    }
  }

  const rawProbe = path.join(publicRoot, "catalog", brandId, "raw-probe.json");
  if (fs.existsSync(rawProbe)) {
    errors.push(`Temporary raw-probe.json still exists at ${rawProbe} (must be deleted before validation passes)`);
  }
}

if (warnings.length > 0) {
  for (const w of warnings) console.warn(`[WARN] ${brandId}: ${w}`);
}

if (errors.length > 0) {
  for (const e of errors) console.error(`[FAIL] ${brandId}: ${e}`);
  process.exit(1);
}

console.log(`[PASS] ${brandId} passed all UIFino catalog v2 quality, contrast, font, pill & pixel-bounds gates!`);
