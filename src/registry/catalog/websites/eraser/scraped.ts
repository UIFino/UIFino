import type { CatalogScrapedData } from "@/core/design-md";

export const eraserScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.eraser.io/",
      desktopImg: "/catalog/eraser/pages/home-desktop.webp",
      mobileImg: "/catalog/eraser/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "建筑感首屏与架构画布",
          nameEn: "Governance Hero & Canvas",
          layoutZh: "居中叠排",
          layoutEn: "Hero + Stage",
          noteZh: "78px Inter 紧字距标题与 #171717 炭黑按钮领衔，下方呈现高密度云架构治理画布。",
          noteEn: "78px tightly tracked Inter hero and #171717 primary CTA above a live architecture governance canvas.",
          bounds: {
            desktop: { topPct: 0, heightPct: 18.38 },
            mobile: { topPct: 0, heightPct: 8.58 }
          }
        },
        {
          index: "02",
          nameZh: "客户徽标与数据背书带",
          nameEn: "Enterprise Trust Logo Strip",
          layoutZh: "横向标识",
          layoutEn: "Logo Strip",
          noteZh: "低饱和单色企业标志矩阵，克制建立研发团队信赖感。",
          noteEn: "Monochrome enterprise logo strip conveying engineering credibility without visual noise.",
          bounds: {
            desktop: { topPct: 18.38, heightPct: 6.3 },
            mobile: { topPct: 8.58, heightPct: 7.46 }
          }
        },
        {
          index: "03",
          nameZh: "现状映射板块标题",
          nameEn: "Current State Masthead",
          layoutZh: "居中标题",
          layoutEn: "Section Intro",
          noteZh: "用 44px 紧凑标题与简短等宽眉标引出自动拓扑建模。",
          noteEn: "44px headline introducing automated current-state architecture mapping.",
          bounds: {
            desktop: { topPct: 24.68, heightPct: 4.04 },
            mobile: { topPct: 16.04, heightPct: 2.28 }
          }
        },
        {
          index: "04",
          nameZh: "统一架构模型展示",
          nameEn: "Unified System Model",
          layoutZh: "图文并排",
          layoutEn: "Split Showcase",
          noteZh: "结合代码与云资源 CMDB 实时生成的系统关系模型视图。",
          noteEn: "Live system relationship graph grounded in code, cloud, and CMDB metadata.",
          bounds: {
            desktop: { topPct: 28.72, heightPct: 7.02 },
            mobile: { topPct: 18.32, heightPct: 9.4 }
          }
        },
        {
          index: "05",
          nameZh: "多层级架构图谱切换",
          nameEn: "Multi-Level Maps Showcase",
          layoutZh: "分栏图谱",
          layoutEn: "Layered Maps",
          noteZh: "从全局业务域到微服务调用链的逐级下钻示意图。",
          noteEn: "Zoomable diagrams bridging high-level business domains down to service calls.",
          bounds: {
            desktop: { topPct: 35.74, heightPct: 6.94 },
            mobile: { topPct: 27.72, heightPct: 8.36 }
          }
        },
        {
          index: "06",
          nameZh: "目标架构设计与提案流",
          nameEn: "Target State Design Flow",
          layoutZh: "卡片叙事",
          layoutEn: "Design Flow",
          noteZh: "展示规范校验、AI 设计草案与团队评审治理闭环。",
          noteEn: "Architectural rules, AI-drafted proposals, and review workflows unified in one view.",
          bounds: {
            desktop: { topPct: 42.68, heightPct: 6.58 },
            mobile: { topPct: 36.08, heightPct: 14.0 }
          }
        },
        {
          index: "07",
          nameZh: "安全部署与全站页脚",
          nameEn: "Security & Closing Footer",
          layoutZh: "治理加页脚",
          layoutEn: "Proof + Footer",
          noteZh: "汇总私有云合规承诺、收尾 CTA 与简洁多列导航页脚。",
          noteEn: "Highlights cloud sovereignty, closing CTA callout, and structured sitemap footer.",
          bounds: {
            desktop: { topPct: 49.26, heightPct: 50.74 },
            mobile: { topPct: 50.08, heightPct: 49.92 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.eraser.io/pricing",
      desktopImg: "/catalog/eraser/pages/pricing-desktop.webp",
      mobileImg: "/catalog/eraser/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页顶部标题区",
          nameEn: "Pricing Plans Masthead",
          layoutZh: "居中标题",
          layoutEn: "Page Masthead",
          noteZh: "简洁暖米白底承载 Pricing Plans 主标题与计费周期切换。",
          noteEn: "Clean alabaster masthead presenting plans and billing cadence.",
          bounds: {
            desktop: { topPct: 0, heightPct: 7.05 },
            mobile: { topPct: 0, heightPct: 4.67 }
          }
        },
        {
          index: "02",
          nameZh: "四列套餐价格卡片",
          nameEn: "Four-Tier Plan Cards",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "整齐陈列 Free、Business、Business Plus 与 Enterprise 方案。",
          noteEn: "Crisp hairline cards comparing Free, Business, Business Plus, and Enterprise.",
          bounds: {
            desktop: { topPct: 7.05, heightPct: 13.4 },
            mobile: { topPct: 4.67, heightPct: 29.53 }
          }
        },
        {
          index: "03",
          nameZh: "全功能并排对照表",
          nameEn: "Side-by-Side Feature Matrix",
          layoutZh: "矩阵对比表",
          layoutEn: "Feature Table",
          noteZh: "使用细线分隔逐项罗列协作、AI 额度与安全审计功能。",
          noteEn: "Hairline-separated matrix detailing diagrams, AI credits, and governance controls.",
          bounds: {
            desktop: { topPct: 20.45, heightPct: 48.27 },
            mobile: { topPct: 34.2, heightPct: 34.1 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答与画布收尾页脚",
          nameEn: "FAQ & Sitemap Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "折叠问答模块衔接简洁 CTA 与完整多列导航页脚。",
          noteEn: "Accordion FAQs leading into a calm CTA banner and complete sitemap footer.",
          bounds: {
            desktop: { topPct: 68.72, heightPct: 31.28 },
            mobile: { topPct: 68.3, heightPct: 31.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "eraser-sec-01",
      index: "01",
      nameZh: "架构治理首屏英雄区",
      nameEn: "Architecture Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/eraser/sections/01-header.webp",
      noteZh: "78px Inter 紧凑大标题与纯黑按钮置于温润 #FCFBF9 画布，视觉沉稳锐利。",
      noteEn: "78px tightly tracked Inter display title and obsidian button on warm #FCFBF9 paper."
    },
    {
      id: "eraser-sec-02",
      index: "02",
      nameZh: "企业信任客户墙",
      nameEn: "Customer Logo Grid",
      selector: "<div>",
      bbox: "1440 × 460px (y: 1340px)",
      img: "/catalog/eraser/sections/02-div.webp",
      noteZh: "单色灰阶品牌标识阵列整齐舒朗，突出工程团队背书。",
      noteEn: "Restrained monochrome customer logo grid reinforcing engineering adoption."
    },
    {
      id: "eraser-sec-03",
      index: "03",
      nameZh: "现状映射章节头",
      nameEn: "Current State Intro",
      selector: "<section>",
      bbox: "1440 × 294px (y: 1800px)",
      img: "/catalog/eraser/sections/03-section.webp",
      noteZh: "简洁居中 44px 标题清晰切分长页叙事节奏。",
      noteEn: "Centered 44px section heading providing deliberate pacing across the page."
    },
    {
      id: "eraser-sec-04",
      index: "04",
      nameZh: "统一架构模型卡",
      nameEn: "Unified System Model",
      selector: "<article>",
      bbox: "1440 × 512px (y: 2094px)",
      img: "/catalog/eraser/sections/04-article.webp",
      noteZh: "细线框定的拓扑图示与等宽标签展现代码级准确性。",
      noteEn: "Hairline-framed diagram and monospace metadata emphasizing grounded accuracy."
    },
    {
      id: "eraser-sec-05",
      index: "05",
      nameZh: "多级视图下钻模块",
      nameEn: "Multi-Level Maps Tile",
      selector: "<article>",
      bbox: "1440 × 506px (y: 2606px)",
      img: "/catalog/eraser/sections/05-article.webp",
      noteZh: "呈现可缩放、可审计的多层级系统图谱交互预览。",
      noteEn: "Shows interactive drill-down maps linking high-level domains to services."
    },
    {
      id: "eraser-sec-06",
      index: "06",
      nameZh: "目标状态规划导语",
      nameEn: "Target State Intro",
      selector: "<section>",
      bbox: "1440 × 265px (y: 3112px)",
      img: "/catalog/eraser/sections/06-section.webp",
      noteZh: "干净利落的章节转场，引导读者进入治理与评审流程。",
      noteEn: "Crisp editorial heading transitioning smoothly into target-state governance."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主面板底",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "63.3%"
    },
    {
      roleZh: "暖米纸全局画布底",
      roleEn: "Warm Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCFBF9",
      share: "30.8%"
    },
    {
      roleZh: "炭黑主操作强调色",
      roleEn: "Obsidian CTA Accent",
      cssVar: "--brand-accent",
      hex: "#171717",
      share: "0.5%"
    },
    {
      roleZh: "淡薰衣草微光衬底",
      roleEn: "Soft Lilac Wash",
      cssVar: "--brand-elevated",
      hex: "#F6F3FF",
      share: "0.5%"
    },
    {
      roleZh: "深墨灰主标题文本",
      roleEn: "Graphite Ink Text",
      cssVar: "--brand-ink",
      hex: "#242424",
      share: "214 hits"
    },
    {
      roleZh: "工程灰细线边框",
      roleEn: "Drafting Hairline",
      cssVar: "--brand-border",
      hex: "#ECECEC",
      share: "9 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "78px",
      weight: "600",
      lineHeight: "81.9px (1.05)",
      tracking: "-3.51px (-0.045em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 78px; font-weight: 600; line-height: 1.05; letter-spacing: -0.045em; color: #242424;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "44px",
      weight: "600",
      lineHeight: "48.4px (1.10)",
      tracking: "-1.54px (-0.035em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 44px; font-weight: 600; line-height: 1.1; letter-spacing: -0.035em; color: #242424;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "21px",
      weight: "600",
      lineHeight: "24px (1.14)",
      tracking: "-0.42px (-0.02em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 21px; font-weight: 600; line-height: 1.14; letter-spacing: -0.02em; color: #242424;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "10px",
      weight: "400",
      lineHeight: "16px (1.60)",
      tracking: "0.08em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 10px; letter-spacing: 0.08em; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑主操作按钮",
      targetEn: "Obsidian Primary CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 42px · padding: 0 18px",
      cssSnippet:
        "height: 42px; padding: 0 18px; border-radius: 8px; background: #171717; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "架构图示画布容器",
      targetEn: "Diagram Canvas Card",
      radius: "12px",
      border: "1px solid #ECECEC",
      shadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #ECECEC; border-radius: 12px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);"
    },
    {
      targetZh: "等宽技术元数据标签",
      targetEn: "Monospace Node Tag",
      radius: "4px",
      border: "1px solid #D0D0D0",
      shadow: "none",
      extra: "background: #FAFAFA · padding: 2px 6px",
      cssSnippet:
        "background: #FAFAFA; border: 1px solid #D0D0D0; border-radius: 4px; padding: 2px 6px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作按钮（Try Eraser free）",
      targetEn: "Primary Obsidian Button",
      restBg: "#171717",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2E2E2E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".eraser-btn { background: #171717; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.eraser-btn:hover { background: #2E2E2E; }"
    },
    {
      targetZh: "画布模型卡片",
      targetEn: "Diagram Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#ECECEC",
      restColor: "#242424",
      hoverBg: "#FCFBF9",
      hoverBorder: "#A5A5A5",
      hoverColor: "#242424",
      transition: "160ms ease",
      cssSnippet:
        ".eraser-card { background: #FFFFFF; border: 1px solid #ECECEC; border-radius: 12px; transition: border-color 160ms ease; }\n.eraser-card:hover { border-color: #A5A5A5; }"
    }
  ]
};
