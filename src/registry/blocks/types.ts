import type { ComponentType } from "react";
import type { ThemeMode } from "@/core/tokens";

export type BlockLang = "en" | "zh";
export type BlockKind = "section" | "block" | "motion";

export interface LocalizedText {
  readonly en: string;
  readonly zh: string;
}

/** Props every example accepts. Examples are the code users copy, so this stays tiny. */
export interface BlockExampleProps {
  readonly lang?: BlockLang;
}

export interface BlockMeta {
  /** Registry item name, unique across all categories, kebab-case. Also the folder name. */
  readonly name: string;
  readonly category: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly tags: readonly string[];
  /** The page this block borrows its layout from. */
  readonly reference?: { readonly url: string; readonly note?: string };
  readonly defaultSkin?: string;
  readonly defaultMode?: ThemeMode;
}

export type BlockExampleModule = { readonly default: ComponentType<BlockExampleProps> };

/** Labels for the example files every block may ship. Other ids are shown as-is. */
export const EXAMPLE_LABELS: Readonly<Record<string, LocalizedText>> = {
  default: { en: "Default", zh: "默认" },
  loading: { en: "Loading", zh: "加载中" },
  empty: { en: "Empty", zh: "空状态" },
  error: { en: "Error", zh: "出错" }
};

export interface BlockEntry {
  readonly meta: BlockMeta;
  readonly examples: Readonly<Record<string, () => Promise<BlockExampleModule>>>;
}

export interface BlockCategory {
  readonly id: string;
  readonly kind: BlockKind;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
}

/** A shadcn `registry:block` item exactly as served at /r/blocks/<name>.json. */
export interface BlockRegistryItem {
  readonly $schema: string;
  readonly name: string;
  readonly type: "registry:block";
  readonly title: string;
  readonly description: string;
  readonly categories: readonly string[];
  readonly dependencies: readonly string[];
  readonly registryDependencies: readonly string[];
  readonly files: readonly {
    readonly path: string;
    readonly content: string;
    readonly type: "registry:component";
    readonly target: string;
  }[];
}
