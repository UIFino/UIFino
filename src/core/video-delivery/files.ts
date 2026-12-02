import type { ThemeMode } from "@/core/tokens";
import {
  buildSynthSfxScript,
  clamp,
  formatDurationSeconds,
  getVideoGeometry,
  type VideoAspectRatio,
  type VideoExportFormat
} from "@/core/video-engine";
import type { VideoTemplateSpec } from "@/registry/videos/_taxonomy";
import { compileVideoTokensCss, type ResolvedVideoSkin } from "./skins";
import { compileMotionMd, compileStoryboardMd } from "./storyboard-md";

export interface BuildVideoProjectOptions {
  readonly video: VideoTemplateSpec;
  readonly skin: ResolvedVideoSkin;
  readonly mode?: ThemeMode;
  readonly format?: VideoExportFormat;
  readonly aspect?: VideoAspectRatio;
  readonly slotOverrides?: Readonly<Record<string, string>>;
  readonly motionParams?: Readonly<Record<string, number>>;
  readonly mediaUrl?: string;
  readonly locale?: "zh" | "en";
}

/**
 * Resolves text slot values for a given locale by merging clean defaults with user overrides.
 */
export function resolveVideoSlotValues(
  video: VideoTemplateSpec,
  isZh: boolean,
  overrides?: Readonly<Record<string, string>>
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const slot of video.textSlots) {
    const rawOverride = overrides?.[slot.key];
    const base = isZh ? slot.defaultZh : slot.defaultEn;
    if (typeof rawOverride === "string" && rawOverride.trim().length > 0) {
      result[slot.key] = rawOverride.trim().slice(0, Math.max(slot.maxLength, 120));
    } else {
      result[slot.key] = base;
    }
  }
  return result;
}

/**
 * Resolves numeric motion feel parameters clamped cleanly to each parameter's declared bounds.
 */
export function resolveVideoMotionParams(
  video: VideoTemplateSpec,
  overrides?: Readonly<Record<string, number>>
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const spec of video.motionParams ?? []) {
    const candidate = overrides?.[spec.key];
    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      out[spec.key] = Number(clamp(candidate, spec.min, spec.max).toFixed(4));
    } else {
      out[spec.key] = spec.defaultValue;
    }
  }
  return out;
}

/**
 * Safely encodes slot overrides into a compact JSON string for URL query params.
 */
export function serializeSlotOverridesParam(
  video: VideoTemplateSpec,
  overrides: Readonly<Record<string, string>>
): string {
  const clean: Record<string, string> = {};
  for (const slot of video.textSlots) {
    const val = overrides[slot.key]?.trim();
    if (val && val !== slot.defaultZh && val !== slot.defaultEn) {
      clean[slot.key] = val.slice(0, Math.max(slot.maxLength, 120));
    }
  }
  if (Object.keys(clean).length === 0) return "";
  return JSON.stringify(clean);
}

/**
 * Parses URL `slots` JSON parameter safely with key allow-listing.
 */
