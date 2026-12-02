import { buildGlobalSearchItems } from "@/core/search";
import { CATALOG_ITEMS } from "./catalog";
import { getAllComponentsFlat } from "./components";
import { STYLE_ITEMS } from "./styles";
import { TEMPLATE_ITEMS } from "./templates";
import { VIDEO_ITEMS } from "./videos";

export function getAllSearchableItems() {
  return buildGlobalSearchItems(
    CATALOG_ITEMS,
    getAllComponentsFlat(),
    TEMPLATE_ITEMS,
    STYLE_ITEMS,
    VIDEO_ITEMS
  );
}
