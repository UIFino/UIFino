import type {
  AssetCard,
  AssetDelivery,
  AssetFile,
  AssetFileRole,
  AssetPreview,
  DeliveryOptions
} from "@/core/ai-delivery";
import {
  getTemplateDependencies,
  getTemplateFiles,
  resolveTemplateSkin
} from "@/core/template-delivery";
import { ALL_WORKBENCH_SKINS } from "../skins";
import {
  findTemplateById,
  getTemplateDetailBundle,
  type StarterTemplateSpec,
  TEMPLATE_ITEMS
} from "../templates";
import { buildAiMarkdownPath, buildInstall, buildPreview, bulletList } from "./shared";

const INLINE_DOCS = ["README.md", "DESIGN.md"] as const;

function registryName(template: StarterTemplateSpec): string {
  return `tpl-${template.id}`;
}

function previewsOf(template: StarterTemplateSpec): AssetPreview[] {
  const covers = template.covers;
  const routeShots = (template.detailOverride?.routePages ?? []).flatMap((route) =>
    buildPreview(
      `route-${route.path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}`,
      `${route.labelEn} page`,
      route.thumbDark,
      { theme: "dark" }
    )
  );
  return [
    ...buildPreview("cover", `${template.name} cover`, covers?.enDark ?? covers?.dark, {
      theme: "dark"
    }),
    ...buildPreview("cover-light", `${template.name} cover, light`, covers?.enLight ?? covers?.light, {
      theme: "light"
    }),
    ...routeShots
  ];
}

function toCard(template: StarterTemplateSpec): AssetCard {
  return {
    ref: `template/${template.id}`,
    kind: "template",
    id: template.id,
    name: template.name,
    nameZh: template.nameZh,
    summary: template.descEn,
    summaryZh: template.descZh,
    tags: [template.category, template.skinLabel, ...template.routes],
    facets: { type: template.kind, scene: template.scene, stack: template.stack },
    pagePath: `/templates/${template.id}`,
    markdownPath: buildAiMarkdownPath("templates", template.id),
    registryName: registryName(template),
    previews: previewsOf(template)
  };
}

function roleOf(path: string): AssetFileRole {
  if (path.endsWith(".md")) return "doc";
  if (path.endsWith(".css")) return "styles";
  if (/\.(json|mjs|cjs|toml|ya?ml)$/.test(path) || /\.config\.[a-z]+$/.test(path)) return "config";
  return "source";
}

export function listTemplateCards(): AssetCard[] {
  return TEMPLATE_ITEMS.map(toCard);
}

export function deliverTemplate(
  id: string,
  options: DeliveryOptions = {}
): AssetDelivery | undefined {
  const template = findTemplateById(id);
  if (!template) {
    return undefined;
  }
  const skin = resolveTemplateSkin(template, ALL_WORKBENCH_SKINS, options.skin?.trim() || undefined);
  const detail = getTemplateDetailBundle(template, skin.id);
  const sources = getTemplateFiles(template, skin);
  const files: AssetFile[] = Object.keys(sources)
    .sort((a, b) => a.localeCompare(b))
    .map((path) => ({ path, role: roleOf(path), content: sources[path] ?? "" }));

  const routes = detail.routePages.map(
    (route) => `\`${route.path}\` ${route.labelEn}: ${route.summaryEn}`
  );
  const blocks = detail.includedBlocks.map((block) => `${block.nameEn}: ${block.roleEn}`);
  const brief = [
    ...bulletList("Good for", detail.goodForEn),
    ...bulletList("Not for", detail.notForEn),
    ...bulletList("Routes", routes),
    ...bulletList("Included blocks", blocks),
    "## Typography",
    "",
    `Display ${detail.fontDisplay} · Body ${detail.fontBody} · Mono ${detail.fontMono}`,
    "",
    "## License",
    "",
    detail.licenseNoteEn
  ].join("\n");

  const query = new URLSearchParams();
  if (!skin.isDefault) query.set("skin", skin.id);

  return {
    card: toCard(template),
    appliedOptions: { skin: skin.id },
    options: [
      {
        name: "skin",
        description: "Brand or UI style id re-applied to tokens.css and DESIGN.md.",
        defaultValue: template.skinId,
        values: detail.compatibleSkins.map((candidate) => candidate.id)
      }
    ],
    brief,
    files,
    primaryPaths: INLINE_DOCS.filter((path) => path in sources),
    dependencies: [...getTemplateDependencies(template)],
    install: buildInstall({
      kind: "template",
      id: template.id,
      registryName: registryName(template),
      query,
      zipPath: `/api/templates/${template.id}/download`,
      cliArgs: `create ${template.id}`
    })
  };
}
