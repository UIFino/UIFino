import { describe, expect, it } from "vitest";
import { computeWcagContrast } from "@/core/studios/colors";
import type { BrandSkinContract } from "@/core/tokens";
import type { VideoTemplateSpec } from "@/registry/videos/_taxonomy";
import {
  buildVideoCssVarsRecord,
  buildVideoProjectFiles,
  compileVideoAiDirectorPrompt,
  compileVideoTokensCss,
  enforceVideoPaletteContrast,
  parseSlotOverridesParam,
  resolveVideoSkin,
  resolveVideoSlotValues,
  serializeSlotOverridesParam
} from "../index";
import { buildVideoZipArchive } from "../zip";

const MOCK_SKINS: readonly BrandSkinContract[] = [
  {
    id: "linear",
    name: "Linear",
    fonts: {
      display: "Inter",
      body: "Inter",
      mono: "JetBrains Mono",
      tracking: "-0.025em",
      serif: false
    },
    dark: {
      canvas: "#08090A",
      surface: "#111215",
      elevated: "#191B20",
      border: "#25272E",
      ink: "#F4F5F8",
      muted: "#959BA8",
      accent: "#5E6AD2",
      accentFg: "#FFFFFF"
    },
    light: {
      canvas: "#FAF9F7",
      surface: "#FFFFFF",
      elevated: "#F2F1EE",
      border: "#E2E0DA",
      ink: "#141413",
      muted: "#5C5B55",
      accent: "#5E6AD2",
      accentFg: "#FFFFFF"
    }
  },
  {
    id: "broken-contrast-skin",
    name: "Broken Contrast Skin",
    fonts: {
      display: "Inter",
      body: "Inter",
      mono: "JetBrains Mono",
      tracking: "-0.02em",
      serif: false
    },
    dark: {
      canvas: "#0A0B0E",
      surface: "#121318",
      elevated: "#1B1C22",
      border: "#262830",
      ink: "#22242A", // Intentionally unreadable dark-on-dark
      muted: "#2B2D35", // Intentionally low contrast
      accent: "#CEFF00",
      accentFg: "#F5FFCC" // Intentionally unreadable light-on-lime
    },
    light: {
      canvas: "#FFFFFF",
      surface: "#F8F8F8",
      elevated: "#EFEFEF",
      border: "#DFDFDF",
      ink: "#D0D0D0", // Intentionally unreadable light-on-white
      muted: "#CFCFCF",
      accent: "#CEFF00",
      accentFg: "#FFFFFF" // Intentionally unreadable white-on-lime
    }
  }
];

const MOCK_VIDEO: VideoTemplateSpec = {
  id: "test-launch-film",
  category: "launch",
  name: "Test Launch Film",
  nameZh: "测试新品发布片",
  taglineEn: "Clean engineering launch video",
  taglineZh: "克制工程发布短片",
  descEn: "Five-scene product launch showcase.",
  descZh: "五分镜产品发布短片。",
  fps: 60,
  totalFrames: 600,
  posterFrame: 240,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: ["linear", "broken-contrast-skin"],
  references: ["linear.app", "vercel.com"],
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#111215",
  border: "#25272E",
  covers: {
    dark: "/videos/test-launch-film/cover-dark.jpg",
    light: "/videos/test-launch-film/cover-light.jpg",
    enDark: "/videos/test-launch-film/cover-en-dark.jpg",
    enLight: "/videos/test-launch-film/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "hook",
      startFrame: 0,
      durationInFrames: 180,
      previewFrame: 90,
      labelZh: "痛点开场",
      labelEn: "Opening Hook",
      summaryZh: "提问切入",
      summaryEn: "Opening tension question"
    },
    {
      id: "product",
      startFrame: 180,
      durationInFrames: 240,
      previewFrame: 240,
      labelZh: "产品特写",
      labelEn: "Product Focus",
      summaryZh: "看板推镜",
      summaryEn: "Cycle board zoom"
    },
    {
      id: "outro",
      startFrame: 420,
      durationInFrames: 180,
      previewFrame: 500,
      labelZh: "品牌落版",
      labelEn: "End Card",
      summaryZh: "网址收尾",
      summaryEn: "Clean URL outro"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "产品名称",
      labelEn: "Brand",
      defaultZh: "隼翼 2.0",
      defaultEn: "Kestrel 2.0",
      maxLength: 28
    },
    {
      key: "siteUrl",
      labelZh: "官网网址",
      labelEn: "Website",
      defaultZh: "kestrel.build",
      defaultEn: "kestrel.build",
      maxLength: 40
    }
  ],
  sfxCues: [{ frame: 0, kind: "whoosh" }],
  goodForZh: ["产品大版本发布"],
  goodForEn: ["Major product launches"],
  notForZh: ["长篇教学录屏"],
  notForEn: ["Long tutorials"],
  guardrailsZh: ["纯确定性帧数学"],
  guardrailsEn: ["Deterministic frame math only"],
  springPresetSummaryZh: "阻尼 18 / 刚度 180",
  springPresetSummaryEn: "damping 18 / stiffness 180",
  dependencies: ["lucide-react"],
  filesSource: {
    "DESIGN.md": "# Test Video DESIGN.md\nUses --vid-* semantic variables.\n",
    "src/styles/tokens.css": ":root { --vid-canvas: #08090A; }\n",
    "src/video/config.ts": `export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 600;
// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  "brandName": "隼翼 2.0",
  "siteUrl": "kestrel.build"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  "brandName": "Kestrel 2.0",
  "siteUrl": "kestrel.build"
};
// UIFINO_SLOTS_END
`,
    "src/video/composition.tsx": "export function VideoComposition() { return null; }\n"
  },
  CompositionComponent: () => null
};

