import { formatSeoPattern, toMetaDescription, truncateText } from "./text";
import type {
  SeoAssetEntry,
  SeoCardCopy,
  SeoChannelEntry,
  SeoChannelId,
  SeoContentIndex,
  SeoImage,
  SeoLink,
  SeoLocale,
  SeoPageDescriptor
} from "./types";
import { segmentsToPath, toAbsoluteUrl, toSeoLocale } from "./urls";

/** Generated social cards follow the Open Graph recommended 1.91:1 size. */
const CARD_SIZE = { width: 1200, height: 630 } as const;
/** Registered template / video covers are 1440×900 screenshots. */
const COVER_SIZE = { width: 1440, height: 900 } as const;
const CARD_SUBTITLE_LIMIT = 150;
const CARD_FILE_SUFFIX = ".png";
const HOME_CARD_SLUG = "home";

/** Path of the generated social card for a page, e.g. `/og/styles/clean-saas.png`. */
export function buildSocialCardPath(segments: readonly string[]): string {
  const slug = segments.length === 0 ? HOME_CARD_SLUG : segments.join("/");
  return `/og/${slug}${CARD_FILE_SUFFIX}`;
}

/**
 * Inverse of `buildSocialCardPath`: turns the `/og/[...segments]` route params
 * back into page segments. Returns `undefined` for malformed card URLs.
 */
export function parseSocialCardSegments(raw: readonly string[]): readonly string[] | undefined {
  const last = raw.at(-1);
  if (last === undefined || !last.endsWith(CARD_FILE_SUFFIX)) {
    return undefined;
  }
  const segments = [...raw.slice(0, -1), last.slice(0, -CARD_FILE_SUFFIX.length)];
  if (segments.some((segment) => segment === "")) {
    return undefined;
  }
  return segments.length === 1 && segments[0] === HOME_CARD_SLUG ? [] : segments;
}

function pick(locale: SeoLocale, zh: string, en: string): string {
  return locale === "zh" ? zh : en;
}

function assetName(asset: SeoAssetEntry, locale: SeoLocale): string {
  return pick(locale, asset.nameZh, asset.nameEn);
}

/** Flat asset list behind a channel's detail pages (component categories for components). */
export function getChannelAssets(
  index: SeoContentIndex,
  channelId: SeoChannelId
): readonly SeoAssetEntry[] {
  switch (channelId) {
    case "catalog":
      return index.catalog;
    case "styles":
      return index.styles;
    case "components":
      return index.components;
    case "templates":
      return index.templates;
    case "videos":
      return index.videos;
    case "tools":
      return index.studios;
    case "mcp":
      return [];
  }
}

function generatedCardImage(segments: readonly string[], alt: string): SeoImage {
  return { url: toAbsoluteUrl(buildSocialCardPath(segments)), ...CARD_SIZE, alt };
}

function resolveImage(
  asset: SeoAssetEntry | undefined,
  locale: SeoLocale,
  segments: readonly string[],
  alt: string
): SeoImage {
  const cover = asset
    ? locale === "zh"
      ? (asset.coverZh ?? asset.coverEn)
      : (asset.coverEn ?? asset.coverZh)
    : undefined;
  return cover
    ? { url: toAbsoluteUrl(cover), ...COVER_SIZE, alt }
    : generatedCardImage(segments, alt);
}

function card(kicker: string, title: string, subtitle: string, accent?: string): SeoCardCopy {
  return {
    kicker,
    title,
    subtitle: truncateText(subtitle, CARD_SUBTITLE_LIMIT, true),
    ...(accent ? { accent } : {})
  };
}

function homeCrumb(locale: SeoLocale): SeoLink {
  return { name: pick(locale, "首页", "Home"), path: "/" };
}

function channelCrumb(channel: SeoChannelEntry, locale: SeoLocale): SeoLink {
  return { name: pick(locale, channel.nameZh, channel.nameEn), path: `/${channel.id}` };
}

