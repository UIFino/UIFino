/**
 * Whether standalone blocks are on the public shelf.
 *
 * Delisted on 2026-12-13: components will come back as parts cut from
 * templates, so the standalone shelf stops growing. Block pages, `/view`
 * previews, `/r/blocks/*.json` installs and AI fetches by ref keep working for
 * anyone holding a link, but blocks no longer appear in navigation, site
 * search, the sitemap, llms.txt, the shadcn registry index or AI search.
 */
export const BLOCKS_LISTED = false;
