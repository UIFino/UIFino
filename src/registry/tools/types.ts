import type { CssDeclaration, ToolLocaleText, ToolParamValues, ToolRender } from "@/core/tools";

/** Wall categories. Names stay 2–4 Chinese characters / one English word (site nav rule). */
export type ToolCategoryId =
  | "patterns"
  | "gradients"
  | "shapes"
  | "surfaces"
  | "colors"
  | "type"
  | "motion"
  | "utilities";

export interface ToolCategorySpec {
  readonly id: ToolCategoryId;
  readonly name: ToolLocaleText;
}

/** Preview proportion of a generator on its page and on wall cards. */
export type ToolPreviewAspect = "4/3" | "16/9" | "3/1" | "1/1";

export interface ToolPresetSpec {
  /** URL slug under the tool: `/tools/<tool>/<preset>`. Kebab case, unique within the tool. */
  readonly id: string;
  /** Plain name a person would search for, e.g. 波点 / Polka Dots. */
  readonly name: ToolLocaleText;
  /** Only the values that differ from the engine defaults. */
  readonly values: ToolParamValues;
  /** Extra search words (Chinese and English mixed). */
  readonly tags?: readonly string[];
}

export interface GeneratorToolSpec {
  readonly kind: "generator";
  /** URL slug: `/tools/<id>`. Must not collide with a studio or utility id. */
  readonly id: string;
  /** Engine id in `core/tools/engines`. */
  readonly engine: string;
  readonly category: ToolCategoryId;
  readonly name: ToolLocaleText;
  /** One sentence for search snippets and the page `<meta description>`; never shown as UI copy. */
  readonly summary: ToolLocaleText;
  /** Search-intent page title, e.g. "CSS 背景图案生成器". */
  readonly seoTitle: ToolLocaleText;
  readonly keywords: readonly string[];
  readonly previewAspect: ToolPreviewAspect;
  /** First preset is the tool's default state. At least one. */
  readonly presets: readonly ToolPresetSpec[];
}

/** One tile on the `/tools` wall. */
export interface ToolCardItem {
  readonly key: string;
  readonly href: string;
  readonly kind: "preset" | "studio" | "utility";
  readonly category: ToolCategoryId;
  /** Preset name, or the tool name for studios and utilities. */
  readonly title: ToolLocaleText;
  /** The generator this card belongs to; equals `title` for studios and utilities. */
  readonly toolName: ToolLocaleText;
  readonly aspect: ToolPreviewAspect;
  readonly cover: ToolRender;
  readonly tags: readonly string[];
  /** Class name for the card's "Copy CSS" button; absent for studios, which have no single snippet. */
  readonly exportName?: string;
}

/** Static cover for tools whose wall card is not computed by an engine. */
export interface StaticCover {
  readonly stage: readonly CssDeclaration[];
  readonly subject?: { readonly declarations: readonly CssDeclaration[]; readonly text?: string };
  readonly tone: "light" | "dark";
}
