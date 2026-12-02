import { BLOCK_ENTRIES } from "./_generated";
import type { BlockEntry } from "./types";

export * from "./types";
export { BLOCK_CATEGORIES } from "./categories";
export { BLOCK_ENTRIES };

export function blocksInCategory(categoryId: string): readonly BlockEntry[] {
  return BLOCK_ENTRIES.filter((entry) => entry.meta.category === categoryId);
}

export function findBlock(name: string): BlockEntry | undefined {
  return BLOCK_ENTRIES.find((entry) => entry.meta.name === name);
}
