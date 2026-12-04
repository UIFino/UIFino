import { describe, expect, it } from "vitest";
import { coerceParam, decodeParams, encodeParams, parseParam, resolveParams } from "../params";
import type { ToolParamDef } from "../types";

const color = { kind: "color", id: "background", label: { zh: "底色", en: "Background" }, default: "#f6f4ee" } as const;
const number = { kind: "number", id: "n", label: { zh: "数值", en: "Value" }, min: 0, max: 10, step: 3, default: 0 } as const;
const toggle = { kind: "toggle", id: "fade", label: { zh: "渐隐", en: "Fade" }, default: true } as const;
const defs: readonly ToolParamDef[] = [color, number, toggle];

describe("tool params", () => {
  it("keeps preset values when URL parameters are invalid", () => {
    const base = { background: "#182632", n: 6, fade: false };
    expect(parseParam(color, "invalid")).toBeUndefined();
    expect(coerceParam(color, "invalid")).toBe(color.default);
    expect(decodeParams(defs, { background: "invalid", n: "", fade: "invalid" }, base)).toEqual(base);
    expect(decodeParams([color], { background: "invalid" })).toEqual({ background: color.default });
  });

  it("applies valid URL overrides including zero and false", () => {
    const base = { background: "#182632", n: 6, fade: true };
    expect(decodeParams(defs, { background: "ABCDEF", n: "0", fade: "0" }, base))
      .toEqual({ background: "#abcdef", n: 0, fade: false });
  });

  it("round-trips the last valid step when the maximum is not on the grid", () => {
    const values = decodeParams([number], { n: "11" });
    expect(values).toEqual({ n: 9 });
    const query = encodeParams([number], values);
    expect(query).toEqual({ n: "9" });
    expect(decodeParams([number], query)).toEqual(values);
  });

  it("preserves the last grid point for steps finer than six decimals", () => {
    const fractional = [{ ...number, max: 1, step: 0.5000002 }];
    const values = decodeParams(fractional, { n: "1" });
    expect(values).toEqual({ n: 0.5000002 });
    expect(decodeParams(fractional, encodeParams(fractional, values))).toEqual(values);
  });

  it("encodes only known values that differ from their defaults", () => {
    expect(encodeParams(defs, resolveParams(defs))).toEqual({});
    expect(encodeParams(defs, { background: "#182632", n: 0, fade: false, unknown: "ignored" }))
      .toEqual({ background: "182632", fade: "0" });
  });
});
