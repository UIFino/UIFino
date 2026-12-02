import type {
  AssetCard,
  AssetCatalog,
  AssetDelivery,
  AssetKind,
  DeliveryOptions
} from "@/core/ai-delivery";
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

function buildCards(): readonly AssetCard[] {
  return [
    ...listBrandCards(),
    ...listStyleCards(),
    ...listBlockCards(),
    ...listTemplateCards(),
    ...listVideoCards()
  ];
}

let cachedCards: readonly AssetCard[] | undefined;

/** The whole public shelf as the AI delivery layer sees it, built once per server instance. */
export function getAiAssetCatalog(): AssetCatalog {
  cachedCards ??= buildCards();
  return {
    cards: cachedCards,
    deliver: async (kind, id, options) => DELIVERERS[kind](id, options)
  };
}
