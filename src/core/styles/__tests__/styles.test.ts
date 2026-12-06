import { describe, expect, it } from "vitest";
import {
  compileStyleDesignMd,
  filterActiveStyleGroups,
  filterActiveStyleScenarios,
  resolveStylePlaygroundPhysics,
  resolveStyleSpecimenUniverse,
  STYLE_GROUPS,
  STYLE_SCENARIOS,
  type UiStyleSpec
} from "../index";

const MOCK_BRUTAL_STYLE: UiStyleSpec = {
  id: "neo-brutalism",
  slug: "neo-brutalism",
  name: "Neo-Brutalism",
  nameZh: "新粗野高反差",
  group: "expressive",
  primaryTone: "light",
  scenarios: ["landing"],
  swatch: ["#FFFDF5", "#FF5C00"],
  summaryEn: "Bold 2px ink borders and hard zero-blur offset shadows.",
  summaryZh: "2px 纯黑粗描边与零模糊硬偏移阴影。",
  defaultRadius: 4,
  radiusLabelEn: "4px Crisp Box",
  radiusLabelZh: "4px 硬朗方角",
  borderSpec: "2px solid #111111",
  shadowSpec: "4px 4px 0px #111111",
  surfaceEffect: "brutalist-offset",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  light: {
    canvas: "#FFFDF5",
    surface: "#FFFFFF",
    elevated: "#FFF4CC",
    border: "#111111",
    ink: "#111111",
    muted: "#4A4A4A",
    accent: "#FF5C00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#F5F5F5",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FF6B1A",
    accentFg: "#111111"
  },
  dosEn: ["Use 2px solid ink borders and crisp 4px offset shadows."],
  dosZh: ["使用 2px 实心描边与 4px 零模糊硬偏移阴影。"],
  dontsEn: ["Avoid soft multi-layer Gaussian shadows."],
  dontsZh: ["禁止使用柔和多层高斯模糊阴影。"],
  tags: ["brutalism", "offset-shadow", "high-contrast"]
};

