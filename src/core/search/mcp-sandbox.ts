import { SITE_ORIGIN } from "@/core/site";
import type { McpQueryFilter, McpQueryResult, McpRegistrySnapshot } from "./types";

const STYLE_TAG_MAP: Record<string, readonly string[]> = {
  "dark-minimal": ["dark", "minimal", "hairline", "saas", "linear", "vercel"],
  "warm-editorial": ["warm", "editorial", "serif", "ai", "claude"],
  "monochrome-devtools": ["devtools", "monochrome", "cli", "code", "sharp", "vercel"],
  "fintech-clean": ["fintech", "clean", "pricing", "light", "stripe"]
};

const LAYOUT_TEMPLATE_SCENES: Record<string, readonly string[]> = {
  "split-hero": ["saas", "landing"],
  "bento-grid": ["saas", "landing"],
  "3-tier-divided": ["pricing", "saas"],
  "auth-card": ["auth", "saas"],
  "data-table": ["admin", "overview", "ai-studio"]
};

export function queryMcpSandbox(
  snapshot: McpRegistrySnapshot,
  filter: McpQueryFilter = {}
): McpQueryResult {
  const query = filter.query ?? "";
  const style = filter.style ?? "all";
  const layout = filter.layout ?? "all";
  const assetType = filter.assetType ?? "all";

  const terms = query
    .toLowerCase()
    .split(/[\s,;/]+/)
    .filter(Boolean);
  const styleTokens = STYLE_TAG_MAP[style] ?? [];
  const layoutScenes = LAYOUT_TEMPLATE_SCENES[layout] ?? [];

  const matchedBrands = snapshot.brands.filter((b) => {
    const hay = [b.name, b.category, b.kind, ...b.tags, b.summaryEn, b.summaryZh]
      .join(" ")
      .toLowerCase();
    const styleOk =
      !styleTokens.length || styleTokens.some((st) => b.tags.includes(st) || hay.includes(st));
    const queryOk = !terms.length || terms.every((t) => hay.includes(t));
    return styleOk && queryOk;
  });

  const matchedAssets = snapshot.assets.filter((a) => {
    const typeOk = assetType === "all" || a.assetType === assetType;
    const layoutOk = layout === "all" || a.layout === layout;
    const hay = [a.name, a.subcat, a.assetType, a.layout, ...a.tags, a.descEn, a.descZh]
      .join(" ")
      .toLowerCase();
    const styleOk =
      !styleTokens.length || styleTokens.some((st) => a.tags.includes(st) || hay.includes(st));
    const queryOk = !terms.length || terms.some((t) => hay.includes(t));
    return typeOk && layoutOk && (styleOk || queryOk) && (!terms.length || queryOk);
  });

  const allTemplates = snapshot.templates ?? [];
  const scoredTemplates = allTemplates
    .map((tpl) => {
      const hay = [
        tpl.id,
        tpl.name,
        tpl.nameZh,
        tpl.kind,
        tpl.scene,
        tpl.category,
        tpl.skinId,
        ...(tpl.compatibleSkinIds ?? []),
        ...tpl.routes,
        tpl.descEn,
        tpl.descZh
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      if (layoutScenes.includes(tpl.scene)) score += 3;
      if (styleTokens.some((st) => hay.includes(st))) score += 2;
      for (const term of terms) {
        if (hay.includes(term)) score += 3;
      }
      return { tpl, score };
    })
    .filter((entry) => entry.score > 0 || (terms.length === 0 && style === "all" && layout === "all"))
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.tpl);

  const brandsFinal = matchedBrands.length ? matchedBrands.slice(0, 4) : snapshot.brands.slice(0, 2);
  const assetsFinal = matchedAssets.length ? matchedAssets.slice(0, 6) : snapshot.assets.slice(0, 4);
  const templatesFinal = scoredTemplates.length
    ? scoredTemplates.slice(0, 3)
    : allTemplates.slice(0, 2);

  const recommendedTool =
    style === "warm-editorial"
      ? (snapshot.bgPresets[4] ?? snapshot.bgPresets[0])
      : style === "fintech-clean"
        ? (snapshot.bgPresets[3] ?? snapshot.bgPresets[0])
        : snapshot.bgPresets[0];
  const recommendedShadow = snapshot.shadowPresets[1] ?? snapshot.shadowPresets[0];

  const payload = {
    protocol: "uifino-mcp/1.0",
    scope: ["catalog", "styles", "sections", "blocks", "motion", "templates", "tools"],
    matched_templates: templatesFinal.map((tpl) => ({
      id: tpl.id,
      kind: tpl.kind,
      scene: tpl.scene,
      routes: tpl.routes,
      registry: `/r/tpl-${tpl.id}.json`,
      shadcnCli: `npx shadcn@latest add ${SITE_ORIGIN}/r/tpl-${tpl.id}.json`,
      downloadZip: `/api/templates/${tpl.id}/download`
    })),
    matched_design_md: brandsFinal.map((b) => ({
      slug: b.slug,
      platform: b.kind,
      registry: `/r/design-${b.id}.json`,
      accent: b.dark.accent,
      defaultRadius: b.defaultRadius
    })),
    matched_components: assetsFinal.map((a) => ({
      id: `${a.categoryId}/${a.id}`,
      type: a.assetType,
      layout: a.layout,
      registry: `/r/${a.id}.json`
    })),
    surface_preset: {
      background: recommendedTool?.id ?? "linear-grid",
      elevation: recommendedShadow?.id ?? "linear-panel"
    }
  };

  return {
    brands: brandsFinal,
    assets: assetsFinal,
    templates: templatesFinal,
    toolPreset: recommendedTool,
    shadowPreset: recommendedShadow,
    jsonPayload: JSON.stringify(payload, null, 2)
  };
}
