import { BLOCK_REGISTRY_ITEMS } from "./_items.generated";
import { resolveBlockName } from "./index";
import type { BlockRegistryItem } from "./types";

/**
 * Block delivery for server code (MCP, llms.txt, registry routes). Not for client components:
 * importing this bundles every block's source.
 */
export function getBlockRegistryItem(nameOrLegacyId: string): BlockRegistryItem | undefined {
  const name = resolveBlockName(nameOrLegacyId.replace(/\.json$/i, ""));
  return name ? BLOCK_REGISTRY_ITEMS[name] : undefined;
}

export function listBlockRegistryItems(): readonly BlockRegistryItem[] {
  return Object.values(BLOCK_REGISTRY_ITEMS);
}
