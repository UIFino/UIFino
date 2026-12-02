#!/usr/bin/env node
// UIFino Cinema Studio v3.0 Validator & Real 3-Mode Open-Source Compile Gate
// Verifies:
//   - Cinema Engine v2.0 anti-PPT static checks & WCAG AA --vid-accent-text contrast
//   - Byte-for-byte parity between project/ and source.ts
//   - Real 3-mode independent delivery verification:
//       1) Native MIT (strict tsc --noEmit + scripts/*.mjs node --check + STORYBOARD.md & MOTION.md)
//       2) HyperFrames Apache-2.0 (declarative HTML data-start/data-duration/data-motion-blur + timeline-driver.js node --check + Apache-2.0 license)
//       3) Remotion (strict tsc --noEmit + STORYBOARD.md & MOTION.md)
// Usage:
//   node .agents/skills/uifino-video-crafter/scripts/validate-video.mjs <video-slug> [--skip-compile]

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import ts from "typescript";

const slug = process.argv[2];
const skipCompile = process.argv.includes("--skip-compile");
if (!slug) {
  console.error("Usage: node validate-video.mjs <video-slug> [--skip-compile]");
  process.exit(1);
}

const vidDir = path.resolve("src", "registry", "videos", slug);
const metaFile = path.join(vidDir, "meta.ts");
const compFile = path.join(vidDir, "composition.tsx");
const sourceFile = path.join(vidDir, "source.ts");
const projectDir = path.join(vidDir, "project");
const designMdFile = path.join(projectDir, "DESIGN.md");
const tokensCssFile = path.join(projectDir, "src", "styles", "tokens.css");
const motionFile = path.join(projectDir, "src", "video", "motion.ts");
const configFile = path.join(projectDir, "src", "video", "config.ts");
const projCompFile = path.join(projectDir, "src", "video", "composition.tsx");
const scenesDir = path.join(projectDir, "src", "video", "scenes");
const publicRoot = path.resolve("public");

const errors = [];
const warnings = [];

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

function extractStringList(block) {
  if (!block) return [];
  return [...block.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
}

function collectProjectFiles(dir, baseDir, acc = {}) {
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectProjectFiles(full, baseDir, acc);
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, full).split(path.sep).join("/");
      acc[rel] = fs.readFileSync(full, "utf8").replace(/\r\n/g, "\n").trim() + "\n";
    }
  }
  return acc;
}

function skinExistsInRepo(skinId) {
  return [
    path.resolve("src", "registry", "styles", skinId, "index.ts"),
    path.resolve("src", "registry", "catalog", "websites", skinId, "index.ts"),
    path.resolve("src", "registry", "catalog", "apps", skinId, "index.ts")
  ].some((p) => fs.existsSync(p));
}

// 1. Required file existence
for (const [f, label] of [
  [metaFile, "meta.ts"],
  [compFile, "composition.tsx"],
  [sourceFile, "source.ts (run bundle-video.mjs)"],
  [designMdFile, "project/DESIGN.md"],
  [tokensCssFile, "project/src/styles/tokens.css"],
  [motionFile, "project/src/video/motion.ts"],
  [configFile, "project/src/video/config.ts"],
  [projCompFile, "project/src/video/composition.tsx"]
]) {
  if (!fs.existsSync(f)) errors.push(`Missing required file ${label}`);
}

// 2. Meta contract parsing
let fps = 60;
let totalFrames = 1080;
let parsedMeta = {
  id: slug,
  assetKind: "film",
  category: "film",
  name: slug,
  nameZh: slug,
  fps: 60,
  totalFrames: 1080,
  posterFrame: 120,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: [],
  references: [],
  dependencies: [],
  canvas: "#08090A",
  surface: "#0F1115",
  border: "#262A34",
  accent: "#5E6AD2",
  supportsUserMedia: false,
  defaultMediaUrl: "/catalog/linear/pages/home-desktop.jpg",
  scenes: [],
  textSlots: [],
  motionParams: [],
  motionPeakFrames: [],
  sfxCues: [],
  guardrailsEn: [],
  springPresetSummaryEn: "Cinema Engine v2.0"
};