function resolveHome(index: SeoContentIndex, locale: SeoLocale): SeoPageDescriptor {
  const { home } = index;
  const title = pick(locale, home.titleZh, home.titleEn);
  return {
    locale,
    kind: "home",
    path: "/",
    segments: [],
    title,
    absoluteTitle: true,
    description: toMetaDescription(pick(locale, home.descZh, home.descEn), locale),
    image: generatedCardImage([], title),
    card: card("", home.cardTitleEn, home.descEn),
    schemaType: "WebSite",
    breadcrumbs: [],
    listItems: index.channels
      .filter((channel) => !channel.unlisted)
      .map((channel) => channelCrumb(channel, locale))
  };
}

function resolveChannel(
  index: SeoContentIndex,
  channel: SeoChannelEntry,
  locale: SeoLocale
): SeoPageDescriptor {
  const segments = [channel.id];
  const title = pick(locale, channel.titleZh, channel.titleEn);
  return {
    locale,
    kind: "channel",
    channelId: channel.id,
    path: segmentsToPath(segments),
    segments,
    title,
    absoluteTitle: false,
    description: toMetaDescription(pick(locale, channel.descZh, channel.descEn), locale),
    image: generatedCardImage(segments, title),
    card: card("", channel.nameEn, channel.descEn),
    schemaType: "CollectionPage",
    breadcrumbs: [homeCrumb(locale), channelCrumb(channel, locale)],
    listItems: getChannelAssets(index, channel.id).map((asset) => ({
      name: assetName(asset, locale),
      path: segmentsToPath([channel.id, asset.id])
    }))
  };
}

function resolveComponentCategory(
  index: SeoContentIndex,
  channel: SeoChannelEntry,
  categoryId: string,
  locale: SeoLocale
): SeoPageDescriptor | undefined {
  const category = index.components.find((entry) => entry.id === categoryId);
  if (!category) {
    return undefined;
  }
  const segments = [channel.id, category.id];
  const name = assetName(category, locale);
  const pattern = channel.groupTitle ?? channel.detailTitle;
  const title = formatSeoPattern(pick(locale, pattern.zh, pattern.en), { name });
  return {
    locale,
    kind: "detail",
    channelId: channel.id,
    path: segmentsToPath(segments),
    segments,
    title,
    absoluteTitle: false,
    description: toMetaDescription(pick(locale, category.summaryZh, category.summaryEn), locale),
    image: resolveImage(category, locale, segments, title),
    card: card(channel.nameEn, category.nameEn, category.summaryEn, category.accent),
    keywords: category.keywords,
    schemaType: "CollectionPage",
    breadcrumbs: [
      homeCrumb(locale),
      channelCrumb(channel, locale),
      { name, path: segmentsToPath(segments) }
    ],
    listItems: category.items.map((item) => ({
      name: assetName(item, locale),
      path: segmentsToPath([...segments, item.id])
    }))
  };
}

function resolveDetail(
  channel: SeoChannelEntry,
  asset: SeoAssetEntry,
  segments: readonly string[],
  parentCrumbs: readonly SeoLink[],
  kicker: string,
  locale: SeoLocale
): SeoPageDescriptor {
  const name = assetName(asset, locale);
  const override = pick(locale, asset.titleZh ?? "", asset.titleEn ?? "");
  const title =
    override !== ""
      ? override
      : formatSeoPattern(pick(locale, channel.detailTitle.zh, channel.detailTitle.en), { name });
  const path = segmentsToPath(segments);
  return {
    locale,
    kind: "detail",
    channelId: channel.id,
    path,
    segments,
    title,
    absoluteTitle: false,
    description: toMetaDescription(pick(locale, asset.summaryZh, asset.summaryEn), locale),
    image: resolveImage(asset, locale, segments, title),
    card: card(kicker, asset.nameEn, asset.summaryEn, asset.accent),
    ...(asset.markdownPath ? { markdownPath: asset.markdownPath } : {}),
    ...(asset.keywords ? { keywords: asset.keywords } : {}),
    schemaType: asset.schemaType ?? channel.detailSchema,
    breadcrumbs: [...parentCrumbs, { name, path }],
    listItems: []
  };
}

