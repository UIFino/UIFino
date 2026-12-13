import { buildGlobalSearchItems } from "@/core/search";
import { CATALOG_ITEMS } from "./catalog";
import { BLOCK_ENTRIES, BLOCKS_LISTED, findBlockCategory } from "./blocks";
import { STYLE_ITEMS } from "./styles";
import { TEMPLATE_ITEMS } from "./templates";
import { VIDEO_CARD_ITEMS } from "./videos";

function blockSearchEntries() {
  if (!BLOCKS_LISTED) {
    return [];
  }
  return BLOCK_ENTRIES.flatMap(({ meta }) => {
    const category = findBlockCategory(meta.category);
    return category
      ? [
          {
            id: meta.name,
            name: meta.title.en,
            nameZh: meta.title.zh,
            tags: meta.tags,
            categoryId: category.id,
            categoryName: category.title.en,
            categoryNameZh: category.title.zh,
            assetType: category.kind
          }
        ]
      : [];
  });
}

export function getAllSearchableItems() {
  return buildGlobalSearchItems(
    CATALOG_ITEMS,
    blockSearchEntries(),
    TEMPLATE_ITEMS,
    STYLE_ITEMS,
    VIDEO_CARD_ITEMS.map((v) => ({
      id: v.id,
      layer: v.layer,
      title: v.title,
      tags: v.tags,
      duration: v.duration
    }))
  );
}
