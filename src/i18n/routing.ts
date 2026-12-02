import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["zh", "en"],
  defaultLocale: "zh",
  localePrefix: "always",
  // hreflang is emitted by page metadata and the sitemap (src/core/seo); the
  // middleware's Link header would duplicate it with different language codes.
  alternateLinks: false
});

export type AppLocale = (typeof routing.locales)[number];
