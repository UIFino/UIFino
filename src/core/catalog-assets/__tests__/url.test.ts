import { describe, expect, it } from "vitest";
import {
  DEFAULT_CATALOG_CDN_BASE,
  isWebsiteCatalogAssetPath,
  resolveCatalogAssetUrl
} from "../url";

describe("catalog-assets URL resolver", () => {
  it("prefixes website catalog paths when assetBase is configured", () => {
    expect(
      resolveCatalogAssetUrl("/catalog/linear/cover.webp", {
        assetBase: DEFAULT_CATALOG_CDN_BASE
      })
    ).toBe("https://assets.uifino.com/catalog/linear/cover.webp");

    expect(
      resolveCatalogAssetUrl("/catalog/stripe/pages/home-desktop.jpg", {
        assetBase: "https://assets.uifino.com///"
      })
    ).toBe("https://assets.uifino.com/catalog/stripe/pages/home-desktop.jpg");
  });

  it("keeps website catalog paths site-relative when assetBase is empty or local", () => {
    expect(resolveCatalogAssetUrl("/catalog/linear/cover.webp", { assetBase: "" })).toBe(
      "/catalog/linear/cover.webp"
    );
    expect(resolveCatalogAssetUrl("/catalog/linear/cover.webp", { assetBase: "local" })).toBe(
      "/catalog/linear/cover.webp"
    );
    expect(resolveCatalogAssetUrl("/catalog/linear/cover.webp")).toBe(
      "/catalog/linear/cover.webp"
    );
  });

  it("never rewrites mobile app assets under /catalog/apps/", () => {
    expect(isWebsiteCatalogAssetPath("/catalog/apps/things-3-app/icon.png")).toBe(false);
    expect(
      resolveCatalogAssetUrl("/catalog/apps/things-3-app/screen-01.jpg", {
        assetBase: DEFAULT_CATALOG_CDN_BASE
      })
    ).toBe("/catalog/apps/things-3-app/screen-01.jpg");
  });

  it("passes through absolute URLs, data URIs, and non-catalog assets untouched", () => {
    expect(
      resolveCatalogAssetUrl("https://example.com/a.webp", {
        assetBase: DEFAULT_CATALOG_CDN_BASE
      })
    ).toBe("https://example.com/a.webp");
    expect(
      resolveCatalogAssetUrl("/ai/previews/brand/linear.jpg", {
        assetBase: DEFAULT_CATALOG_CDN_BASE
      })
    ).toBe("/ai/previews/brand/linear.jpg");
    expect(resolveCatalogAssetUrl("", { assetBase: DEFAULT_CATALOG_CDN_BASE })).toBe("");
  });
});
