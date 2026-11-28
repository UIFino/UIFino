import type { CatalogBrandSpec } from "@/core/design-md";
import { arcSearchSpec } from "./apps/arc-search";
import { flightyAppSpec } from "./apps/flighty";
import { lumaAppSpec } from "./apps/luma-app";
import { mercuryAppSpec } from "./apps/mercury-app";
import { airbnbSpec } from "./websites/airbnb";
import { brexSpec } from "./websites/brex";
import { calComSpec } from "./websites/cal-com";
import { claudeSpec } from "./websites/claude";
import { cosmosSpec } from "./websites/cosmos";
import { craftSpec } from "./websites/craft";
import { cursorSpec } from "./websites/cursor";
import { daylightComputerSpec } from "./websites/daylight-computer";
import { dubSpec } from "./websites/dub";
import { elevenlabsSpec } from "./websites/elevenlabs";
import { exaSpec } from "./websites/exa";
import { flightySpec } from "./websites/flighty";
import { framerSpec } from "./websites/framer";
import { ghostSpec } from "./websites/ghost";
import { hashnodeSpec } from "./websites/hashnode";
import { layersSpec } from "./websites/layers";
import { lemonSqueezySpec } from "./websites/lemon-squeezy";
import { linearSpec } from "./websites/linear";
import { lumaSpec } from "./websites/luma";
import { mercurySpec } from "./websites/mercury";
import { midjourneySpec } from "./websites/midjourney";
import { mintlifySpec } from "./websites/mintlify";
import { mistralSpec } from "./websites/mistral";
import { neonSpec } from "./websites/neon";
import { nothingSpec } from "./websites/nothing";
import { notionSpec } from "./websites/notion";
import { perplexitySpec } from "./websites/perplexity";
import { plainSpec } from "./websites/plain";
import { planetscaleSpec } from "./websites/planetscale";
import { polarSpec } from "./websites/polar";
import { posthogSpec } from "./websites/posthog";
import { railwaySpec } from "./websites/railway";
import { rampSpec } from "./websites/ramp";
import { raycastSpec } from "./websites/raycast";
import { resendSpec } from "./websites/resend";
import { stripeSpec } from "./websites/stripe";
import { substackSpec } from "./websites/substack";
import { supabaseSpec } from "./websites/supabase";
import { superhumanSpec } from "./websites/superhuman";
import { teenageEngineeringSpec } from "./websites/teenage-engineering";
import { triggerDevSpec } from "./websites/trigger-dev";
import { tursoSpec } from "./websites/turso";
import { v0Spec } from "./websites/v0";
import { vercelSpec } from "./websites/vercel";
import { wiseSpec } from "./websites/wise";

export * from "./_taxonomy";
export * from "./portrait";

export const WEBSITE_CATALOG_ITEMS: readonly CatalogBrandSpec[] = [
  linearSpec,
  claudeSpec,
  vercelSpec,
  stripeSpec,
  raycastSpec,
  supabaseSpec,
  notionSpec,
  resendSpec,
  airbnbSpec,
  brexSpec,
  calComSpec,
  cosmosSpec,
  craftSpec,
  cursorSpec,
  daylightComputerSpec,
  dubSpec,
  elevenlabsSpec,
  exaSpec,
  flightySpec,
  framerSpec,
  ghostSpec,
  hashnodeSpec,
  layersSpec,
  lemonSqueezySpec,
  lumaSpec,
  mercurySpec,
  midjourneySpec,
  mintlifySpec,
  mistralSpec,
  neonSpec,
  nothingSpec,
  perplexitySpec,
  plainSpec,
  planetscaleSpec,
  polarSpec,
  posthogSpec,
  railwaySpec,
  rampSpec,
  substackSpec,
  superhumanSpec,
  teenageEngineeringSpec,
  triggerDevSpec,
  tursoSpec,
  v0Spec,
  wiseSpec
];

export const APP_CATALOG_ITEMS: readonly CatalogBrandSpec[] = [
  arcSearchSpec,
  flightyAppSpec,
  lumaAppSpec,
  mercuryAppSpec
];

export const CATALOG_ITEMS: readonly CatalogBrandSpec[] = [
  ...WEBSITE_CATALOG_ITEMS,
  ...APP_CATALOG_ITEMS
];

export function findCatalogBrandById(id: string): CatalogBrandSpec | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}