describe("video-delivery skin resolution & WCAG AA contrast enforcement", () => {
  it("automatically corrects low-contrast palettes to satisfy >= 4.5:1 AA", () => {
    const broken = MOCK_SKINS[1]!;
    const darkFixed = enforceVideoPaletteContrast(broken.dark);
    const lightFixed = enforceVideoPaletteContrast(broken.light);

    expect(darkFixed.audit.adjusted).toBe(true);
    expect(darkFixed.audit.inkOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(darkFixed.audit.inkOnSurface).toBeGreaterThanOrEqual(4.5);
    expect(darkFixed.audit.mutedOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(darkFixed.audit.accentFgOnAccent).toBeGreaterThanOrEqual(4.5);

    expect(lightFixed.audit.adjusted).toBe(true);
    expect(lightFixed.audit.inkOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(lightFixed.audit.inkOnSurface).toBeGreaterThanOrEqual(4.5);
    expect(lightFixed.audit.mutedOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(lightFixed.audit.accentFgOnAccent).toBeGreaterThanOrEqual(4.5);
  });

  it("compiles unified --vid-* CSS variables including AA-safe --vid-accent-text for dark and light modes", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const css = compileVideoTokensCss(MOCK_VIDEO, skin);
    expect(css).toContain("--vid-canvas:");
    expect(css).toContain("--vid-ink:");
    expect(css).toContain("--vid-accent-fg:");
    expect(css).toContain("--vid-accent-text:");
    expect(css).toContain('[data-vid-mode="dark"]');
    expect(css).toContain('[data-vid-mode="light"]');

    // Regression: Stripe dark navy (#0D1738 / #122054) + blurple (#533AFD) has raw contrast ~2.49:1,
    // so --vid-accent-text must automatically lighten to satisfy >= 4.5:1 WCAG AA on both surfaces.
    const stripeSkin: BrandSkinContract = {
      id: "stripe",
      name: "Stripe",
      fonts: MOCK_SKINS[0]!.fonts,
      dark: {
        canvas: "#0D1738",
        surface: "#122054",
        elevated: "#1A2C44",
        border: "#2C2484",
        ink: "#FFFFFF",
        muted: "#B9B9F9",
        accent: "#533AFD",
        accentFg: "#FFFFFF"
      },
      light: {
        canvas: "#FFFFFF",
        surface: "#F8FAFD",
        elevated: "#F2F7FE",
        border: "#E5EDF5",
        ink: "#061B31",
        muted: "#50617A",
        accent: "#533AFD",
        accentFg: "#FFFFFF"
      }
    };
    const resolvedStripe = resolveVideoSkin(MOCK_VIDEO, [stripeSkin], "stripe");
    expect(computeWcagContrast("#533AFD", "#0D1738").ratio).toBeLessThan(4.5);
    expect(resolvedStripe.darkAudit.accentTextOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(resolvedStripe.darkAudit.accentTextOnSurface).toBeGreaterThanOrEqual(4.5);
    expect(resolvedStripe.lightAudit.accentTextOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(resolvedStripe.lightAudit.accentTextOnSurface).toBeGreaterThanOrEqual(4.5);

    const darkVars = buildVideoCssVarsRecord(resolvedStripe.dark, "dark", resolvedStripe);
    const accentTextHex = darkVars["--vid-accent-text"]!;
    expect(accentTextHex).toBeTruthy();
    expect(computeWcagContrast(accentTextHex, "#0D1738").ratio).toBeGreaterThanOrEqual(4.5);
    expect(computeWcagContrast(accentTextHex, "#122054").ratio).toBeGreaterThanOrEqual(4.5);
  });
});

describe("video-delivery dual-mode files, slot injection, AI prompt & ZIP", () => {
  it("resolves, serializes, and parses allow-listed slot overrides cleanly", () => {
    const overrides = { brandName: "Orbit 3.0", unknownKey: "ignored" };
    const encoded = serializeSlotOverridesParam(MOCK_VIDEO, overrides);
    const parsed = parseSlotOverridesParam(MOCK_VIDEO, encoded);
    expect(parsed).toEqual({ brandName: "Orbit 3.0" });

    const resolved = resolveVideoSlotValues(MOCK_VIDEO, false, parsed);
    expect(resolved.brandName).toBe("Orbit 3.0");
    expect(resolved.siteUrl).toBe("kestrel.build");
  });

  it("builds complete Native MIT project with Windows-safe render-mp4, RAF frameRef, dynamic BGM fade & slot injection", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      mode: "dark",
      format: "native",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Nova Engine" }
    });

    expect(files["package.json"]).toContain('"license": "MIT"');
    expect(files["scripts/render-mp4.mjs"]).toContain("ffmpeg");
    expect(files["scripts/render-mp4.mjs"]).toContain("vite.js");
    expect(files["scripts/render-mp4.mjs"]).not.toContain("npx.cmd");
    expect(files["scripts/synth-sfx.mjs"]).toContain("encodeWavMono16");
    expect(files["src/App.tsx"]).toContain("__UIFINO_SET_FRAME__");
    expect(files["src/App.tsx"]).toContain("frameRef");
    expect(files["src/App.tsx"]).not.toContain("[playing, isRenderMode, frame]");
    expect(files["src/App.tsx"]).toContain('"9:16"');
    expect(files["src/video/config.ts"]).toContain('"brandName": "Nova Engine"');
    expect(files["src/styles/tokens.css"]).toContain("--vid-canvas:");
    // 600 frames @ 60fps = 10s -> dynamic BGM fadeout starts at st=8
    expect(files["README.md"]).toContain("afade=t=out:st=8:d=2");
  });

  it("builds complete Remotion-compatible project with clean CSS, Root.tsx, bridge & config", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      mode: "light",
      format: "remotion",
      locale: "en",
      slotOverrides: { siteUrl: "nova.dev" }
    });

    expect(files["package.json"]).toContain('"remotion"');
    expect(files["remotion.config.ts"]).toContain("@remotion/cli/config");
    expect(files["src/index.css"]).not.toContain('@import "tailwindcss"');
    expect(files["src/index.css"]).toContain("box-sizing: border-box");
    expect(files["src/Root.tsx"]).toContain("test-launch-film-wide");
    expect(files["src/Root.tsx"]).toContain("test-launch-film-vertical");
    expect(files["src/Root.tsx"]).toContain("test-launch-film-square");
    expect(files["src/Root.tsx"]).toContain("DEFAULT_SLOTS_EN");
    expect(files["src/remotion-bridge.tsx"]).toContain("useCurrentFrame");
    expect(files["src/video/config.ts"]).toContain('"siteUrl": "nova.dev"');
  });

  it("generates 6-in-1 AI director prompt with aspect & locale query params and valid PKZIP archive", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      format: "native",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Velo" }
    });
    const prompt = compileVideoAiDirectorPrompt({
      video: MOCK_VIDEO,
      skin,
      mode: "dark",
      format: "native",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Velo" },
      files
    });

    expect(prompt).toContain("Velo");
    expect(prompt).toContain("Deterministic Frame Math Only");
    expect(prompt).toContain("/r/vid-test-launch-film.json");
    expect(prompt).toContain("aspect=9%3A16");
    expect(prompt).toContain("locale=en");
    expect(prompt).toContain("--vid-canvas");

    const zip = buildVideoZipArchive("test-launch-film", files);
    expect(zip.byteLength).toBeGreaterThan(500);
    // PKZIP local header signature 0x50 0x4B 0x03 0x04
    expect(zip[0]).toBe(0x50);
    expect(zip[1]).toBe(0x4b);
    expect(zip[2]).toBe(0x03);
    expect(zip[3]).toBe(0x04);
  });
});
