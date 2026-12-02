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
  parseMotionParamsParam,
  parseSlotOverridesParam,
  resolveVideoMotionParams,
  resolveVideoSkin,
  resolveVideoSlotValues,
  serializeMotionParamsParam,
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
      ink: "#22242A",
      muted: "#2B2D35",
      accent: "#CEFF00",
      accentFg: "#F5FFCC"
    },
    light: {
      canvas: "#FFFFFF",
      surface: "#F8F8F8",
      elevated: "#EFEFEF",
      border: "#DFDFDF",
      ink: "#D0D0D0",
      muted: "#CFCFCF",
      accent: "#CEFF00",
      accentFg: "#FFFFFF"
    }
  }
];

const MOCK_VIDEO: VideoTemplateSpec = {
  id: "test-cinema-film",
  assetKind: "film",
  category: "film",
  name: "Test Cinema Film",
  nameZh: "测试电影发布片",
  taglineEn: "Continuous 3D camera launch film",
  taglineZh: "连续镜头发布大片",
  descEn: "Continuous single-world launch film.",
  descZh: "一镜到底产品发布大片。",
  fps: 60,
  totalFrames: 600,
  posterFrame: 240,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: ["linear", "broken-contrast-skin"],
  references: ["linear.app", "apple.com"],
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#111215",
  border: "#25272E",
  supportsUserMedia: true,
  defaultMediaUrl: "/catalog/linear/pages/home-desktop.jpg",
  motionParams: [
    {
      key: "tiltDeg",
      labelZh: "倾角",
      labelEn: "Tilt Angle",
      min: 0,
      max: 24,
      step: 1,
      defaultValue: 13,
      unit: "°"
    },
    {
      key: "blurStrength",
      labelZh: "动态模糊",
      labelEn: "Motion Blur",
      min: 0,
      max: 36,
      step: 2,
      defaultValue: 26,
      unit: "px"
    }
  ],
  motionPeakFrames: [
    { id: "01-blur", frame: 90, labelZh: "柔焦峰值", labelEn: "Focus Blur" },
    { id: "02-3d-zoom", frame: 240, labelZh: "推镜中段", labelEn: "3D Push" },
    { id: "03-whip-pan", frame: 410, labelZh: "急摇峰值", labelEn: "Whip Pan" }
  ],
  covers: {
    dark: "/videos/test-cinema-film/cover-dark.jpg",
    light: "/videos/test-cinema-film/cover-light.jpg",
    enDark: "/videos/test-cinema-film/cover-en-dark.jpg",
    enLight: "/videos/test-cinema-film/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "opening",
      startFrame: 0,
      durationInFrames: 180,
      previewFrame: 90,
      labelZh: "光学开场",
      labelEn: "Optical Opening",
      summaryZh: "光学失焦收束",
      summaryEn: "Optical blur-to-focus pull"
    },
    {
      id: "product",
      startFrame: 180,
      durationInFrames: 240,
      previewFrame: 240,
      labelZh: "推镜特写",
      labelEn: "Camera Push-In",
      summaryZh: "2.5D 产品推进",
      summaryEn: "2.5D real product dolly push"
    },
    {
      id: "outro",
      startFrame: 420,
      durationInFrames: 180,
      previewFrame: 500,
      labelZh: "扫光落版",
      labelEn: "Specular Outro",
      summaryZh: "品牌网址收尾",
      summaryEn: "Clean specular outro"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "产品名称",
      labelEn: "Brand",
      defaultZh: "光圈 2.0",
      defaultEn: "Aperture 2.0",
      maxLength: 28
    },
    {
      key: "siteUrl",
      labelZh: "官网网址",
      labelEn: "Website",
      defaultZh: "aperture.studio",
      defaultEn: "aperture.studio",
      maxLength: 40
    }
  ],
  sfxCues: [{ frame: 0, kind: "whoosh" }],
  goodForZh: ["旗舰产品发布"],
  goodForEn: ["Flagship launches"],
  notForZh: ["长篇教学录屏"],
  notForEn: ["Long tutorials"],
  guardrailsZh: ["纯确定性电影引擎数学"],
  guardrailsEn: ["Deterministic Cinema Engine v2.0 math only"],
  springPresetSummaryZh: "Cinema Engine v2.0",
  springPresetSummaryEn: "Cinema Engine v2.0",
  dependencies: ["lucide-react"],
  filesSource: {
    "DESIGN.md": "# Test Cinema DESIGN.md\nUses --vid-* semantic variables.\n",
    "src/styles/tokens.css": ":root { --vid-canvas: #08090A; }\n",
    "src/video/config.ts": `export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 600;
// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  "brandName": "光圈 2.0",
  "siteUrl": "aperture.studio"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  "brandName": "Aperture 2.0",
  "siteUrl": "aperture.studio"
};
// UIFINO_SLOTS_END

// UIFINO_PARAMS_START
export const DEFAULT_MOTION_PARAMS: Readonly<Record<string, number>> = {
  "tiltDeg": 13,
  "blurStrength": 26
};
// UIFINO_PARAMS_END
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
    expect(darkFixed.audit.accentFgOnAccent).toBeGreaterThanOrEqual(4.5);
    expect(lightFixed.audit.adjusted).toBe(true);
    expect(lightFixed.audit.inkOnCanvas).toBeGreaterThanOrEqual(4.5);
    expect(lightFixed.audit.accentFgOnAccent).toBeGreaterThanOrEqual(4.5);
  });

  it("compiles unified --vid-* CSS variables including AA-safe --vid-accent-text", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const css = compileVideoTokensCss(MOCK_VIDEO, skin);
    expect(css).toContain("--vid-canvas:");
    expect(css).toContain("--vid-accent-text:");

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
    const darkVars = buildVideoCssVarsRecord(resolvedStripe.dark, "dark", resolvedStripe);
    expect(computeWcagContrast(darkVars["--vid-accent-text"]!, "#0D1738").ratio).toBeGreaterThanOrEqual(4.5);
  });
});

describe("video-delivery 3-mode open-source exports, STORYBOARD.md, MOTION.md & ZIP", () => {
  it("resolves, serializes, and clamps allow-listed slots and motion params", () => {
    const encodedSlots = serializeSlotOverridesParam(MOCK_VIDEO, {
      brandName: "Orbit 3.0",
      unknownKey: "ignored"
    });
    expect(parseSlotOverridesParam(MOCK_VIDEO, encodedSlots)).toEqual({ brandName: "Orbit 3.0" });
    expect(resolveVideoSlotValues(MOCK_VIDEO, false, { brandName: "Orbit 3.0" }).brandName).toBe(
      "Orbit 3.0"
    );

    const encodedParams = serializeMotionParamsParam(MOCK_VIDEO, { tiltDeg: 99, blurStrength: 18 });
    const parsedParams = parseMotionParamsParam(MOCK_VIDEO, encodedParams);
    expect(parsedParams).toEqual({ tiltDeg: 24, blurStrength: 18 });
    expect(resolveVideoMotionParams(MOCK_VIDEO, parsedParams).tiltDeg).toBe(24);
  });

  it("builds Native MIT project with STORYBOARD.md, MOTION.md, slot & motionParam injection", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      mode: "dark",
      format: "native",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Nova Cinema" },
      motionParams: { tiltDeg: 18 }
    });

    expect(files["package.json"]).toContain('"license": "MIT"');
    expect(files["STORYBOARD.md"]).toContain("# STORYBOARD.md");
    expect(files["STORYBOARD.md"]).toContain("Nova Cinema");
    expect(files["MOTION.md"]).toContain("Cinema Engine v2.0");
    expect(files["scripts/render-mp4.mjs"]).toContain("vite.js");
    expect(files["scripts/render-mp4.mjs"]).not.toContain("npx.cmd");
    expect(files["src/video/config.ts"]).toContain('"brandName": "Nova Cinema"');
    expect(files["src/video/config.ts"]).toContain('"tiltDeg": 18');
    expect(files["README.md"]).toContain("afade=t=out:st=8:d=2");
  });

  it("builds HyperFrames Apache-2.0 continuous HTML world with data-* attributes & zero proprietary deps", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      mode: "dark",
      format: "hyperframes",
      aspect: "16:9",
      locale: "zh",
      motionParams: { blurStrength: 30 }
    });

    expect(files["package.json"]).toContain('"license": "Apache-2.0"');
    expect(files["index.html"]).toContain("data-start=");
    expect(files["index.html"]).toContain("data-duration=");
    expect(files["index.html"]).toContain('data-motion-blur="on"');
    expect(files["src/timeline-driver.js"]).toContain("__HYPERFRAMES_SEEK__");
    expect(files["STORYBOARD.md"]).toContain("HyperFrames HTML World");
    expect(files["MOTION.md"]).toContain("--vid-accent-text");
    expect(files["src/styles/tokens.css"]).toContain("--vid-canvas:");
    expect(files["LICENSE"]).toContain("Apache License, Version 2.0");
  });

  it("builds Remotion project with STORYBOARD.md, MOTION.md & clean CSS", () => {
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
    expect(files["STORYBOARD.md"]).toContain("nova.dev");
    expect(files["MOTION.md"]).toContain("expoOut");
    expect(files["src/index.css"]).not.toContain('@import "tailwindcss"');
    expect(files["src/Root.tsx"]).toContain("test-cinema-film-wide");
    expect(files["src/remotion-bridge.tsx"]).toContain("userMediaUrl");
  });

  it("generates Cinema Director prompt and valid PKZIP archive", () => {
    const skin = resolveVideoSkin(MOCK_VIDEO, MOCK_SKINS, "linear");
    const files = buildVideoProjectFiles({
      video: MOCK_VIDEO,
      skin,
      format: "hyperframes",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Velo" },
      motionParams: { tiltDeg: 18 }
    });
    const prompt = compileVideoAiDirectorPrompt({
      video: MOCK_VIDEO,
      skin,
      mode: "dark",
      format: "hyperframes",
      aspect: "9:16",
      locale: "en",
      slotOverrides: { brandName: "Velo" },
      motionParams: { tiltDeg: 18 },
      files
    });

    expect(prompt).toContain("Velo");
    expect(prompt).toContain("STORYBOARD.md");
    expect(prompt).toContain("format=hyperframes");
    expect(prompt).toContain("aspect=9%3A16");

    const zip = buildVideoZipArchive("test-cinema-film", files);
    expect(zip.byteLength).toBeGreaterThan(500);
    expect(zip[0]).toBe(0x50);
    expect(zip[1]).toBe(0x4b);
  });
});
