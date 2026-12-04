import type { ToolParamDef, ToolParamValue, ToolParamValues } from "./types";

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function snap(value: number, min: number, max: number, step: number): number {
  const steps = Math.round((clamp(value, min, max) - min) / step);
  const roundGrid = Number(min.toFixed(6)) === min && Number(step.toFixed(6)) === step;
  const gridValue = (index: number) => {
    const point = min + index * step;
    return roundGrid ? Number(point.toFixed(6)) : point;
  };
  const snapped = gridValue(steps);
  return snapped <= max ? snapped : gridValue(Math.floor((max - min) / step));
}

function parseNumeric(raw: unknown): number {
  if (typeof raw === "number") return raw;
  return typeof raw === "string" && raw.trim() ? Number(raw) : NaN;
}

/** Parses and normalizes a raw parameter, returning undefined when it is invalid. */
export function parseParam(def: ToolParamDef, raw: unknown): ToolParamValue | undefined {
  switch (def.kind) {
    case "number": {
      const n = parseNumeric(raw);
      return Number.isFinite(n) ? snap(n, def.min, def.max, def.step) : undefined;
    }
    case "seed": {
      const n = parseNumeric(raw);
      return Number.isFinite(n) ? Math.abs(Math.trunc(n)) % 1_000_000 : undefined;
    }
    case "color":
      return typeof raw === "string" && HEX_COLOR.test(raw) ? raw.toLowerCase() : undefined;
    case "select":
      return typeof raw === "string" && def.options.some((o) => o.value === raw) ? raw : undefined;
    case "toggle":
      if (typeof raw === "boolean") return raw;
      if (raw === "1" || raw === "true") return true;
      if (raw === "0" || raw === "false") return false;
      return undefined;
  }
}

/** Brings one raw value into the shape its definition promises, or falls back to the default. */
export function coerceParam(def: ToolParamDef, raw: unknown): ToolParamValue {
  return parseParam(def, raw) ?? def.default;
}

/** Every parameter filled in: given values are coerced, missing ones take their defaults. */
export function resolveParams(
  defs: readonly ToolParamDef[],
  input: Readonly<Record<string, unknown>> = {}
): ToolParamValues {
  const out: Record<string, ToolParamValue> = {};
  for (const def of defs) out[def.id] = coerceParam(def, input[def.id]);
  return out;
}

/** Values that differ from the defaults, as URL query pairs; colors drop the leading "#". */
export function encodeParams(
  defs: readonly ToolParamDef[],
  values: ToolParamValues
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const def of defs) {
    const value = values[def.id];
    if (value === undefined || value === def.default) continue;
    if (def.kind === "toggle") out[def.id] = value ? "1" : "0";
    else if (def.kind === "color") out[def.id] = String(value).replace(/^#/, "");
    else out[def.id] = String(value);
  }
  return out;
}

/** Reads values back from URL query pairs written by `encodeParams`, layered over `base`. */
export function decodeParams(
  defs: readonly ToolParamDef[],
  query: Readonly<Record<string, string | undefined>>,
  base: ToolParamValues = {}
): ToolParamValues {
  const out: Record<string, ToolParamValue> = {};
  for (const def of defs) {
    const raw = query[def.id];
    const value = raw !== undefined && def.kind === "color" ? `#${raw.replace(/^#/, "")}` : raw;
    out[def.id] = parseParam(def, value) ?? coerceParam(def, base[def.id]);
  }
  return out;
}

export function num(values: ToolParamValues, id: string): number {
  const v = values[id];
  return typeof v === "number" ? v : Number(v ?? 0);
}

export function str(values: ToolParamValues, id: string): string {
  const v = values[id];
  return typeof v === "string" ? v : String(v ?? "");
}

export function bool(values: ToolParamValues, id: string): boolean {
  return values[id] === true;
}

/** Small deterministic PRNG (mulberry32): the same seed always draws the same shape. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
