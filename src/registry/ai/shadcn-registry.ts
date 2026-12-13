import { compileBrandDesignMd, compileBrandTokensCss } from "@/core/design-md";
import { SITE_ORIGIN } from "@/core/site";
import { compileStyleCssVariables, compileStyleDesignMd } from "@/core/styles";
import {
  getTemplateDependencies,
  getTemplateFiles,
  resolveTemplateSkin
} from "@/core/template-delivery";
import { BLOCKS_LISTED } from "../blocks";
import { listBlockRegistryItems } from "../blocks/server";
import { findCatalogBrandById } from "../catalog";
import { ALL_WORKBENCH_SKINS } from "../skins";
import { findUiStyleBySlug, STYLE_ITEMS } from "../styles";
import { resolveStyleRadius } from "./style";
import { findTemplateById, TEMPLATE_ITEMS } from "../templates";

export interface ShadcnRegistryIndexItem {
  readonly name: string;
  readonly type: "registry:style" | "registry:block";
  readonly title: string;
  readonly description: string;
  readonly registryDependencies?: readonly string[];
  readonly files: readonly {
    readonly path: string;
    readonly type: string;
  }[];
}

export function buildShadcnRegistryIndex() {
  const styles: ShadcnRegistryIndexItem[] = STYLE_ITEMS.map((s) => ({
    name: `style-${s.slug}`,
    type: "registry:style",
    title: `${s.name} (${s.nameZh})`,
    description: s.summaryEn,
    files: [
      { path: `styles/${s.slug}.css`, type: "registry:file" },
      { path: `DESIGN.md`, type: "registry:file" }
    ]
  }));

  const blocks = BLOCKS_LISTED
    ? listBlockRegistryItems().map(({ files, ...item }) => ({
        ...item,
        files: files.map(({ path, type, target }) => ({ path, type, target }))
      }))
    : [];

  const templates: ShadcnRegistryIndexItem[] = TEMPLATE_ITEMS.map((t) => {
    const tplFiles = getTemplateFiles(t);
    return {
      name: `tpl-${t.id}`,
      type: "registry:block",
      title: t.name,
      description: t.descEn,
      files: Object.keys(tplFiles)
        .sort((a, b) => a.localeCompare(b))
        .map((filePath) => ({
          path: filePath,
          type:
            filePath.endsWith(".tsx") && !filePath.startsWith("src/app/")
              ? ("registry:component" as const)
              : ("registry:file" as const)
        }))
    };
  });

  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "uifino",
    homepage: SITE_ORIGIN,
    items: [...blocks, ...styles, ...templates]
  };
}

export interface ShadcnRegistryItemOptions {
  /** Template only: brand or style id to re-skin with. */
  readonly skinId?: string;
  /** Style only: corner radius in px; values off the style's radius stops are ignored. */
  readonly radius?: number;
}

export function buildShadcnRegistryItem(
  name: string,
  options: ShadcnRegistryItemOptions = {}
) {
  const clean = name.replace(/\.json$/i, "").trim();

  // 1. Style item: style-<slug> or direct <slug>
  {
    const styleSlug = clean.startsWith("style-") ? clean.slice(6) : clean;
    const matchedStyle = findUiStyleBySlug(styleSlug);
    if (matchedStyle) {
      return {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name: `style-${matchedStyle.slug}`,
        type: "registry:style",
        title: matchedStyle.name,
        description: matchedStyle.summaryEn,
        cssVars: {
          light: {
            background: matchedStyle.light.canvas,
            foreground: matchedStyle.light.ink,
            card: matchedStyle.light.surface,
            border: matchedStyle.light.border,
            primary: matchedStyle.light.accent,
            "primary-foreground": matchedStyle.light.accentFg
          },
          dark: {
            background: matchedStyle.dark.canvas,
            foreground: matchedStyle.dark.ink,
            card: matchedStyle.dark.surface,
            border: matchedStyle.dark.border,
            primary: matchedStyle.dark.accent,
            "primary-foreground": matchedStyle.dark.accentFg
          }
        },
        files: [
          {
            path: `styles/${matchedStyle.slug}.css`,
            type: "registry:file",
            target: `src/styles/${matchedStyle.slug}.css`,
            content: compileStyleCssVariables(matchedStyle, resolveStyleRadius(options.radius))
          },
          {
            path: "DESIGN.md",
            type: "registry:file",
            target: "DESIGN.md",
            content: compileStyleDesignMd(matchedStyle)
          }
        ]
      };
    }
  }

  // 2. Brand catalog item: design-<id>
  {
    const brandId = clean.startsWith("design-") ? clean.slice(7) : clean;
    const matchedBrand = findCatalogBrandById(brandId);
    if (matchedBrand) {
      return {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name: `design-${matchedBrand.id}`,
        type: "registry:style",
        title: `${matchedBrand.name} DESIGN.md`,
        description: matchedBrand.summaryEn,
        files: [
          {
            path: "DESIGN.md",
            type: "registry:file",
            target: "DESIGN.md",
            content: compileBrandDesignMd(matchedBrand)
          },
          {
            path: `styles/${matchedBrand.id}-tokens.css`,
            type: "registry:file",
            target: `src/styles/${matchedBrand.id}-tokens.css`,
            content: compileBrandTokensCss(matchedBrand)
          }
        ]
      };
    }
  }

  // 3. Template item: tpl-<id> or <id>
  {
    const tplId = clean.startsWith("tpl-") ? clean.slice(4) : clean;
    const matchedTpl = findTemplateById(tplId);
    if (matchedTpl) {
      const resolvedSkin = resolveTemplateSkin(matchedTpl, ALL_WORKBENCH_SKINS, options.skinId);
      const tplFiles = getTemplateFiles(matchedTpl, resolvedSkin);
      const tplDeps = getTemplateDependencies(matchedTpl);
      const sortedPaths = Object.keys(tplFiles).sort((a, b) => a.localeCompare(b));

      return {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name: `tpl-${matchedTpl.id}`,
        type: "registry:block",
        title: resolvedSkin.isDefault
          ? matchedTpl.name
          : `${matchedTpl.name} (${resolvedSkin.name})`,
        description: matchedTpl.descEn,
        dependencies: [...tplDeps],
        files: sortedPaths.map((filePath) => ({
          path: filePath,
          type:
            filePath.endsWith(".tsx") && !filePath.startsWith("src/app/")
              ? ("registry:component" as const)
              : ("registry:file" as const),
          target: filePath,
          content: tplFiles[filePath] ?? ""
        }))
      };
    }
  }

  return null;
}
