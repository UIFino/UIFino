import { buildGlobalSearchItems, type McpRegistrySnapshot } from "@/core/search";
import { CATALOG_ITEMS } from "./catalog";
import { getAllComponentsFlat } from "./components";
import { STYLE_ITEMS } from "./styles";
import { TEMPLATE_ITEMS } from "./templates";
import { BG_PRESETS, SHADOW_PRESETS } from "./tools";
import { VIDEO_CARD_ITEMS } from "./videos";

export function getMcpRegistrySnapshot(): McpRegistrySnapshot {
  return {
    brands: CATALOG_ITEMS,
    assets: getAllComponentsFlat(),
    templates: TEMPLATE_ITEMS.map((tpl) => ({
      id: tpl.id,
      kind: tpl.kind,
      scene: tpl.scene,
      category: tpl.category,
      name: tpl.name,
      nameZh: tpl.nameZh,
      skinId: tpl.skinId,
      compatibleSkinIds: tpl.compatibleSkinIds,
      routes: tpl.routes,
      descEn: tpl.descEn,
      descZh: tpl.descZh
    })),
    bgPresets: BG_PRESETS,
    shadowPresets: SHADOW_PRESETS
  };
}

export function getAllSearchableItems() {
  return buildGlobalSearchItems(
    CATALOG_ITEMS,
    getAllComponentsFlat(),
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
