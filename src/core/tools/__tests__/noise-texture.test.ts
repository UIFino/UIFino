import { describe, expect, it } from "vitest";
import { tool } from "@/registry/tools/generators/noise-texture";
import { noiseTextureEngine as engine } from "../engines/noise-texture";
import { resolveParams } from "../params";
import type { ToolParamValues } from "../types";

function render(values?: ToolParamValues) {
  return engine.render(resolveParams(engine.params, values));
}

function stage(values?: ToolParamValues): Record<string, string> {
  return Object.fromEntries(render(values).stage);
}

describe("noise-texture", () => {
  it("renders a deterministic noise image and a complete SVG tile", () => {
    expect(stage()["background-image"]).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(stage()["background-image"]).not.toMatch(/[\r\n]/);
    const result = render();
    expect(result).toEqual(render());
    expect(result.svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[\s\S]*<\/svg>$/);
    expect(result.svg).toContain("<feTurbulence");
    expect(result.svg).toContain("<feColorMatrix");
    expect(result.svg).toContain('stitchTiles="stitch"');
  });

  it("places the optional gradient below the repeating noise tile", () => {
    const withoutGradient = stage({ useGradient: false });
    const withGradient = stage({ useGradient: true, angle: 65, background: "#123456", gradientTo: "#abcdef" });
    expect(withoutGradient["background-image"]).not.toContain("linear-gradient");
    expect(withGradient["background-image"]).toBe(
      `${withoutGradient["background-image"]}, linear-gradient(65deg, #123456, #abcdef)`
    );
    expect(withGradient["background-color"]).toBe("#123456");
    expect(withGradient["background-size"]).toBe(`${withoutGradient["background-size"]}, 100% 100%`);
    expect(withGradient["background-repeat"]).toBe("repeat, no-repeat");
  });

  it("updates the turbulence, color matrix, and tile size from the parameters", () => {
    const values = { noiseType: "turbulence", frequency: 0.35, octaves: 5, ink: "light", intensity: 40, tileSize: 315 };
    const { svg } = render(values);
    expect(svg).toContain('width="315" height="315"');
    expect(svg).toContain('type="turbulence" baseFrequency="0.35" numOctaves="5"');
    expect(svg).toContain('values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"');
    expect(stage(values)["background-size"]).toBe("315px 315px");
  });

  it("renders 8 distinct presets with unique ids and non-default overrides", () => {
    const defaults = resolveParams(engine.params);
    expect(tool.presets).toHaveLength(8);
    expect(tool.presets[0]?.values).toEqual({});
    expect(new Set(tool.presets.map(({ id }) => id)).size).toBe(tool.presets.length);

    const stages = tool.presets.map(({ values }) => {
      const resolved = resolveParams(engine.params, values);
      for (const [key, value] of Object.entries(values)) {
        expect(value).not.toBe(defaults[key]);
        expect(resolved[key]).toBe(value);
      }
      const result = render(resolved);
      expect(Object.fromEntries(result.stage)["background-image"]).toContain("data:image/svg+xml");
      expect(result.svg).toMatch(/^<svg/);
      return JSON.stringify(result.stage);
    });
    expect(new Set(stages).size).toBe(tool.presets.length);
  });
});
