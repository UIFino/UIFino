import type { AssetCard, AssetDelivery, AssetFile, AssetPreview } from "@/core/ai-delivery";
import { type CatalogBrandSpec, compileBrandDesignMd, compileBrandTokensCss } from "@/core/design-md";
import { CATALOG_ITEMS, findCatalogBrandById } from "../catalog";
import { BRAND_PREVIEW_THUMBS } from "./previews.generated";
import { buildAiMarkdownPath, buildInstall, buildPreview, bulletList } from "./shared";

function registryName(brand: CatalogBrandSpec): string {
  return `design-${brand.id}`;
}

/**
 * A website shows its home page capture, shrunk ahead of time for the model.
 * An app shows its App Store screens as they are (each well under the inline
 * image limit), cover screen first, so the agent can page through the journey.
 */
function previewsOf(brand: CatalogBrandSpec): AssetPreview[] {
  const capture = brand.appCapture;
  if (capture) {
    const cover = capture.screens.find((screen) => screen.id === capture.coverScreenId);
    const ordered = cover ? [cover, ...capture.screens.filter((screen) => screen !== cover)] : capture.screens;
    return ordered.flatMap((screen) =>
      buildPreview(
        screen === cover ? "cover" : `screen-${screen.id}`,
        `${brand.name} app, ${screen.titleEn} screen${screen.partial ? " (top part)" : ""}`,
        screen.img,
        { theme: screen.theme }
      )
    );
  }
  const thumb = BRAND_PREVIEW_THUMBS[brand.id];
  return buildPreview("cover", `${brand.name} home page screenshot`, thumb?.path, {
    ...(thumb ? { bytes: thumb.bytes } : {})
  });
}

function toCard(brand: CatalogBrandSpec): AssetCard {
  return {
    ref: `brand/${brand.id}`,
    kind: "brand",
    id: brand.id,
    name: brand.name,
    nameZh: brand.name,
    summary: brand.summaryEn,
    summaryZh: brand.summaryZh,
    tags: brand.tags,
    facets: { category: brand.category, platform: brand.kind },
    pagePath: `/catalog/${brand.id}`,
    markdownPath: buildAiMarkdownPath("catalog", brand.id),
    registryName: registryName(brand),
    previews: previewsOf(brand)
  };
}

function buildBrief(brand: CatalogBrandSpec): string {
  return [
    "## How to use",
    "",
    "1. Save `DESIGN.md` at the project root and import `tokens.css` once in the global stylesheet.",
    "2. Point the agent at it: add the line `Read ./DESIGN.md before any UI work.` to `AGENTS.md` or `CLAUDE.md`. No coding tool picks up a root `DESIGN.md` on its own.",
    `3. Treat it as the look of ${brand.name}, not its content: reuse the tokens, spacing and component rules, never the logo, copy or trademarks.`,
    "",
    ...bulletList("Good for", brand.goodForEn),
    ...bulletList("Not for", brand.notForEn)
  ].join("\n");
}

export function listBrandCards(): AssetCard[] {
  return CATALOG_ITEMS.map(toCard);
}

export function deliverBrand(id: string): AssetDelivery | undefined {
  const brand = findCatalogBrandById(id);
  if (!brand) {
    return undefined;
  }
  const files: AssetFile[] = [
    { path: "DESIGN.md", role: "doc", content: compileBrandDesignMd(brand) },
    { path: `styles/${brand.id}-tokens.css`, role: "styles", content: compileBrandTokensCss(brand) }
  ];
  return {
    card: toCard(brand),
    appliedOptions: {},
    options: [],
    brief: buildBrief(brand),
    files,
    primaryPaths: files.map((file) => file.path),
    dependencies: [],
    install: buildInstall({ kind: "brand", id: brand.id, registryName: registryName(brand) })
  };
}
