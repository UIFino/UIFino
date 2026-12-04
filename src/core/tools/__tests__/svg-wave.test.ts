import { describe, expect, it } from "vitest";
import { tool } from "@/registry/tools/generators/svg-wave";
import { svgDataUri } from "../color";
import { svgWaveEngine } from "../engines/svg-wave";
import { resolveParams } from "../params";
import type { ToolParamValues } from "../types";

function render(values: ToolParamValues = {}) {
  return svgWaveEngine.render(resolveParams(svgWaveEngine.params, values));
}

function pathData(svg = ""): readonly string[] {
  return [...svg.matchAll(/ d="([^"]+)"/g)].map(([, path]) => path ?? "");
}

describe("svg-wave", () => {
  it("renders the default wave as SVG and stage CSS", () => {
    const { svg, stage, backdrop, tone } = render();
    expect(svg).toMatch(/^<svg .*viewBox="0 0 1440 320" preserveAspectRatio="none">.*<\/svg>$/);
    expect(backdrop).toBe("#f2f7f7");
    expect(Object.fromEntries(stage)).toEqual({
      "background-image": svgDataUri(svg ?? ""),
      "background-repeat": "no-repeat",
      "background-position": "bottom",
      "background-size": "100% 62%"
    });
    expect(pathData(svg).length).toBeGreaterThan(0);
    expect(tone).toBe("light");
  });

  it("is deterministic and varies the shape with the seed", () => {
    const values = { seed: 417 };
    expect(render(values)).toEqual(render(values));
    expect(pathData(render(values).svg)).not.toEqual(pathData(render({ seed: 418 }).svg));
  });

  it("draws closed layers with opacity decreasing away from the edge", () => {
    const single = render({ layers: 1 });
    const stack = render({ layers: 4 });
    expect(pathData(single.svg)).toHaveLength(1);
    expect(single.svg).not.toContain("fill-opacity");
    expect(pathData(stack.svg)).toHaveLength(4);
    expect(pathData(stack.svg).every((path) => path.endsWith("V320H0Z"))).toBe(true);
    expect([...(stack.svg ?? "").matchAll(/fill-opacity="([^"]+)"/g)].map(([, opacity]) => opacity))
      .toEqual(["0.4", "0.6", "0.8"]);
  });

  it("draws the requested number of crests and responds to amplitude", () => {
    const svg = render({ style: "peaks", points: 6, layers: 1, amplitude: 20 }).svg;
    const [path = ""] = pathData(svg);
    expect(path.match(/L/g)).toHaveLength(12);
    expect(pathData(render({ style: "peaks", points: 6, layers: 1, amplitude: 70 }).svg))
      .not.toEqual(pathData(svg));
  });

  it("gives every style a distinct contour", () => {
    const smooth = pathData(render({ style: "smooth" }).svg);
    const peaks = pathData(render({ style: "peaks" }).svg);
    const steps = pathData(render({ style: "steps" }).svg);
    const layered = pathData(render({ style: "layered" }).svg);
    expect(smooth[0]).toContain("C");
    expect(peaks[0]).toContain("L");
    expect(steps[0]).toMatch(/H[\d.]+V[\d.]+H/);
    expect(layered[0]).toContain("C");
    expect(new Set([smooth[0], peaks[0], steps[0], layered[0]]).size).toBe(4);
  });

  it("mirrors the SVG and anchors it at the top when requested", () => {
    const bottom = render({ position: "bottom" });
    const top = render({ position: "top", height: 30 });
    expect(Object.fromEntries(top.stage)).toMatchObject({
      "background-position": "top",
      "background-size": "100% 30%"
    });
    expect(bottom.svg).not.toContain("transform");
    expect(top.svg).toContain('transform="translate(0 320) scale(1 -1)"');
    expect(pathData(top.svg)).toEqual(pathData(bottom.svg));
  });

  it("uses the page color for the backdrop and tone without putting it in the stage or SVG", () => {
    const dark = render({ page: "#152024" });
    expect(dark.tone).toBe("dark");
    expect(dark.backdrop).toBe("#152024");
    expect(Object.fromEntries(dark.stage)).not.toHaveProperty("background-color");
    expect(dark.svg).toBe(render().svg);
  });

  it("renders all twelve presets with unique IDs and distinct SVGs", () => {
    expect(tool.presets).toHaveLength(12);
    expect(new Set(tool.presets.map(({ id }) => id)).size).toBe(12);
    const defaults = resolveParams(svgWaveEngine.params);
    const svgs = tool.presets.map(({ id, values }) => {
      expect(id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      const resolved = resolveParams(svgWaveEngine.params, values);
      for (const [key, value] of Object.entries(values)) {
        expect(resolved[key]).toBe(value);
        expect(value).not.toBe(defaults[key]);
      }
      const { svg, stage } = svgWaveEngine.render(resolved);
      expect(pathData(svg)).toHaveLength(Number(resolved.layers));
      expect(svg).not.toMatch(/\.\d{2}/);
      expect(Object.fromEntries(stage)["background-image"]).toBe(svgDataUri(svg ?? ""));
      return svg;
    });
    expect(new Set(svgs).size).toBe(12);
  });
});
