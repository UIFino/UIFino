import type { CatalogScrapedData } from "@/core/design-md";

export const shortcutScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.shortcut.com/",
      desktopImg: "/catalog/shortcut/pages/home-desktop.webp",
      mobileImg: "/catalog/shortcut/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛蓝吸顶导航栏",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 95px（移动端 72px），左侧靛紫编织菱形徽标 Shortcut，右侧 #494BCB 8px 圆角行动按钮。",
          noteEn: "95px desktop / 72px mobile #13153D header pairing the woven Shortcut mark with #494BCB CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "深靛首屏与工作台视窗",
          nameEn: "Indigo Hero & App Frame",
          layoutZh: "居中暗首屏",
          layoutEn: "Centered Hero",
          noteZh: "48px 粗体白字标题居中置于 #13153D 深靛画布，下方嵌出高亮浅色敏捷看板预览框。",
          noteEn: "48px bold white headline over #13153D canvas framing a crisp bright project board preview.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 18.79 },
            mobile: { topPct: 0.72, heightPct: 8.6 }
          }
        },
        {
          index: "03",
          nameZh: "团队伙伴与工具徽标带",
          nameEn: "Partner & Tool Logo Strip",
          layoutZh: "横排标识带",
          layoutEn: "Logo Strip",
          noteZh: "简洁纯白背景横向陈列集成与合作企业标志。",
          noteEn: "Clean white horizontal strip displaying key engineering tools and integrations.",
          bounds: {
            desktop: { topPct: 20.01, heightPct: 3.59 },
            mobile: { topPct: 9.32, heightPct: 2.43 }
          }
        },
        {
          index: "04",
          nameZh: "双模代理协作主介绍",
          nameEn: "BYO Agent vs Korey Intro",
          layoutZh: "分栏图文带",
          layoutEn: "Split Feature",
          noteZh: "白底 #FFFFFF 呈现自带 AI 代理或启用内置 Korey 代理的清晰架构对比。",
          noteEn: "Clean white split layout contrasting bring-your-own agents against built-in Korey.",
          bounds: {
            desktop: { topPct: 23.6, heightPct: 7.19 },
            mobile: { topPct: 11.75, heightPct: 8.89 }
          }
        },
        {
          index: "05",
          nameZh: "MCP 终端集成深色带",
          nameEn: "MCP Integration Dark Band",
          layoutZh: "深底代码屏",
          layoutEn: "Dark Code Band",
          noteZh: "深靛蓝 #08093F 衬托 Geist Mono CLI 接入命令与多智能体执行流。",
          noteEn: "Deep #08093F indigo stage framing Geist Mono MCP setup snippets and agent tickets.",
          bounds: {
            desktop: { topPct: 30.79, heightPct: 9.71 },
            mobile: { topPct: 20.64, heightPct: 13.0 }
          }
        },
        {
          index: "06",
          nameZh: "暖米介绍、证言与页脚",
          nameEn: "Korey, Proof & Dark Footer",
          layoutZh: "米白加暗底",
          layoutEn: "Warm + Footer",
          noteZh: "经暖米 #F9F6F0 章节过渡至用户口碑卡片及完整的深靛蓝多栏目录页脚。",
          noteEn: "Warm #F9F6F0 chapter leading through customer praise into the full deep-indigo footer.",
          bounds: {
            desktop: { topPct: 40.5, heightPct: 59.5 },
            mobile: { topPct: 33.64, heightPct: 66.36 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.shortcut.com/pricing/",
      desktopImg: "/catalog/shortcut/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/shortcut/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛蓝吸顶导航栏",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页统一的 95px / 72px 深靛顶栏。",
          noteEn: "Consistent deep-indigo header shared across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐与功能对比表",
          nameEn: "Tier Cards & Matrix",
          layoutZh: "四列加长表",
          layoutEn: "Tiers + Matrix",
          noteZh: "清爽白底卡片列出 Free、Team、Business、Enterprise，下方接完整细线对比表。",
          noteEn: "Clean white pricing cards over a hairline-ruled full-feature comparison matrix.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 55.22 },
            mobile: { topPct: 0.61, heightPct: 53.55 }
          }
        },
        {
          index: "03",
          nameZh: "计费问答与公益计划",
          nameEn: "FAQ & Nonprofit Banner",
          layoutZh: "问答加横幅",
          layoutEn: "FAQ + Callout",
          noteZh: "折叠常见问题解答与深靛蓝公益项目扶持卡片。",
          noteEn: "Accordion billing FAQs paired with the deep-indigo Nonprofit Plan highlight.",
          bounds: {
            desktop: { topPct: 56.37, heightPct: 23.63 },
            mobile: { topPct: 54.16, heightPct: 24.84 }
          }
        },
        {
          index: "04",
          nameZh: "行动横幅与深靛页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "规整的多栏深靛蓝企业页脚收束全页。",
          noteEn: "Structured multi-column #08093F footer closing out the pricing route.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "指南文档",
      titleEn: "Docs",
      path: "/guides/",
      url: "https://www.shortcut.com/guides/",
      desktopImg: "/catalog/shortcut/pages/docs-desktop.webp",
      mobileImg: "/catalog/shortcut/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛蓝吸顶导航栏",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与主站保持一致的顶部导航。",
          noteEn: "Consistent header bar across the guides library.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.98 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "指南标题导览区",
          nameEn: "Guides Title Intro",
          layoutZh: "横幅导览区",
          layoutEn: "Title Banner",
          noteZh: "简洁标题与主题索引引导敏捷实践文章库。",
          noteEn: "Clean header introducing Shortcut agile engineering guides.",
          bounds: {
            desktop: { topPct: 1.98, heightPct: 85.63 },
            mobile: { topPct: 1.0, heightPct: 80.88 }
          }
        },
        {
          index: "03",
          nameZh: "深靛蓝多栏目录页脚",
          nameEn: "Deep Indigo Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "全站统一的深靛蓝底部导航与版权信息。",
          noteEn: "Consistent deep-indigo footer closing the documentation index.",
          bounds: {
            desktop: { topPct: 87.61, heightPct: 12.39 },
            mobile: { topPct: 81.88, heightPct: 18.12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "shortcut-sec-01",
      index: "01",
      nameZh: "深靛蓝全局吸顶顶栏",
      nameEn: "Deep Indigo Global Header",
      selector: "<header>",
      bbox: "1440 × 95px (y: 0px)",
      img: "/catalog/shortcut/sections/01-header.webp",
      noteZh: "#13153D 深靛背景托起靛紫编织菱标与 8px #494BCB 免费试用按钮。",
      noteEn: "#13153D top bar pairing the woven Shortcut mark with an 8px #494BCB button."
    },
    {
      id: "shortcut-sec-02",
      index: "02",
      nameZh: "人机协作主视觉首屏",
      nameEn: "Teams & Agents Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 95px)",
      img: "/catalog/shortcut/sections/02-section.webp",
      noteZh: "48px 粗体白字标题搭配清晰软件任务看板截图。",
      noteEn: "48px bold white headline anchored above a crisp bright software board mockup."
    },
    {
      id: "shortcut-sec-03",
      index: "03",
      nameZh: "生态集成徽标横向带",
      nameEn: "Ecosystem Logo Strip",
      selector: "<section>",
      bbox: "1440 × 279px (y: 1554px)",
      img: "/catalog/shortcut/sections/03-section.webp",
      noteZh: "干净白底横向排列主流开发协作与 AI 代理集成图标。",
      noteEn: "Clean white strip highlighting supported AI coding agents and dev tools."
    },
    {
      id: "shortcut-sec-04",
      index: "04",
      nameZh: "开放代理双路线导语",
      nameEn: "Bring-Your-Own Agent Intro",
      selector: "<section>",
      bbox: "1440 × 558px (y: 1833px)",
      img: "/catalog/shortcut/sections/04-section.webp",
      noteZh: "对比自带 MCP 代理与内置 Korey 的清晰双栏排版。",
      noteEn: "Clear typographic framing for external MCP agents alongside built-in Korey."
    },
    {
      id: "shortcut-sec-05",
      index: "05",
      nameZh: "深靛蓝 MCP 接入控制台",
      nameEn: "Dark Indigo MCP Console",
      selector: "<section>",
      bbox: "1440 × 754px (y: 2391px)",
      img: "/catalog/shortcut/sections/05-section.webp",
      noteZh: "深靛蓝卡片承载真实 Geist Mono 命令行接入指引。",
      noteEn: "Deep-indigo stage framing real Geist Mono CLI setup commands."
    },
    {
      id: "shortcut-sec-06",
      index: "06",
      nameZh: "暖米色 Korey 代理介绍",
      nameEn: "Warm Cream Korey Band",
      selector: "<section>",
      bbox: "1440 × 656px (y: 3145px)",
      img: "/catalog/shortcut/sections/06-section.webp",
      noteZh: "用 #F9F6F0 暖米底色中和高密度靛蓝冷感，提升阅读舒适度。",
      noteEn: "Soft #F9F6F0 warm cream transition softening the deep-indigo palette."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主内容画布底",
      roleEn: "Clean White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "42.8%"
    },
    {
      roleZh: "深海靛蓝页脚与代码块",
      roleEn: "Deep Indigo Band & Footer",
      cssVar: "--brand-indigo-deep",
      hex: "#08093F",
      share: "17.2%"
    },
    {
      roleZh: "午夜靛首屏背景底色",
      roleEn: "Midnight Indigo Hero",
      cssVar: "--brand-hero",
      hex: "#13153D",
      share: "13.6%"
    },
    {
      roleZh: "极浅冷灰辅助背景带",
      roleEn: "Cool Slate Surface",
      cssVar: "--brand-surface",
      hex: "#F8FAFC",
      share: "11.9%"
    },
    {
      roleZh: "暖米色 Korey 介绍底",
      roleEn: "Warm Cream Accent Band",
      cssVar: "--brand-cream",
      hex: "#F9F6F0",
      share: "5.7%"
    },
    {
      roleZh: "电靛紫主按钮强调色",
      roleEn: "Primary Electric Indigo",
      cssVar: "--brand-accent",
      hex: "#494BCB",
      share: "1.0%"
    },
    {
      roleZh: "中性石板灰次级文字",
      roleEn: "Muted Slate Ink",
      cssVar: "--brand-muted",
      hex: "#686878",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "55px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "700",
      lineHeight: "48px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; color: #08093F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "28px (1.55)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.55; color: #1F2A3A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono Variable",
      freeAlternative: "Geist Mono",
      size: "15px",
      weight: "500",
      lineHeight: "22px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 15px; line-height: 1.5; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电靛紫 8px 圆角主按钮",
      targetEn: "Indigo 8px Primary CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 38px · padding: 0 14px",
      cssSnippet: "height: 38px; padding: 0 14px; border-radius: 8px; background: #494BCB; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "暖米色介绍卡片块",
      targetEn: "Warm Cream Feature Band",
      radius: "12px",
      border: "1px solid rgba(8, 9, 63, 0.08)",
      shadow: "none",
      extra: "background: #F9F6F0",
      cssSnippet: "background: #F9F6F0; border: 1px solid rgba(8,9,63,0.08); border-radius: 12px;"
    },
    {
      targetZh: "深靛蓝 CLI 代码块容器",
      targetEn: "Deep Indigo CLI Surface",
      radius: "10px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "none",
      extra: "background: #13153D",
      cssSnippet: "background: #13153D; border: 1px solid rgba(255,255,255,0.14); border-radius: 10px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电靛紫主要行动按钮",
      targetEn: "Electric Indigo Primary CTA",
      restBg: "#494BCB",
      restBorder: "#494BCB",
      restColor: "#FFFFFF",
      hoverBg: "#393BB8",
      hoverBorder: "#393BB8",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".sc-cta { background: #494BCB; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.sc-cta:hover { background: #393BB8; }"
    },
    {
      targetZh: "深靛白边次级操作按钮",
      targetEn: "Dark Indigo Outline Button",
      restBg: "#13153D",
      restBorder: "rgba(255, 255, 255, 0.25)",
      restColor: "#FFFFFF",
      hoverBg: "#1E2258",
      hoverBorder: "#8A8CFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".sc-ghost { background: #13153D; border: 1px solid rgba(255,255,255,0.25); color: #FFFFFF; border-radius: 8px; transition: all 180ms ease; }\n.sc-ghost:hover { background: #1E2258; border-color: #8A8CFF; }"
    }
  ]
};