export function parseSlotOverridesParam(
  video: VideoTemplateSpec,
  raw: string | null | undefined
): Record<string, string> {
  if (!raw || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return {};
    const record = parsed as Record<string, unknown>;
    const allowed = new Map(video.textSlots.map((s) => [s.key, s]));
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(record)) {
      const spec = allowed.get(k);
      if (spec && typeof v === "string" && v.trim().length > 0) {
        out[k] = v.trim().slice(0, Math.max(spec.maxLength, 120));
      }
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * Safely serializes non-default numeric motion parameter overrides for URL sharing.
 */
export function serializeMotionParamsParam(
  video: VideoTemplateSpec,
  overrides: Readonly<Record<string, number>>
): string {
  const clean: Record<string, number> = {};
  for (const spec of video.motionParams ?? []) {
    const val = overrides[spec.key];
    if (typeof val === "number" && Number.isFinite(val)) {
      const clamped = Number(clamp(val, spec.min, spec.max).toFixed(4));
      if (Math.abs(clamped - spec.defaultValue) > 1e-6) {
        clean[spec.key] = clamped;
      }
    }
  }
  if (Object.keys(clean).length === 0) return "";
  return JSON.stringify(clean);
}

/**
 * Parses URL `params` JSON safely with allow-list and min/max clamping.
 */
export function parseMotionParamsParam(
  video: VideoTemplateSpec,
  raw: string | null | undefined
): Record<string, number> {
  if (!raw || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return {};
    const record = parsed as Record<string, unknown>;
    const allowed = new Map((video.motionParams ?? []).map((p) => [p.key, p]));
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(record)) {
      const spec = allowed.get(k);
      const num = typeof v === "number" ? v : typeof v === "string" ? Number(v) : Number.NaN;
      if (spec && Number.isFinite(num)) {
        out[k] = Number(clamp(num, spec.min, spec.max).toFixed(4));
      }
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * Injects resolved slot overrides cleanly into `src/video/config.ts` by replacing
 * the `// UIFINO_SLOTS_START ... // UIFINO_SLOTS_END` block when present.
 */
export function injectSlotsIntoVideoConfig(
  configSource: string,
  video: VideoTemplateSpec,
  overrides?: Readonly<Record<string, string>>
): string {
  if (!overrides || Object.keys(overrides).length === 0) {
    return configSource;
  }

  const mergedZh = resolveVideoSlotValues(video, true, overrides);
  const mergedEn = resolveVideoSlotValues(video, false, overrides);

  const markerRegex = /\/\/\s*UIFINO_SLOTS_START[\s\S]*?\/\/\s*UIFINO_SLOTS_END/;

  const replacement = `// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = ${JSON.stringify(mergedZh, null, 2)};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = ${JSON.stringify(mergedEn, null, 2)};
// UIFINO_SLOTS_END`;

  if (markerRegex.test(configSource)) {
    return configSource.replace(markerRegex, replacement);
  }
  return configSource;
}

/**
 * Injects live tuned motion parameters into `src/video/config.ts` when marker block exists.
 */
export function injectMotionParamsIntoVideoConfig(
  configSource: string,
  video: VideoTemplateSpec,
  motionParams?: Readonly<Record<string, number>>
): string {
  if (!motionParams || Object.keys(motionParams).length === 0) {
    return configSource;
  }
  const merged = resolveVideoMotionParams(video, motionParams);
  const markerRegex = /\/\/\s*UIFINO_PARAMS_START[\s\S]*?\/\/\s*UIFINO_PARAMS_END/;
  const replacement = `// UIFINO_PARAMS_START
export const DEFAULT_MOTION_PARAMS: Readonly<Record<string, number>> = ${JSON.stringify(merged, null, 2)};
// UIFINO_PARAMS_END`;
  if (markerRegex.test(configSource)) {
    return configSource.replace(markerRegex, replacement);
  }
  return configSource;
}

function buildFormatLabel(format: VideoExportFormat): string {
  if (format === "hyperframes") return "HyperFrames HTML World (Apache-2.0)";
  if (format === "remotion") return "Remotion Compatible";
  return "Native MIT Frame-Driven";
}

function buildDesignMdBanner(
  video: VideoTemplateSpec,
  skin: ResolvedVideoSkin,
  format: VideoExportFormat,
  mode: ThemeMode
): string {
  return `> **Active UIFino Cinema Skin Applied**: \`${skin.name}\` (\`${skin.id}\`) · Mode \`${mode}\` · Export Format \`${buildFormatLabel(format)}\` · Asset Kind \`${video.assetKind}\`
> - Dark Tokens: Canvas \`${skin.dark.canvas}\` · Surface \`${skin.dark.surface}\` · Border \`${skin.dark.border}\` · Ink \`${skin.dark.ink}\` · Accent \`${skin.dark.accent}\` · Accent Text \`${skin.darkAccentText}\` (AA ${skin.darkAudit.inkOnCanvas.toFixed(1)}:1)
> - Light Tokens: Canvas \`${skin.light.canvas}\` · Surface \`${skin.light.surface}\` · Border \`${skin.light.border}\` · Ink \`${skin.light.ink}\` · Accent \`${skin.light.accent}\` · Accent Text \`${skin.lightAccentText}\` (AA ${skin.lightAudit.inkOnCanvas.toFixed(1)}:1)
> - Director Protocols: See \`./STORYBOARD.md\` and \`./MOTION.md\` before editing timing or camera paths.`;
}

function buildNativeRenderScript(video: VideoTemplateSpec, defaultMode: ThemeMode): string {
  return `#!/usr/bin/env node
/**
 * UIFino Native MIT 60fps MP4 Renderer (Zero Proprietary Licensing)
 * Renders every deterministic frame (0..${video.totalFrames - 1}) via headless Edge/Chrome CDP
 * and pipes cleanly into ffmpeg for crisp 1080p / 4K H.264 MP4 output.
 *
 * Usage:
 *   npm run render
 *   node scripts/render-mp4.mjs --aspect 9:16 --mode dark --locale zh --sfx --out dist/vertical.mp4
 *   node scripts/render-mp4.mjs --4k --bgm ./music.mp3 --out dist/launch-4k.mp4
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { generateSfxWav } from "./synth-sfx.mjs";

const FPS = ${video.fps};
const TOTAL_FRAMES = ${video.totalFrames};
const ASPECT_SIZES = {
  "16:9": { width: 1920, height: 1080 },
  "9:16": { width: 1080, height: 1920 },
  "1:1": { width: 1080, height: 1080 }
};

function parseArgs(argv) {
  const opts = {
    aspect: ${JSON.stringify(video.defaultAspect)},
    mode: ${JSON.stringify(defaultMode)},
    locale: "zh",
    out: "dist/${video.id}.mp4",
    port: 4173,
    scale4k: false,
    sfx: false,
    bgm: ""
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--aspect") opts.aspect = argv[++i] || opts.aspect;
    else if (a === "--mode") opts.mode = argv[++i] || opts.mode;
    else if (a === "--locale") opts.locale = argv[++i] || opts.locale;
    else if (a === "--out") opts.out = argv[++i] || opts.out;
    else if (a === "--bgm") opts.bgm = argv[++i] || "";
    else if (a === "--4k") opts.scale4k = true;
    else if (a === "--sfx") opts.sfx = true;
  }
  return opts;
}

function resolveBrowser() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    "C:\\\\Program Files (x86)\\\\Microsoft\\\\Edge\\\\Application\\\\msedge.exe",
    "C:\\\\Program Files\\\\Microsoft\\\\Edge\\\\Application\\\\msedge.exe",
    "C:\\\\Program Files\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium"
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function createCdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", () => resolve(), { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || "CDP error"));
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

const opts = parseArgs(process.argv);
const size = ASPECT_SIZES[opts.aspect] || ASPECT_SIZES["16:9"];
const browser = resolveBrowser();
if (!browser) {
  console.error("[FAIL] Edge/Chrome not found. Set CHROME_PATH and retry.");
  process.exit(1);
}

const ffCheck = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
if (ffCheck.status !== 0) {
  console.error("[FAIL] ffmpeg is required on PATH to encode MP4.");
  process.exit(1);
}

const viteBin = path.resolve("node_modules", "vite", "bin", "vite.js");
if (!fs.existsSync(viteBin)) {
  console.error("[FAIL] Missing node_modules/vite/bin/vite.js. Run pnpm install / npm install first.");
  process.exit(1);
}

console.log(\`[render] Building static bundle for ${video.id}...\`);
const buildRes = spawnSync(process.execPath, [viteBin, "build"], {
  stdio: "inherit"
});
if (buildRes.status !== 0) process.exit(buildRes.status || 1);

const server = spawn(
  process.execPath,
  [viteBin, "preview", "--port", String(opts.port), "--strictPort", "--host", "127.0.0.1"],
  { stdio: "ignore" }
);

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-video-render-"));
const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-video-frames-"));
const debugPort = 19822 + Math.floor(Math.random() * 600);
const chrome = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    \`--remote-debugging-port=\${debugPort}\`,
    \`--user-data-dir=\${profileDir}\`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

try {
  const baseUrl = \`http://127.0.0.1:\${opts.port}\`;
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(baseUrl);
      if (res.ok) break;
    } catch {
      // wait for preview server
    }
    await sleep(200);
  }

  let wsUrl = "";
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(\`http://127.0.0.1:\${debugPort}/json/list\`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch {
      // wait for browser
    }
    await sleep(200);
  }

  const cdp = await createCdp(wsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: size.width,
    height: size.height,
    deviceScaleFactor: opts.scale4k ? 2 : 1,
    mobile: false
  });

  const renderUrl = \`\${baseUrl}/?render=1&frame=0&aspect=\${encodeURIComponent(opts.aspect)}&mode=\${encodeURIComponent(opts.mode)}&locale=\${encodeURIComponent(opts.locale)}\`;
  await cdp.send("Page.navigate", { url: renderUrl });
  await sleep(700);

  for (let f = 0; f < TOTAL_FRAMES; f += 1) {
    await cdp.send("Runtime.evaluate", {
      expression: \`window.__UIFINO_SET_FRAME__ && window.__UIFINO_SET_FRAME__(\${f}); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))\`,
      awaitPromise: true
    });
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    const fileName = \`frame-\${String(f).padStart(5, "0")}.png\`;
    fs.writeFileSync(path.join(framesDir, fileName), Buffer.from(data, "base64"));
    if (f % 60 === 0 || f === TOTAL_FRAMES - 1) {
      console.log(\`[render] Frame \${f + 1}/\${TOTAL_FRAMES}\`);
    }
  }

  cdp.close();

  const outPath = path.resolve(opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const ffArgs = [
    "-y",
    "-framerate",
    String(FPS),
    "-i",
    path.join(framesDir, "frame-%05d.png")
  ];

  let sfxPath = "";
  if (opts.sfx) {
    sfxPath = path.join(framesDir, "sfx.wav");
    generateSfxWav(sfxPath);
    ffArgs.push("-i", sfxPath);
  }
  if (opts.bgm && fs.existsSync(opts.bgm)) {
    ffArgs.push("-i", path.resolve(opts.bgm));
  }

  if (opts.sfx && opts.bgm && fs.existsSync(opts.bgm)) {
    ffArgs.push(
      "-filter_complex",
      "[1:a]volume=0.85[a1];[2:a]volume=0.35[a2];[a1][a2]amix=inputs=2:duration=first[aout]",
      "-map",
      "0:v",
      "-map",
      "[aout]",
      "-c:a",
      "aac",
      "-b:a",
      "192k"
    );
  } else if (opts.sfx || (opts.bgm && fs.existsSync(opts.bgm))) {
    ffArgs.push("-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "192k", "-shortest");
  }

  ffArgs.push(
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "17",
    "-movflags",
    "+faststart",
    outPath
  );

  console.log(\`[render] Encoding MP4 -> \${outPath}\`);
  const enc = spawnSync("ffmpeg", ffArgs, { stdio: "inherit" });
  if (enc.status !== 0) process.exit(enc.status || 1);
  console.log(\`[DONE] Exported 60fps MP4: \${outPath}\`);
} finally {
  try {
    chrome.kill();
  } catch {
    // ignore process kill errors
  }
  try {
    server.kill();
  } catch {
    // ignore process kill errors
  }
  for (const dir of [profileDir, framesDir]) {
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      // ignore transient Windows EBUSY locks on temp cleanup
    }
  }
}
`;
}

function buildNativeProjectScaffold(
  video: VideoTemplateSpec,
  skin: ResolvedVideoSkin,
  mode: ThemeMode,
  aspect: VideoAspectRatio,
  locale: "zh" | "en",
  resolvedMotionParams: Readonly<Record<string, number>>
): Record<string, string> {
  const depMap: Record<string, string> = {
    react: "^19.1.0",
    "react-dom": "^19.1.0"
  };
  for (const dep of video.dependencies) {
    if (!(dep in depMap)) {
      depMap[dep] = dep === "lucide-react" ? "^0.511.0" : "latest";
    }
  }

  const pkg = {
    name: video.id,
    version: "2.0.0",
    private: true,
    license: "MIT",
    type: "module",
    scripts: {
      dev: "vite",
      build: "vite build",
      preview: "vite preview",
      typecheck: "tsc --noEmit",
      render: "node scripts/render-mp4.mjs",
      "render:sfx": "node scripts/render-mp4.mjs --sfx",
      "render:vertical": "node scripts/render-mp4.mjs --aspect 9:16 --out dist/vertical.mp4",
      "render:4k": "node scripts/render-mp4.mjs --4k --out dist/launch-4k.mp4"
    },
    dependencies: depMap,
    devDependencies: {
      "@tailwindcss/vite": "^4.1.7",
      "@types/node": "^22.15.0",
      "@types/react": "^19.1.4",
      "@types/react-dom": "^19.1.4",
      "@vitejs/plugin-react": "^4.4.1",
      tailwindcss: "^4.1.7",
      typescript: "^5.8.3",
      vite: "^6.3.5"
    }
  };

  const tsconfig = {
    compilerOptions: {
      target: "ES2022",
      lib: ["dom", "dom.iterable", "esnext"],
      strict: true,
      noUncheckedIndexedAccess: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "react-jsx",
      skipLibCheck: true
    },
    include: ["src/**/*.ts", "src/**/*.tsx", "vite.config.ts"]
  };

  const appTsx = `import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_SLOTS_EN,
  DEFAULT_SLOTS_ZH,
  VIDEO_FPS,
  VIDEO_SCENES,
  VIDEO_TOTAL_FRAMES
} from "./video/config";
import { VideoComposition } from "./video/composition";

type AspectRatio = "16:9" | "9:16" | "1:1";
type ThemeMode = "dark" | "light";

const ASPECT_DIMENSIONS: Record<AspectRatio, { readonly width: number; readonly height: number }> = {
  "16:9": { width: 1920, height: 1080 },
  "9:16": { width: 1080, height: 1920 },
  "1:1": { width: 1080, height: 1080 }
};

const INITIAL_MOTION_PARAMS: Readonly<Record<string, number>> = ${JSON.stringify(resolvedMotionParams)};

declare global {
  interface Window {
    __UIFINO_SET_FRAME__?: (nextFrame: number) => void;
  }
}

export function App() {
  const search = new URLSearchParams(window.location.search);
  const isRenderMode = search.get("render") === "1";
  const initialAspectParam = search.get("aspect");
  const initialAspect: AspectRatio =
    initialAspectParam === "9:16" || initialAspectParam === "1:1" || initialAspectParam === "16:9"
      ? initialAspectParam
      : ${JSON.stringify(aspect)};
  const initialMode: ThemeMode =
    search.get("mode") === "light" || search.get("mode") === "dark"
      ? (search.get("mode") as ThemeMode)
      : ${JSON.stringify(mode)};
  const initialIsZh = search.get("locale") ? search.get("locale") === "zh" : ${JSON.stringify(locale === "zh")};
  const initialFrame = Number.parseInt(search.get("frame") || "0", 10);
  const mediaParam = search.get("media") || undefined;

  const [aspect, setAspect] = useState<AspectRatio>(initialAspect);
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [isZh, setIsZh] = useState<boolean>(initialIsZh);
  const [playing, setPlaying] = useState<boolean>(!isRenderMode);
  const [frame, setFrame] = useState<number>(
    Number.isFinite(initialFrame) ? Math.max(0, Math.min(VIDEO_TOTAL_FRAMES - 1, initialFrame)) : 0
  );
  const frameRef = useRef<number>(frame);
  frameRef.current = frame;

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageBox, setStageBox] = useState<{ readonly w: number; readonly h: number }>({
    w: 960,
    h: 540
  });

  useEffect(() => {
    window.__UIFINO_SET_FRAME__ = (next: number) => {
      const clamped = Math.max(0, Math.min(VIDEO_TOTAL_FRAMES - 1, Math.floor(next)));
      setPlaying(false);
      frameRef.current = clamped;
      setFrame(clamped);
    };
    return () => {
      delete window.__UIFINO_SET_FRAME__;
    };
  }, []);

  useEffect(() => {
    if (!playing || isRenderMode) return;
    let rafId = 0;
    let lastTs = performance.now();
    let acc = frameRef.current;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      acc = (acc + dt * VIDEO_FPS) % VIDEO_TOTAL_FRAMES;
      const floored = Math.floor(acc);
      if (floored !== frameRef.current) {
        frameRef.current = floored;
        setFrame(floored);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, isRenderMode]);

  useEffect(() => {
    if (isRenderMode) return;
    const node = stageRef.current;
    if (!node) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setStageBox({ w: rect.width, h: rect.height });
      }
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, [isRenderMode]);

  const dims = ASPECT_DIMENSIONS[aspect];
  const slots = isZh ? DEFAULT_SLOTS_ZH : DEFAULT_SLOTS_EN;

  if (isRenderMode) {
    return (
      <div
        data-vid-mode={mode}
        style={{ width: dims.width, height: dims.height, overflow: "hidden" }}
      >
        <VideoComposition
          frame={frame}
          fps={VIDEO_FPS}
          width={dims.width}
          height={dims.height}
          aspect={aspect}
          mode={mode}
          isZh={isZh}
          slots={slots}
          params={INITIAL_MOTION_PARAMS}
          userMediaUrl={mediaParam}
        />
      </div>
    );
  }

  const scale = Math.min(stageBox.w / dims.width, stageBox.h / dims.height);

  return (
    <div
      data-vid-mode={mode}
      style={{
        minHeight: "100vh",
        background: "#111113",
        color: "#ECECEE",
        display: "flex",
        flexDirection: "column",
        fontFamily: "system-ui, sans-serif"
      }}
    >
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "10px 20px",
          borderBottom: "1px solid #29292E",
          fontSize: 12
        }}
      >
        <strong>${video.name} · Cinema Engine v2.0 (MIT)</strong>
        <div style={{ display: "flex", gap: 8 }}>
          {(["16:9", "9:16", "1:1"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAspect(a)}
              style={{
                padding: "4px 10px",
                border: "1px solid #34343A",
                background: aspect === a ? "#CEFF00" : "#1D1D20",
                color: aspect === a ? "#111113" : "#ECECEE",
                cursor: "pointer"
              }}
            >
              {a}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            style={{
              padding: "4px 10px",
              border: "1px solid #34343A",
              background: "#1D1D20",
              color: "#ECECEE",
              cursor: "pointer"
            }}
          >
            {mode}
          </button>
          <button
            type="button"
            onClick={() => setIsZh((v) => !v)}
            style={{
              padding: "4px 10px",
              border: "1px solid #34343A",
              background: "#1D1D20",
              color: "#ECECEE",
              cursor: "pointer"
            }}
          >
            {isZh ? "中文" : "EN"}
          </button>
        </div>
      </header>

      <main
        ref={stageRef}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: Math.round(dims.width * scale),
            height: Math.round(dims.height * scale),
            position: "relative",
            overflow: "hidden",
            border: "1px solid #29292E"
          }}
        >
          <div
            style={{
              width: dims.width,
              height: dims.height,
              transform: \`scale(\${scale})\`,
              transformOrigin: "top left"
            }}
          >
            <VideoComposition
              frame={frame}
              fps={VIDEO_FPS}
              width={dims.width}
              height={dims.height}
              aspect={aspect}
              mode={mode}
              isZh={isZh}
              slots={slots}
              params={INITIAL_MOTION_PARAMS}
              userMediaUrl={mediaParam}
            />
          </div>
        </div>
      </main>

      <footer
        style={{
          borderTop: "1px solid #29292E",
          padding: "12px 20px",
          display: "grid",
          gap: 8
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            style={{
              padding: "4px 12px",
              border: "1px solid #34343A",
              background: "#CEFF00",
              color: "#111113",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <input
            type="range"
            min={0}
            max={VIDEO_TOTAL_FRAMES - 1}
            value={frame}
            onChange={(e) => {
              setPlaying(false);
              setFrame(Number(e.target.value));
            }}
            style={{ flex: 1 }}
          />
          <span style={{ fontFamily: "monospace", fontSize: 12 }}>
            F {frame}/{VIDEO_TOTAL_FRAMES - 1}
          </span>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {VIDEO_SCENES.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setFrame(sc.startFrame);
              }}
              style={{
                padding: "3px 8px",
                fontSize: 11,
                border: "1px solid #34343A",
                background: "#1D1D20",
                color: "#B8B8BF",
                cursor: "pointer"
              }}
            >
              {isZh ? sc.labelZh : sc.labelEn}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
`;

  const bgmFadeStart = Math.max(0, Math.round(video.totalFrames / Math.max(1, video.fps)) - 2);
  const readme = `# ${video.name} (${video.nameZh}) — Native MIT Cinema Engine v2.0

100% open-source MIT commercial-ready cinema product film built with UIFino Cinema Engine v2.0 (3D virtual camera, velocity-derived SVG motion blur, 3-layer film grade, zero proprietary video license restrictions).

- **Skin Applied**: ${skin.name} (\`${skin.id}\`)
- **Duration**: ${formatDurationSeconds(video.totalFrames, video.fps)} (${video.totalFrames} frames @ ${video.fps}fps)
- **Native Aspect Ratios**: \`16:9\` (1920×1080) · \`9:16\` (1080×1920) · \`1:1\` (1080×1080)
- **Director Protocols**: \`./STORYBOARD.md\` · \`./MOTION.md\` · \`./DESIGN.md\`

## 1. Local 60fps Live Preview

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## 2. Export 60fps H.264 MP4 Locally (Edge/Chrome + ffmpeg)

\`\`\`bash
# Standard 1080p 16:9 MP4
pnpm render

# With zero-copyright deterministic UI & transition SFX
pnpm render:sfx

# Vertical 9:16 social cut (Xiaohongshu / Reels / Shorts)
pnpm render:vertical

# 4K Ultra-HD export
pnpm render:4k
\`\`\`

## 3. Mix Your Own Background Music Track (ffmpeg)

\`\`\`bash
ffmpeg -i dist/${video.id}.mp4 -i your-bgm.mp3 \\
  -filter_complex "[1:a]volume=0.35,afade=t=out:st=${bgmFadeStart}:d=2[bgm]" \\
  -map 0:v -map "[bgm]" -c:v copy -c:a aac -b:a 192k -shortest \\
  dist/${video.id}-with-bgm.mp4
\`\`\`

## 4. AI Editing Guardrails

Always ask Claude Code, Cursor, or Codex to read \`./STORYBOARD.md\` and \`./MOTION.md\` before modifying beats, camera moves, or copy slots.
`;

  return {
    "package.json": `${JSON.stringify(pkg, null, 2)}\n`,
    "tsconfig.json": `${JSON.stringify(tsconfig, null, 2)}\n`,
    "vite.config.ts": `import tailwindcss from "@tailwindcss/vite";\nimport react from "@vitejs/plugin-react";\nimport { defineConfig } from "vite";\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()]\n});\n`,
    "index.html": `<!doctype html>\n<html lang="${locale === "zh" ? "zh-CN" : "en"}" data-vid-mode="${mode}">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>${video.name} — Cinema Engine v2.0</title>\n  </head>\n  <body style="margin:0;background:${mode === "light" ? skin.light.canvas : skin.dark.canvas}">\n    <div id="root"></div>\n    <script type="module" src="/src/main.tsx"></script>\n  </body>\n</html>\n`,
    "src/index.css": `@import "tailwindcss";\n@import "./styles/tokens.css";\n\n* {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  background: var(--vid-canvas);\n  color: var(--vid-ink);\n  font-family: var(--vid-font-body);\n  -webkit-font-smoothing: antialiased;\n}\n`,
    "src/main.tsx": `import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport { App } from "./App";\nimport "./index.css";\n\ncreateRoot(document.getElementById("root")!).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);\n`,
    "src/App.tsx": appTsx,
    "scripts/render-mp4.mjs": buildNativeRenderScript(video, mode),
    "scripts/synth-sfx.mjs": buildSynthSfxScript(video.sfxCues, video.fps, video.totalFrames),
    LICENSE: `MIT License\n\nCopyright (c) 2026 UIFino\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.\n`,
    "README.md": readme
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Generates a 100% open-source Apache-2.0 HyperFrames continuous HTML world project
 * with declarative `data-start`, `data-duration`, `data-motion-blur="on"`, pure deterministic
 * `src/timeline-driver.js`, zero proprietary runtime locks, and `STORYBOARD.md` + `MOTION.md`.
 */
function buildHyperframesProjectScaffold(
  video: VideoTemplateSpec,
  skin: ResolvedVideoSkin,
  mode: ThemeMode,
  aspect: VideoAspectRatio,
  locale: "zh" | "en",
  slotsZh: Readonly<Record<string, string>>,
  slotsEn: Readonly<Record<string, string>>,
  motionParams: Readonly<Record<string, number>>
): Record<string, string> {
  const geom = getVideoGeometry(aspect);
  const totalSec = Number((video.totalFrames / Math.max(1, video.fps)).toFixed(2));
  const isZh = locale === "zh";
  const activeSlots = isZh ? slotsZh : slotsEn;
  const firstSlotKey = video.textSlots[0]?.key ?? "brandName";
  const brandTitle = activeSlots[firstSlotKey] ?? (isZh ? video.nameZh : video.name);

  const pkg = {
    name: `${video.id}-hyperframes`,
    version: "2.0.0",
    private: true,
    license: "Apache-2.0",
    type: "module",
    scripts: {
      preview: "npx serve . -l 4174",
      render: `npx hyperframes render index.html --out dist/${video.id}.mp4 --fps ${video.fps} --width ${geom.width} --height ${geom.height} --duration ${totalSec}`,
      "render:vertical": `npx hyperframes render index.html --out dist/${video.id}-vertical.mp4 --fps ${video.fps} --width 1080 --height 1920 --duration ${totalSec}`
    },
    dependencies: {},
    devDependencies: {}
  };

  const beatsSpec = video.scenes.map((sc, idx) => ({
    index: idx + 1,
    id: sc.id,
    labelZh: sc.labelZh,
    labelEn: sc.labelEn,
    startSec: Number((sc.startFrame / Math.max(1, video.fps)).toFixed(3)),
    durationSec: Number((sc.durationInFrames / Math.max(1, video.fps)).toFixed(3)),
    startFrame: sc.startFrame,
    durationInFrames: sc.durationInFrames,
    cameraPath: sc.cameraPathEn || sc.motionNoteEn || sc.summaryEn,
    transition: sc.transitionEn || "Continuous overlap"
  }));

  const beatSections = beatsSpec
    .map((b) => {
      const sc = video.scenes[b.index - 1]!;
      const heading = isZh ? sc.labelZh : sc.labelEn;
      const body = isZh ? sc.summaryZh : sc.summaryEn;
      return `      <section
        class="hf-beat"
        data-beat-id="${escapeHtml(b.id)}"
        data-start="${b.startSec}"
        data-duration="${b.durationSec}"
        data-motion-blur="on"
      >
        <div class="hf-beat-inner">
          <div class="hf-kicker">${escapeHtml(brandTitle)} · 0${b.index}</div>
          <h2 class="hf-headline">${escapeHtml(heading)}</h2>
          <p class="hf-summary">${escapeHtml(body)}</p>
        </div>
      </section>`;
    })
    .join("\n");

  const indexHtml = `<!doctype html>
<html lang="${isZh ? "zh-CN" : "en"}" data-vid-mode="${mode}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(video.name)} — HyperFrames Apache-2.0 Composition</title>
    <link rel="stylesheet" href="./src/styles/tokens.css" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      html, body {
        margin: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: var(--vid-canvas);
        color: var(--vid-ink);
        font-family: var(--vid-font-body);
        -webkit-font-smoothing: antialiased;
      }
      #hf-world {
        position: relative;
        width: ${geom.width}px;
        height: ${geom.height}px;
        overflow: hidden;
        background: var(--vid-canvas);
      }
      .hf-ambient {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(62% 58% at 24% 20%, color-mix(in srgb, var(--vid-accent) 18%, transparent), transparent 72%),
          radial-gradient(54% 52% at 78% 76%, color-mix(in srgb, var(--vid-accent-text) 11%, transparent), transparent 74%);
      }
      #hf-camera-stage {
        position: absolute;
        inset: 0;
        transform-origin: center center;
        will-change: transform, filter;
      }
      .hf-beat {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 8%;
        opacity: 0;
      }
      .hf-beat-inner {
        max-width: 1120px;
        text-align: center;
      }
      .hf-kicker {
        display: inline-block;
        padding: 6px 14px;
        border: 1px solid var(--vid-border);
        border-radius: 999px;
        background: var(--vid-surface);
        color: var(--vid-accent-text);
        font-family: var(--vid-font-mono);
        font-size: 15px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .hf-headline {
        margin: 26px 0 18px;
        font-family: var(--vid-font-display);
        font-size: clamp(46px, 5.2vw, 88px);
        line-height: 1.04;
        letter-spacing: -0.03em;
        color: var(--vid-ink);
      }
      .hf-summary {
        margin: 0 auto;
        max-width: 780px;
        font-size: 24px;
        line-height: 1.48;
        color: var(--vid-muted);
      }
      .hf-vignette {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(88% 82% at 50% 48%, transparent 56%, rgba(0, 0, 0, ${mode === "dark" ? "0.52" : "0.14"}) 100%);
      }
    </style>
  </head>
  <body>
    <main
      id="hf-world"
      data-composition-id="${escapeHtml(video.id)}"
      data-fps="${video.fps}"
      data-start="0"
      data-duration="${totalSec}"
      data-width="${geom.width}"
      data-height="${geom.height}"
      data-motion-blur="on"
    >
      <svg aria-hidden="true" width="0" height="0" style="position:absolute">
        <defs>
          <filter id="hf-motion-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur id="hf-blur-node" in="SourceGraphic" stdDeviation="0 0" />
          </filter>
          <filter id="hf-film-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence id="hf-grain-node" type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="1" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>
      <div class="hf-ambient" aria-hidden="true"></div>
      <div id="hf-camera-stage">
${beatSections}
      </div>
      <svg aria-hidden="true" width="100%" height="100%" style="position:absolute;inset:0;pointer-events:none;opacity:${mode === "dark" ? "0.042" : "0.028"};mix-blend-mode:${mode === "dark" ? "overlay" : "multiply"}">
        <rect width="100%" height="100%" filter="url(#hf-film-grain)" />
      </svg>
      <div class="hf-vignette" aria-hidden="true"></div>
    </main>
    <script type="module" src="./src/timeline-driver.js"></script>
  </body>
</html>
`;

  const timelineDriverJs = `/**
 * UIFino HyperFrames Deterministic Cinema Timeline Driver (Apache-2.0)
 * Zero proprietary dependencies. Exposes \`window.__HYPERFRAMES_SEEK__(timeSec)\`
 * and \`window.__UIFINO_SET_FRAME__(frame)\` for deterministic 60fps capture.
 */

const FPS = ${video.fps};
const TOTAL_FRAMES = ${video.totalFrames};
const MOTION_PARAMS = ${JSON.stringify(motionParams, null, 2)};
const BEATS = ${JSON.stringify(beatsSpec, null, 2)};

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function expoOut(t) {
  const c = clamp(t, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  return (1 - Math.pow(2, -10 * c)) / (1 - Math.pow(2, -10));
}

function power2InOut(t) {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

export function renderAtTime(timeSec) {
  const clampedTime = clamp(timeSec, 0, TOTAL_FRAMES / FPS);
  const frame = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(clampedTime * FPS)));
  const stage = typeof document !== "undefined" ? document.getElementById("hf-camera-stage") : null;
  const blurNode = typeof document !== "undefined" ? document.getElementById("hf-blur-node") : null;
  const grainNode = typeof document !== "undefined" ? document.getElementById("hf-grain-node") : null;
  if (!stage) return;

  if (grainNode) {
    grainNode.setAttribute("seed", String(1 + (Math.floor(frame / 2) % 24)));
  }

  const maxBlur = Number(MOTION_PARAMS.blurStrength ?? 18);
  let activeBlurX = 0;

  const beatNodes = Array.from(document.querySelectorAll(".hf-beat"));
  beatNodes.forEach((node) => {
    const start = Number(node.getAttribute("data-start") || "0");
    const duration = Number(node.getAttribute("data-duration") || "2");
    const end = start + duration;
    const localSec = clampedTime - start;
    const inBeat = clampedTime >= start - 0.15 && clampedTime <= end + 0.15;

    if (!inBeat) {
      node.style.opacity = "0";
      node.style.transform = "translate3d(0, 40px, 0) scale(0.96)";
      return;
    }

    const enterT = expoOut(clamp(localSec / 0.55, 0, 1));
    const exitT = localSec > duration - 0.35 ? power2InOut(clamp((localSec - (duration - 0.35)) / 0.35, 0, 1)) : 0;

    if (exitT > 0.05 && exitT < 0.95) {
      activeBlurX = Math.max(activeBlurX, Math.sin(exitT * Math.PI) * maxBlur);
    }

    const tx = -exitT * 260;
    const ty = (1 - enterT) * 34;
    const scale = 0.96 + enterT * 0.04 + exitT * 0.06;
    const opacity = clamp(enterT, 0, 1) * clamp(1 - exitT, 0, 1);

    node.style.opacity = opacity.toFixed(3);
    node.style.transform = \`translate3d(\${tx.toFixed(2)}px, \${ty.toFixed(2)}px, 0) scale(\${scale.toFixed(4)})\`;
  });

  if (blurNode) {
    if (activeBlurX >= 0.2) {
      blurNode.setAttribute("stdDeviation", \`\${activeBlurX.toFixed(2)} 0\`);
      stage.style.filter = "url(#hf-motion-blur)";
    } else {
      blurNode.setAttribute("stdDeviation", "0 0");
      stage.style.filter = "none";
    }
  }
}

if (typeof window !== "undefined") {
  window.__HYPERFRAMES_SEEK__ = (tSec) => renderAtTime(Number(tSec) || 0);
  window.__UIFINO_SET_FRAME__ = (f) => renderAtTime((Number(f) || 0) / FPS);
  renderAtTime(0);
}
`;

  const readme = `# ${video.name} (${video.nameZh}) — HyperFrames HTML World (Apache-2.0)

100% open-source Apache-2.0 commercial-ready HTML continuous-world composition built with declarative \`data-start\`, \`data-duration\`, \`data-motion-blur="on"\`, and zero proprietary license restrictions.

- **Skin Applied**: ${skin.name} (\`${skin.id}\`)
- **Duration**: ${formatDurationSeconds(video.totalFrames, video.fps)} (${video.totalFrames} frames @ ${video.fps}fps)
- **Director Protocols**: \`./STORYBOARD.md\` · \`./MOTION.md\` · \`./DESIGN.md\`

## Quick Preview & Render

\`\`\`bash
# Preview locally in any browser
npx serve . -l 4174

# Render deterministic MP4 via open-source HyperFrames CLI
npm run render
\`\`\`
`;

  return {
    "package.json": `${JSON.stringify(pkg, null, 2)}\n`,
    "index.html": indexHtml,
    "compositions/beats.json": `${JSON.stringify({ id: video.id, fps: video.fps, totalFrames: video.totalFrames, aspect, mode, slots: activeSlots, motionParams, beats: beatsSpec }, null, 2)}\n`,
    "src/timeline-driver.js": timelineDriverJs,
    LICENSE: `Apache License, Version 2.0\n\nCopyright (c) 2026 UIFino\n\nLicensed under the Apache License, Version 2.0 (the "License"); you may use this project freely for personal and commercial products without proprietary runtime fees.\n`,
    "README.md": readme
  };
}

function buildRemotionProjectScaffold(
  video: VideoTemplateSpec,
  skin: ResolvedVideoSkin,
  mode: ThemeMode,
  locale: "zh" | "en",
  resolvedMotionParams: Readonly<Record<string, number>>
): Record<string, string> {
  const wide = getVideoGeometry("16:9");
  const vertical = getVideoGeometry("9:16");
  const square = getVideoGeometry("1:1");

  const depMap: Record<string, string> = {
    "@remotion/cli": "^4.0.280",
    react: "^19.1.0",
    "react-dom": "^19.1.0",
    remotion: "^4.0.280"
  };
  for (const dep of video.dependencies) {
    if (!(dep in depMap)) {
      depMap[dep] = dep === "lucide-react" ? "^0.511.0" : "latest";
    }
  }

  const pkg = {
    name: `${video.id}-remotion`,
    version: "2.0.0",
    private: true,
    type: "module",
    scripts: {
      dev: "remotion studio src/index.ts",
      build: `remotion render src/index.ts ${video.id}-wide out/${video.id}.mp4`,
      "build:vertical": `remotion render src/index.ts ${video.id}-vertical out/${video.id}-vertical.mp4`,
      "build:square": `remotion render src/index.ts ${video.id}-square out/${video.id}-square.mp4`,
      typecheck: "tsc --noEmit"
    },
    dependencies: depMap,
    devDependencies: {
      "@types/node": "^22.15.0",
      "@types/react": "^19.1.4",
      "@types/react-dom": "^19.1.4",
      typescript: "^5.8.3"
    }
  };

  const tsconfig = {
    compilerOptions: {
      target: "ES2022",
      lib: ["dom", "dom.iterable", "esnext"],
      strict: true,
      noUncheckedIndexedAccess: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "react-jsx",
      skipLibCheck: true
    },
    include: ["src/**/*.ts", "src/**/*.tsx", "remotion.config.ts"]
  };

  const bridgeTsx = `import { useCurrentFrame, useVideoConfig } from "remotion";
import { VideoComposition } from "./video/composition";
import "./index.css";

export type RemotionBridgeProps = {
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
  readonly params?: Readonly<Record<string, number>>;
  readonly userMediaUrl?: string;
};

export function RemotionVideoBridge({
  aspect,
  mode,
  isZh,
  slots,
  params,
  userMediaUrl
}: RemotionBridgeProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  return (
    <div data-vid-mode={mode} style={{ width, height, overflow: "hidden" }}>
      <VideoComposition
        frame={frame}
        fps={fps}
        width={width}
        height={height}
        aspect={aspect}
        mode={mode}
        isZh={isZh}
        slots={slots}
        params={params}
        userMediaUrl={userMediaUrl}
      />
    </div>
  );
}
`;

  const rootTsx = `import { Composition } from "remotion";
import {
  DEFAULT_SLOTS_EN,
  DEFAULT_SLOTS_ZH,
  VIDEO_FPS,
  VIDEO_TOTAL_FRAMES
} from "./video/config";
import { RemotionVideoBridge, type RemotionBridgeProps } from "./remotion-bridge";

const defaultSlots = ${locale === "zh" ? "DEFAULT_SLOTS_ZH" : "DEFAULT_SLOTS_EN"};
const defaultMotionParams: Readonly<Record<string, number>> = ${JSON.stringify(resolvedMotionParams)};

export function RemotionRoot() {
  const baseProps: Omit<RemotionBridgeProps, "aspect"> = {
    mode: ${JSON.stringify(mode)},
    isZh: ${JSON.stringify(locale === "zh")},
    slots: defaultSlots,
    params: defaultMotionParams
  };

  return (
    <>
      <Composition
        id="${video.id}-wide"
        component={RemotionVideoBridge}
        durationInFrames={VIDEO_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={${wide.width}}
        height={${wide.height}}
        defaultProps={{ ...baseProps, aspect: "16:9" as const }}
      />
      <Composition
        id="${video.id}-vertical"
        component={RemotionVideoBridge}
        durationInFrames={VIDEO_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={${vertical.width}}
        height={${vertical.height}}
        defaultProps={{ ...baseProps, aspect: "9:16" as const }}
      />
      <Composition
        id="${video.id}-square"
        component={RemotionVideoBridge}
        durationInFrames={VIDEO_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={${square.width}}
        height={${square.height}}
        defaultProps={{ ...baseProps, aspect: "1:1" as const }}
      />
    </>
  );
}
`;

  const readme = `# ${video.name} (${video.nameZh}) — Remotion Compatible Project

Generated losslessly from UIFino Cinema Engine v2.0 with 3 ready-to-render compositions (\`16:9\`, \`9:16\`, \`1:1\`) plus \`STORYBOARD.md\` and \`MOTION.md\`.

- **Skin Applied**: ${skin.name} (\`${skin.id}\`)
- **Compositions**: \`${video.id}-wide\` · \`${video.id}-vertical\` · \`${video.id}-square\`

## Quick Start

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## Render MP4 via Remotion CLI

\`\`\`bash
pnpm build
pnpm build:vertical
pnpm build:square
\`\`\`

> **Commercial License Notice**: Remotion is free for individuals and organizations with <= 3 people; companies with 4+ people require a Remotion commercial license. For 100% open-source commercial-free rendering with zero seat limits, switch UIFino's export format to **Native MIT** or **HyperFrames (Apache-2.0)** and download again.
`;

  return {
    "package.json": `${JSON.stringify(pkg, null, 2)}\n`,
    "tsconfig.json": `${JSON.stringify(tsconfig, null, 2)}\n`,
    "remotion.config.ts": `import { Config } from "@remotion/cli/config";\n\nConfig.setVideoImageFormat("jpeg");\nConfig.setOverwriteOutput(true);\n`,
    "src/index.css": `@import "./styles/tokens.css";\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  background: var(--vid-canvas);\n  color: var(--vid-ink);\n  font-family: var(--vid-font-body);\n  -webkit-font-smoothing: antialiased;\n}\n`,
    "src/index.ts": `import { registerRoot } from "remotion";\nimport { RemotionRoot } from "./Root";\n\nregisterRoot(RemotionRoot);\n`,
    "src/remotion-bridge.tsx": bridgeTsx,
    "src/Root.tsx": rootTsx,
    "README.md": readme
  };
}

/**
 * Produces a complete, runnable, skin-injected, slot-injected, and param-calibrated multi-file
 * project in any of UIFino's 3 open-source formats:
 * - `native`: 100% MIT React + Vite + Cinema Engine + ffmpeg MP4 renderer
 * - `hyperframes`: 100% Apache-2.0 HTML continuous world (`data-start` / `data-duration` / `data-motion-blur`)
 * - `remotion`: Remotion Studio + CLI 3-aspect project
 * Every mode automatically bundles `STORYBOARD.md`, `MOTION.md`, `DESIGN.md`, and WCAG-AA `tokens.css`.
 */
export function buildVideoProjectFiles(
  options: BuildVideoProjectOptions
): Readonly<Record<string, string>> {
  const {
    video,
    skin,
    mode = video.defaultMode,
    format = "native",
    aspect = video.defaultAspect,
    slotOverrides,
    motionParams,
    locale = "zh"
  } = options;

  const resolvedSlotsZh = resolveVideoSlotValues(video, true, slotOverrides);
  const resolvedSlotsEn = resolveVideoSlotValues(video, false, slotOverrides);
  const resolvedMotionParams = resolveVideoMotionParams(video, motionParams);

  const storyboardMd = compileStoryboardMd({
    video,
    skin,
    mode,
    format,
    aspect,
    slotValuesZh: resolvedSlotsZh,
    slotValuesEn: resolvedSlotsEn,
    motionParams: resolvedMotionParams
  });
  const motionMd = compileMotionMd({
    video,
    skin,
    mode,
    format,
    motionParams: resolvedMotionParams
  });

  if (format === "hyperframes") {
    const hfScaffold = buildHyperframesProjectScaffold(
      video,
      skin,
      mode,
      aspect,
      locale,
      resolvedSlotsZh,
      resolvedSlotsEn,
      resolvedMotionParams
    );
    const files: Record<string, string> = {
      ...hfScaffold,
      "src/styles/tokens.css": compileVideoTokensCss(video, skin),
      "STORYBOARD.md": storyboardMd,
      "MOTION.md": motionMd
    };
    const rawDesign = video.filesSource["DESIGN.md"];
    if (rawDesign) {
      files["DESIGN.md"] = `${buildDesignMdBanner(video, skin, format, mode)}\n\n${rawDesign.trim()}\n`;
    }
    return files;
  }

  const scaffold =
    format === "remotion"
      ? buildRemotionProjectScaffold(video, skin, mode, locale, resolvedMotionParams)
      : buildNativeProjectScaffold(video, skin, mode, aspect, locale, resolvedMotionParams);

  const files: Record<string, string> = {
    ...scaffold,
    ...video.filesSource,
    "STORYBOARD.md": storyboardMd,
    "MOTION.md": motionMd
  };

  // Inject skin CSS tokens (with guaranteed WCAG AA >= 4.5:1 foreground contrast)
  files["src/styles/tokens.css"] = compileVideoTokensCss(video, skin);

  // Inject slot overrides and motion feel parameters cleanly into src/video/config.ts
  if (files["src/video/config.ts"]) {
    let cfg = files["src/video/config.ts"];
    if (slotOverrides && Object.keys(slotOverrides).length > 0) {
      cfg = injectSlotsIntoVideoConfig(cfg, video, slotOverrides);
    }
    if (motionParams && Object.keys(motionParams).length > 0) {
      cfg = injectMotionParamsIntoVideoConfig(cfg, video, motionParams);
    }
    files["src/video/config.ts"] = cfg;
  }

  // Prepend active skin & format banner into DESIGN.md
  if (files["DESIGN.md"]) {
    const banner = buildDesignMdBanner(video, skin, format, mode);
    files["DESIGN.md"] = `${banner}\n\n${files["DESIGN.md"].trim()}\n`;
  }

  return files;
}

export function getDefaultVideoSourceFilePath(files: Readonly<Record<string, string>>): string {
  const keys = Object.keys(files).sort((a, b) => a.localeCompare(b));
  if (keys.includes("src/video/composition.tsx")) return "src/video/composition.tsx";
  if (keys.includes("src/timeline-driver.js")) return "src/timeline-driver.js";
  if (keys.includes("index.html")) return "index.html";
  if (keys.includes("src/Root.tsx")) return "src/Root.tsx";
  const tsxMatch = keys.find((k) => k.endsWith(".tsx"));
  if (tsxMatch) return tsxMatch;
  if (keys.includes("STORYBOARD.md")) return "STORYBOARD.md";
  if (keys.includes("DESIGN.md")) return "DESIGN.md";
  return keys[0] ?? "";
}

interface TreeNode {
  readonly children: Map<string, TreeNode>;
  isFile: boolean;
}

function createTreeNode(): TreeNode {
  return { children: new Map(), isFile: false };
}

function renderTreeBranch(node: TreeNode, prefix: string): string[] {
  const entries = Array.from(node.children.entries()).sort(([nameA, nodeA], [nameB, nodeB]) => {
    const dirA = nodeA.children.size > 0;
    const dirB = nodeB.children.size > 0;
    if (dirA !== dirB) return dirA ? -1 : 1;
    return nameA.localeCompare(nameB);
  });

  const lines: string[] = [];
  entries.forEach(([name, child], idx) => {
    const isLast = idx === entries.length - 1;
    const connector = isLast ? "└── " : "├── ";
    const isDir = child.children.size > 0;
    lines.push(`${prefix}${connector}${name}${isDir ? "/" : ""}`);
    if (isDir) {
      const nextPrefix = `${prefix}${isLast ? "    " : "│   "}`;
      lines.push(...renderTreeBranch(child, nextPrefix));
    }
  });
  return lines;
}

export function formatVideoDirectoryTree(
  videoId: string,
  files: Readonly<Record<string, string>>
): string {
  const root = createTreeNode();
  for (const rawPath of Object.keys(files)) {
    const parts = rawPath.replace(/\\/g, "/").split("/").filter(Boolean);
    let cursor = root;
    parts.forEach((part, idx) => {
      let next = cursor.children.get(part);
      if (!next) {
        next = createTreeNode();
        cursor.children.set(part, next);
      }
      if (idx === parts.length - 1) {
        next.isFile = true;
      }
      cursor = next;
    });
  }
  return [`${videoId}/`, ...renderTreeBranch(root, "")].join("\n");
}
