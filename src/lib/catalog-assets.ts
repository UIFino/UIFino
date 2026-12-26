import { DEFAULT_CATALOG_CDN_BASE, resolveCatalogAssetUrl } from "@/core/catalog-assets";

/**
 * Resolves a catalog image path to its runtime URL.
 *
 * - In production builds, defaults to the Cloudflare R2 CDN (`https://assets.uifino.com`)
 *   so browsers hit Cloudflare's edge directly with zero Worker proxy overhead.
 * - In local development (`pnpm dev`), stays site-relative (`/catalog/...`) unless
 *   `NEXT_PUBLIC_CATALOG_ASSET_BASE` is explicitly set, allowing freshly captured local
 *   files in `public/catalog/` to take precedence while `next.config.ts` transparently
 *   falls back to `https://assets.uifino.com/catalog/*` for already-migrated sites.
 */
function resolveRuntimeCatalogBase(): string {
  const explicit = process.env.NEXT_PUBLIC_CATALOG_ASSET_BASE;
  if (explicit !== undefined && explicit.trim() !== "") {
    return explicit;
  }
  return process.env.NODE_ENV === "production" ? DEFAULT_CATALOG_CDN_BASE : "";
}

export function catalogAssetUrl(assetPath: string): string {
  return resolveCatalogAssetUrl(assetPath, { assetBase: resolveRuntimeCatalogBase() });
}
