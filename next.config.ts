import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { DEFAULT_CATALOG_CDN_BASE } from "./src/core/catalog-assets/url";
import { legacyComponentRedirects } from "./src/registry/blocks/legacy";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const catalogCdnBase = (
  process.env.NEXT_PUBLIC_CATALOG_ASSET_BASE?.trim() || DEFAULT_CATALOG_CDN_BASE
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Render <title>, canonical, hreflang and Open Graph tags inside <head> for
  // every user agent. Next 15 otherwise streams metadata into <body> for
  // clients it does not recognize as bots, which includes most AI crawlers
  // (GPTBot, ClaudeBot, PerplexityBot) that never run JavaScript. Metadata here
  // is computed synchronously from the registry, so blocking costs nothing.
  htmlLimitedBots: /.*/,
  images: {
    unoptimized: true
  },
  async redirects() {
    return legacyComponentRedirects();
  },
  async rewrites() {
    // Local dev serves freshly captured files in public/catalog/ directly from disk
    // and transparently falls back to Cloudflare R2 for already-migrated websites.
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        {
          source: "/catalog/:path*",
          destination: `${catalogCdnBase}/catalog/:path*`
        }
      ]
    };
  }
};

export default withNextIntl(nextConfig);
