/**
 * Single source of truth for the public production identity of the site.
 *
 * Every absolute link the product hands to people or AI agents (canonical URLs,
 * sitemap entries, MCP endpoints, shadcn install commands, AI recipes) must be
 * built from these constants, so a domain change only touches this file.
 */

/** Public production origin without a trailing slash. */
export const SITE_ORIGIN = "https://uifino.com";

/** Brand name used in titles, Open Graph `site_name` and structured data. */
export const SITE_NAME = "UIFino";

/** Streamable HTTP MCP endpoint path served by `src/app/api/mcp/route.ts`. */
export const MCP_ENDPOINT_PATH = "/api/mcp";

/** Absolute MCP endpoint that AI clients should be configured with. */
export const MCP_ENDPOINT_URL = `${SITE_ORIGIN}${MCP_ENDPOINT_PATH}`;

/** shadcn-compatible registry index served by `src/app/r/registry.json/route.ts`. */
export const SHADCN_REGISTRY_INDEX_PATH = "/r/registry.json";

/** Builds an absolute shadcn registry item URL, e.g. `https://uifino.com/r/tpl-x.json`. */
export function buildRegistryItemUrl(itemPath: string): string {
  const trimmed = itemPath.startsWith("/") ? itemPath.slice(1) : itemPath;
  return `${SITE_ORIGIN}/r/${trimmed}`;
}
