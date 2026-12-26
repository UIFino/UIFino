import type { CatalogScrapedData } from "@/core/design-md";

export const fiberyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1325px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://fibery.io/",
      desktopImg: "/catalog/fibery/pages/home-desktop.jpg",
      mobileImg: "/catalog/fibery/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "羊皮纸透明吸顶顶栏",
          nameEn: "Warm Parchment Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 88px（移动端 84px），左侧复古终端微笑图标与 Fibery 字标，右侧焦橙 #CB5800 行动钮。",
          noteEn: "88px desktop / 84px mobile warm header pairing the smiling terminal mark with a #CB5800 CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "等距手绘系统图首屏",
          nameEn: "Isometric OS Hero Map",
          layoutZh: "左文右插画",
          layoutEn: "Hero + Map",
          noteZh: "64px 粗黑体标题配 #FAEBD6 羊皮纸画布及手工绘制的团队协作模块岛屿地图。",
          noteEn: "64px extra-bold headline over #FAEBD6 parchment paired with a bespoke isometric workspace island.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 21.28 },
            mobile: { topPct: 0.62, heightPct: 16.38 }
          }
        },
        {
          index: "03",
          nameZh: "自定义工作区架构长卷",
          nameEn: "Modular Workspace Canvas",
          layoutZh: "图文叙事流",
          layoutEn: "Editorial Flow",
          noteZh: "浅奶白 #FDF7EF 上穿插真实数据库关联、看板视图与研发反馈聚合界面。",
          noteEn: "Light #FDF7EF editorial flow weaving real linked databases, roadmaps, and insight views.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 23.0 },
            mobile: { topPct: 17.0, heightPct: 24.0 }
          }
        },
        {
          index: "04",
          nameZh: "石板青绿模板与工具库",
          nameEn: "Teal Template Hub Band",
          layoutZh: "重色主题带",
          layoutEn: "Teal Feature Band",
          noteZh: "中段切入柔和石板青 #3B758C 色块，以温暖米白标题呈现开箱即用的研发与产品模板。",
          noteEn: "Authoritative #3B758C slate-teal band framing turnkey product and research templates.",
          bounds: {
            desktop: { topPct: 45.0, heightPct: 22.0 },
            mobile: { topPct: 41.0, heightPct: 24.0 }
          }
        },
        {
          index: "05",
          nameZh: "坦率对比与用户口碑区",
          nameEn: "Candid Reviews & FAQ",
          layoutZh: "卡片加评价",
          layoutEn: "Quotes + Cards",
          noteZh: "以极客幽默口吻与桃粉/奶黄细框卡片展现真实使用评价与优缺点分析。",
          noteEn: "Playfully candid founder reviews and comparison notes set in peach and butter-cream borders.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 19.0 },
            mobile: { topPct: 65.0, heightPct: 21.0 }
          }
        },
        {
          index: "06",
          nameZh: "温暖行动横幅与页脚",
          nameEn: "Closing Banner & Footer",
          layoutZh: "多列浅底栏",
          layoutEn: "Warm Footer",
          noteZh: "延续羊皮纸色系的多列功能目录与品牌版权尾栏。",
          noteEn: "Parchment-toned multi-column sitemap footer closing the homepage.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://fibery.io/pricing",
      desktopImg: "/catalog/fibery/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/fibery/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "羊皮纸透明吸顶顶栏",
          nameEn: "Warm Parchment Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "84px / 84px 统一顶部导航。",
          noteEn: "Consistent minimal navigation bar carrying through pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "诚实套餐卡片与对比表",
          nameEn: "Tier Cards & Matrix",
          layoutZh: "三列加长表",
          layoutEn: "Tiers + Matrix",
          noteZh: "清晰的免费、标准与专业版方案卡片，下接完整的细线功能矩阵。",
          noteEn: "Clean pricing cards flowing directly into an exhaustive hairline comparison matrix.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 84.18 },
            mobile: { topPct: 0.72, heightPct: 85.28 }
          }
        },
        {
          index: "03",
          nameZh: "问答说明与羊皮纸页脚",
          nameEn: "FAQ & Parchment Footer",
          layoutZh: "问答加底栏",
          layoutEn: "FAQ + Footer",
          noteZh: "清晰解答席位与非营利折扣政策，收束于温暖多栏页脚。",
          noteEn: "Straight-talking billing FAQs closing into the warm parchment footer.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://fibery.io/features",
      desktopImg: "/catalog/fibery/pages/features-desktop.webp",
      mobileImg: "/catalog/fibery/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "羊皮纸透明吸顶顶栏",
          nameEn: "Warm Parchment Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "一致的 84px 顶部导航体验。",
          noteEn: "Consistent minimal navigation bar across the feature index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.46 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "模块化能力全景目录",
          nameEn: "Modular Feature Catalog",
          layoutZh: "网格卡片阵",
          layoutEn: "Feature Grid",
          noteZh: "规整展示视图、文档、白板、自动化与权限等全量基元。",
          noteEn: "Structured grid cataloging database views, docs, whiteboards, automations, and permissions.",
          bounds: {
            desktop: { topPct: 1.46, heightPct: 83.54 },
            mobile: { topPct: 0.61, heightPct: 84.39 }
          }
        },
        {
          index: "03",
          nameZh: "羊皮纸多列站点页脚",
          nameEn: "Parchment Directory Footer",
          layoutZh: "多列浅底栏",
          layoutEn: "Warm Footer",
          noteZh: "与主站统一的温暖浅底目录收尾。",
          noteEn: "Unified warm parchment footer grounding the features overview.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fibery-sec-01",
      index: "01",
      nameZh: "羊皮纸吸顶导航栏",
      nameEn: "Warm Parchment Header",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/fibery/sections/01-header.webp",
      noteZh: "温暖羊皮纸底色上的极客终端图标与 6px 焦橙按钮。",
      noteEn: "Retro-friendly terminal mark and 6px burnt-orange CTA on warm parchment."
    },
    {
      id: "fibery-sec-02",
      index: "02",
      nameZh: "等距手绘岛屿工作区首屏",
      nameEn: "Isometric Workspace Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 88px)",
      img: "/catalog/fibery/sections/02-hero.webp",
      noteZh: "64px 粗黑体标题配手工绘制彩色模块岛屿，辨识度极强。",
      noteEn: "64px extra-bold grotesque headline paired with a richly illustrated workspace map."
    },
    {
      id: "fibery-sec-03",
      index: "03",
      nameZh: "真实数据库与关联视图",
      nameEn: "Linked Database Views",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2916px)",
      img: "/catalog/fibery/sections/03-system.webp",
      noteZh: "展现灵活文档、反馈关系与自定义字段的真实产品界面。",
      noteEn: "Authentic previews of bi-directional entity links and flexible product views."
    },
    {
      id: "fibery-sec-04",
      index: "04",
      nameZh: "石板青绿模板精选章节",
      nameEn: "Slate-Teal Template Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5468px)",
      img: "/catalog/fibery/sections/04-templates.webp",
      noteZh: "低饱和 #3B758C 青灰底色形成舒适的视觉节奏锚点。",
      noteEn: "Muted #3B758C slate-teal chapter framing curated workflow templates."
    },
    {
      id: "fibery-sec-05",
      index: "05",
      nameZh: "坦率对比与社区评价卡",
      nameEn: "Candid Reviews & Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 8263px)",
      img: "/catalog/fibery/sections/05-reviews.webp",
      noteZh: "温暖桃粉与奶油边框承载诚实克制的用户口碑。",
      noteEn: "Warm peach and butter borders framing candid team testimonials."
    },
    {
      id: "fibery-sec-06",
      index: "06",
      nameZh: "羊皮纸多列站点页脚",
      nameEn: "Parchment Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 11051px)",
      img: "/catalog/fibery/sections/06-footer.webp",
      noteZh: "温暖统一的浅色底部导航收束全站。",
      noteEn: "Warm cohesive sitemap footer rounding out the playful nerd aesthetic."
    }
  ],
  measuredColors: [
    {
      roleZh: "羊皮纸暖米主画布底",
      roleEn: "Warm Parchment Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAEBD6",
      share: "47.2%"
    },
    {
      roleZh: "极浅奶油次级内容底",
      roleEn: "Soft Cream Surface",
      cssVar: "--brand-surface",
      hex: "#FDF7EF",
      share: "40.4%"
    },
    {
      roleZh: "石板青绿对比专题带",
      roleEn: "Slate Teal Contrast Band",
      cssVar: "--brand-teal",
      hex: "#3B758C",
      share: "7.4%"
    },
    {
      roleZh: "柔桃米色细框卡片底",
      roleEn: "Muted Peach Border Tint",
      cssVar: "--brand-peach",
      hex: "#EED0BF",
      share: "2.6%"
    },
    {
      roleZh: "焦橙红行动按钮主色",
      roleEn: "Burnt Orange Primary CTA",
      cssVar: "--brand-accent",
      hex: "#CB5800",
      share: "1.0%"
    },
    {
      roleZh: "温暖苔藓橄榄辅点缀",
      roleEn: "Olive Moss Accent",
      cssVar: "--brand-olive",
      hex: "#66753D",
      share: "0.5%"
    },
    {
      roleZh: "浓咖啡褐主标题墨色",
      roleEn: "Espresso Primary Ink",
      cssVar: "--brand-ink",
      hex: "#251D1A",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "64px",
      weight: "800",
      lineHeight: "64px (1.00)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 800; line-height: 1; letter-spacing: -0.025em; color: #251D1A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "48px",
      weight: "800",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 800; line-height: 1; color: #251D1A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #251D1A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #3B758C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "焦橙 6px 圆角主按钮",
      targetEn: "Burnt Orange 6px CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 6px; background: #A84700; color: #FDF7EF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "桃粉细线评价卡片块",
      targetEn: "Peach-Ruled Review Card",
      radius: "10px",
      border: "1px solid #EED0BF",
      shadow: "none",
      extra: "background: #FDF7EF",
      cssSnippet: "background: #FDF7EF; border: 1px solid #EED0BF; border-radius: 10px;"
    },
    {
      targetZh: "石板青绿全幅专题块",
      targetEn: "Slate-Teal Section Block",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #3B758C",
      cssSnippet: "background: #3B758C; color: #FAEBD6;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "焦橙主要行动按钮",
      targetEn: "Burnt Orange Primary CTA",
      restBg: "#A84700",
      restBorder: "#A84700",
      restColor: "#FDF7EF",
      hoverBg: "#8B3B00",
      hoverBorder: "#8B3B00",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".fibery-cta { background: #A84700; color: #FDF7EF; border-radius: 6px; transition: background-color 200ms ease; }\n.fibery-cta:hover { background: #8B3B00; }"
    },
    {
      targetZh: "羊皮纸描边次级按钮",
      targetEn: "Parchment Outline Button",
      restBg: "#FDF7EF",
      restBorder: "#C17B58",
      restColor: "#251D1A",
      hoverBg: "#FAEBD6",
      hoverBorder: "#A84700",
      hoverColor: "#251D1A",
      transition: "200ms ease",
      cssSnippet: ".fibery-ghost { background: #FDF7EF; border: 1px solid #C17B58; color: #251D1A; border-radius: 6px; transition: all 200ms ease; }\n.fibery-ghost:hover { background: #FAEBD6; border-color: #A84700; }"
    }
  ]
};
