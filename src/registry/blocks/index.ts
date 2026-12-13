import { BLOCK_ENTRIES } from "./_generated";
import { BLOCK_CATEGORIES } from "./categories";
import { LEGACY_COMPONENTS } from "./legacy";
import type { BlockCategory, BlockEntry, BlockMeta } from "./types";

export * from "./types";
export { BLOCK_CATEGORIES, BLOCK_KIND_LABELS } from "./categories";
export { LEGACY_COMPONENTS } from "./legacy";
export { BLOCKS_LISTED } from "./shelf";
export { BLOCK_ENTRIES };

export interface BlockCategoryGroup {
  readonly category: BlockCategory;
  readonly blocks: readonly BlockMeta[];
}

export function blocksInCategory(categoryId: string): readonly BlockEntry[] {
  return BLOCK_ENTRIES.filter((entry) => entry.meta.category === categoryId);
}

export function findBlock(name: string): BlockEntry | undefined {
  return BLOCK_ENTRIES.find((entry) => entry.meta.name === name);
}

/** Resolves a v4 block name or a v3 component id. */
export function resolveBlockName(nameOrLegacyId: string): string | undefined {
  if (findBlock(nameOrLegacyId)) return nameOrLegacyId;
  const mapped = LEGACY_COMPONENTS[nameOrLegacyId]?.name;
  return mapped && findBlock(mapped) ? mapped : undefined;
}

export function findBlockCategory(id: string): BlockCategory | undefined {
  return BLOCK_CATEGORIES.find((category) => category.id === id);
}

/** Categories that have at least one block, in catalogue order. Empty categories never show. */
export function listBlockCategoryGroups(): readonly BlockCategoryGroup[] {
  return BLOCK_CATEGORIES.map((category) => ({
    category,
    blocks: blocksInCategory(category.id).map((entry) => entry.meta)
  })).filter((group) => group.blocks.length > 0);
}

/** Static cover written by `scripts/blocks/shoot.mjs --covers`. */
export function blockCoverPath(name: string, mode: "light" | "dark"): string {
  return `/blocks/covers/${name}-${mode}.webp`;
}
