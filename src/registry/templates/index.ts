import { obsidianSaasKit } from "./obsidian-saas-kit/meta";
import { parchmentAgentDesk } from "./parchment-agent-desk/meta";
import { passkeyAuthPage } from "./passkey-auth-page/meta";
import { tieredPricingPage } from "./tiered-pricing-page/meta";
import type { StarterTemplateSpec } from "./_taxonomy";

export * from "./_taxonomy";
export * from "./details";
export * from "./specimen";
export * from "./live-sandbox";

/**
 * Only self-contained, verified multi-file templates with real project source
 * and live sandbox components are published on the public shelf.
 * Maintained automatically by `.agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs`.
 */
export const TEMPLATE_ITEMS: readonly StarterTemplateSpec[] = [
  obsidianSaasKit,
  parchmentAgentDesk,
  tieredPricingPage,
  passkeyAuthPage
];

export function findTemplateById(id: string): StarterTemplateSpec | undefined {
  return TEMPLATE_ITEMS.find((tpl) => tpl.id === id);
}

export function findTemplatesForSkin(skinId: string): readonly StarterTemplateSpec[] {
  const clean = skinId.trim();
  if (!clean) return [];
  const exact = TEMPLATE_ITEMS.filter((tpl) => tpl.skinId === clean);
  const compatible = TEMPLATE_ITEMS.filter(
    (tpl) => tpl.skinId !== clean && Boolean(tpl.compatibleSkinIds?.includes(clean))
  );
  return [...exact, ...compatible];
}

export function findTemplatesForBlock(blockId: string): readonly StarterTemplateSpec[] {
  const clean = blockId.trim();
  if (!clean) return [];
  return TEMPLATE_ITEMS.filter((tpl) =>
    Boolean(tpl.detailOverride?.includedBlocks?.some((b) => b.id === clean))
  );
}
