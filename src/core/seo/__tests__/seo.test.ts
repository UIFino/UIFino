import { describe, expect, it } from "vitest";
import {
  buildHreflangAlternates,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPageJsonLd,
  buildRobotsTxt,
  buildSitemapEntries,
  buildSocialCardPath,
  listSeoPageSegments,
  normalizeSitePath,
  parseSocialCardSegments,
  resolveSeoPage,
  serializeJsonLd,
  toMetaDescription,
  type SeoChannelEntry,
  type SeoContentIndex
} from "@/core/seo";

function channel(id: SeoChannelEntry["id"], extra: Partial<SeoChannelEntry> = {}): SeoChannelEntry {
  return {
    id,
    nameZh: `${id}-zh`,
    nameEn: `${id}-en`,
    titleZh: `${id} 标题`,
    titleEn: `${id} title`,
    descZh: `${id} 描述`,
    descEn: `${id} description`,
    detailTitle: { zh: "{name} 详情", en: "{name} detail" },
    detailSchema: "CreativeWork",
    ...extra
  };
}

const INDEX: SeoContentIndex = {
  home: {
    titleZh: "首页标题",
    titleEn: "Home title",
    descZh: "首页描述",
    descEn: "Home description",
    cardTitleEn: "Card title",
    aboutEn: "About the site."
  },
  channels: [
    channel("catalog", { detailSchema: "TechArticle" }),
    channel("styles"),
    channel("components", { groupTitle: { zh: "{name}组件", en: "{name} Components" } }),
    channel("templates"),
    channel("videos"),
    channel("tools", { detailSchema: "WebApplication" }),
    channel("mcp")
  ],
  catalog: [
    {
      id: "stripe",
      nameZh: "Stripe",
      nameEn: "Stripe",
      summaryZh: "支付品牌",
      summaryEn: "Payments brand",
      accent: "#635BFF",
      markdownPath: "/md/catalog/stripe.md",
      keywords: ["Stripe", "fintech"]
    }
  ],
  styles: [
    {
      id: "clean-saas",
      nameZh: "简洁 SaaS",
      nameEn: "Clean SaaS",
      summaryZh: "风格",
      summaryEn: "Style",
      markdownPath: "/md/styles/clean-saas.md"
    }
  ],
  components: [
    {
      id: "hero",
      nameZh: "首屏",
      nameEn: "Hero",
      summaryZh: "首屏区块",
      summaryEn: "Hero sections",
      items: [
        {
          id: "hero-split-cli",
          nameZh: "分栏终端首屏",
          nameEn: "Split CLI Hero",
          summaryZh: "左右分栏",
          summaryEn: "Two columns"
        }
      ]
    }
  ],
  templates: [
    {
      id: "obsidian-saas-kit",
      nameZh: "黑曜石",
      nameEn: "Obsidian",
      summaryZh: "模板",
      summaryEn: "Template",
      coverZh: "/templates/obsidian-saas-kit/cover-dark.jpg",
      coverEn: "/templates/obsidian-saas-kit/cover-en-dark.jpg"
    }
  ],
  videos: [],
  studios: [
    {
      id: "shadow",
      nameZh: "多层阴影",
      nameEn: "Shadows",
      summaryZh: "阴影",
      summaryEn: "Shadows",
      titleZh: "CSS 阴影生成器",
      titleEn: "CSS Shadow Generator"
    },
    {
      id: "css-pattern",
      nameZh: "CSS 图案",
      nameEn: "CSS Patterns",
      summaryZh: "图案",
      summaryEn: "Patterns",
      titleZh: "CSS 背景图案生成器",
      titleEn: "CSS Background Pattern Generator",
      items: [
        {
          id: "polka-dots",
          nameZh: "复古波点",
          nameEn: "Polka Dots",
          summaryZh: "波点",
          summaryEn: "Dots",
          titleZh: "复古波点 · CSS 背景图案生成器",
          titleEn: "Polka Dots · CSS Background Pattern Generator"
        }
      ]
    }
  ]
};

describe("site paths and hreflang", () => {
  it("strips query strings, hashes and trailing slashes from canonical paths", () => {
    expect(normalizeSitePath("/catalog/stripe/?mode=dark#top")).toBe("/catalog/stripe");
    expect(normalizeSitePath("")).toBe("/");
    expect(normalizeSitePath("styles")).toBe("/styles");
  });

  it("emits both locales plus an x-default pointing at the English page", () => {
    expect(buildHreflangAlternates("/catalog/stripe")).toEqual({
      "zh-CN": "https://uifino.com/zh/catalog/stripe",
      en: "https://uifino.com/en/catalog/stripe",
      "x-default": "https://uifino.com/en/catalog/stripe"
    });
    expect(buildHreflangAlternates("/")["zh-CN"]).toBe("https://uifino.com/zh");
    expect(buildHreflangAlternates("/")["x-default"]).toBe("https://uifino.com/en");
  });
});

