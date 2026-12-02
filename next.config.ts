import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { legacyComponentRedirects } from "./src/registry/blocks/legacy";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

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
  }
};

export default withNextIntl(nextConfig);
