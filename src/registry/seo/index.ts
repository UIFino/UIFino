import { compileBrandDesignMd } from "@/core/design-md";
import {
  resolveSeoPage,
  type SeoAssetEntry,
  type SeoComponentCategoryEntry,
  type SeoContentIndex,
  type SeoMarkdownDocument,
  type SeoPageDescriptor,
  type SeoToolEntry
} from "@/core/seo";
import { compileStyleDesignMd } from "@/core/styles";
import { buildAiMarkdownPath } from "../ai/shared";
import { CATALOG_ITEMS, findCatalogBrandById } from "../catalog";
import { listBlockCategoryGroups } from "../blocks";
import { findUiStyleBySlug, STYLE_ITEMS } from "../styles";
import { TEMPLATE_ITEMS } from "../templates";
import { GENERATOR_TOOLS, TOOL_STUDIOS, type GeneratorToolSpec } from "../tools";
import { VIDEO_CARD_ITEMS } from "../videos";
import { SEO_CHANNELS, SEO_HOME_COPY } from "./copy";

export { SEO_CHANNELS, SEO_HOME_COPY } from "./copy";

/** Channels that expose raw Markdown twins under `/md/{channel}/{id}.md`. */
export const MARKDOWN_CHANNELS = ["catalog", "styles"] as const;
export type MarkdownChannel = (typeof MARKDOWN_CHANNELS)[number];

export function buildMarkdownPath(channel: MarkdownChannel, id: string): string {
  return `/md/${channel}/${id}.md`;
}

/** Social cards can only paint plain hex colors; anything else falls back to the site accent. */
function hexOrUndefined(color: string): string | undefined {
  return /^#[0-9a-f]{3,8}$/i.test(color.trim()) ? color.trim() : undefined;
}

function optional<K extends string, V>(key: K, value: V | undefined): Partial<Record<K, V>> {
  return value === undefined ? {} : ({ [key]: value } as Record<K, V>);
}

/** A generator page plus one child page per preset after the first (the first is the tool page itself). */
function generatorSeoEntry(tool: GeneratorToolSpec): SeoToolEntry {
  return {
    id: tool.id,
    nameZh: tool.name.zh,
    nameEn: tool.name.en,
    summaryZh: tool.summary.zh,
    summaryEn: tool.summary.en,
    titleZh: tool.seoTitle.zh,
    titleEn: tool.seoTitle.en,
    keywords: tool.keywords,
    items: tool.presets.slice(1).map((preset) => ({
      id: preset.id,
      nameZh: preset.name.zh,
      nameEn: preset.name.en,
      summaryZh: `「${preset.name.zh}」是${tool.name.zh}的预设，可在线调整参数，复制 CSS 或 Tailwind 代码。${tool.summary.zh}`,
      summaryEn: `${preset.name.en} is a ${tool.name.en} preset: tweak it live and copy the CSS or Tailwind code. ${tool.summary.en}`,
      titleZh: `${preset.name.zh} · ${tool.seoTitle.zh}`,
      titleEn: `${preset.name.en} · ${tool.seoTitle.en}`,
      keywords: [...tool.keywords, ...(preset.tags ?? [])]
    }))
  };
}

