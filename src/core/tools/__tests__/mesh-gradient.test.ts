import { describe, expect, it } from "vitest";
import { tool } from "@/registry/tools/generators/mesh-gradient";
import { meshGradientEngine as engine } from "../engines/mesh-gradient";
import { resolveParams } from "../params";
import type { ToolParamValues } from "../types";

function render(values?: ToolParamValues) {
  return engine.render(resolveParams(engine.params, values));
}

function backgroundImage(values?: ToolParamValues): string {
  return Object.fromEntries(render(values).stage)["background-image"] ?? "";
}

function positions(image: string): string[] {
  return image.match(/at \d+% \d+%/g) ?? [];
}

describe("mesh-gradient", () => {
  it("renders the default background deterministically", () => {
    expect(backgroundImage()).toContain("radial-gradient(");
    expect(render()).toEqual(render());
    expect(render().tone).toBe("light");
  });

  it("uses the seed to move the color spots", () => {
    const first = positions(backgroundImage({ seed: 23 }));
    const second = positions(backgroundImage({ seed: 91 }));
    expect(first).toHaveLength(3);
    expect(second).toHaveLength(3);
    expect(first).not.toEqual(second);
  });

  it("renders only the requested colors and applies the spread", () => {
    const image = backgroundImage({ count: 2, spread: 40, color3: "#abcdef" });
    expect(positions(image)).toHaveLength(2);
    expect(image.match(/transparent 40%/g)).toHaveLength(2);
    expect(image).not.toContain("#abcdef");
  });

  it("layers optional grain over the same gradients and respects its amount", () => {
    const withoutGrain = backgroundImage({ grain: false });
    const withGrain = backgroundImage({ grain: true });
    expect(withoutGrain).not.toContain("data:image/svg+xml");
    expect(withGrain).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(withGrain).toContain("feTurbulence");
    expect(withGrain).not.toMatch(/[\r\n]/);
    expect(withGrain.endsWith(`, ${withoutGrain}`)).toBe(true);
    expect(backgroundImage({ grain: true, grainAmount: 30 })).not.toBe(withGrain);
    expect(backgroundImage({ grain: true, grainAmount: 0 })).toBe(withoutGrain);
  });

  it("determines tone from the background and active colors only", () => {
    const dark = { background: "#000000", color1: "#000000", color2: "#000000", color3: "#ffffff" };
    expect(render({ ...dark, count: 2 }).tone).toBe("dark");
    expect(render({ ...dark, count: 3 }).tone).toBe("light");
  });

  it("renders 12 distinct presets with unique ids and non-default overrides", () => {
    const defaults = resolveParams(engine.params);
    expect(tool.presets).toHaveLength(12);
    expect(tool.presets[0]?.values).toEqual({});
    expect(new Set(tool.presets.map(({ id }) => id)).size).toBe(tool.presets.length);

    const images = tool.presets.map(({ values }) => {
      const resolved = resolveParams(engine.params, values);
      for (const [key, value] of Object.entries(values)) {
        expect(value).not.toBe(defaults[key]);
        expect(resolved[key]).toBe(value);
      }
      const image = backgroundImage(resolved);
      expect(image).toContain("radial-gradient(");
      return image;
    });
    expect(new Set(images).size).toBe(tool.presets.length);
  });
});