describe("meta descriptions", () => {
  it("keeps short text intact and collapses whitespace", () => {
    expect(toMetaDescription("  Hello \n world  ", "en")).toBe("Hello world");
  });

  it("cuts English at a word boundary and Chinese by character budget", () => {
    const en = toMetaDescription("word ".repeat(60), "en");
    expect([...en].length).toBeLessThanOrEqual(160);
    expect(en.endsWith("word…")).toBe(true);

    const zh = toMetaDescription("设计".repeat(80), "zh");
    expect([...zh].length).toBeLessThanOrEqual(90);
    expect(zh.endsWith("…")).toBe(true);
  });
});

describe("page resolution", () => {
  it("resolves home with an absolute localized title", () => {
    const home = resolveSeoPage(INDEX, "zh", []);
    expect(home?.kind).toBe("home");
    expect(home?.absoluteTitle).toBe(true);
    expect(home?.title).toBe("首页标题");
    expect(home?.image.url).toBe("https://uifino.com/og/home.png");
  });

  it("fills detail title patterns and keeps markdown twins", () => {
    const page = resolveSeoPage(INDEX, "en", ["catalog", "stripe"]);
    expect(page?.title).toBe("Stripe detail");
    expect(page?.markdownPath).toBe("/md/catalog/stripe.md");
    expect(page?.card.accent).toBe("#635BFF");
    expect(page?.breadcrumbs.map((crumb) => crumb.path)).toEqual([
      "/",
      "/catalog",
      "/catalog/stripe"
    ]);
  });

  it("prefers per-asset title overrides over the channel pattern", () => {
    expect(resolveSeoPage(INDEX, "zh", ["tools", "shadow"])?.title).toBe("CSS 阴影生成器");
  });

  it("uses locale-specific covers when an asset has them, generated cards otherwise", () => {
    const zh = resolveSeoPage(INDEX, "zh", ["templates", "obsidian-saas-kit"]);
    const en = resolveSeoPage(INDEX, "en", ["templates", "obsidian-saas-kit"]);
    expect(zh?.image.url).toBe("https://uifino.com/templates/obsidian-saas-kit/cover-dark.jpg");
    expect(en?.image.url).toBe("https://uifino.com/templates/obsidian-saas-kit/cover-en-dark.jpg");
    expect(resolveSeoPage(INDEX, "en", ["styles", "clean-saas"])?.image.url).toBe(
      "https://uifino.com/og/styles/clean-saas.png"
    );
  });

  it("resolves component categories and items through the three-level route", () => {
    const category = resolveSeoPage(INDEX, "en", ["components", "hero"]);
    expect(category?.title).toBe("Hero Components");
    expect(category?.schemaType).toBe("CollectionPage");
    expect(category?.listItems).toEqual([
      { name: "Split CLI Hero", path: "/components/hero/hero-split-cli" }
    ]);

    const item = resolveSeoPage(INDEX, "zh", ["components", "hero", "hero-split-cli"]);
    expect(item?.breadcrumbs.at(-2)).toEqual({ name: "首屏", path: "/components/hero" });
  });

  it("resolves generator presets under their tool", () => {
    const preset = resolveSeoPage(INDEX, "zh", ["tools", "css-pattern", "polka-dots"]);
    expect(preset?.title).toBe("复古波点 · CSS 背景图案生成器");
    expect(preset?.breadcrumbs.at(-2)).toEqual({ name: "CSS 图案", path: "/tools/css-pattern" });
    expect(resolveSeoPage(INDEX, "zh", ["tools", "css-pattern", "nope"])).toBeUndefined();
    expect(resolveSeoPage(INDEX, "zh", ["tools", "shadow", "polka-dots"])).toBeUndefined();
  });

  it("returns undefined for unknown channels, assets and over-deep paths", () => {
    expect(resolveSeoPage(INDEX, "en", ["preview"])).toBeUndefined();
    expect(resolveSeoPage(INDEX, "en", ["catalog", "nope"])).toBeUndefined();
    expect(resolveSeoPage(INDEX, "en", ["catalog", "stripe", "extra"])).toBeUndefined();
    expect(resolveSeoPage(INDEX, "en", ["components", "hero", "nope"])).toBeUndefined();
    expect(resolveSeoPage(INDEX, "en", ["mcp", "anything"])).toBeUndefined();
  });

  it("falls back to the default locale for unknown locale params", () => {
    expect(resolveSeoPage(INDEX, "fr", [])?.locale).toBe("zh");
  });
});

