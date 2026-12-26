/**
 * Pure URL resolution for UIFino design-catalog images hosted in Cloudflare R2.
 *
 * Rules:
 * - Website catalog paths (`/catalog/<website>/...`) are prefixed with the CDN base
 *   when `assetBase` is configured (e.g. `https://assets.uifino.com`).
 * - Lightweight mobile app captures (`/catalog/apps/...`) remain site-local in `public/`
 *   and are never rewritten to the website CDN.
 * - External URLs (`http://`, `https://`, `data:`) and non-catalog paths pass through unchanged.
 */

export const DEFAULT_CATALOG_CDN_BASE = "https://assets.uifino.com";

export interface ResolveCatalogAssetOptions {
  /** Base origin for remote catalog assets (empty string keeps site-relative paths). */
  readonly assetBase?: string;
}

function normalizeBase(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed.toLowerCase() === "local") return "";
  return trimmed.replace(/\/+$/, "");
}

export function isWebsiteCatalogAssetPath(assetPath: string): boolean {
  if (!assetPath.startsWith("/catalog/")) return false;
  if (assetPath.startsWith("/catalog/apps/")) return false;
  return true;
}

export function resolveCatalogAssetUrl(
  assetPath: string,
  options: ResolveCatalogAssetOptions = {}
): string {
  if (!assetPath) return assetPath;
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;
  if (!isWebsiteCatalogAssetPath(assetPath)) return assetPath;

  const base = normalizeBase(options.assetBase);
  if (!base) return assetPath;
  return `${base}${assetPath}`;
}
