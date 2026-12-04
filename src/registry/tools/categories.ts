import type { ToolCategoryId, ToolCategorySpec } from "./types";

export const TOOL_CATEGORIES: readonly ToolCategorySpec[] = [
  { id: "patterns", name: { zh: "图案", en: "Patterns" } },
  { id: "gradients", name: { zh: "渐变", en: "Gradients" } },
  { id: "shapes", name: { zh: "形状", en: "Shapes" } },
  { id: "surfaces", name: { zh: "质感", en: "Surfaces" } },
  { id: "colors", name: { zh: "配色", en: "Colors" } },
  { id: "type", name: { zh: "文字", en: "Type" } },
  { id: "motion", name: { zh: "动效", en: "Motion" } },
  { id: "utilities", name: { zh: "实用", en: "Utilities" } }
];

export function isToolCategoryId(value: string): value is ToolCategoryId {
  return TOOL_CATEGORIES.some((c) => c.id === value);
}
