import type {
  AssetCard,
  AssetCatalog,
  AssetDelivery,
  AssetKind,
  DeliveryOptions
} from "@/core/ai-delivery";
import { BLOCKS_LISTED } from "../blocks";
import { deliverBlock, listBlockCards } from "./block";
import { deliverBrand, listBrandCards } from "./brand";
import { deliverStyle, listStyleCards } from "./style";
import { deliverTemplate, listTemplateCards } from "./template";
import { deliverVideo, listVideoCards } from "./video";

export { buildAiMarkdownPath } from "./shared";

type Deliverer = (id: string, options?: DeliveryOptions) => AssetDelivery | undefined;

/**
 * One adapter per asset kind. Adding a kind (or swapping the source registry of
 * an existing one) only touches this table and its adapter file.
 */
const DELIVERERS: Readonly<Record<AssetKind, Deliverer>> = {
  brand: deliverBrand,
  style: deliverStyle,
  component: deliverBlock,
  template: deliverTemplate,
  video: deliverVideo
};

interface Shelf {
  readonly cards: readonly AssetCard[];
  readonly delisted: readonly AssetCard[];
}

function buildShelf(): Shelf {
  const blocks = listBlockCards();
  return {
    cards: [
      ...listBrandCards(),
      ...listStyleCards(),
      ...(BLOCKS_LISTED ? blocks : []),
      ...listTemplateCards(),
      ...listVideoCards()
    ],
    delisted: BLOCKS_LISTED ? [] : blocks
  };
}

let cachedShelf: Shelf | undefined;

/** The whole public shelf as the AI delivery layer sees it, built once per server instance. */
export function getAiAssetCatalog(): AssetCatalog {
  cachedShelf ??= buildShelf();
  return {
    cards: cachedShelf.cards,
    delisted: cachedShelf.delisted,
    deliver: async (kind, id, options) => DELIVERERS[kind](id, options)
  };
}
