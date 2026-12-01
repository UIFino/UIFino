import type { CatalogDomainCategory } from "@/core/design-md";
import { filterActiveStyleGroups, filterActiveStyleScenarios } from "@/core/styles";
import type { AppLocale } from "@/i18n/routing";
import {
  CATALOG_CATEGORY_LABELS,
  CATALOG_ITEMS,
  getActiveCatalogCategories
} from "@/registry/catalog";
import { BLOCK_CATEGORIES } from "@/registry/components/blocks";
import { MOTION_CATEGORIES } from "@/registry/components/motion";
import { SECTION_CATEGORIES } from "@/registry/components/sections";
import {
  STYLE_GROUP_LABELS,
  STYLE_ITEMS,
  STYLE_SCENARIO_LABELS
} from "@/registry/styles";
import {
  getActiveTemplateScenes,
  TEMPLATE_ITEMS,
  TEMPLATE_SCENE_LABELS,
  type TemplateScene
} from "@/registry/templates";
import {
  getActiveVideoCategories,
  VIDEO_CATEGORY_LABELS,
  VIDEO_ITEMS,
  type VideoCategory
} from "@/registry/videos";

export type NavChannelKey =
  | "catalog"
  | "styles"
  | "components"
  | "templates"
  | "videos"
  | "tools"
  | "mcp";

export interface GlobalNavLink {
  readonly label: string;
  readonly href: string;
  readonly swatch?: readonly [string, string];
}

export interface GlobalNavPrimaryColumn {
  readonly heading: string;
  readonly elevatedLinks: readonly GlobalNavLink[];
  readonly secondaryLinks?: readonly GlobalNavLink[];
}

export interface GlobalNavSecondaryColumn {
  readonly heading: string;
  readonly links: readonly GlobalNavLink[];
}

export interface GlobalNavFlyoutConfig {
  readonly primary: GlobalNavPrimaryColumn;
  readonly columns: readonly GlobalNavSecondaryColumn[];
}

