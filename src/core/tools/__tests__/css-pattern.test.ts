import { describe, expect, it } from "vitest";
import { tool } from "@/registry/tools/generators/css-pattern";
import { cssPatternEngine } from "../engines/css-pattern";
import { resolveParams } from "../params";
import type { ToolParamValues } from "../types";

const engine = cssPatternEngine;
const shapeParam = engine.params.find((param) => param.id === "shape");
if (shapeParam?.kind !== "select") throw new Error("Missing pattern shape parameter");
const shapeIds = shapeParam.options.map(({ value }) => value);
const defaults = resolveParams(engine.params);

function render(input: ToolParamValues = {}) {
  return engine.render(resolveParams(engine.params, input));
}

describe("css-pattern engine", () => {
  it.each(shapeIds)("renders %s as a CSS background with default settings", (shape) => {
    const result = render({ shape });
    const stage = Object.fromEntries(result.stage);

    expect(stage["background-color"]).toBe(defaults.background);
    expect(stage["background-image"]).toMatch(/^(?:repeating-)?(?:linear|radial|conic)-gradient\(/);
    expect(stage["background-image"]).not.toContain("url(");
    expect(stage["background-size"]).toBeTruthy();
    expect(result.svg).toBeUndefined();
  });

  it.each(shapeIds)("renders %s deterministically", (shape) => {
    const input = { shape, size: 37, thickness: 4, angle: 125, opacity: 38, fade: true };
    expect(render(input)).toEqual(render(input));
  });

  it.each([
    ["#f1efe8", "light"],
    ["#22282c", "dark"],
    ["#aaaaaa", "light"],
    ["#a9a9a9", "dark"]
  ])("reports the tone of background %s as %s", (background, tone) => {
    expect(render({ background }).tone).toBe(tone);
  });

  it("only exports both mask declarations when fade is on", () => {
    const background = "#22282c";
    const plain = Object.fromEntries(render({ fade: false, fadeSize: 63, background }).stage);
    const { stage, backdrop } = render({ fade: true, fadeSize: 63, background });
    const faded = Object.fromEntries(stage);
    const mask = "radial-gradient(ellipse at center, #000 63%, transparent 100%)";

    expect(backdrop).toBe(background);
    expect(plain["mask-image"]).toBeUndefined();
    expect(plain["-webkit-mask-image"]).toBeUndefined();
    expect(faded["mask-image"]).toBe(mask);
    expect(faded["-webkit-mask-image"]).toBe(mask);
    expect(faded["background-image"]).toBe(plain["background-image"]);
  });
});

describe("css-pattern presets", () => {
  it.each(tool.presets)("renders $id using only valid overrides", ({ id, values, tags }) => {
    const resolved = resolveParams(engine.params, values);
    const stage = Object.fromEntries(engine.render(resolved).stage);

    expect(id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
    expect(tags?.length).toBeGreaterThanOrEqual(2);
    expect(tags?.length).toBeLessThanOrEqual(4);
    expect(stage["background-image"]).toBeTruthy();
    expect(stage["background-size"]).toBeTruthy();
    for (const [key, value] of Object.entries(values)) {
      expect(resolved[key]).toBe(value);
      expect(defaults[key]).not.toBe(value);
    }
  });

  it("has 40 unique ids and unique renders, with the default first", () => {
    const ids = tool.presets.map(({ id }) => id);
    const stages = tool.presets.map(({ values }) => JSON.stringify(render(values).stage));

    expect(ids).toHaveLength(40);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(stages).size).toBe(ids.length);
    expect(tool.presets[0]?.values).toEqual({});
  });

  it.each(shapeIds)("provides at least two presets for %s", (shape) => {
    const presets = tool.presets.filter(({ values }) => resolveParams(engine.params, values).shape === shape);
    expect(presets.length).toBeGreaterThanOrEqual(2);
  });
});
