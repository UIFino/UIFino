import type { CatalogScrapedData } from "@/core/design-md";

export const meilisearchScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1100px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.meilisearch.com/",
      desktopImg: "/catalog/meilisearch/pages/home-desktop.webp",
      mobileImg: "/catalog/meilisearch/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗紫毛玻璃顶部导航栏",
          nameEn: "Frosted Violet Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "80px 桌面 / 56px 移动半透明毛玻璃导航栏，集成 Meilisearch 三斜杠渐变标与快捷动作。",
          noteEn: "Translucent blurred header featuring the gradient three-slash mark and key links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "搜索与检索首屏主舞台",
          nameEn: "Search AI Hero Stage",
          layoutZh: "居中叠演示",
          layoutEn: "Hero + Demo",
          noteZh: "深紫光晕衬托 48px 标题、双行动按钮及实时搜索演示，下方紧接客户徽标带。",
          noteEn: "Violet radial glow framing the 48px headline, live search demo, and partner marks.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 13.96 },
            mobile: { topPct: 0.56, heightPct: 12.44 }
          }
        },
        {
          index: "03",
          nameZh: "下一代搜索 Bento 网格",
          nameEn: "Next-Gen Bento Grid",
          layoutZh: "多格卡片墙",
          layoutEn: "Bento Matrix",
          noteZh: "10% 透明白细线卡片有序呈现混合检索、毫秒级响应、多语言分词与容错能力。",
          noteEn: "Translucent hairline bento cards detailing hybrid search, speed, and typo tolerance.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 37.0 },
            mobile: { topPct: 13.0, heightPct: 45.0 }
          }
        },
        {
          index: "04",
          nameZh: "多语言 SDK 集成代码块",
          nameEn: "Easy Integration Code",
          layoutZh: "代码展示框",
          layoutEn: "Code Showcase",
          noteZh: "暗紫终端窗展示极简几行代码接入全文与向量混合搜索。",
          noteEn: "Dark code preview illustrating rapid SDK setup for keyword and vector search.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 16.0 },
            mobile: { topPct: 58.0, heightPct: 14.0 }
          }
        },
        {
          index: "05",
          nameZh: "生态指标与社区号召区",
          nameEn: "KPI Stats & Community",
          layoutZh: "数字配社群",
          layoutEn: "KPI + Social",
          noteZh: "高对比粗体突出 10M+/1000+/45K+/60.3K+ 社区规模并链接 Discord 与 GitHub。",
          noteEn: "Bold metric wall spotlighting adoption figures and open-source community links.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 20.0 },
            mobile: { topPct: 72.0, heightPct: 17.0 }
          }
        },
        {
          index: "06",
          nameZh: "深黑多栏站点页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "完整收束产品、文档、资源、企业服务与版权声明。",
          noteEn: "Multi-column dark footer organizing product, docs, resources, and legal links.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.meilisearch.com/pricing",
      desktopImg: "/catalog/meilisearch/pages/pricing-desktop.webp",
      mobileImg: "/catalog/meilisearch/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗紫毛玻璃顶部导航栏",
          nameEn: "Frosted Violet Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持统一毛玻璃导航栏。",
          noteEn: "Consistent blurred dark violet header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.39 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "云套餐与实例规格表",
          nameEn: "Plans & Instance Matrix",
          layoutZh: "卡片接表格",
          layoutEn: "Tiers + Table",
          noteZh: "从 Build、Pro 到 Custom 企业方案及详细实例性能规格对比。",
          noteEn: "Tier cards flowing into a structured workload sizing and instance table.",
          bounds: {
            desktop: { topPct: 1.39, heightPct: 45.36 },
            mobile: { topPct: 0.65, heightPct: 43.25 }
          }
        },
        {
          index: "03",
          nameZh: "企业权益与常见问题",
          nameEn: "Enterprise & FAQs",
          layoutZh: "网格加问答",
          layoutEn: "Benefits + FAQ",
          noteZh: "罗列 SLA、SOC 2 与专属支持权益，下接折叠式计费问答。",
          noteEn: "Enterprise SLA highlights followed by clean accordion billing FAQs.",
          bounds: {
            desktop: { topPct: 46.75, heightPct: 32.28 },
            mobile: { topPct: 43.9, heightPct: 34.11 }
          }
        },
        {
          index: "04",
          nameZh: "决策引导与深黑页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "召唤接多栏",
          layoutEn: "CTA + Footer",
          noteZh: "Still deciding 咨询引导衔接到完整多栏页脚。",
          noteEn: "Closing consultation callout above the multi-column dark footer.",
          bounds: {
            desktop: { topPct: 79.03, heightPct: 20.97 },
            mobile: { topPct: 78.01, heightPct: 21.99 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ms-sec-01",
      index: "01",
      nameZh: "暗紫毛玻璃全局顶栏",
      nameEn: "Frosted Violet Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/meilisearch/sections/01-header.webp",
      noteZh: "80px 高毛玻璃导航配 Meilisearch 霓虹渐变标与快捷操作。",
      noteEn: "80px frosted violet header showcasing the gradient slash emblem."
    },
    {
      id: "ms-sec-02",
      index: "02",
      nameZh: "搜索与 AI 检索主首屏",
      nameEn: "Unified Search Hero",
      selector: "<section>",
      bbox: "1440 × 395px (y: 80px)",
      img: "/catalog/meilisearch/sections/02-section.webp",
      noteZh: "紫光氛围上凸显 48px Poppins 粗体定位宣言。",
      noteEn: "48px Poppins headline radiating over a deep violet glow."
    },
    {
      id: "ms-sec-03",
      index: "03",
      nameZh: "下一代搜索 Bento 卡片墙",
      nameEn: "Next-Gen Search Bento",
      selector: "<section>",
      bbox: "1440 × 900px (y: 1180px)",
      img: "/catalog/meilisearch/sections/03-bento.webp",
      noteZh: "10% 透明白细框卡片密集呈现低延迟混合检索与开发体验。",
      noteEn: "Translucent hairline bento grid spotlighting speed and hybrid search."
    },
    {
      id: "ms-sec-04",
      index: "04",
      nameZh: "极简 SDK 集成代码区",
      nameEn: "SDK Integration Code",
      selector: "<section>",
      bbox: "1440 × 860px (y: 4200px)",
      img: "/catalog/meilisearch/sections/04-integrate.webp",
      noteZh: "清晰语法高亮示例阐明数行代码快速上线检索服务。",
      noteEn: "Syntax-highlighted snippet cards illustrating rapid API onboarding."
    },
    {
      id: "ms-sec-05",
      index: "05",
      nameZh: "开源规模与关键数据墙",
      nameEn: "Adoption Metric Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5300px)",
      img: "/catalog/meilisearch/sections/05-stats.webp",
      noteZh: "醒目粗体数字直观印证全球开发者信赖与部署规模。",
      noteEn: "Bold metric display quantifying global adoption and open-source stars."
    },
    {
      id: "ms-sec-06",
      index: "06",
      nameZh: "深黑多栏站点页脚",
      nameEn: "Dark Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 920px (y: 6790px)",
      img: "/catalog/meilisearch/sections/06-footer.webp",
      noteZh: "完整归档产品能力、文档手册、社群与合规信息。",
      noteEn: "Complete multi-column dark footer indexing docs, community, and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "午夜暗紫主画布",
      roleEn: "Midnight Violet Canvas",
      cssVar: "--ms-canvas",
      hex: "#0E0021",
      share: "72.5%"
    },
    {
      roleZh: "深黑过渡与页脚底",
      roleEn: "Deep Black Floor",
      cssVar: "--ms-black",
      hex: "#000000",
      share: "27.5%"
    },
    {
      roleZh: "霓虹洋红核心强调",
      roleEn: "Magenta Brand Accent",
      cssVar: "--ms-pink",
      hex: "#FF5CAA",
      share: "0.5%"
    },
    {
      roleZh: "纯净白主标题墨色",
      roleEn: "Primary White Ink",
      cssVar: "--ms-ink",
      hex: "#FFFFFF",
      share: "290 nodes"
    },
    {
      roleZh: "透明白结构细边框",
      roleEn: "Translucent Border",
      cssVar: "--ms-border",
      hex: "#2F2340",
      share: "23 nodes"
    },
    {
      roleZh: "浅紫灰辅助说明字",
      roleEn: "Lavender Muted Ink",
      cssVar: "--ms-muted",
      hex: "#B8A6D6",
      share: "meta"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "57.6px (1.20)",
      tracking: "normal",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.2; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "600",
      lineHeight: "28.8px (1.20)",
      tracking: "normal",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.2; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "25.2px (1.40)",
      tracking: "normal",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.4; color: #FFFFFF;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #FFFFFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "毛玻璃顶部导航栏",
      targetEn: "Frosted Top Header",
      radius: "0px",
      border: "1px solid rgba(255,255,255,0.10)",
      shadow: "none",
      extra: "height: 80px · backdrop-filter: blur(12px)",
      cssSnippet:
        "height: 80px; background: rgba(14,0,33,0.72); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.1);"
    },
    {
      targetZh: "圆角 8px 主操作按钮",
      targetEn: "Rounded Primary Button",
      radius: "8px",
      border: "1px solid rgba(255,255,255,0.15)",
      shadow: "0 1px 3px rgba(0,0,0,0.10)",
      extra: "height: 38px · padding: 0 16px · bg: #FF5CAA",
      cssSnippet:
        "height: 38px; padding: 0 16px; border-radius: 8px; background: #FF5CAA; color: #210022; font-weight: 600;"
    },
    {
      targetZh: "透明白细线 Bento 卡片",
      targetEn: "Glass Bento Container",
      radius: "12px",
      border: "1px solid rgba(255,255,255,0.10)",
      shadow: "none",
      extra: "max-width: 1100px · background: #180833",
      cssSnippet:
        "max-width: 1100px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); background: #180833;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "洋红主行动按钮",
      targetEn: "Magenta Primary CTA",
      restBg: "#FF5CAA",
      restBorder: "transparent",
      restColor: "#210022",
      hoverBg: "#FF78BA",
      hoverBorder: "transparent",
      hoverColor: "#210022",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".ms-cta { background: #FF5CAA; color: #210022; border-radius: 8px; transition: background-color 200ms ease; }\n.ms-cta:hover { background: #FF78BA; }"
    },
    {
      targetZh: "透明细框 Bento 卡片",
      targetEn: "Glass Bento Card",
      restBg: "#180833",
      restBorder: "rgba(255,255,255,0.10)",
      restColor: "#FFFFFF",
      hoverBg: "#241145",
      hoverBorder: "rgba(255,92,170,0.45)",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".ms-card { background: #180833; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; }\n.ms-card:hover { background: #241145; border-color: rgba(255,92,170,0.45); }"
    }
  ]
};