if (fs.existsSync(metaFile)) {
  const mSrc = fs.readFileSync(metaFile, "utf8");
  const fpsMatch = mSrc.match(/\bfps\s*:\s*(\d+)/);
  const totalMatch = mSrc.match(/\btotalFrames\s*:\s*(\d+)/);
  const posterMatch = mSrc.match(/\bposterFrame\s*:\s*(\d+)/);
  const kindMatch = mSrc.match(/\bassetKind\s*:\s*["'](film|primitive)["']/);
  const catMatch = mSrc.match(/\bcategory\s*:\s*["'](film|camera|transition|kinetic|stage)["']/);
  const nameMatch = mSrc.match(/\bname\s*:\s*["']([^"']+)["']/);
  const nameZhMatch = mSrc.match(/\bnameZh\s*:\s*["']([^"']+)["']/);
  const defaultAspectMatch = mSrc.match(/\bdefaultAspect\s*:\s*["'](16:9|9:16|1:1)["']/);
  const defaultModeMatch = mSrc.match(/\bdefaultMode\s*:\s*["'](dark|light)["']/);
  const skinIdMatch = mSrc.match(/\bskinId\s*:\s*["']([^"']+)["']/);
  const skinLabelMatch = mSrc.match(/\bskinLabel\s*:\s*["']([^"']+)["']/);
  const supportsMediaMatch = mSrc.match(/\bsupportsUserMedia\s*:\s*(true|false)/);

  if (fpsMatch) fps = Number.parseInt(fpsMatch[1], 10);
  if (totalMatch) totalFrames = Number.parseInt(totalMatch[1], 10);

  parsedMeta.fps = fps;
  parsedMeta.totalFrames = totalFrames;
  if (posterMatch) parsedMeta.posterFrame = Number.parseInt(posterMatch[1], 10);
  if (kindMatch) parsedMeta.assetKind = kindMatch[1];
  else errors.push('meta.ts must declare assetKind: "film" | "primitive"');
  if (catMatch) parsedMeta.category = catMatch[1];
  else errors.push('meta.ts must declare Cinema v2.0 category ("film" | "camera" | "transition" | "kinetic" | "stage")');
  if (nameMatch) parsedMeta.name = nameMatch[1];
  if (nameZhMatch) parsedMeta.nameZh = nameZhMatch[1];
  if (defaultAspectMatch) parsedMeta.defaultAspect = defaultAspectMatch[1];
  if (defaultModeMatch) parsedMeta.defaultMode = defaultModeMatch[1];
  if (skinIdMatch) parsedMeta.skinId = skinIdMatch[1];
  if (skinLabelMatch) parsedMeta.skinLabel = skinLabelMatch[1];
  if (supportsMediaMatch) parsedMeta.supportsUserMedia = supportsMediaMatch[1] === "true";

  for (const field of [
    "assetKind:",
    "CompositionComponent:",
    "filesSource",
    "compatibleSkinIds:",
    "references:",
    "covers:",
    "scenes:",
    "textSlots:",
    "sfxCues:",
    "posterFrame:",
    "motionParams:",
    "motionPeakFrames:"
  ]) {
    if (!mSrc.includes(field)) {
      errors.push(`meta.ts missing required Cinema v2.0 field "${field.replace(":", "")}"`);
    }
  }

  // Scenes directory check for films
  if (parsedMeta.assetKind === "film") {
    if (fs.existsSync(scenesDir)) {
      const sceneFiles = fs.readdirSync(scenesDir).filter((f) => f.endsWith(".tsx"));
      if (sceneFiles.length < 3) {
        errors.push(`Masterpiece film project/src/video/scenes/ must contain at least 3 modular .tsx beat files (found ${sceneFiles.length})`);
      }
    } else {
      errors.push("Missing scenes directory project/src/video/scenes/");
    }
  }

  const compatIds = extractStringList(extractArrayBlock(mSrc, "compatibleSkinIds"));
  parsedMeta.compatibleSkinIds = compatIds;
  if (compatIds.length < 4) {
    errors.push(`meta.ts must declare at least 4 compatibleSkinIds (found ${compatIds.length})`);
  }
  for (const sid of new Set([parsedMeta.skinId, ...compatIds])) {
    if (sid && !skinExistsInRepo(sid)) {
      errors.push(`meta.ts references unknown skinId "${sid}"`);
    }
  }

  parsedMeta.dependencies = extractStringList(extractArrayBlock(mSrc, "dependencies"));
  parsedMeta.references = extractStringList(extractArrayBlock(mSrc, "references"));
  if (parsedMeta.references.length < 2) {
    errors.push(`meta.ts must record at least 2 real visual references (found ${parsedMeta.references.length})`);
  }

  const slotsBlock = extractArrayBlock(mSrc, "textSlots") ?? "";
  const slotObjs = [...slotsBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const key = b.match(/\bkey\s*:\s*["']([^"']+)["']/)?.[1];
      const labelZh = b.match(/\blabelZh\s*:\s*["']([^"']+)["']/)?.[1] ?? key ?? "";
      const labelEn = b.match(/\blabelEn\s*:\s*["']([^"']+)["']/)?.[1] ?? key ?? "";
      const defaultZh = b.match(/\bdefaultZh\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      const defaultEn = b.match(/\bdefaultEn\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      const maxLength = Number.parseInt(b.match(/\bmaxLength\s*:\s*(\d+)/)?.[1] ?? "40", 10);
      return key ? { key, labelZh, labelEn, defaultZh, defaultEn, maxLength } : null;
    })
    .filter(Boolean);
  parsedMeta.textSlots = slotObjs;
  const minSlots = parsedMeta.assetKind === "film" ? 4 : 1;
  if (slotObjs.length < minSlots || slotObjs.length > 6) {
    errors.push(`meta.ts textSlots must declare ${minSlots}-6 structured slots (found ${slotObjs.length})`);
  }

  const paramsBlock = extractArrayBlock(mSrc, "motionParams") ?? "";
  const paramObjs = [...paramsBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const key = b.match(/\bkey\s*:\s*["']([^"']+)["']/)?.[1];
      const labelZh = b.match(/\blabelZh\s*:\s*["']([^"']+)["']/)?.[1] ?? key ?? "";
      const labelEn = b.match(/\blabelEn\s*:\s*["']([^"']+)["']/)?.[1] ?? key ?? "";
      const min = Number(b.match(/\bmin\s*:\s*([-0-9.]+)/)?.[1] ?? "0");
      const max = Number(b.match(/\bmax\s*:\s*([-0-9.]+)/)?.[1] ?? "100");
      const step = Number(b.match(/\bstep\s*:\s*([-0-9.]+)/)?.[1] ?? "1");
      const defaultValue = Number(b.match(/\bdefaultValue\s*:\s*([-0-9.]+)/)?.[1] ?? "0");
      const unit = b.match(/\bunit\s*:\s*["']([^"']+)["']/)?.[1];
      return key ? { key, labelZh, labelEn, min, max, step, defaultValue, unit } : null;
    })
    .filter(Boolean);
  parsedMeta.motionParams = paramObjs;
  if (paramObjs.length < 2) {
    errors.push(`meta.ts motionParams must expose at least 2 live tunable cinema parameters (found ${paramObjs.length})`);
  }

  const peaksBlock = extractArrayBlock(mSrc, "motionPeakFrames") ?? "";
  parsedMeta.motionPeakFrames = [...peaksBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const id = b.match(/\bid\s*:\s*["']([^"']+)["']/)?.[1];
      const frame = Number.parseInt(b.match(/\bframe\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      const labelZh = b.match(/\blabelZh\s*:\s*["']([^"']+)["']/)?.[1] ?? id ?? "";
      const labelEn = b.match(/\blabelEn\s*:\s*["']([^"']+)["']/)?.[1] ?? id ?? "";
      return id ? { id, frame, labelZh, labelEn } : null;
    })
    .filter(Boolean);
  if (parsedMeta.motionPeakFrames.length < 3) {
    errors.push(`meta.ts motionPeakFrames must declare 3 motion-peak verification frames (found ${parsedMeta.motionPeakFrames.length})`);
  }

  const sfxBlock = extractArrayBlock(mSrc, "sfxCues") ?? "";
  parsedMeta.sfxCues = [...sfxBlock.matchAll(/\{([\s\S]*?)\}/g)].map((m) => {
    const b = m[1];
    const frame = Number.parseInt(b.match(/\bframe\s*:\s*(\d+)/)?.[1] ?? "0", 10);
    const kind = b.match(/\bkind\s*:\s*["']([^"']+)["']/)?.[1] ?? "whoosh";
    const label = b.match(/\blabel\s*:\s*["']([^"']+)["']/)?.[1];
    return { frame, kind, label };
  });

  const scenesBlock = extractArrayBlock(mSrc, "scenes") ?? "";
  const sceneObjs = [...scenesBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const id = b.match(/\bid\s*:\s*["']([^"']+)["']/)?.[1];
      const startFrame = Number.parseInt(b.match(/\bstartFrame\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      const durationInFrames = Number.parseInt(b.match(/\bdurationInFrames\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      const previewFrame = Number.parseInt(b.match(/\bpreviewFrame\s*:\s*(\d+)/)?.[1] ?? String(startFrame), 10);
      const labelZh = b.match(/\blabelZh\s*:\s*["']([^"']+)["']/)?.[1] ?? id ?? "";
      const labelEn = b.match(/\blabelEn\s*:\s*["']([^"']+)["']/)?.[1] ?? id ?? "";
      const summaryZh = b.match(/\bsummaryZh\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      const summaryEn = b.match(/\bsummaryEn\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      return id ? { id, startFrame, durationInFrames, previewFrame, labelZh, labelEn, summaryZh, summaryEn } : null;
    })
    .filter(Boolean);
  parsedMeta.scenes = sceneObjs;

  const minScenes = parsedMeta.assetKind === "film" ? 3 : 1;
  if (sceneObjs.length < minScenes) {
    errors.push(`meta.ts scenes must declare at least ${minScenes} beat(s) (found ${sceneObjs.length})`);
  }
  const minSceneFrames = parsedMeta.assetKind === "film" ? Math.round(fps * 1.5) : Math.round(fps * 1.0);
  sceneObjs.forEach((sc, idx) => {
    if (sc.durationInFrames < minSceneFrames) {
      errors.push(
        `Beat #${idx + 1} (${sc.id}) durationInFrames (${sc.durationInFrames}) is below minimum ${minSceneFrames}`
      );
    }
  });

  // Verify 4 covers + scene thumbnails exist on disk
  const imagePaths = [
    ...mSrc.matchAll(/["'](\/videos\/[^"']+\.(?:jpg|jpeg|png|webp))["']/g)
  ].map((m) => m[1]);
  const coverPaths = imagePaths.filter((p) => p.includes("/cover-"));
  const sceneThumbPaths = imagePaths.filter((p) => p.includes("/scene-"));
  if (coverPaths.length < 4) {
    errors.push(
      `meta.ts must reference all 4 real captured covers (/videos/${slug}/cover-{dark,light,en-dark,en-light}.jpg)`
    );
  }
  if (sceneThumbPaths.length < sceneObjs.length * 2) {
    errors.push(
      `meta.ts must reference real dark & light thumbnails for every beat (expected >= ${sceneObjs.length * 2}, found ${sceneThumbPaths.length})`
    );
  }
  for (const webPath of imagePaths) {
    const absImg = path.join(publicRoot, webPath.replace(/^\//, ""));
    if (!fs.existsSync(absImg)) {
      errors.push(`Missing referenced image on disk: public${webPath} (run capture-video.mjs)`);
    }
  }
}

// 3. DESIGN.md check
if (fs.existsSync(designMdFile)) {
  const dTxt = fs.readFileSync(designMdFile, "utf8");
  const dLines = dTxt.split(/\r?\n/).length;
  if (dLines < 35) errors.push(`project/DESIGN.md too short (${dLines} lines < 35)`);
  if (!dTxt.includes("--vid-")) {
    errors.push("project/DESIGN.md must document the unified --vid-* semantic token contract");
  }
}

// 4. WCAG AA contrast check on tokens.css
function hexToLuminance(hex) {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => `${c}${c}`).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const ch = [0, 2, 4].map((i) => {
    const s = Number.parseInt(full.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(hexA, hexB) {
  const l1 = hexToLuminance(hexA);
  const l2 = hexToLuminance(hexB);
  if (l1 === null || l2 === null) return null;
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const tokensContrastState = { accentUnsafeAsText: false, accentUnsafeReasons: [] };
if (fs.existsSync(tokensCssFile)) {
  const css = fs.readFileSync(tokensCssFile, "utf8");
  for (const token of [
    "--vid-canvas",
    "--vid-surface",
    "--vid-elevated",
    "--vid-border",
    "--vid-ink",
    "--vid-muted",
    "--vid-accent",
    "--vid-accent-fg",
    "--vid-accent-text"
  ]) {
    if (!css.includes(token)) {
      errors.push(`project/src/styles/tokens.css missing required token "${token}"`);
    }
  }
  if (!css.includes('[data-vid-mode="dark"]') || !css.includes('[data-vid-mode="light"]')) {
    errors.push('project/src/styles/tokens.css must define both [data-vid-mode="dark"] and [data-vid-mode="light"]');
  }
  const blocks = [...css.matchAll(/\{([\s\S]*?)\}/g)].map((m) => m[1]);
  blocks.forEach((block, idx) => {
    const getHex = (name) => block.match(new RegExp(`${name}\\s*:\\s*(#[0-9a-fA-F]{3,6})`))?.[1];
    const canvas = getHex("--vid-canvas");
    const surface = getHex("--vid-surface");
    const ink = getHex("--vid-ink");
    const accent = getHex("--vid-accent");
    const accentFg = getHex("--vid-accent-fg");
    const accentText = getHex("--vid-accent-text");

    if (ink && canvas && (contrastRatio(ink, canvas) ?? 99) < 4.5) {
      errors.push(`tokens.css block #${idx + 1}: --vid-ink on --vid-canvas < 4.5:1 AA`);
    }
    if (ink && surface && (contrastRatio(ink, surface) ?? 99) < 4.5) {
      errors.push(`tokens.css block #${idx + 1}: --vid-ink on --vid-surface < 4.5:1 AA`);
    }
    if (accentFg && accent && (contrastRatio(accentFg, accent) ?? 99) < 4.5) {
      errors.push(`tokens.css block #${idx + 1}: --vid-accent-fg on --vid-accent < 4.5:1 AA`);
    }
    if (accentText && canvas && (contrastRatio(accentText, canvas) ?? 99) < 4.5) {
      errors.push(`tokens.css block #${idx + 1}: --vid-accent-text on --vid-canvas < 4.5:1 AA`);
    }
    if (accentText && surface && (contrastRatio(accentText, surface) ?? 99) < 4.5) {
      errors.push(`tokens.css block #${idx + 1}: --vid-accent-text on --vid-surface < 4.5:1 AA`);
    }
    if (accent && canvas && (contrastRatio(accent, canvas) ?? 99) < 4.5) {
      tokensContrastState.accentUnsafeAsText = true;
      tokensContrastState.accentUnsafeReasons.push(`block #${idx + 1} accent/canvas`);
    }
    if (accent && surface && (contrastRatio(accent, surface) ?? 99) < 4.5) {
      tokensContrastState.accentUnsafeAsText = true;
      tokensContrastState.accentUnsafeReasons.push(`block #${idx + 1} accent/surface`);
    }
  });
}

// 5. Cartridge root composition.tsx check
if (fs.existsSync(compFile)) {
  const cSrc = fs.readFileSync(compFile, "utf8");
  if (!cSrc.includes("./project/src/video/composition") || !cSrc.includes("./project/src/styles/tokens.css")) {
    errors.push("composition.tsx must import ./project/src/video/composition and ./project/src/styles/tokens.css");
  }
}

// 6. Byte-for-byte parity between project/ and source.ts
let bundledFiles = null;
if (fs.existsSync(sourceFile) && fs.existsSync(projectDir)) {
  const srcText = fs.readFileSync(sourceFile, "utf8");
  const objStart = srcText.indexOf("{");
  const objEnd = srcText.lastIndexOf("}");
  if (objStart === -1 || objEnd === -1) {
    errors.push("Could not parse filesSource object from source.ts");
  } else {
    try {
      bundledFiles = JSON.parse(srcText.slice(objStart, objEnd + 1));
    } catch (err) {
      errors.push(`source.ts is not cleanly JSON-parseable: ${err.message}`);
    }
  }

  if (bundledFiles) {
    const liveProjectFiles = collectProjectFiles(projectDir, projectDir);
    const liveKeys = Object.keys(liveProjectFiles).sort();
    const bundledKeys = Object.keys(bundledFiles).sort();
    if (JSON.stringify(liveKeys) !== JSON.stringify(bundledKeys)) {
      errors.push("source.ts file list differs from project/ (re-run bundle-video.mjs)");
    } else {
      for (const k of liveKeys) {
        if (liveProjectFiles[k] !== bundledFiles[k]) {
          errors.push(`source.ts is stale for "${k}" (re-run bundle-video.mjs)`);
        }
      }
    }
  }
}

// 7. Deterministic + Cinema Engine v2.0 anti-PPT scan
const DETERMINISTIC_BANS = [
  { re: /@keyframes\b/i, msg: "forbidden @keyframes CSS clock animation" },
  { re: /\btransition\s*:/i, msg: "forbidden CSS transition: property" },
  { re: /\btransitionProperty\b/, msg: "forbidden React transitionProperty" },
  { re: /\btransitionDuration\b/, msg: "forbidden React transitionDuration" },
  { re: /\banimation\s*:/i, msg: "forbidden CSS animation: property" },
  { re: /\btransition-(?:all|colors|opacity|transform)\b/, msg: "forbidden Tailwind transition-* utility" },
  { re: /\banimate-(?:spin|ping|pulse|bounce)\b/, msg: "forbidden Tailwind animate-* clock utility" },
  { re: /\brequestAnimationFrame\b/, msg: "forbidden requestAnimationFrame inside scene" },
  { re: /\bperformance\.now\s*\(/, msg: "forbidden performance.now()" },
  { re: /\bsetInterval\s*\(/, msg: "forbidden setInterval()" },
  { re: /\bsetTimeout\s*\(/, msg: "forbidden setTimeout()" },
  { re: /\bMath\.random\s*\(/, msg: "forbidden Math.random()" },
  { re: /\bDate\.now\s*\(/, msg: "forbidden Date.now()" }
];

const CODE_BANS = [{ re: /from\s+["']@\//, msg: 'forbidden "@/" path alias inside project/' }];
const COPY_BANS = [
  { re: /lorem ipsum/i, msg: 'forbidden "lorem ipsum" placeholder copy' },
  { re: /DESIGN\.MD VERIFIED/i, msg: 'forbidden self-promotional badge "DESIGN.MD VERIFIED"' },
  { re: /(?:P99\s+Edge\s+Sync|Multi-Region\s+SLA|99\.99%\s+SLA)/i, msg: "forbidden cliché fake cloud SLA copy" },
  { re: /\b(?:0[1-9]\s*\/\/\s*[\u4e00-\u9fffA-Za-z]|SEC\s*·\s*0|TOL\s*·\s*0|FIG\s+1\.0)/, msg: "forbidden mechanical AI numbering eyebrow" }
];

function hasRawAccentTextColor(sourceText) {
  const stripped = sourceText.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  const parts = stripped.split(/(?<![a-zA-Z0-9_-])color\s*:/);
  for (let i = 1; i < parts.length; i += 1) {
    const valueSlice = parts[i].split(/[,};]/)[0] ?? "";
    if (/var\(\s*--vid-accent\s*\)/.test(valueSlice)) return true;
  }
  return false;
}

let cinemaSignalsFound = {
  cinemaCurve: false,
  filmGrade: false,
  motionBlurOrCamera: false
};

function scanProject(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanProject(full);
    } else if (/\.(?:tsx?|css)$/.test(entry.name)) {
      const rel = path.relative(vidDir, full);
      const txt = fs.readFileSync(full, "utf8");
      const isTs = /\.tsx?$/.test(entry.name);
      if (/\b(?:expoOut|power4Out|power2InOut|anticipate)\b/.test(txt)) {
        cinemaSignalsFound.cinemaCurve = true;
      }
      if (/\bFilmGrade\b/.test(txt)) {
        cinemaSignalsFound.filmGrade = true;
      }
      if (/\b(?:evaluateCameraRig|evaluateWhipPan|evaluateZoomThrough|MotionBlurFilter|feGaussianBlur)\b/.test(txt)) {
        cinemaSignalsFound.motionBlurOrCamera = true;
      }
      for (const rule of DETERMINISTIC_BANS) {
        if (rule.re.test(txt)) errors.push(`${rel} contains ${rule.msg}`);
      }
      for (const rule of CODE_BANS) {
        if (rule.re.test(txt)) errors.push(`${rel} contains ${rule.msg}`);
      }
      if (isTs) {
        for (const rule of COPY_BANS) {
          if (rule.re.test(txt)) errors.push(`${rel} contains ${rule.msg}`);
        }
        if (hasRawAccentTextColor(txt)) {
          errors.push(
            `${rel} uses var(--vid-accent) directly as text color — always use var(--vid-accent-text) or var(--vid-ink) on neutral surfaces for guaranteed AA contrast across all 94+ skins.`
          );
        }
      }
    }
  }
}
scanProject(projectDir);

if (!cinemaSignalsFound.cinemaCurve) {
  errors.push("Anti-PPT gate: project/ must use Cinema Engine v2.0 curves (expoOut / power4Out / power2InOut / anticipate)");
}
if (!cinemaSignalsFound.filmGrade) {
  errors.push("Anti-PPT gate: project/ must include 3-layer FilmGrade cinema overlay");
}
if (!cinemaSignalsFound.motionBlurOrCamera) {
  errors.push("Anti-PPT gate: project/ must use virtual 3D camera rig, directional SVG motion blur, or cinema transitions");
}

// 8. Load REAL buildVideoProjectFiles from src/core/video-delivery/files.ts
async function loadRealVideoDeliveryModule() {
  const loaderDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-vid-delivery-v3-"));
  const filesToCompile = [
    "src/core/studios/colors/index.ts",
    "src/core/video-engine/types.ts",
    "src/core/video-engine/motion.ts",
    "src/core/video-engine/geometry.ts",
    "src/core/video-engine/timeline.ts",
    "src/core/video-engine/sfx-template.ts",
    "src/core/video-engine/cinema.ts",
    "src/core/video-engine/camera.ts",
    "src/core/video-engine/transitions.ts",
    "src/core/video-engine/index.ts",
    "src/core/video-delivery/skins.ts",
    "src/core/video-delivery/storyboard-md.ts",
    "src/core/video-delivery/files.ts"
  ];

  fs.writeFileSync(path.join(loaderDir, "package.json"), '{"type":"module"}\n', "utf8");

  for (const rel of filesToCompile) {
    const abs = path.resolve(rel);
    const raw = fs.readFileSync(abs, "utf8");
    const transpiled = ts.transpileModule(raw, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        isolatedModules: true
      }
    }).outputText;

    const relDir = path.dirname(rel);
    const rewritten = transpiled.replace(
      /(from\s+["'])([^"']+)(["'])/g,
      (_, prefix, spec, suffix) => {
        if (spec.startsWith("@/")) {
          const targetRel = spec.slice(2);
          const candidateFile = path.resolve("src", `${targetRel}.ts`);
          const candidateIndex = path.resolve("src", targetRel, "index.ts");
          const resolvedSrc = fs.existsSync(candidateFile)
            ? `src/${targetRel}.js`
            : fs.existsSync(candidateIndex)
              ? `src/${targetRel}/index.js`
              : `src/${targetRel}.js`;
          let relSpec = path.relative(relDir, resolvedSrc).split(path.sep).join("/");
          if (!relSpec.startsWith(".")) relSpec = `./${relSpec}`;
          return `${prefix}${relSpec}${suffix}`;
        }
        if (spec.startsWith(".")) {
          const resolvedJs = spec.endsWith(".js") ? spec : `${spec}.js`;
          return `${prefix}${resolvedJs}${suffix}`;
        }
        return `${prefix}${spec}${suffix}`;
      }
    );

    const outFile = path.join(loaderDir, rel.replace(/\.ts$/, ".js"));
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, rewritten, "utf8");
  }

  const skinsMod = await import(pathToFileURL(path.join(loaderDir, "src/core/video-delivery/skins.js")).href);
  const filesMod = await import(pathToFileURL(path.join(loaderDir, "src/core/video-delivery/files.js")).href);
  return {
    loaderDir,
    resolveVideoSkin: skinsMod.resolveVideoSkin,
    buildVideoProjectFiles: filesMod.buildVideoProjectFiles
  };
}

function runRealDeliveredTsGate(modeLabel, projectFiles, extraAmbientDts) {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-vid-${modeLabel}-${slug}-`));
  try {
    for (const [relPath, content] of Object.entries(projectFiles)) {
      const dest = path.join(tempRoot, relPath);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, content, "utf8");
    }

    if (!projectFiles["STORYBOARD.md"] || !projectFiles["MOTION.md"]) {
      errors.push(`Delivered ${modeLabel} project missing STORYBOARD.md or MOTION.md director protocols`);
    }

    if (extraAmbientDts) {
      const dtsPath = path.join(tempRoot, "src", "uifino-verify-ambient.d.ts");
      fs.mkdirSync(path.dirname(dtsPath), { recursive: true });
      fs.writeFileSync(dtsPath, extraAmbientDts, "utf8");
    }

    for (const scriptRel of Object.keys(projectFiles).filter((p) => p.endsWith(".mjs"))) {
      const scriptAbs = path.join(tempRoot, scriptRel);
      const chk = spawnSync(process.execPath, ["--check", scriptAbs], { encoding: "utf8" });
      if (chk.status !== 0) {
        errors.push(`Delivered ${modeLabel} script "${scriptRel}" failed node --check:\n${(chk.stderr || chk.stdout || "").trim()}`);
      }
    }

    if (modeLabel === "native-mit") {
      if ((projectFiles["scripts/render-mp4.mjs"] || "").includes("npx.cmd")) {
        errors.push("Delivered scripts/render-mp4.mjs uses npx.cmd (unsafe on Windows Node >= 20.12)");
      }
      if (!(projectFiles["package.json"] || "").includes('"license": "MIT"')) {
        errors.push('Delivered Native MIT package.json missing "license": "MIT"');
      }
    }

    if (modeLabel === "remotion") {
      if ((projectFiles["src/index.css"] || "").includes('@import "tailwindcss"')) {
        errors.push('Delivered Remotion src/index.css imports unconfigured @import "tailwindcss"');
      }
    }

    const repoNodeModules = path.resolve("node_modules");
    const tempNodeModules = path.join(tempRoot, "node_modules");
    fs.symlinkSync(repoNodeModules, tempNodeModules, process.platform === "win32" ? "junction" : "dir");

    const tscBin = path.resolve("node_modules", "typescript", "bin", "tsc");
    const res = spawnSync(process.execPath, [tscBin, "--noEmit", "-p", path.join(tempRoot, "tsconfig.json")], {
      cwd: tempRoot,
      encoding: "utf8"
    });

    if (res.status !== 0) {
      errors.push(`Real delivered ${modeLabel} project failed strict tsc --noEmit:\n${(res.stdout || res.stderr || "").trim()}`);
    } else {
      console.log(
        `[COMPILE-OK] Real delivered ${modeLabel} "${slug}" (${Object.keys(projectFiles).length} files + STORYBOARD.md/MOTION.md) passed strict tsc --noEmit!`
      );
    }
  } finally {
    try {
      const tempNm = path.join(tempRoot, "node_modules");
      if (fs.existsSync(tempNm)) fs.rmSync(tempNm, { recursive: true, force: true });
      fs.rmSync(tempRoot, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
}

function runRealHyperframesGate(projectFiles) {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-vid-hyperframes-${slug}-`));
  try {
    for (const [relPath, content] of Object.entries(projectFiles)) {
      const dest = path.join(tempRoot, relPath);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, content, "utf8");
    }

    const html = projectFiles["index.html"] || "";
    const pkg = projectFiles["package.json"] || "";
    const driver = projectFiles["src/timeline-driver.js"] || "";

    if (!html.includes("data-start=") || !html.includes("data-duration=") || !html.includes('data-motion-blur="on"')) {
      errors.push('Delivered HyperFrames index.html missing declarative data-start / data-duration / data-motion-blur="on"');
    }
    if (!pkg.includes('"license": "Apache-2.0"')) {
      errors.push('Delivered HyperFrames package.json missing "license": "Apache-2.0"');
    }
    if (!projectFiles["STORYBOARD.md"] || !projectFiles["MOTION.md"] || !projectFiles["src/styles/tokens.css"]) {
      errors.push("Delivered HyperFrames project missing STORYBOARD.md, MOTION.md, or src/styles/tokens.css");
    }
    if (!driver.includes("__HYPERFRAMES_SEEK__")) {
      errors.push("Delivered HyperFrames src/timeline-driver.js missing deterministic __HYPERFRAMES_SEEK__ hook");
    }

    const driverAbs = path.join(tempRoot, "src", "timeline-driver.js");
    const chk = spawnSync(process.execPath, ["--check", driverAbs], { encoding: "utf8" });
    if (chk.status !== 0) {
      errors.push(`Delivered HyperFrames src/timeline-driver.js failed node --check:\n${(chk.stderr || chk.stdout || "").trim()}`);
    } else {
      console.log(
        `[HYPERFRAMES-OK] Real delivered HyperFrames Apache-2.0 "${slug}" (${Object.keys(projectFiles).length} files + HTML data-* + timeline-driver.js --check) verified!`
      );
    }
  } finally {
    try {
      fs.rmSync(tempRoot, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
}

if (!skipCompile && errors.length === 0 && bundledFiles) {
  const delivery = await loadRealVideoDeliveryModule();
  try {
    const videoSpecStub = { ...parsedMeta, filesSource: bundledFiles };
    const resolvedSkin = delivery.resolveVideoSkin(videoSpecStub, []);

    const nativeFiles = delivery.buildVideoProjectFiles({
      video: videoSpecStub,
      skin: resolvedSkin,
      mode: parsedMeta.defaultMode,
      format: "native",
      aspect: parsedMeta.defaultAspect,
      locale: "zh"
    });
    const nativeAmbient = `
declare module "vite" { export function defineConfig(config: Record<string, unknown>): Record<string, unknown>; }
declare module "@vitejs/plugin-react" { export default function react(): unknown; }
declare module "@tailwindcss/vite" { export default function tailwindcss(): unknown; }
declare module "*.css";
`;
    runRealDeliveredTsGate("native-mit", nativeFiles, nativeAmbient);

    const hyperframesFiles = delivery.buildVideoProjectFiles({
      video: videoSpecStub,
      skin: resolvedSkin,
      mode: parsedMeta.defaultMode,
      format: "hyperframes",
      aspect: parsedMeta.defaultAspect,
      locale: "zh"
    });
    runRealHyperframesGate(hyperframesFiles);

    const remotionFiles = delivery.buildVideoProjectFiles({
      video: videoSpecStub,
      skin: resolvedSkin,
      mode: parsedMeta.defaultMode,
      format: "remotion",
      aspect: parsedMeta.defaultAspect,
      locale: "zh"
    });
    const remotionAmbient = `
declare module "remotion" {
  import type { ComponentType } from "react";
  export function useCurrentFrame(): number;
  export function useVideoConfig(): { readonly fps: number; readonly width: number; readonly height: number; readonly durationInFrames: number };
  export function registerRoot(component: ComponentType): void;
  export function Composition<P extends object>(props: {
    readonly id: string;
    readonly component: ComponentType<P>;
    readonly durationInFrames: number;
    readonly fps: number;
    readonly width: number;
    readonly height: number;
    readonly defaultProps: P;
  }): JSX.Element;
}
declare module "@remotion/cli/config" {
  export const Config: { setVideoImageFormat(fmt: "jpeg" | "png"): void; setOverwriteOutput(flag: boolean): void; };
}
declare module "*.css";
`;
    runRealDeliveredTsGate("remotion", remotionFiles, remotionAmbient);
  } finally {
    try {
      fs.rmSync(delivery.loaderDir, { recursive: true, force: true });
    } catch {
      // ignore loader cleanup
    }
  }
}

for (const w of warnings) console.warn(`[WARN] video/${slug}: ${w}`);

if (errors.length > 0) {
  for (const e of errors) console.error(`[FAIL] video/${slug}: ${e}`);
  process.exit(1);
}

console.log(
  `[PASS] video/${slug} (${parsedMeta.assetKind} · ${totalFrames}f @ ${fps}fps) passed Cinema v3.0 anti-PPT, contrast, parity, covers & 3-mode (Native MIT + HyperFrames Apache-2.0 + Remotion) gates!`
);