describe("core/styles engine", () => {
  it("compiles a complete DESIGN.md protocol for a UI style genre", () => {
    const md = compileStyleDesignMd(MOCK_BRUTAL_STYLE);
    expect(md).toContain('kind: "ui-style"');
    expect(md).toContain('slug: "neo-brutalism"');
    expect(md).toContain("# Neo-Brutalism (新粗野高反差) — UI Style Protocol");
    expect(md).toContain("`#FFFDF5`");
    expect(md).toContain("- **DO**: Use 2px solid ink borders");
  });

  it("resolves distinct 2px border and hard offset shadow physics for Neo-Brutalism", () => {
    const lightPhysics = resolveStylePlaygroundPhysics(MOCK_BRUTAL_STYLE, "light");
    expect(lightPhysics.borderWidthPx).toBe(2);
    expect(lightPhysics.cardShadow).toBe("4px 4px 0px #111111");
    expect(lightPhysics.palette.canvas).toBe("#FFFDF5");
    expect(lightPhysics.actionBg).toBe("#FF5C00");
    expect(lightPhysics.signalBg).toBe("#FF5C00");
  });

  it("decouples monochrome primary actions from luminous signal accents on light hairline palettes", () => {
    const luminousHairline: UiStyleSpec = {
      ...MOCK_BRUTAL_STYLE,
      id: "hairline-grid",
      slug: "hairline-grid",
      surfaceEffect: "hairline",
      defaultRadius: 0,
      light: {
        canvas: "#FAFAFA",
        surface: "#FFFFFF",
        elevated: "#F3F4F6",
        border: "#E4E4E7",
        ink: "#09090B",
        muted: "#52525B",
        accent: "#C9F81E",
        accentFg: "#09090B"
      },
      dark: {
        canvas: "#09090B",
        surface: "#0F1013",
        elevated: "#16171C",
        border: "#23252C",
        ink: "#F4F4F6",
        muted: "#8A8F9E",
        accent: "#D4FF33",
        accentFg: "#09090B"
      }
    };

    const light = resolveStylePlaygroundPhysics(luminousHairline, "light");
    expect(light.isHairlineGrid).toBe(true);
    expect(light.actionBg).toBe("#09090B");
    expect(light.actionFg).toBe("#FFFFFF");
    expect(light.signalBg).toBe("#C9F81E");
    expect(light.signalFg).toBe("#09090B");
    expect(light.accentText).toBe("#09090B");

    const dark = resolveStylePlaygroundPhysics(luminousHairline, "dark");
    expect(dark.actionBg).toBe("#F4F4F6");
    expect(dark.actionFg).toBe("#09090B");
    expect(dark.signalBg).toBe("#D4FF33");
    expect(dark.accentText).toBe("#D4FF33");
  });

  it("supports self-contained Showcase, Thumbnail, and references slot fields cleanly", () => {
    const slottedStyle: UiStyleSpec = {
      ...MOCK_BRUTAL_STYLE,
      references: ["gumroad.com", "figma.com/brutal"],
      Showcase: ({ physics, isZh }) => (isZh ? physics.palette.canvas : physics.palette.accent),
      Thumbnail: ({ physics }) => physics.palette.surface
    };

    expect(slottedStyle.references).toEqual(["gumroad.com", "figma.com/brutal"]);
    expect(slottedStyle.Showcase).toBeDefined();
    expect(slottedStyle.Thumbnail).toBeDefined();
  });

  it("resolves custom brand specimen universes and falls back cleanly for prototypes", () => {
    const fallback = resolveStyleSpecimenUniverse(MOCK_BRUTAL_STYLE);
    expect(fallback.brandMark).toBe("NEO-BRUTALISM");
    expect(fallback.tableRows.length).toBeGreaterThanOrEqual(4);
    expect(fallback.accordionItems.length).toBeGreaterThanOrEqual(3);

    const customStyle: UiStyleSpec = {
      ...MOCK_BRUTAL_STYLE,
      specimenUniverse: {
        ...fallback,
        brandMark: "KLAXON!"
      }
    };
    expect(resolveStyleSpecimenUniverse(customStyle).brandMark).toBe("KLAXON!");
  });

  it("maintains 8 canonical style families and 6 scenarios with active-only filtering", () => {
    expect(STYLE_GROUPS).toHaveLength(8);
    expect(STYLE_SCENARIOS).toHaveLength(6);
    expect(
      filterActiveStyleGroups([{ group: "luxury" }, { group: "minimal" }, { group: "luxury" }])
    ).toEqual(["minimal", "luxury"]);
    expect(
      filterActiveStyleScenarios([
        { scenarios: ["commerce", "landing"] },
        { scenarios: ["landing"] }
      ])
    ).toEqual(["landing", "commerce"]);
  });

  it("resolves bespoke physics for gilt-folio, amber-hud, and tactile-lip archetypes", () => {
    const folio = resolveStylePlaygroundPhysics(
      { ...MOCK_BRUTAL_STYLE, surfaceEffect: "gilt-folio", defaultRadius: 4 },
      "light"
    );
    expect(folio.fontDisplayCss).toBe("var(--font-serif)");
    expect(folio.hasTopHeavyRule).toBe(true);

    const radar = resolveStylePlaygroundPhysics(
      { ...MOCK_BRUTAL_STYLE, surfaceEffect: "amber-hud", defaultRadius: 4 },
      "dark"
    );
    expect(radar.fontDisplayCss).toBe("var(--font-mono)");
    expect(radar.hasScanlines).toBe(true);

    const duo = resolveStylePlaygroundPhysics(
      { ...MOCK_BRUTAL_STYLE, surfaceEffect: "tactile-lip", defaultRadius: 16 },
      "light"
    );
    expect(duo.borderWidthPx).toBe(2);
    expect(duo.badgeRadiusPx).toBe(999);
    expect(duo.cardShadow).toContain("0 4px 0px");
    expect(duo.buttonShadow).toContain("0 4px 0px");
  });
});
