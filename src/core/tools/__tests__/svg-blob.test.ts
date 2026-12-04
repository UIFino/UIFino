import { describe, expect, it } from "vitest";
import { tool } from "@/registry/tools/generators/svg-blob";
import { svgDataUri } from "../color";
import { svgBlobEngine } from "../engines/svg-blob";
import { resolveParams } from "../params";
import type { ToolParamValues } from "../types";

function render(values: ToolParamValues = {}) {
  return svgBlobEngine.render(resolveParams(svgBlobEngine.params, values));
}

function pathData(svg = ""): string {
  return svg.match(/ d="([^"]+)"/)?.[1] ?? "";
}

describe("svg-blob", () => {
  it("renders a closed cubic path as SVG and stage CSS", () => {
    const { svg, stage, backdrop, tone } = render();
    expect(svg).toMatch(/^<svg .*viewBox="0 0 400 400">.*<\/svg>$/);
    expect(pathData(svg)).toMatch(/^M[\d. ]+C[\d. ]+Z$/);
    expect(backdrop).toBe("#f3f5ed");
    expect(Object.fromEntries(stage)).toEqual({
      "background-image": svgDataUri(svg ?? ""),
      "background-repeat": "no-repeat",
      "background-position": "center",
      "background-size": "auto 84%"
    });
    expect(tone).toBe("light");
  });

  it("is deterministic and varies the shape with the seed", () => {
    const values = { seed: 417 };
    expect(render(values)).toEqual(render(values));
    expect(pathData(render(values).svg)).not.toBe(pathData(render({ seed: 418 }).svg));
  });

  it("draws one cubic segment per edge and changes the contour with growth", () => {
    const path = pathData(render({ edges: 14, growth: 80 }).svg);
    expect(path.match(/\d+(?:\.\d+)?/g)).toHaveLength(2 + 14 * 6);
    expect(path).not.toBe(pathData(render({ edges: 14, growth: 0 }).svg));
  });

  it("uses a solid fill, a two-color gradient, or a colored stroke", () => {
    const fill = "#4c7158";
    const fillTo = "#aecbb3";
    const solid = render({ fill, style: "solid" }).svg;
    const gradient = render({ fill, fillTo, style: "gradient" }).svg;
    const outline = render({ fill, style: "outline", strokeWidth: 11 }).svg;
    expect(solid).toContain(`<path fill="${fill}"`);
    expect(gradient).toContain('<linearGradient id="blob-fill"');
    expect(gradient).toContain(`<stop offset="0" stop-color="${fill}"/>`);
    expect(gradient).toContain(`<stop offset="1" stop-color="${fillTo}"/>`);
    expect(gradient).toContain('<path fill="url(#blob-fill)"');
    expect(outline).toContain(`<path fill="none" stroke="${fill}" stroke-width="11"`);
    expect(pathData(gradient)).toBe(pathData(solid));
    expect(pathData(outline)).toBe(pathData(solid));
  });

  it("uses page only as the backdrop, derives tone from it, and sizes the stage image", () => {
    const { svg, stage, backdrop, tone } = render({ page: "#202b28", size: 49 });
    expect(svg).toBe(render().svg);
    expect(backdrop).toBe("#202b28");
    const declarations = Object.fromEntries(stage);
    expect(declarations).not.toHaveProperty("background-color");
    expect(declarations["background-size"]).toBe("auto 49%");
    expect(tone).toBe("dark");
  });

  it("renders all ten presets with unique IDs and distinct SVGs", () => {
    expect(tool.presets).toHaveLength(10);
    expect(new Set(tool.presets.map(({ id }) => id)).size).toBe(10);
    const defaults = resolveParams(svgBlobEngine.params);
    const svgs = tool.presets.map(({ id, values }) => {
      expect(id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      const resolved = resolveParams(svgBlobEngine.params, values);
      for (const [key, value] of Object.entries(values)) {
        expect(resolved[key]).toBe(value);
        expect(value).not.toBe(defaults[key]);
      }
      const { svg, stage } = svgBlobEngine.render(resolved);
      expect(pathData(svg)).toMatch(/Z$/);
      expect(svg).not.toMatch(/\.\d{2}/);
      expect(Object.fromEntries(stage)["background-image"]).toBe(svgDataUri(svg ?? ""));
      return svg;
    });
    expect(new Set(svgs).size).toBe(10);
  });
});