describe("social card paths", () => {
  it("round-trips page segments through the /og/ URL", () => {
    for (const segments of listSeoPageSegments(INDEX)) {
      const raw = buildSocialCardPath(segments)
        .replace(/^\/og\//, "")
        .split("/");
      expect(parseSocialCardSegments(raw)).toEqual(segments);
    }
  });

  it("rejects card URLs without the .png suffix", () => {
    expect(parseSocialCardSegments(["styles", "clean-saas"])).toBeUndefined();
    expect(parseSocialCardSegments([])).toBeUndefined();
  });
});

describe("sitemap", () => {
  const entries = buildSitemapEntries(INDEX);
  const urls = entries.map((entry) => entry.url);

  it("lists every page once per locale", () => {
    expect(entries).toHaveLength(listSeoPageSegments(INDEX).length * 2);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain("https://uifino.com/en/components/hero/hero-split-cli");
    expect(urls).toContain("https://uifino.com/zh/tools/shadow");
    expect(urls).toContain("https://uifino.com/en/tools/css-pattern/polka-dots");
  });

  it("never includes preview canvases or API routes", () => {
    expect(urls.some((url) => /preview|\/api\//.test(url))).toBe(false);
  });

  it("gives the home page top priority", () => {
    expect(entries.find((entry) => entry.url === "https://uifino.com/en")?.priority).toBe(1);
  });
});

describe("llms.txt", () => {
  const txt = buildLlmsTxt(INDEX);

  it("follows the llmstxt.org layout", () => {
    expect(txt.startsWith("# UIFino\n\n> About the site.")).toBe(true);
    expect(txt).toContain("## catalog-en");
  });

  it("links every asset to its English page and Markdown twin", () => {
    expect(txt).toContain(
      "- [Stripe](https://uifino.com/en/catalog/stripe): Payments brand Markdown: https://uifino.com/md/catalog/stripe.md"
    );
    expect(txt).toContain("(https://uifino.com/en/components/hero/hero-split-cli)");
    expect(txt).toContain("https://uifino.com/api/mcp");
  });

  it("concatenates Markdown documents with their source URLs in llms-full.txt", () => {
    const full = buildLlmsFullTxt(INDEX, [
      {
        title: "Stripe DESIGN.md",
        pagePath: "/catalog/stripe",
        markdownPath: "/md/catalog/stripe.md",
        markdown: "# Stripe\n\nBody"
      }
    ]);
    expect(full).toContain("Source: https://uifino.com/en/catalog/stripe");
    expect(full).toContain("# Stripe\n\nBody");
  });
});

describe("delisted channels", () => {
  const DELISTED: SeoContentIndex = {
    ...INDEX,
    channels: INDEX.channels.map((entry) =>
      entry.id === "components" ? { ...entry, unlisted: true } : entry
    )
  };

  it("still resolves their pages but marks them noindex", () => {
    const item = resolveSeoPage(DELISTED, "en", ["components", "hero", "hero-split-cli"]);
    expect(item?.title).toBe("Split CLI Hero detail");
    expect(item?.noindex).toBe(true);
    expect(resolveSeoPage(DELISTED, "en", ["components"])?.noindex).toBe(true);
    expect(resolveSeoPage(DELISTED, "en", ["catalog", "stripe"])?.noindex).toBeUndefined();
  });

  it("leaves them out of the sitemap, llms.txt and the home page's channel list", () => {
    const urls = buildSitemapEntries(DELISTED).map((entry) => entry.url);
    expect(urls.some((url) => url.includes("/components"))).toBe(false);
    expect(urls).toContain("https://uifino.com/en/catalog/stripe");

    const txt = buildLlmsTxt(DELISTED);
    expect(txt).not.toContain("/components");
    expect(txt).toContain("## catalog-en");

    const home = resolveSeoPage(DELISTED, "en", []);
    expect(home?.listItems.map((link) => link.path)).not.toContain("/components");
  });
});

describe("structured data and robots", () => {
  it("emits breadcrumbs and an ItemList on channel pages", () => {
    const nodes = buildPageJsonLd(resolveSeoPage(INDEX, "en", ["catalog"]));
    expect(nodes.map((node) => node["@type"])).toEqual(["BreadcrumbList", "CollectionPage"]);
  });

  it("escapes < so JSON-LD cannot close its script tag", () => {
    expect(serializeJsonLd([{ name: "</script><b>" }])).not.toContain("</script>");
  });

  it("allows crawling, opts in to all content signals and points at the sitemap", () => {
    const robots = buildRobotsTxt();
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Content-Signal: search=yes, ai-input=yes, ai-train=yes");
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain("Sitemap: https://uifino.com/sitemap.xml");
  });
});
