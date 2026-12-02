import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Every page is prerendered at build time and never revalidated, so the
 * prerendered output is served straight from Workers static assets instead of
 * being rendered again on each request. Cache interception answers cache hits
 * before the Next server is loaded, which also keeps cold starts cheap.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true
});
