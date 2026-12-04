#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rawArgs = process.argv.slice(2);
const strictCovers = rawArgs.includes("--strict-covers");
const runAll = rawArgs.includes("--all");
const stylesRoot = path.resolve("src", "registry", "styles");

const slugs = runAll
  ? fs
      .readdirSync(stylesRoot, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
      .map((d) => d.name)
      .sort()
  : rawArgs.filter((a) => !a.startsWith("-"));

if (slugs.length === 0) {
  console.error("Usage: node validate-style.mjs <style-slug> [slug2 ...] | --all [--strict-covers]");
  process.exit(1);
}

function relLum(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrast(h1, h2) {
  const l1 = relLum(h1);
  const l2 = relLum(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extractPalette(src, blockName) {
  const re = new RegExp(`${blockName}\\s*:\\s*\\{([\\s\\S]*?)\\}`, "m");
  const m = src.match(re);
  if (!m) return null;
  const body = m[1];
  const out = {};
  for (const key of ["canvas", "surface", "elevated", "border", "ink", "muted", "accent", "accentFg"]) {
    const km = body.match(new RegExp(`${key}\\s*:\\s*["'](#[0-9A-Fa-f]{6})["']`));
    if (!km) return null;
    out[key] = km[1];
  }
  return out;
}

const ANTI_SLOP_PATTERNS = [
  { re: /lorem ipsum/i, reason: "forbidden Lorem ipsum placeholder" },
  { re: /DESIGN\.MD VERIFIED/i, reason: "forbidden self-praise badge copy" },
  { re: /替代模板味/, reason: "forbidden self-preaching design meta-copy" },
  { re: /设计规范\s*·\s*即拷即用/, reason: "forbidden self-preaching design meta-copy" },
  { re: /结构化字阶/, reason: "forbidden self-preaching typography lecture copy" },
  { re: /["'`]\s*0[1-9]\s*(?:\/\/|\/)\s*[A-Za-z\u4e00-\u9fff]/, reason: "forbidden mechanical AI section prefix (e.g. '01 // ...' or '01 / Features')" },
  { re: /["'`]\s*№\s*0?[1-9]/, reason: "forbidden mechanical AI '№ 01' prefix" },
  { re: /["'`]\s*(?:TOL|SEC|AXIS|FIG|MAT)\s*[·./]\s*\d/i, reason: "forbidden mechanical AI index label (e.g. 'TOL · 01', 'FIG 1.0')" },
  { re: /#FF5F56[\s\S]{0,240}#FFBD2E[\s\S]{0,240}#27C93F/i, reason: "forbidden fake macOS traffic-light window chrome" }
];

let failedCount = 0;

for (const slug of slugs) {
  const styleDir = path.join(stylesRoot, slug);
  const indexFile = path.join(styleDir, "index.ts");
  const showcaseFile = path.join(styleDir, "showcase.tsx");
  const specimenDataFile = path.join(styleDir, "specimen-data.ts");
  const specimenOverrideFile = path.join(styleDir, "specimen.tsx");

  const errors = [];
  const warnings = [];

  function checkAntiSlop(fileLabel, src) {
    for (const rule of ANTI_SLOP_PATTERNS) {
      if (rule.re.test(src)) {
        errors.push(`${fileLabel} violates anti-AI-slop rule: ${rule.reason} (${rule.re})`);
      }
    }
  }

  function checkEnglishPurity(fileLabel, src) {
    const enMatches = [...src.matchAll(/\ben\s*:\s*["']([^"'\n]*[\u4e00-\u9fff][^"'\n]*)["']/g)];
    for (const m of enMatches) {
      errors.push(`${fileLabel} leaks Chinese characters into English field: en: "${m[1]}"`);
    }
    const rawFields =
      fileLabel === "specimen-data.ts"
        ? ["sliderUnit", "value", "metric", "heroCardValue"]
        : ["sliderUnit"];
    for (const field of rawFields) {
      const re = new RegExp(`\\b${field}\\s*:\\s*["']([^"'\\n]*[\\u4e00-\\u9fff¥][^"'\\n]*)["']`, "g");
      const matches = [...src.matchAll(re)];
      for (const m of matches) {
        errors.push(
          `${fileLabel} uses raw localized string ${field}: "${m[1]}"; pass a bilingual { zh, en } object instead`
        );
      }
    }
    if (fileLabel === "specimen-data.ts") {
      const avatarBlock = src.match(/\bavatars\s*:\s*\[([^\]]*)\]/);
      if (avatarBlock && /[\u4e00-\u9fff]/.test(avatarBlock[1])) {
        errors.push(
          `${fileLabel} uses Chinese characters inside shared avatars array (${avatarBlock[0]}); use language-neutral initials`
        );
      }
    }
  }

  function checkLocalImageRefs(fileLabel, src) {
    const imgMatches = [...src.matchAll(/["'](\/styles\/[a-z0-9-]+\/[^"']+\.(?:png|jpg|jpeg|webp|svg))["']/gi)];
    for (const m of imgMatches) {
      const relImg = m[1];
      if (!strictCovers && /\/cover-(?:en-)?(?:dark|light)\.jpg$/i.test(relImg)) continue;
      const absImg = path.resolve("public", relImg.replace(/^\//, ""));
      if (!fs.existsSync(absImg)) {
        errors.push(`${fileLabel} references missing visual asset ${relImg} (expected at ${absImg})`);
      }
    }
    return imgMatches.filter((m) => !/\/cover-(?:en-)?(?:dark|light)\.jpg$/i.test(m[1])).length;
  }

  if (!fs.existsSync(indexFile)) errors.push(`Missing ${indexFile}`);
  if (!fs.existsSync(showcaseFile)) errors.push(`Missing bespoke ${showcaseFile}`);
  if (!fs.existsSync(specimenDataFile) && !fs.existsSync(specimenOverrideFile)) {
    errors.push(`Missing ${specimenDataFile}`);
  }

  let totalAssetRefs = 0;
  if (fs.existsSync(styleDir)) {
    const entries = fs
      .readdirSync(styleDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.(ts|tsx)$/.test(d.name))
      .map((d) => d.name);

    for (const fileName of entries) {
      const fullPath = path.join(styleDir, fileName);
      const src = fs.readFileSync(fullPath, "utf8");
      checkAntiSlop(fileName, src);
      checkEnglishPurity(fileName, src);
      totalAssetRefs += checkLocalImageRefs(fileName, src);
    }
  }

  if (totalAssetRefs === 0 && fs.existsSync(showcaseFile)) {
    warnings.push(`style/${slug} does not reference any bespoke studio asset under /styles/${slug}/`);
  }

  if (strictCovers) {
    for (const cf of ["cover-dark.jpg", "cover-light.jpg", "cover-en-dark.jpg", "cover-en-light.jpg"]) {
      const cp = path.resolve("public", "styles", slug, cf);
      if (!fs.existsSync(cp) || fs.statSync(cp).size < 2048) {
        errors.push(`Missing or empty real 16:10 cover ${cp}`);
      }
    }
  }

  if (fs.existsSync(showcaseFile)) {
    const scSrc = fs.readFileSync(showcaseFile, "utf8");
    const lineCount = scSrc.split("\n").length;
    if (lineCount < 180) {
      errors.push(`showcase.tsx is too thin (${lineCount} lines < 180); craft a complete signature page`);
    }
    if (!scSrc.includes("physics")) {
      errors.push(`showcase.tsx must bind to the passed "physics" prop`);
    }
    if (!scSrc.includes("shrink-0")) {
      errors.push(`showcase.tsx root container should include shrink-0 to prevent scroll clipping`);
    }
    if (!/(actionBg|signalBg)/.test(scSrc)) {
      warnings.push(`showcase.tsx does not reference physics.actionBg / physics.signalBg`);
    }
    if (!/@(sm|md|lg|xl|2xl|3xl|4xl):/.test(scSrc)) {
      errors.push(`showcase.tsx must use Tailwind @container queries (@2xl:, @3xl:, etc.)`);
    }
    if (/\b(?:sm|md|lg|xl|2xl):(?!max)/.test(scSrc.replace(/@(?:sm|md|lg|xl|2xl):/g, ""))) {
      warnings.push(`showcase.tsx contains viewport breakpoints (md:/lg:); prefer @container queries`);
    }
  }

  if (fs.existsSync(indexFile)) {
    const idxSrc = fs.readFileSync(indexFile, "utf8");
    for (const req of ["Showcase:", "covers:", "goodForZh:", "notForZh:", "dosZh:", "dontsZh:", "references:", "relatedBrandIds:"]) {
      if (!idxSrc.includes(req)) {
        errors.push(`index.ts missing required crafted field "${req.replace(":", "")}"`);
      }
    }
    if (!idxSrc.includes("specimenUniverse:") && !idxSrc.includes("Specimen:")) {
      errors.push(`index.ts must bind "specimenUniverse" or "Specimen"`);
    }

    for (const mode of ["dark", "light"]) {
      const pal = extractPalette(idxSrc, mode);
      if (!pal) {
        errors.push(`index.ts missing complete 8-hex "${mode}" palette`);
        continue;
      }
      const inkRatio = contrast(pal.ink, pal.canvas);
      const mutedRatio = contrast(pal.muted, pal.surface);
      const accentRatio = contrast(pal.accentFg, pal.accent);
      if (inkRatio < 4.5) {
        errors.push(`${mode} palette fails WCAG AA body contrast: ink (${pal.ink}) vs canvas (${pal.canvas}) = ${inkRatio.toFixed(2)}:1 (< 4.5)`);
      }
      if (mutedRatio < 3.0) {
        errors.push(`${mode} palette muted contrast too low: muted (${pal.muted}) vs surface (${pal.surface}) = ${mutedRatio.toFixed(2)}:1 (< 3.0)`);
      }
      if (accentRatio < 4.5) {
        errors.push(`${mode} palette accent foreground contrast too low: accentFg (${pal.accentFg}) vs accent (${pal.accent}) = ${accentRatio.toFixed(2)}:1 (< 4.5)`);
      }
    }
  }

  for (const w of warnings) console.warn(`[WARN] style/${slug}: ${w}`);
  if (errors.length > 0) {
    failedCount += 1;
    for (const e of errors) console.error(`[FAIL] style/${slug}: ${e}`);
  } else {
    console.log(`[PASS] style/${slug} passed full-folder reference-fusion, asset, i18n, anti-slop & WCAG gates!`);
  }
}

if (failedCount > 0) process.exit(1);