export function getGlobalNavFlyouts(
  locale: AppLocale
): Record<NavChannelKey, GlobalNavFlyoutConfig> {
  const isZh = locale === "zh";

  return {
    catalog: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部图鉴" : "All Specs", href: "/catalog" },
          { label: isZh ? "桌面网站" : "Websites", href: "/catalog?kind=website" },
          { label: isZh ? "移动应用" : "Apps", href: "/catalog?kind=app" }
        ]
      },
      columns: [
        {
          heading: isZh ? "领域" : "Domains",
          links: getActiveCatalogCategories(CATALOG_ITEMS)
            .filter((c): c is CatalogDomainCategory => c !== "All")
            .map((c) => ({
              label: isZh ? CATALOG_CATEGORY_LABELS[c].zh : CATALOG_CATEGORY_LABELS[c].en,
              href: `/catalog?category=${encodeURIComponent(c)}`
            }))
        },
        {
          heading: isZh ? "网站精选" : "Websites",
          links: [
            { label: "Linear", href: "/catalog/linear" },
            { label: "Claude", href: "/catalog/claude" },
            { label: "Vercel", href: "/catalog/vercel" },
            { label: "Stripe", href: "/catalog/stripe" },
            { label: "Raycast", href: "/catalog/raycast" }
          ]
        },
        {
          heading: isZh ? "应用精选" : "Apps",
          links: [
            { label: "Arc", href: "/catalog/arc-search" },
            { label: "Flighty", href: "/catalog/flighty" },
            { label: "Luma", href: "/catalog/luma-app" },
            { label: "Mercury", href: "/catalog/mercury-app" }
          ]
        }
      ]
    },

    styles: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部风格" : "All Styles", href: "/styles" },
          { label: isZh ? "深色系" : "Dark", href: "/styles?tone=dark" },
          { label: isZh ? "浅色系" : "Light", href: "/styles?tone=light" }
        ]
      },
      columns: [
        {
          heading: isZh ? "流派族系" : "Families",
          links: filterActiveStyleGroups(STYLE_ITEMS).map((group) => ({
            label: isZh ? STYLE_GROUP_LABELS[group].zh : STYLE_GROUP_LABELS[group].en,
            href: `/styles?group=${encodeURIComponent(group)}`
          }))
        },
        {
          heading: isZh ? "代表流派" : "Featured",
          links: STYLE_ITEMS.slice(0, 8).map((item) => ({
            label: isZh ? item.nameZh : item.name,
            href: `/styles/${item.slug}`,
            swatch: item.swatch
          }))
        },
        {
          heading: isZh ? "适用场景" : "Scenes",
          links: filterActiveStyleScenarios(STYLE_ITEMS).map((sc) => ({
            label: isZh ? STYLE_SCENARIO_LABELS[sc].zh : STYLE_SCENARIO_LABELS[sc].en,
            href: `/styles?scenario=${encodeURIComponent(sc)}`
          }))
        }
      ]
    },

    components: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部组件" : "All", href: "/components" },
          { label: isZh ? "官网区块" : "Sections", href: "/components?type=section" },
          { label: isZh ? "功能模块" : "Blocks", href: "/components?type=block" },
          { label: isZh ? "交互动效" : "Motion", href: "/components?type=motion" }
        ]
      },
      columns: [
        {
          heading: isZh ? "官网区块" : "Sections",
          links: SECTION_CATEGORIES.map((cat) => ({
            label: isZh ? cat.nameZh : cat.name,
            href: `/components/${cat.id}`
          }))
        },
        {
          heading: isZh ? "功能模块" : "Blocks",
          links: BLOCK_CATEGORIES.map((cat) => ({
            label: isZh ? cat.nameZh : cat.name,
            href: `/components/${cat.id}`
          }))
        },
        {
          heading: isZh ? "交互动效" : "Motion",
          links: MOTION_CATEGORIES.map((cat) => ({
            label: isZh ? cat.nameZh : cat.name,
            href: `/components/${cat.id}`
          }))
        }
      ]
    },

    templates: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部模板" : "All", href: "/templates" },
          ...(TEMPLATE_ITEMS.some((t) => t.kind === "starter")
            ? [{ label: isZh ? "整站工程" : "Starters", href: "/templates?kind=starter" }]
            : []),
          ...(TEMPLATE_ITEMS.some((t) => t.kind === "page")
            ? [{ label: isZh ? "单页模板" : "Pages", href: "/templates?kind=page" }]
            : [])
        ]
      },
      columns: [
        ...(getActiveTemplateScenes(TEMPLATE_ITEMS, "starter").length > 1
          ? [
              {
                heading: isZh ? "整站场景" : "Starters",
                links: getActiveTemplateScenes(TEMPLATE_ITEMS, "starter")
                  .filter((sc): sc is TemplateScene => sc !== "all")
                  .map((sc) => ({
                    label: isZh ? TEMPLATE_SCENE_LABELS[sc].zh : TEMPLATE_SCENE_LABELS[sc].en,
                    href: `/templates?kind=starter&scene=${sc}`
                  }))
              }
            ]
          : []),
        ...(getActiveTemplateScenes(TEMPLATE_ITEMS, "page").length > 1
          ? [
              {
                heading: isZh ? "单页模板" : "Pages",
                links: getActiveTemplateScenes(TEMPLATE_ITEMS, "page")
                  .filter((sc): sc is TemplateScene => sc !== "all")
                  .map((sc) => ({
                    label: isZh ? TEMPLATE_SCENE_LABELS[sc].zh : TEMPLATE_SCENE_LABELS[sc].en,
                    href: `/templates?kind=page&scene=${sc}`
                  }))
              }
            ]
          : []),
        {
          heading: isZh ? "精选成品" : "Featured",
          links: TEMPLATE_ITEMS.slice(0, 6).map((tpl) => ({
            label: isZh ? tpl.nameZh : tpl.name,
            href: `/templates/${tpl.id}`,
            swatch: [tpl.canvas, tpl.accent] as const
          }))
        }
      ]
    },

    videos: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部视频" : "All Videos", href: "/videos" },
          { label: isZh ? "横屏大片" : "Wide 16:9", href: "/videos?aspect=16%3A9" },
          { label: isZh ? "竖屏社媒" : "Vertical 9:16", href: "/videos?aspect=9%3A16" },
          { label: isZh ? "方屏卡片" : "Square 1:1", href: "/videos?aspect=1%3A1" }
        ]
      },
      columns: [
        {
          heading: isZh ? "品类" : "Categories",
          links: getActiveVideoCategories(VIDEO_ITEMS)
            .filter((c): c is VideoCategory => c !== "all")
            .map((c) => ({
              label: isZh ? VIDEO_CATEGORY_LABELS[c].zh : VIDEO_CATEGORY_LABELS[c].en,
              href: `/videos?category=${encodeURIComponent(c)}`
            }))
        },
        {
          heading: isZh ? "精选成品" : "Featured",
          links: VIDEO_ITEMS.slice(0, 6).map((vid) => ({
            label: isZh ? vid.nameZh : vid.name,
            href: `/videos/${vid.id}`,
            swatch: [vid.canvas, vid.accent] as const
          }))
        },
        {
          heading: isZh ? "输出规格" : "Exports",
          links: [
            {
              label: isZh ? "原生 MIT" : "Native MIT",
              href: VIDEO_ITEMS[0] ? `/videos/${VIDEO_ITEMS[0].id}?tab=source` : "/videos"
            },
            {
              label: "Remotion",
              href: VIDEO_ITEMS[0]
                ? `/videos/${VIDEO_ITEMS[0].id}?tab=source&format=remotion`
                : "/videos"
            },
            {
              label: isZh ? "MP4 渲染" : "MP4 Render",
              href: VIDEO_ITEMS[0] ? `/videos/${VIDEO_ITEMS[0].id}?tab=breakdown` : "/videos"
            },
            {
              label: isZh ? "封面截图" : "Cover PNG",
              href: VIDEO_ITEMS[0] ? `/videos/${VIDEO_ITEMS[0].id}` : "/videos"
            }
          ]
        }
      ]
    },

    tools: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "全部工具" : "All", href: "/tools" },
          { label: isZh ? "背景纹理" : "Backgrounds", href: "/tools/background" },
          { label: isZh ? "多层阴影" : "Shadows", href: "/tools/shadow" },
          { label: isZh ? "配色对比" : "Colors", href: "/tools/colors" },
          { label: isZh ? "字号排版" : "Typography", href: "/tools/typography" },
          { label: isZh ? "交互动效" : "Motion", href: "/tools/motion" }
        ]
      },
      columns: [
        {
          heading: isZh ? "表面预设" : "Surfaces",
          links: [
            { label: isZh ? "细线网格" : "Grid", href: "/tools/background?preset=linear-grid" },
            { label: isZh ? "点阵矩阵" : "Dots", href: "/tools/background?preset=dot-matrix" },
            { label: isZh ? "极光弥散" : "Aurora", href: "/tools/background?preset=borealis-lime" },
            { label: isZh ? "微浮面板" : "Subtle", href: "/tools/shadow?preset=linear-panel" },
            { label: isZh ? "硬边投影" : "Offset", href: "/tools/shadow?preset=brutal-offset" }
          ]
        },
        {
          heading: isZh ? "色彩排版" : "Color Type",
          links: [
            { label: isZh ? "色阶生成" : "OKLCH", href: "/tools/colors?tab=shades" },
            { label: isZh ? "对比度检查" : "Contrast", href: "/tools/colors?tab=contrast" },
            { label: isZh ? "流体字阶" : "Fluid Type", href: "/tools/typography" }
          ]
        },
        {
          heading: isZh ? "动效圆角" : "Motion Radii",
          links: [
            { label: isZh ? "弹簧曲线" : "Spring", href: "/tools/motion" },
            { label: isZh ? "同心圆角" : "Concentric", href: "/tools/shadow#radius-calc" },
            { label: isZh ? "磨砂模糊" : "Blur", href: "/tools/shadow" }
          ]
        }
      ]
    },

    mcp: {
      primary: {
        heading: isZh ? "探索" : "Explore",
        elevatedLinks: [
          { label: isZh ? "快速接入" : "Quickstart", href: "/mcp" },
          { label: isZh ? "检索沙盒" : "Sandbox", href: "/mcp#sandbox" },
          { label: isZh ? "命令行" : "CLI", href: "/mcp#cli" },
          { label: isZh ? "护栏规则" : "Rules", href: "/mcp#skill" },
          { label: isZh ? "提示词库" : "Prompts", href: "/mcp#prompts" }
        ]
      },
      columns: [
        {
          heading: isZh ? "百宝箱能力" : "Capabilities",
          links: [
            { label: isZh ? "检索图鉴" : "Catalog", href: "/catalog" },
            { label: isZh ? "匹配风格" : "Styles", href: "/styles" },
            { label: isZh ? "拉取组件" : "Components", href: "/components" },
            { label: isZh ? "安装模板" : "Templates", href: "/templates" },
            { label: isZh ? "代码视频" : "Videos", href: "/videos" },
            { label: isZh ? "计算令牌" : "Tokens", href: "/tools" }
          ]
        },
        {
          heading: isZh ? "交付方式" : "Delivery",
          links: [
            { label: isZh ? "在线接口" : "HTTP MCP", href: "/mcp" },
            { label: isZh ? "组件注册表" : "Registry", href: "/mcp#cli" },
            { label: isZh ? "防丑规则" : "Skill", href: "/mcp#skill" },
            { label: isZh ? "单次指令" : "Prompt", href: "/mcp#sandbox" }
          ]
        },
        {
          heading: isZh ? "支持软件" : "Clients",
          links: [
            { label: "Claude Code", href: "/mcp?client=claude-code" },
            { label: "Cursor", href: "/mcp?client=cursor" },
            { label: "Windsurf", href: "/mcp?client=windsurf" },
            { label: "Codex", href: "/mcp?client=codex" },
            { label: "Cline", href: "/mcp?client=cline" }
          ]
        }
      ]
    }
  };
}
