import { findToolEngine, resolveParams } from "@/core/tools";
import type { ToolParamValues, ToolRender } from "@/core/tools";
import { TOOL_CATEGORIES } from "./categories";
import { GENERATOR_TOOLS } from "./generators";
import { STUDIO_CARDS } from "./studio-covers";
import { TOOL_STUDIOS } from "./studios";
import type { GeneratorToolSpec, ToolCardItem, ToolCategoryId, ToolPresetSpec } from "./types";

export function findGeneratorTool(id: string): GeneratorToolSpec | undefined {
  return GENERATOR_TOOLS.find((tool) => tool.id === id);
}

export function findToolPreset(tool: GeneratorToolSpec, presetId: string): ToolPresetSpec | undefined {
  return tool.presets.find((preset) => preset.id === presetId);
}

/** The tool's default preset (the first one). */
export function defaultToolPreset(tool: GeneratorToolSpec): ToolPresetSpec {
  const first = tool.presets[0];
  if (!first) throw new Error(`Tool ${tool.id} has no presets`);
  return first;
}

/** Full parameter values for a preset: engine defaults overlaid with the preset's own values. */
export function resolvePresetValues(tool: GeneratorToolSpec, preset: ToolPresetSpec): ToolParamValues {
  const engine = findToolEngine(tool.engine);
  if (!engine) throw new Error(`Tool ${tool.id} points to missing engine ${tool.engine}`);
  return resolveParams(engine.params, preset.values);
}

export function renderToolValues(tool: GeneratorToolSpec, values: ToolParamValues): ToolRender {
  const engine = findToolEngine(tool.engine);
  if (!engine) throw new Error(`Tool ${tool.id} points to missing engine ${tool.engine}`);
  return engine.render(values);
}

/** Class name used in exported code, e.g. `pattern-polka-dots`. */
export function exportClassName(tool: GeneratorToolSpec, preset?: ToolPresetSpec): string {
  return preset && preset.id !== "default" ? `${tool.id}-${preset.id}` : tool.id;
}

function categoryRank(id: ToolCategoryId): number {
  return TOOL_CATEGORIES.findIndex((c) => c.id === id);
}

let cachedCards: readonly ToolCardItem[] | undefined;

/** Every tile on the `/tools` wall: one per generator preset plus one per studio, grouped by category. */
export function listToolCards(): readonly ToolCardItem[] {
  if (cachedCards) return cachedCards;
  const cards: ToolCardItem[] = [];

  for (const tool of GENERATOR_TOOLS) {
    tool.presets.forEach((preset, index) => {
      cards.push({
        key: `${tool.id}/${preset.id}`,
        href: index === 0 ? `/tools/${tool.id}` : `/tools/${tool.id}/${preset.id}`,
        kind: "preset",
        category: tool.category,
        title: preset.name,
        toolName: tool.name,
        aspect: tool.previewAspect,
        cover: renderToolValues(tool, resolvePresetValues(tool, preset)),
        tags: [...tool.keywords, ...(preset.tags ?? [])],
        exportName: exportClassName(tool, preset)
      });
    });
  }

  for (const studio of TOOL_STUDIOS) {
    const card = STUDIO_CARDS[studio.id];
    cards.push({
      key: `studio/${studio.id}`,
      href: `/tools/${studio.id}`,
      kind: "studio",
      category: card.category,
      title: { zh: studio.nameZh, en: studio.nameEn },
      toolName: { zh: studio.nameZh, en: studio.nameEn },
      aspect: "4/3",
      cover: card.cover,
      tags: [studio.seoTitleZh, studio.seoTitleEn, studio.tag]
    });
  }

  cachedCards = cards
    .map((card, order) => ({ card, order }))
    .sort((a, b) => categoryRank(a.card.category) - categoryRank(b.card.category) || a.order - b.order)
    .map(({ card }) => card);
  return cachedCards;
}

/** Tile count per category, for the category rail. Categories with no tiles are left out. */
export function countToolCardsByCategory(): ReadonlyMap<ToolCategoryId, number> {
  const counts = new Map<ToolCategoryId, number>();
  for (const card of listToolCards()) counts.set(card.category, (counts.get(card.category) ?? 0) + 1);
  return counts;
}
