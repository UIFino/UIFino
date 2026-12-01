#!/usr/bin/env node
// UIFino Self-Contained Code Video Cartridge Validator & Real Dual-Mode Compile Gate (v2.0)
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

/**
 * Balanced-bracket array extractor: locates `propName: [ ... ]` regardless of field ordering.
 */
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
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
    } else if (ch === "[") {
      depth += 1;
    } else if (ch === "]") {
      depth -= 1;
      if (depth === 0) {
        return src.slice(start, i);
      }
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

if (fs.existsSync(scenesDir)) {
  const sceneFiles = fs.readdirSync(scenesDir).filter((f) => f.endsWith(".tsx"));
  if (sceneFiles.length < 3) {
    errors.push(
      `project/src/video/scenes/ must contain at least 3 scene .tsx files (found ${sceneFiles.length})`
    );
  }
} else {
  errors.push("Missing scenes directory project/src/video/scenes/");
}

// 2. Meta contract with balanced-bracket parsing & real skin lookup
let fps = 60;
let totalFrames = 1080;
let parsedMeta = {
  id: slug,
  name: slug,
  nameZh: slug,
  fps: 60,
  totalFrames: 1080,
  defaultAspect: "16:9",
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: [],
  dependencies: [],
  canvas: "#08090A",
  surface: "#0F1013",
  border: "#24262E",
  accent: "#5E6AD2",
  textSlots: [],
  sfxCues: []
};

if (fs.existsSync(metaFile)) {
  const mSrc = fs.readFileSync(metaFile, "utf8");
  const fpsMatch = mSrc.match(/\bfps\s*:\s*(\d+)/);
  const totalMatch = mSrc.match(/\btotalFrames\s*:\s*(\d+)/);
  const nameMatch = mSrc.match(/\bname\s*:\s*["']([^"']+)["']/);
  const nameZhMatch = mSrc.match(/\bnameZh\s*:\s*["']([^"']+)["']/);
  const defaultAspectMatch = mSrc.match(/\bdefaultAspect\s*:\s*["'](16:9|9:16|1:1)["']/);
  const defaultModeMatch = mSrc.match(/\bdefaultMode\s*:\s*["'](dark|light)["']/);
  const skinIdMatch = mSrc.match(/\bskinId\s*:\s*["']([^"']+)["']/);
  const skinLabelMatch = mSrc.match(/\bskinLabel\s*:\s*["']([^"']+)["']/);

  if (fpsMatch) fps = Number.parseInt(fpsMatch[1], 10);
  if (totalMatch) totalFrames = Number.parseInt(totalMatch[1], 10);

  parsedMeta.fps = fps;
  parsedMeta.totalFrames = totalFrames;
  if (nameMatch) parsedMeta.name = nameMatch[1];
  if (nameZhMatch) parsedMeta.nameZh = nameZhMatch[1];
  if (defaultAspectMatch) parsedMeta.defaultAspect = defaultAspectMatch[1];
  if (defaultModeMatch) parsedMeta.defaultMode = defaultModeMatch[1];
  if (skinIdMatch) parsedMeta.skinId = skinIdMatch[1];
  if (skinLabelMatch) parsedMeta.skinLabel = skinLabelMatch[1];

  for (const field of [
    "CompositionComponent:",
    "filesSource",
    "compatibleSkinIds:",
    "references:",
    "covers:",
    "scenes:",
    "textSlots:",
    "sfxCues:",
    "posterFrame:"
  ]) {
    if (!mSrc.includes(field)) {
      errors.push(`meta.ts missing required field "${field.replace(":", "")}"`);
    }
  }

  // Compatible skins >= 4 AND every id exists in real repo skin catalog/styles
  const compatIds = extractStringList(extractArrayBlock(mSrc, "compatibleSkinIds"));
  parsedMeta.compatibleSkinIds = compatIds;
  if (compatIds.length < 4) {
    errors.push(`meta.ts must declare at least 4 compatibleSkinIds (found ${compatIds.length})`);
  }
  for (const sid of new Set([parsedMeta.skinId, ...compatIds])) {
    if (sid && !skinExistsInRepo(sid)) {
      errors.push(
        `meta.ts references unknown skinId "${sid}" (not found in src/registry/styles or src/registry/catalog)`
      );
    }
  }

  parsedMeta.dependencies = extractStringList(extractArrayBlock(mSrc, "dependencies"));

  // References >= 2
  const refs = extractStringList(extractArrayBlock(mSrc, "references"));
  if (refs.length < 2) {
    errors.push(`meta.ts must record at least 2 real visual references (found ${refs.length})`);
  }

  // Text slots between 4 and 6 (order-independent balanced array parse)
  const slotsBlock = extractArrayBlock(mSrc, "textSlots") ?? "";
  const slotObjs = [...slotsBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const key = b.match(/\bkey\s*:\s*["']([^"']+)["']/)?.[1];
      const defaultZh = b.match(/\bdefaultZh\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      const defaultEn = b.match(/\bdefaultEn\s*:\s*["']([^"']+)["']/)?.[1] ?? "";
      const maxLength = Number.parseInt(b.match(/\bmaxLength\s*:\s*(\d+)/)?.[1] ?? "40", 10);
      return key ? { key, defaultZh, defaultEn, maxLength } : null;
    })
    .filter(Boolean);
  parsedMeta.textSlots = slotObjs;
  if (slotObjs.length < 4 || slotObjs.length > 6) {
    errors.push(`meta.ts textSlots must declare 4-6 structured slots (found ${slotObjs.length})`);
  }

  // SFX cues (order-independent)
  const sfxBlock = extractArrayBlock(mSrc, "sfxCues") ?? "";
  parsedMeta.sfxCues = [...sfxBlock.matchAll(/\{([\s\S]*?)\}/g)]
    .map((m) => {
      const b = m[1];
      const frame = Number.parseInt(b.match(/\bframe\s*:\s*(\d+)/)?.[1] ?? "0", 10);
      const kind = b.match(/\bkind\s*:\s*["']([^"']+)["']/)?.[1] ?? "whoosh";
      return { frame, kind };
    });

  // Scene durations >= 1.6s (96f @ 60fps)
  const scenesBlock = extractArrayBlock(mSrc, "scenes") ?? "";
  const sceneDurations = [...scenesBlock.matchAll(/\bdurationInFrames\s*:\s*(\d+)/g)].map((m) =>
    Number.parseInt(m[1], 10)
  );
  const minSceneFrames = Math.round(fps * 1.6);
  if (sceneDurations.length < 3) {
    errors.push(`meta.ts scenes must declare at least 3 scenes (found ${sceneDurations.length})`);
  }
  for (let i = 0; i < sceneDurations.length; i += 1) {
    if (sceneDurations[i] < minSceneFrames) {
      errors.push(
        `Scene #${i + 1} durationInFrames (${sceneDurations[i]}) is below anti-slop minimum ${minSceneFrames} (1.6s @ ${fps}fps)`
      );
    }
  }

  // Verify 4 covers + all scene thumbnails exist on disk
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
  if (sceneThumbPaths.length < sceneDurations.length * 2) {
    errors.push(
      `meta.ts must reference real captured dark & light thumbnails for every scene (expected >= ${sceneDurations.length * 2}, found ${sceneThumbPaths.length})`
    );
  }
  for (const webPath of imagePaths) {
    const absImg = path.join(publicRoot, webPath.replace(/^\//, ""));
    if (!fs.existsSync(absImg)) {
      errors.push(`Missing referenced image on disk: public${webPath} (run capture-video.mjs)`);
    }
  }
}

// 3. DESIGN.md quality gate (>= 35 lines + documents --vid-*)
if (fs.existsSync(designMdFile)) {
  const dTxt = fs.readFileSync(designMdFile, "utf8");
  const dLines = dTxt.split(/\r?\n/).length;
  if (dLines < 35) {
    errors.push(`project/DESIGN.md too short (${dLines} lines < 35)`);
  }
  if (!dTxt.includes("--vid-")) {
    errors.push("project/DESIGN.md must document the unified --vid-* semantic token contract");
  }
}

// 4. WCAG Contrast check on tokens.css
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
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

const tokensContrastState = {
  accentUnsafeAsText: false,
  accentUnsafeReasons: []
};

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
    errors.push(
      'project/src/styles/tokens.css must define both [data-vid-mode="dark"] and [data-vid-mode="light"]'
    );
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

    if (ink && canvas) {
      const r = contrastRatio(ink, canvas);
      if (r !== null && r < 4.5) {
        errors.push(
          `tokens.css block #${idx + 1}: --vid-ink (${ink}) on --vid-canvas (${canvas}) contrast ${r.toFixed(2)}:1 < 4.5:1 AA`
        );
      }
    }
    if (ink && surface) {
      const r = contrastRatio(ink, surface);
      if (r !== null && r < 4.5) {
        errors.push(
          `tokens.css block #${idx + 1}: --vid-ink (${ink}) on --vid-surface (${surface}) contrast ${r.toFixed(2)}:1 < 4.5:1 AA`
        );
      }
    }
    if (accentFg && accent) {
      const r = contrastRatio(accentFg, accent);
      if (r !== null && r < 4.5) {
        errors.push(
          `tokens.css block #${idx + 1}: --vid-accent-fg (${accentFg}) on --vid-accent (${accent}) contrast ${r.toFixed(2)}:1 < 4.5:1 AA`
        );
      }
    }
    if (accentText && canvas) {
      const r = contrastRatio(accentText, canvas);
      if (r !== null && r < 4.5) {
        errors.push(
          `tokens.css block #${idx + 1}: --vid-accent-text (${accentText}) on --vid-canvas (${canvas}) contrast ${r.toFixed(2)}:1 < 4.5:1 AA`
        );
      }
    }
    if (accentText && surface) {
      const r = contrastRatio(accentText, surface);
      if (r !== null && r < 4.5) {
        errors.push(
          `tokens.css block #${idx + 1}: --vid-accent-text (${accentText}) on --vid-surface (${surface}) contrast ${r.toFixed(2)}:1 < 4.5:1 AA`
        );
      }
    }
    if (accent && canvas) {
      const r = contrastRatio(accent, canvas);
      if (r !== null && r < 4.5) {
        tokensContrastState.accentUnsafeAsText = true;
        tokensContrastState.accentUnsafeReasons.push(
          `block #${idx + 1} --vid-accent (${accent}) on --vid-canvas (${canvas}) = ${r.toFixed(2)}:1`
        );
      }
    }
    if (accent && surface) {
      const r = contrastRatio(accent, surface);
      if (r !== null && r < 4.5) {
        tokensContrastState.accentUnsafeAsText = true;
        tokensContrastState.accentUnsafeReasons.push(
          `block #${idx + 1} --vid-accent (${accent}) on --vid-surface (${surface}) = ${r.toFixed(2)}:1`
        );
      }
    }
  });
}

// 5. Cartridge root composition.tsx check
if (fs.existsSync(compFile)) {
  const cSrc = fs.readFileSync(compFile, "utf8");
  if (
    !cSrc.includes("./project/src/video/composition") ||
    !cSrc.includes("./project/src/styles/tokens.css")
  ) {
    errors.push(
      "composition.tsx must import both ./project/src/video/composition and ./project/src/styles/tokens.css (single source of truth)"
    );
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
      errors.push(`source.ts is not cleanly JSON-parseable (re-run bundle-video.mjs): ${err.message}`);
    }
  }

  if (bundledFiles) {
    const liveProjectFiles = collectProjectFiles(projectDir, projectDir);
    const liveKeys = Object.keys(liveProjectFiles).sort();
    const bundledKeys = Object.keys(bundledFiles).sort();
    if (JSON.stringify(liveKeys) !== JSON.stringify(bundledKeys)) {
      errors.push(
        `source.ts file list differs from project/ (re-run bundle-video.mjs). project=[${liveKeys.join(", ")}] vs source.ts=[${bundledKeys.join(", ")}]`
      );
    } else {
      for (const k of liveKeys) {
        if (liveProjectFiles[k] !== bundledFiles[k]) {
          errors.push(`source.ts is stale for "${k}" (byte mismatch with project/${k}; re-run bundle-video.mjs)`);
        }
      }
    }
  }
}

// 7. Expanded deterministic frame-driven & anti-slop scan on project/
const DETERMINISTIC_BANS = [
  { re: /@keyframes\b/i, msg: "forbidden @keyframes CSS clock animation (must be frame-driven)" },
  { re: /\btransition\s*:/i, msg: "forbidden CSS transition: property (must be frame-driven)" },
  { re: /\btransitionProperty\b/, msg: "forbidden React inline transitionProperty (must be frame-driven)" },
  { re: /\btransitionDuration\b/, msg: "forbidden React inline transitionDuration (must be frame-driven)" },
  { re: /\banimation\s*:/i, msg: "forbidden CSS animation: property (must be frame-driven)" },
  { re: /\btransition-(?:all|colors|opacity|transform)\b/, msg: "forbidden Tailwind transition-* utility inside deterministic video" },
  { re: /\banimate-(?:spin|ping|pulse|bounce)\b/, msg: "forbidden Tailwind animate-* clock utility inside deterministic video" },
  { re: /\brequestAnimationFrame\b/, msg: "forbidden requestAnimationFrame inside scene component (drive strictly via frame prop)" },
  { re: /\bperformance\.now\s*\(/, msg: "forbidden performance.now() inside deterministic video" },
  { re: /\bsetInterval\s*\(/, msg: "forbidden setInterval() inside deterministic video" },
  { re: /\bsetTimeout\s*\(/, msg: "forbidden setTimeout() inside deterministic video" },
  { re: /\bMath\.random\s*\(/, msg: "forbidden Math.random() inside deterministic video" },
  { re: /\bDate\.now\s*\(/, msg: "forbidden Date.now() inside deterministic video" }
];

const CODE_BANS = [
  { re: /from\s+["']@\//, msg: 'forbidden "@/" path alias inside project/ (use clean relative imports)' }
];

const COPY_BANS = [
  { re: /lorem ipsum/i, msg: 'forbidden "lorem ipsum" placeholder copy' },
  { re: /DESIGN\.MD VERIFIED/i, msg: 'forbidden self-promotional badge "DESIGN.MD VERIFIED"' },
  { re: /\b(?:10,000\+|12,000\+|100,000\+)\s*(?:happy\s+users|teams|developers|工程团队)/i, msg: "forbidden fake vanity team count hype" },
  { re: /(?:P99\s+Edge\s+Sync|Multi-Region\s+SLA|99\.99%\s+SLA|Deltas\s*\/\s*Second)/i, msg: "forbidden cliché fake cloud SLA copy" },
  { re: /\b(?:0[1-9]\s*\/\/\s*[\u4e00-\u9fffA-Za-z]|SEC\s*·\s*0|TOL\s*·\s*0|FIG\s+1\.0)/, msg: "forbidden mechanical AI numbering eyebrow" }
];

function hasRawAccentTextColor(sourceText) {
  const stripped = sourceText.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  const parts = stripped.split(/(?<![a-zA-Z0-9_-])color\s*:/);
  for (let i = 1; i < parts.length; i += 1) {
    const valueSlice = parts[i].split(/[,};]/)[0] ?? "";
    if (/var\(\s*--vid-accent\s*\)/.test(valueSlice)) {
      return true;
    }
  }
  return false;
}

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
        if (tokensContrastState.accentUnsafeAsText && hasRawAccentTextColor(txt)) {
          errors.push(
            `${rel} uses var(--vid-accent) directly as text color while bound skin fails 4.5:1 AA (${tokensContrastState.accentUnsafeReasons.join("; ")}). Use var(--vid-accent-text), var(--vid-ok), or var(--vid-ink) instead.`
          );
        }
      }
    }
  }
}
scanProject(projectDir);

// 8. Load REAL `buildVideoProjectFiles` from src/core/video-delivery/files.ts via TypeScript transpiler
async function loadRealVideoDeliveryModule() {
  const loaderDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-vid-delivery-loader-"));
  const filesToCompile = [
    "src/core/studios/colors/index.ts",
    "src/core/video-engine/types.ts",
    "src/core/video-engine/motion.ts",
    "src/core/video-engine/geometry.ts",
    "src/core/video-engine/timeline.ts",
    "src/core/video-engine/sfx-template.ts",
    "src/core/video-engine/index.ts",
    "src/core/video-delivery/skins.ts",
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

    // Rewrite @/ alias & relative extensionless imports to concrete .js files inside loaderDir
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

function runRealDeliveredProjectGate(modeLabel, projectFiles, extraAmbientDts) {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-vid-${modeLabel}-${slug}-`));
  try {
    for (const [relPath, content] of Object.entries(projectFiles)) {
      const dest = path.join(tempRoot, relPath);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, content, "utf8");
    }

    if (extraAmbientDts) {
      const dtsPath = path.join(tempRoot, "src", "uifino-verify-ambient.d.ts");
      fs.mkdirSync(path.dirname(dtsPath), { recursive: true });
      fs.writeFileSync(dtsPath, extraAmbientDts, "utf8");
    }

    // Syntax-check generated Node ESM scripts (scripts/render-mp4.mjs & scripts/synth-sfx.mjs)
    for (const scriptRel of Object.keys(projectFiles).filter((p) => p.endsWith(".mjs"))) {
      const scriptAbs = path.join(tempRoot, scriptRel);
      const chk = spawnSync(process.execPath, ["--check", scriptAbs], { encoding: "utf8" });
      if (chk.status !== 0) {
        errors.push(`Delivered ${modeLabel} script "${scriptRel}" failed node --check:\n${(chk.stderr || chk.stdout || "").trim()}`);
      }
    }

    // Static hygiene assertions on delivered artifacts
    if (modeLabel === "native-mit") {
      const renderScript = projectFiles["scripts/render-mp4.mjs"] || "";
      if (renderScript.includes("npx.cmd")) {
        errors.push(`Delivered scripts/render-mp4.mjs still uses npx.cmd (throws EINVAL on Windows Node >= 20.12)`);
      }
      const appTsx = projectFiles["src/App.tsx"] || "";
      if (/\[playing,\s*isRenderMode,\s*frame\]/.test(appTsx)) {
        errors.push(`Delivered src/App.tsx RAF useEffect depends on frame state (causes frame jitter)`);
      }
    }

    if (modeLabel === "remotion") {
      const idxCss = projectFiles["src/index.css"] || "";
      if (idxCss.includes('@import "tailwindcss"')) {
        errors.push(`Delivered Remotion src/index.css imports unconfigured Tailwind v4 (@import "tailwindcss")`);
      }
    }

    const repoNodeModules = path.resolve("node_modules");
    const tempNodeModules = path.join(tempRoot, "node_modules");
    fs.symlinkSync(
      repoNodeModules,
      tempNodeModules,
      process.platform === "win32" ? "junction" : "dir"
    );

    const tscBin = path.resolve("node_modules", "typescript", "bin", "tsc");
    const res = spawnSync(
      process.execPath,
      [tscBin, "--noEmit", "-p", path.join(tempRoot, "tsconfig.json")],
      { cwd: tempRoot, encoding: "utf8" }
    );

    if (res.status !== 0) {
      errors.push(
        `Real delivered ${modeLabel} project failed strict tsc --noEmit:\n${(res.stdout || res.stderr || "").trim()}`
      );
    } else {
      console.log(
        `[COMPILE-OK] Real delivered ${modeLabel} "${slug}" (${Object.keys(projectFiles).length} files + scripts --check) passed strict tsc --noEmit!`
      );
    }
  } finally {
    try {
      const tempNm = path.join(tempRoot, "node_modules");
      if (fs.existsSync(tempNm)) fs.rmSync(tempNm, { recursive: true, force: true });
      fs.rmSync(tempRoot, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup errors
    }
  }
}

if (!skipCompile && errors.length === 0 && bundledFiles) {
  const delivery = await loadRealVideoDeliveryModule();
  try {
    const videoSpecStub = {
      ...parsedMeta,
      filesSource: bundledFiles
    };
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
declare module "vite" {
  export function defineConfig(config: Record<string, unknown>): Record<string, unknown>;
}
declare module "@vitejs/plugin-react" {
  export default function react(): unknown;
}
declare module "@tailwindcss/vite" {
  export default function tailwindcss(): unknown;
}
declare module "*.css";
`;
    runRealDeliveredProjectGate("native-mit", nativeFiles, nativeAmbient);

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
  export const Config: {
    setVideoImageFormat(fmt: "jpeg" | "png"): void;
    setOverwriteOutput(flag: boolean): void;
  };
}
declare module "*.css";
`;
    runRealDeliveredProjectGate("remotion", remotionFiles, remotionAmbient);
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
  `[PASS] video/${slug} (${totalFrames}f @ ${fps}fps) passed v2.0 parity, skin-existence, deterministic, anti-slop, contrast, covers & real dual-mode (Native MIT + Remotion) strict compile gates!`
);
