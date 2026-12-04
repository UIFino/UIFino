import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { coerceParam, decodeParams, encodeParams } from "@/core/tools/params";
import type { ToolParamDef, ToolParamValue, ToolParamValues } from "@/core/tools/types";

function withPresetDefault(def: ToolParamDef, value: ToolParamValue | undefined): ToolParamDef {
  switch (def.kind) {
    case "number":
    case "seed":
      return typeof value === "number" ? { ...def, default: value } : def;
    case "color":
    case "select":
      return typeof value === "string" ? { ...def, default: value } : def;
    case "toggle":
      return typeof value === "boolean" ? { ...def, default: value } : def;
  }
}

export function encodeToolOverrides(
  defs: readonly ToolParamDef[],
  values: ToolParamValues,
  initialValues: ToolParamValues
): Record<string, string> {
  const overrides = defs
    .filter(({ id }) => values[id] !== initialValues[id])
    .map((def) => withPresetDefault(def, initialValues[def.id]));
  return encodeParams(overrides, values);
}

export function randomSeed(current: number): number {
  const max = 999_999;
  const seed = Math.floor(Math.random() * max);
  return seed < current ? seed : seed + 1;
}

export function randomizeToolValues(defs: readonly ToolParamDef[], values: ToolParamValues): ToolParamValues {
  const next = { ...values };
  for (const def of defs) {
    switch (def.kind) {
      case "number": {
        const steps = Math.floor(Number(((def.max - def.min) / def.step).toFixed(6)));
        const step = Math.floor(Math.random() * (steps + 1));
        next[def.id] = coerceParam(def, def.min + step * def.step);
        break;
      }
      case "seed":
        next[def.id] = randomSeed(Number(values[def.id] ?? def.default));
        break;
      case "select": {
        const option = def.options[Math.floor(Math.random() * def.options.length)];
        if (option) next[def.id] = option.value;
        break;
      }
    }
  }
  return next;
}

/**
 * Parameter values live in the URL. Updates go through `history.replaceState`, which Next keeps in
 * sync with `useSearchParams` without a server round trip, so dragging a slider stays smooth.
 */
export function useToolValues(defs: readonly ToolParamDef[], initialValues: ToolParamValues) {
  const searchParams = useSearchParams();
  const layout = searchParams.get("layout");
  const values = useMemo(
    () => decodeParams(defs, Object.fromEntries(searchParams), initialValues),
    [defs, initialValues, searchParams]
  );

  function update(nextValues: ToolParamValues) {
    const query = new URLSearchParams(encodeToolOverrides(defs, nextValues, initialValues));
    if (layout !== null) query.set("layout", layout);
    const search = query.toString();
    const { pathname } = window.location;
    window.history.replaceState(null, "", search ? `${pathname}?${search}` : pathname);
  }

  function setValue(def: ToolParamDef, raw: ToolParamValue) {
    const value = coerceParam(def, raw);
    if (value !== values[def.id]) update({ ...values, [def.id]: value });
  }

  return {
    layout,
    values,
    setValue,
    reset: () => update(initialValues),
    shuffle: () => update(randomizeToolValues(defs, values))
  };
}
