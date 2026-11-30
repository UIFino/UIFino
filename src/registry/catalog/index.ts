import type { CatalogBrandSpec } from "@/core/design-md";
import { arcSearchSpec } from "./apps/arc-search";
import { flightyAppSpec } from "./apps/flighty";
import { lumaAppSpec } from "./apps/luma-app";
import { mercuryAppSpec } from "./apps/mercury-app";
import { airbnbSpec } from "./websites/airbnb";
import { airbyteSpec } from "./websites/airbyte";
import { anyscaleSpec } from "./websites/anyscale";
import { axiomSpec } from "./websites/axiom";
import { basetenSpec } from "./websites/baseten";
import { betterstackSpec } from "./websites/betterstack";
import { braintrustSpec } from "./websites/braintrust";
import { brexSpec } from "./websites/brex";
import { calComSpec } from "./websites/cal-com";
import { cerebrasSpec } from "./websites/cerebras";
import { checklySpec } from "./websites/checkly";
import { claudeSpec } from "./websites/claude";
import { clerkSpec } from "./websites/clerk";
import { clickhouseSpec } from "./websites/clickhouse";
import { cloudflareWorkersSpec } from "./websites/cloudflare-workers";
import { cockroachdbSpec } from "./websites/cockroachdb";
import { cohereSpec } from "./websites/cohere";
import { convexSpec } from "./websites/convex";
import { coolifySpec } from "./websites/coolify";
import { cosmosSpec } from "./websites/cosmos";
import { craftSpec } from "./websites/craft";
import { cursorSpec } from "./websites/cursor";
import { daggerSpec } from "./websites/dagger";
import { dagsterSpec } from "./websites/dagster";
import { daylightComputerSpec } from "./websites/daylight-computer";
import { dbtLabsSpec } from "./websites/dbt-labs";
import { devinSpec } from "./websites/devin";
import { dragonflySpec } from "./websites/dragonfly";
import { drizzleSpec } from "./websites/drizzle";
import { dubSpec } from "./websites/dub";
import { elevenlabsSpec } from "./websites/elevenlabs";
import { encoreSpec } from "./websites/encore";
import { evidenceSpec } from "./websites/evidence";
import { exaSpec } from "./websites/exa";
import { fireworksAiSpec } from "./websites/fireworks-ai";
import { fivetranSpec } from "./websites/fivetran";
import { flightySpec } from "./websites/flighty";
import { flyIoSpec } from "./websites/fly-io";
import { framerSpec } from "./websites/framer";
import { ghostSpec } from "./websites/ghost";
import { groqSpec } from "./websites/groq";
import { hashnodeSpec } from "./websites/hashnode";
import { hasuraSpec } from "./websites/hasura";
import { heliconeSpec } from "./websites/helicone";
import { hexSpec } from "./websites/hex";
import { huggingfaceSpec } from "./websites/huggingface";
import { inngestSpec } from "./websites/inngest";
import { langfuseSpec } from "./websites/langfuse";
import { layersSpec } from "./websites/layers";
import { lemonSqueezySpec } from "./websites/lemon-squeezy";
import { lightdashSpec } from "./websites/lightdash";
import { linearSpec } from "./websites/linear";
import { lumaSpec } from "./websites/luma";
import { mercurySpec } from "./websites/mercury";
import { metabaseSpec } from "./websites/metabase";
import { midjourneySpec } from "./websites/midjourney";
import { milvusSpec } from "./websites/milvus";
import { mintlifySpec } from "./websites/mintlify";
import { mistralSpec } from "./websites/mistral";
import { modalSpec } from "./websites/modal";
import { motherduckSpec } from "./websites/motherduck";
import { neonSpec } from "./websites/neon";
import { ngrokSpec } from "./websites/ngrok";
import { northflankSpec } from "./websites/northflank";
import { nothingSpec } from "./websites/nothing";
import { notionSpec } from "./websites/notion";
import { ollamaSpec } from "./websites/ollama";
import { perplexitySpec } from "./websites/perplexity";
import { pineconeSpec } from "./websites/pinecone";
import { plainSpec } from "./websites/plain";
import { planetscaleSpec } from "./websites/planetscale";
import { polarSpec } from "./websites/polar";
import { posthogSpec } from "./websites/posthog";
import { prefectSpec } from "./websites/prefect";
import { prismaSpec } from "./websites/prisma";
import { pulumiSpec } from "./websites/pulumi";
import { radixUiSpec } from "./websites/radix-ui";
import { railwaySpec } from "./websites/railway";
import { rampSpec } from "./websites/ramp";
import { raycastSpec } from "./websites/raycast";
import { renderSpec } from "./websites/render";
import { resendSpec } from "./websites/resend";
import { shadcnUiSpec } from "./websites/shadcn-ui";
import { signozSpec } from "./websites/signoz";
import { spaceliftSpec } from "./websites/spacelift";
import { stripeSpec } from "./websites/stripe";
import { substackSpec } from "./websites/substack";
import { supabaseSpec } from "./websites/supabase";
import { superhumanSpec } from "./websites/superhuman";
import { tailscaleSpec } from "./websites/tailscale";
import { tailwindcssSpec } from "./websites/tailwindcss";
import { teenageEngineeringSpec } from "./websites/teenage-engineering";
import { timescaleSpec } from "./websites/timescale";
import { tinybirdSpec } from "./websites/tinybird";
import { togetherAiSpec } from "./websites/together-ai";
import { triggerDevSpec } from "./websites/trigger-dev";
import { tursoSpec } from "./websites/turso";
import { upstashSpec } from "./websites/upstash";
import { v0Spec } from "./websites/v0";
import { vercelSpec } from "./websites/vercel";
import { weaviateSpec } from "./websites/weaviate";
import { wiseSpec } from "./websites/wise";
import { workosSpec } from "./websites/workos";
import { xataSpec } from "./websites/xata";
import { zeaburSpec } from "./websites/zeabur";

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
  airbyteSpec,
  anyscaleSpec,
  axiomSpec,
  basetenSpec,
  betterstackSpec,
  braintrustSpec,
  brexSpec,
  calComSpec,
  cerebrasSpec,
  checklySpec,
  clerkSpec,
  clickhouseSpec,
  cloudflareWorkersSpec,
  cockroachdbSpec,
  cohereSpec,
  convexSpec,
  coolifySpec,
  cosmosSpec,
  craftSpec,
  cursorSpec,
  daggerSpec,
  dagsterSpec,
  daylightComputerSpec,
  dbtLabsSpec,
  devinSpec,
  dragonflySpec,
  drizzleSpec,
  dubSpec,
  elevenlabsSpec,
  encoreSpec,
  evidenceSpec,
  exaSpec,
  fireworksAiSpec,
  fivetranSpec,
  flightySpec,
  flyIoSpec,
  framerSpec,
  ghostSpec,
  groqSpec,
  hashnodeSpec,
  hasuraSpec,
  heliconeSpec,
  hexSpec,
  huggingfaceSpec,
  inngestSpec,
  langfuseSpec,
  layersSpec,
  lemonSqueezySpec,
  lightdashSpec,
  lumaSpec,
  mercurySpec,
  metabaseSpec,
  midjourneySpec,
  milvusSpec,
  mintlifySpec,
  mistralSpec,
  modalSpec,
  motherduckSpec,
  neonSpec,
  ngrokSpec,
  northflankSpec,
  nothingSpec,
  ollamaSpec,
  perplexitySpec,
  pineconeSpec,
  plainSpec,
  planetscaleSpec,
  polarSpec,
  posthogSpec,
  prefectSpec,
  prismaSpec,
  pulumiSpec,
  radixUiSpec,
  railwaySpec,
  rampSpec,
  renderSpec,
  shadcnUiSpec,
  signozSpec,
  spaceliftSpec,
  substackSpec,
  superhumanSpec,
  tailscaleSpec,
  tailwindcssSpec,
  teenageEngineeringSpec,
  timescaleSpec,
  tinybirdSpec,
  togetherAiSpec,
  triggerDevSpec,
  tursoSpec,
  upstashSpec,
  v0Spec,
  weaviateSpec,
  wiseSpec,
  workosSpec,
  xataSpec,
  zeaburSpec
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