function buildIndex(): SeoContentIndex {
  const catalog: SeoAssetEntry[] = CATALOG_ITEMS.map((brand) => ({
    id: brand.id,
    nameZh: brand.name,
    nameEn: brand.name,
    summaryZh: brand.summaryZh,
    summaryEn: brand.summaryEn,
    ...optional("accent", hexOrUndefined(brand.dark.accent)),
    markdownPath: buildMarkdownPath("catalog", brand.id),
    keywords: [brand.name, "design system", "DESIGN.md", brand.category, ...brand.tags]
  }));

  const styles: SeoAssetEntry[] = STYLE_ITEMS.map((style) => ({
    id: style.slug,
    nameZh: style.nameZh,
    nameEn: style.name,
    summaryZh: style.summaryZh,
    summaryEn: style.summaryEn,
    ...optional("accent", hexOrUndefined(style.dark.accent)),
    markdownPath: buildMarkdownPath("styles", style.slug),
    keywords: [style.name, "UI style", "DESIGN.md", ...style.tags]
  }));

  const components: SeoComponentCategoryEntry[] = listBlockCategoryGroups().map(({ category, blocks }) => ({
    id: category.id,
    nameZh: category.title.zh,
    nameEn: category.title.en,
    summaryZh: category.description.zh,
    summaryEn: category.description.en,
    items: blocks.map((block) => ({
      id: block.name,
      nameZh: block.title.zh,
      nameEn: block.title.en,
      summaryZh: block.description.zh,
      summaryEn: block.description.en,
      markdownPath: buildAiMarkdownPath("components", block.name),
      keywords: [category.title.en, "React", "Tailwind CSS", "shadcn", ...block.tags]
    }))
  }));

  const templates: SeoAssetEntry[] = TEMPLATE_ITEMS.map((tpl) => ({
    id: tpl.id,
    nameZh: tpl.nameZh,
    nameEn: tpl.name,
    summaryZh: tpl.descZh,
    summaryEn: tpl.descEn,
    ...optional("coverZh", tpl.covers?.dark),
    ...optional("coverEn", tpl.covers?.enDark ?? tpl.covers?.dark),
    ...optional("accent", hexOrUndefined(tpl.accent)),
    markdownPath: buildAiMarkdownPath("templates", tpl.id),
    keywords: [tpl.stack, "website template", tpl.category]
  }));

  const videos: SeoAssetEntry[] = VIDEO_CARD_ITEMS.map((video) => ({
    id: video.id,
    nameZh: video.title.zh,
    nameEn: video.title.en,
    summaryZh: video.summary.zh,
    summaryEn: video.summary.en,
    markdownPath: buildAiMarkdownPath("videos", video.id),
    keywords: video.breakdown
      ? ["product video breakdown", "launch film analysis", video.breakdown.brand, ...video.tags]
      : ["product video reference", "HyperFrames", video.layer, ...video.tags],
    ...(video.breakdown ? { schemaType: "TechArticle" as const } : {})
  }));

  const studios: SeoToolEntry[] = [
    ...TOOL_STUDIOS.map((studio) => ({
      id: studio.id,
      nameZh: studio.nameZh,
      nameEn: studio.nameEn,
      summaryZh: studio.descZh,
      summaryEn: studio.descEn,
      titleZh: studio.seoTitleZh,
      titleEn: studio.seoTitleEn,
      keywords: [studio.seoTitleEn, studio.tag]
    })),
    ...GENERATOR_TOOLS.map(generatorSeoEntry)
  ];

  return {
    home: SEO_HOME_COPY,
    channels: SEO_CHANNELS,
    catalog,
    styles,
    components,
    templates,
    videos,
    studios
  };
}

let cachedIndex: SeoContentIndex | undefined;

/** Flattened view of every public page's SEO data, built once per server instance. */
export function getSeoContentIndex(): SeoContentIndex {
  cachedIndex ??= buildIndex();
  return cachedIndex;
}

/** SEO descriptor of the page at `/{locale}/{...segments}`. */
export function getSeoPage(
  locale: string,
  segments: readonly string[]
): SeoPageDescriptor | undefined {
  return resolveSeoPage(getSeoContentIndex(), locale, segments);
}

export function isMarkdownChannel(value: string): value is MarkdownChannel {
  return (MARKDOWN_CHANNELS as readonly string[]).includes(value);
}

/** Raw DESIGN.md twin of one catalog brand or UI style. */
export function findSeoMarkdownDocument(
  channel: MarkdownChannel,
  id: string
): SeoMarkdownDocument | undefined {
  if (channel === "catalog") {
    const brand = findCatalogBrandById(id);
    return brand
      ? {
          title: `${brand.name} DESIGN.md`,
          pagePath: `/catalog/${brand.id}`,
          markdownPath: buildMarkdownPath("catalog", brand.id),
          markdown: compileBrandDesignMd(brand)
        }
      : undefined;
  }

  const style = findUiStyleBySlug(id);
  return style
    ? {
        title: `${style.name} UI Style DESIGN.md`,
        pagePath: `/styles/${style.slug}`,
        markdownPath: buildMarkdownPath("styles", style.slug),
        markdown: compileStyleDesignMd(style)
      }
    : undefined;
}

/** Every Markdown twin, in channel order, for llms-full.txt. */
export function getAllSeoMarkdownDocuments(): readonly SeoMarkdownDocument[] {
  const brands = CATALOG_ITEMS.map((brand) => findSeoMarkdownDocument("catalog", brand.id));
  const styles = STYLE_ITEMS.map((style) => findSeoMarkdownDocument("styles", style.slug));
  return [...brands, ...styles].filter((doc): doc is SeoMarkdownDocument => doc !== undefined);
}
