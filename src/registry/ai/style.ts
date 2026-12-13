import type {
  AssetCard,
  AssetDelivery,
  AssetFile,
  AssetPreview,
  DeliveryOptions
} from "@/core/ai-delivery";
import { compileStyleCssVariables, compileStyleDesignMd, type UiStyleSpec } from "@/core/styles";
import type { RadiusStop } from "@/core/tokens";
import { findUiStyleBySlug, STYLE_ITEMS } from "../styles";
import { buildAiMarkdownPath, buildInstall, buildPreview, bulletList } from "./shared";

const RADIUS_STOPS: readonly RadiusStop[] = [0, 4, 8, 12, 16];

function registryName(style: UiStyleSpec): string {
  return `style-${style.slug}`;
}

function previewsOf(style: UiStyleSpec): AssetPreview[] {
  const covers = style.covers;
  if (!covers) {
    return [];
  }
  return [
    ...buildPreview("cover-dark", `${style.name} specimen, dark`, covers.enDark ?? covers.dark, {
      theme: "dark"
    }),
    ...buildPreview("cover-light", `${style.name} specimen, light`, covers.enLight ?? covers.light, {
      theme: "light"
    })
  ];
}

function toCard(style: UiStyleSpec): AssetCard {
  return {
    ref: `style/${style.slug}`,
    kind: "style",
    id: style.slug,
    name: style.name,
    nameZh: style.nameZh,
    summary: style.summaryEn,
    summaryZh: style.summaryZh,
    tags: style.tags,
    facets: { group: style.group, tone: style.primaryTone, scenarios: style.scenarios },
    pagePath: `/styles/${style.slug}`,
    markdownPath: buildAiMarkdownPath("styles", style.slug),
    registryName: registryName(style),
    previews: previewsOf(style)
  };
}

/** Accepts only the radius stops a style supports; anything else keeps the style's own radius. */
export function resolveStyleRadius(value: number | undefined): RadiusStop | undefined {
  return RADIUS_STOPS.find((stop) => stop === value);
}

function buildBrief(style: UiStyleSpec): string {
  return [
    "## How to use",
    "",
    "1. Save `DESIGN.md` at the project root and import the CSS variables once in the global stylesheet.",
    "2. Add the line `Read ./DESIGN.md before any UI work.` to `AGENTS.md` or `CLAUDE.md`.",
    "",
    ...bulletList("Do", style.dosEn),
    ...bulletList("Don't", style.dontsEn),
    ...bulletList("Good for", style.goodForEn),
    ...bulletList("Not for", style.notForEn)
  ].join("\n");
}

export function listStyleCards(): AssetCard[] {
  return STYLE_ITEMS.map(toCard);
}

export function deliverStyle(id: string, options: DeliveryOptions = {}): AssetDelivery | undefined {
  const style = findUiStyleBySlug(id);
  if (!style) {
    return undefined;
  }
  const radius = resolveStyleRadius(options.radius);
  const files: AssetFile[] = [
    { path: "DESIGN.md", role: "doc", content: compileStyleDesignMd(style) },
    {
      path: `styles/${style.slug}.css`,
      role: "styles",
      content: compileStyleCssVariables(style, radius)
    }
  ];
  return {
    card: toCard(style),
    appliedOptions: radius === undefined ? {} : { radius: String(radius) },
    options: [
      {
        name: "radius",
        description: "Corner radius in px applied to the CSS variables.",
        defaultValue: String(style.defaultRadius),
        values: RADIUS_STOPS.map(String)
      }
    ],
    brief: buildBrief(style),
    files,
    primaryPaths: files.map((file) => file.path),
    dependencies: [],
    install: buildInstall({
      kind: "style",
      id: style.slug,
      registryName: registryName(style),
      query: new URLSearchParams(radius === undefined ? {} : { radius: String(radius) }),
      cliArgs: `add style/${style.slug}${radius === undefined ? "" : ` --radius ${radius}`}`
    })
  };
}
