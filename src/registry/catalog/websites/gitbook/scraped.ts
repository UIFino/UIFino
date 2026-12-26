import type { CatalogScrapedData } from "@/core/design-md";

export const gitbookScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.gitbook.com/",
      desktopImg: "/catalog/gitbook/pages/home-desktop.webp",
      mobileImg: "/catalog/gitbook/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶部导航与品牌标",
          nameEn: "Clean Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白轻量顶栏居中呈现产品导航，左侧放置 GitBook 标志，右侧提供登录与免费试用入口。",
          noteEn: "Airy white navigation bar pairing the GitBook mark with product links and sign-in actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.0 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "橙色丝带首屏与文档舞台",
          nameEn: "Ribbon Hero & Docs Preview",
          layoutZh: "居中叠排",
          layoutEn: "Hero + Stage",
          noteZh: "90px 粗体大字配 #FE551B 雕塑感橙色丝带横贯首屏，下方紧贴实时文档编辑器与 AI 代理界面。",
          noteEn: "90px bold headline intersected by a sculptural #FE551B ribbon above the live documentation mockup.",
          bounds: {
            desktop: { topPct: 1.0, heightPct: 24.0 },
            mobile: { topPct: 0.72, heightPct: 21.28 }
          }
        },
        {
          index: "03",
          nameZh: "AI 代理同步与错误修复",
          nameEn: "Agent Sync & Error Prevention",
          layoutZh: "图文多栏",
          layoutEn: "Feature Bands",
          noteZh: "阐释内置 MCP 与 GitBook Agent 如何随代码发布自动校对并保持技术文档精准。",
          noteEn: "Explains how built-in MCP and GitBook Agent keep docs synchronized as code ships.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 33.0 },
            mobile: { topPct: 22.0, heightPct: 36.0 }
          }
        },
        {
          index: "04",
          nameZh: "企业级规模部署与客户证言",
          nameEn: "Enterprise Scale & Social Proof",
          layoutZh: "网格背书",
          layoutEn: "Proof + Grid",
          noteZh: "展示权限管控、多版本站群、安全合规徽章及全球研发团队案例。",
          noteEn: "Showcases RBAC governance, multi-site scaling, compliance badges, and engineering logos.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 27.0 },
            mobile: { topPct: 58.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "行动号召与多列站点地图页脚",
          nameEn: "Closing CTA & Full Footer",
          layoutZh: "收尾加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "简洁转化卡片衔接多栏产品/资源/法律链接与深炭黑品牌收尾。",
          noteEn: "Concise conversion banner flowing into structured Product, Resources, and Company columns.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 83.0, heightPct: 17.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.gitbook.com/pricing",
      desktopImg: "/catalog/gitbook/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/gitbook/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页顶部导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页保持一致的简洁白底顶栏。",
          noteEn: "Consistent minimal white navigation bar across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.6 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "多档套餐卡片与计费切换",
          nameEn: "Tier Cards & Billing Toggle",
          layoutZh: "多列定价卡",
          layoutEn: "Pricing Tiers",
          noteZh: "清晰呈现 Free、Plus、Pro 与 Enterprise 档位及站点/协作者计费差异。",
          noteEn: "Structured Free, Plus, Pro, and Enterprise cards with transparent per-site pricing.",
          bounds: {
            desktop: { topPct: 0.6, heightPct: 24.4 },
            mobile: { topPct: 0.55, heightPct: 29.45 }
          }
        },
        {
          index: "03",
          nameZh: "全功能对比表与常见问答",
          nameEn: "Feature Matrix & FAQ",
          layoutZh: "矩阵对比表",
          layoutEn: "Matrix + FAQ",
          noteZh: "细线表格逐项对比 AI 能力、定制域名、SSO 与企业 SLA，配折叠问答。",
          noteEn: "Hairline matrix detailing AI agents, custom domains, SSO, and SLA alongside FAQs.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 65.0 },
            mobile: { topPct: 30.0, heightPct: 58.0 }
          }
        },
        {
          index: "04",
          nameZh: "多列站点地图页脚",
          nameEn: "Sitemap Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "完整收束全页的多列导航与品牌版权区。",
          noteEn: "Complete multi-column footer matching the primary marketing route.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "gitbook-sec-01",
      index: "01",
      nameZh: "橙色丝带首屏英雄区",
      nameEn: "Ribbon Hero Section",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/gitbook/sections/01-main.webp",
      noteZh: "90px 紧字距大标题与高饱和 #FE551B 流动丝带交错，塑造极具辨识度的第一印象。",
      noteEn: "90px tight-tracked display headline layered over a sweeping #FE551B sculptural ribbon."
    },
    {
      id: "gitbook-sec-02",
      index: "02",
      nameZh: "AI 代理协同配置区",
      nameEn: "Agent Setup Showcase",
      selector: "<section>",
      bbox: "1440 × 900px (y: 1400px)",
      img: "/catalog/gitbook/sections/02-agents.webp",
      noteZh: "清晰展示通过 MCP 将 GitBook 知识库接入开发与 AI 代理工作流的步骤。",
      noteEn: "Demonstrates connecting GitBook documentation directly to AI agents via MCP."
    },
    {
      id: "gitbook-sec-03",
      index: "03",
      nameZh: "文档变更自动校对",
      nameEn: "Automated Docs Workflow",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2450px)",
      img: "/catalog/gitbook/sections/03-workflow.webp",
      noteZh: "利用浅暖灰底卡片 contrast 呈现代码提交与文档审阅的闭环流程。",
      noteEn: "Crisp warm-stone panels visualizing continuous docs review tied to engineering commits."
    },
    {
      id: "gitbook-sec-04",
      index: "04",
      nameZh: "实时文档系统架构",
      nameEn: "Live Docs Architecture",
      selector: "<section>",
      bbox: "1440 × 900px (y: 3600px)",
      img: "/catalog/gitbook/sections/04-system.webp",
      noteZh: "以极简橙色线条与模块图示解释内容同步、多语言与版本发布体系。",
      noteEn: "Minimal orange accents and modular cards illustrating sync, localization, and releases."
    },
    {
      id: "gitbook-sec-05",
      index: "05",
      nameZh: "企业级安全与客户案例",
      nameEn: "Enterprise Trust & Cases",
      selector: "<section>",
      bbox: "1440 × 900px (y: 4700px)",
      img: "/catalog/gitbook/sections/05-enterprise.webp",
      noteZh: "汇聚知名科技团队标识、规模化指标与安全合规说明。",
      noteEn: "Unites enterprise brand logos, reliability stats, and security compliance highlights."
    },
    {
      id: "gitbook-sec-06",
      index: "06",
      nameZh: "转化卡片与多列页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 927px (y: 7000px)",
      img: "/catalog/gitbook/sections/06-footer.webp",
      noteZh: "干练双栏收尾 CTA 紧接秩序井然的四列站点地图页脚。",
      noteEn: "Tight conversion callout sitting cleanly above a balanced multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "96.9%"
    },
    {
      roleZh: "浅暖石灰辅面",
      roleEn: "Soft Warm Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "2.1%"
    },
    {
      roleZh: "深暖炭黑主文字",
      roleEn: "Warm Obsidian Ink",
      cssVar: "--brand-ink",
      hex: "#1C1917",
      share: "16 hits"
    },
    {
      roleZh: "朱砂橙品牌主色",
      roleEn: "GitBook Vermilion",
      cssVar: "--brand-accent",
      hex: "#FE551B",
      share: "0.5%"
    },
    {
      roleZh: "薄荷青状态点缀",
      roleEn: "Mint Highlight",
      cssVar: "--brand-elevated",
      hex: "#A4F4CF",
      share: "0.5%"
    },
    {
      roleZh: "暖灰正文说明字",
      roleEn: "Warm Stone Muted",
      cssVar: "--brand-muted",
      hex: "#57534D",
      share: "16 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "General Sans Variable",
      freeAlternative: "Plus Jakarta Sans",
      size: "90px",
      weight: "700",
      lineHeight: "90px (1.00)",
      tracking: "-1.8px (-0.02em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 90px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; color: #1C1917;"
    },
    {
      level: "H2 Section",
      detectedFamily: "General Sans Variable",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.64px (-0.02em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; color: #1C1917;"
    },
    {
      level: "Body Copy",
      detectedFamily: "General Sans Variable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #57534D;"
    },
    {
      level: "Badge & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "700",
      lineHeight: "19.2px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 700; line-height: 1.6;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高对比主操作按钮",
      targetEn: "Primary Action Button",
      radius: "8px",
      border: "1px solid #C93808",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 8px; background: #C93808; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "文档界面演示卡片",
      targetEn: "Docs UI Preview Card",
      radius: "12px",
      border: "1px solid #E5E2DF",
      shadow: "0 8px 24px rgba(28, 25, 23, 0.06)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E2DF; border-radius: 12px; box-shadow: 0 8px 24px rgba(28, 25, 23, 0.06);"
    },
    {
      targetZh: "状态徽章与代码标签",
      targetEn: "Mint Status Pill",
      radius: "9999px",
      border: "1px solid rgba(254, 85, 27, 0.30)",
      shadow: "none",
      extra: "padding: 2px 10px",
      cssSnippet:
        "border-radius: 9999px; padding: 2px 10px; border: 1px solid rgba(254, 85, 27, 0.30); font-size: 12px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱砂橙主按钮",
      targetEn: "Vermilion Primary Button",
      restBg: "#C93808",
      restBorder: "#C93808",
      restColor: "#FFFFFF",
      hoverBg: "#A82E06",
      hoverBorder: "#A82E06",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".gitbook-btn { background: #C93808; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.gitbook-btn:hover { background: #A82E06; }"
    },
    {
      targetZh: "特性文档卡片",
      targetEn: "Feature Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#E5E2DF",
      restColor: "#1C1917",
      hoverBg: "#FAFAFA",
      hoverBorder: "#FE551B",
      hoverColor: "#1C1917",
      transition: "180ms ease-out",
      cssSnippet:
        ".gitbook-card { background: #FFFFFF; border: 1px solid #E5E2DF; border-radius: 12px; transition: border-color 180ms ease-out; }\n.gitbook-card:hover { border-color: #FE551B; }"
    }
  ]
};