/**
 * Describes the public page at `/{locale}/{...segments}`, or returns
 * `undefined` when no registered page lives there. Preview canvases are not
 * public pages and are never resolved.
 */
export function resolveSeoPage(
  index: SeoContentIndex,
  localeParam: string,
  segments: readonly string[]
): SeoPageDescriptor | undefined {
  const locale = toSeoLocale(localeParam);
  const [channelId, first, second, ...rest] = segments;
  if (channelId === undefined) {
    return resolveHome(index, locale);
  }

  const channel = index.channels.find((entry) => entry.id === channelId);
  if (!channel || rest.length > 0) {
    return undefined;
  }
  const page = resolveChannelPage(index, channel, locale, first, second);
  return page && channel.unlisted ? { ...page, noindex: true } : page;
}

/** A page inside one channel: its index, a component category, or a detail page. */
function resolveChannelPage(
  index: SeoContentIndex,
  channel: SeoChannelEntry,
  locale: SeoLocale,
  first: string | undefined,
  second: string | undefined
): SeoPageDescriptor | undefined {
  if (first === undefined) {
    return resolveChannel(index, channel, locale);
  }

  const crumbs = [homeCrumb(locale), channelCrumb(channel, locale)];

  if (channel.id === "components") {
    if (second === undefined) {
      return resolveComponentCategory(index, channel, first, locale);
    }
    const category = index.components.find((entry) => entry.id === first);
    const item = category?.items.find((entry) => entry.id === second);
    if (!category || !item) {
      return undefined;
    }
    return resolveDetail(
      channel,
      item,
      [channel.id, category.id, item.id],
      [
        ...crumbs,
        { name: assetName(category, locale), path: segmentsToPath([channel.id, category.id]) }
      ],
      `${channel.nameEn} · ${category.nameEn}`,
      locale
    );
  }

  if (channel.id === "tools" && second !== undefined) {
    const tool = index.studios.find((entry) => entry.id === first);
    const preset = tool?.items?.find((entry) => entry.id === second);
    if (!tool || !preset) {
      return undefined;
    }
    return resolveDetail(
      channel,
      preset,
      [channel.id, tool.id, preset.id],
      [...crumbs, { name: assetName(tool, locale), path: segmentsToPath([channel.id, tool.id]) }],
      `${channel.nameEn} · ${tool.nameEn}`,
      locale
    );
  }

  if (second !== undefined) {
    return undefined;
  }
  const asset = getChannelAssets(index, channel.id).find((entry) => entry.id === first);
  return asset
    ? resolveDetail(channel, asset, [channel.id, asset.id], crumbs, channel.nameEn, locale)
    : undefined;
}

/**
 * Route segments of every listed public page: home, channel indexes and all
 * detail pages. Pages of delisted channels still resolve but are left out.
 */
export function listSeoPageSegments(index: SeoContentIndex): readonly (readonly string[])[] {
  const pages: (readonly string[])[] = [[]];
  for (const channel of index.channels) {
    if (channel.unlisted) {
      continue;
    }
    pages.push([channel.id]);
    if (channel.id === "components") {
      for (const category of index.components) {
        pages.push([channel.id, category.id]);
        for (const item of category.items) {
          pages.push([channel.id, category.id, item.id]);
        }
      }
      continue;
    }
    for (const asset of getChannelAssets(index, channel.id)) {
      pages.push([channel.id, asset.id]);
    }
    if (channel.id === "tools") {
      for (const tool of index.studios) {
        for (const preset of tool.items ?? []) {
          pages.push([channel.id, tool.id, preset.id]);
        }
      }
    }
  }
  return pages;
}
