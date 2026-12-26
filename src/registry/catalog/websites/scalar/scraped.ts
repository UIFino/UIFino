import type { CatalogScrapedData } from "@/core/design-md";

export const scalarScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1160px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://scalar.com/",
      desktopImg: "/catalog/scalar/pages/home-desktop.webp",
      mobileImg: "/catalog/scalar/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶栏导航",
          nameEn: "Crisp White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "48px 超薄纯白导航栏配 1px #DFDFDF 底线，呈现 Scalar 标志、产品目录与黑底胶囊主按钮。",
          noteEn: "Ultra-slim 48px white topbar bounded by a 1px #DFDFDF rule with Scalar mark, nav links, and black pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.78 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "草原风景首屏与主标",
          nameEn: "Meadow Hero & Pitch",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Banner",
          noteZh: "素雅灰白画布中央横切一幅宽阔绿野蓝天横幅，打破传统开发工具冰冷灰暗套路。",
          noteEn: "Crisp neutral whitespace punctuated by a wide sunlit meadow horizon photograph — refreshing break from dark SaaS norms.",
          bounds: {
            desktop: { topPct: 0.78, heightPct: 22.22 },
            mobile: { topPct: 0.65, heightPct: 19.35 }
          }
        },
        {
          index: "03",
          nameZh: "OpenAPI 输入输出流",
          nameEn: "OpenAPI Pipeline Flow",
          layoutZh: "单栏图文流",
          layoutEn: "Flow Diagrams",
          noteZh: "以极细边框展示一份 OpenAPI 文档自动衍生 Docs、MCP 与 SDKs 的流程演示。",
          noteEn: "Hairline-framed diagrams illustrating one OpenAPI document feeding live Docs, hosted MCP servers, and SDKs.",
          bounds: {
            desktop: { topPct: 23, heightPct: 37 },
            mobile: { topPct: 20, heightPct: 37 }
          }
        },
        {
          index: "04",
          nameZh: "性能跑车与基础设施",
          nameEn: "Speed & Infra Modules",
          layoutZh: "图文交替带",
          layoutEn: "Alt Feature",
          noteZh: "融入复古超跑插画与简洁卡片，直观阐述零延迟代理访问与可扩展托管服务。",
          noteEn: "Combines editorial illustration accents with understated capability cards covering hosted MCP infrastructure.",
          bounds: {
            desktop: { topPct: 60, heightPct: 30.87 },
            mobile: { topPct: 57, heightPct: 25.3 }
          }
        },
        {
          index: "05",
          nameZh: "绿野横幅多列页脚",
          nameEn: "Horizon Banner Footer",
          layoutZh: "多列加风景",
          layoutEn: "Links + Banner",
          noteZh: "呼应首屏风景横幅的纯白多列导航与极简品牌署名。",
          noteEn: "Clean white sitemap directory echoing the opening meadow horizon strip along the bottom edge.",
          bounds: {
            desktop: { topPct: 90.87, heightPct: 9.13 },
            mobile: { topPct: 82.3, heightPct: 17.7 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://scalar.com/pricing",
      desktopImg: "/catalog/scalar/pages/pricing-desktop.webp",
      mobileImg: "/catalog/scalar/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶栏导航",
          nameEn: "Crisp White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 48px 全站统一极细白底顶栏。",
          noteEn: "Shared 48px white navigation bar across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "定价页头与层级卡片",
          nameEn: "Plans Title & Tiers",
          layoutZh: "四列网格卡",
          layoutEn: "4-Col Tiers",
          noteZh: "彩色细顶条区分 Free、Pro、Business、Enterprise 四档方案。",
          noteEn: "Four crisp tiers (Free, Pro, Business, Enterprise) distinguished by thin colored accent bars.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 19.17 },
            mobile: { topPct: 0.58, heightPct: 28.56 }
          }
        },
        {
          index: "03",
          nameZh: "权益明细与常见问题",
          nameEn: "Matrix & Pricing FAQs",
          layoutZh: "数据对比表",
          layoutEn: "Data Matrix",
          noteZh: "详尽细线表格核对托管文档、自定义域名、AI 问答与企业合规项。",
          noteEn: "Hairline-ruled feature matrix comparing hosted docs, custom domains, AI chat, and enterprise compliance.",
          bounds: {
            desktop: { topPct: 20, heightPct: 70.33 },
            mobile: { topPct: 29.14, heightPct: 55.09 }
          }
        },
        {
          index: "04",
          nameZh: "绿野横幅多列页脚",
          nameEn: "Horizon Banner Footer",
          layoutZh: "多列加风景",
          layoutEn: "Links + Banner",
          noteZh: "复用统一绿野底带与多列导航尾栏。",
          noteEn: "Consistent meadow-accented multi-column footer.",
          bounds: {
            desktop: { topPct: 90.33, heightPct: 9.67 },
            mobile: { topPct: 84.23, heightPct: 15.77 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "scalar-sec-01",
      index: "01",
      nameZh: "极简顶栏与绿野首屏",
      nameEn: "White Header & Meadow Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/scalar/sections/01-hero.webp",
      noteZh: "纯白极简框架内嵌入清新草原横幅，形成高识别度开发工具气质。",
      noteEn: "Sparse neutral typography above a serene sunlit meadow band breaks away from sterile dark dev tools."
    },
    {
      id: "scalar-sec-02",
      index: "02",
      nameZh: "OpenAPI 转换架构流",
      nameEn: "OpenAPI Document Pipeline",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1000px)",
      img: "/catalog/scalar/sections/02-openapi.webp",
      noteZh: "轻灰 #F6F6F6 表面配 1px #DFDFDF 边界呈现文档、MCP 与 SDK 自动生成流程。",
      noteEn: "Soft #F6F6F6 containers bounded by 1px #DFDFDF hairlines explain automated docs, MCP, and SDK outputs."
    },
    {
      id: "scalar-sec-03",
      index: "03",
      nameZh: "MCP 与 Agent 生态模块",
      nameEn: "MCP & Agent Integration",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2300px)",
      img: "/catalog/scalar/sections/03-mcp.webp",
      noteZh: "极简等宽代码块搭配清晰图标卡片突出 AI Agent 友好特性。",
      noteEn: "Clean monospace llms.txt references and icon cards underscore agent-first API infrastructure."
    },
    {
      id: "scalar-sec-04",
      index: "04",
      nameZh: "高速 SDK 与编辑插画",
      nameEn: "SDK Speed & Illustration",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3600px)",
      img: "/catalog/scalar/sections/04-sdks.webp",
      noteZh: "极度克制的黑白排版中穿插鲜明视觉插图，增强页面趣味与记忆点。",
      noteEn: "Playful editorial illustration punctuates restrained monochrome typography and API documentation previews."
    },
    {
      id: "scalar-sec-05",
      index: "05",
      nameZh: "多列导航与草原收束尾",
      nameEn: "Directory & Meadow Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5281px)",
      img: "/catalog/scalar/sections/05-footer.webp",
      noteZh: "多列索引整齐收束，底部再次以草原风景带首尾呼应。",
      noteEn: "Organized sitemap columns anchored by a matching meadow strip along the bottom edge."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和浅灰主容器表面",
      roleEn: "Soft Neutral Surface",
      cssVar: "--bg-surface",
      hex: "#F6F6F6",
      share: "41.2%"
    },
    {
      roleZh: "极浅纸白过渡背景",
      roleEn: "Paper Off-White Wash",
      cssVar: "--bg-canvas-alt",
      hex: "#FBFBFB",
      share: "31.6%"
    },
    {
      roleZh: "纯白全局主画布",
      roleEn: "Crisp White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "26.8%"
    },
    {
      roleZh: "纯黑胶囊主行动按钮",
      roleEn: "Solid Black Primary CTA",
      cssVar: "--color-accent",
      hex: "#000000",
      share: "0.5%"
    },
    {
      roleZh: "深墨黑高可读正文",
      roleEn: "Primary Ink Heading",
      cssVar: "--text-primary",
      hex: "#1B1B1B",
      share: "8%"
    },
    {
      roleZh: "金属浅灰发丝分隔线",
      roleEn: "Hairline Rule Border",
      cssVar: "--border-rule",
      hex: "#DFDFDF",
      share: "3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "31.9px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 24px; font-weight: 600; line-height: 1.33;"
    },
    {
      level: "H2 Section",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "31.9px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 24px; font-weight: 600; line-height: 1.33;"
    },
    {
      level: "Body Copy",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "21.1px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 400; line-height: 1.62;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "超薄纯白顶部导航栏",
      targetEn: "Ultra-Slim Topbar",
      radius: "0px",
      border: "1px solid #DFDFDF",
      shadow: "none",
      cssSnippet: "height: 48px; background: #FFFFFF; border-bottom: 1px solid #DFDFDF;"
    },
    {
      targetZh: "纯黑全圆角主行动按钮",
      targetEn: "Black Pill CTA",
      radius: "999px",
      border: "1px solid #000000",
      shadow: "none",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 999px; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "灰底细线流程容器",
      targetEn: "Hairline Info Panel",
      radius: "8px",
      border: "1px solid #DFDFDF",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #F6F6F6; border: 1px solid #DFDFDF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑胶囊主按钮",
      targetEn: "Primary Pill Button",
      restBg: "#000000",
      restBorder: "1px solid #000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "1px solid #262626",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #000000; color: #FFFFFF; } .cta:hover { background: #262626; }"
    },
    {
      targetZh: "线框次级导航按钮",
      targetEn: "Hairline Nav Button",
      restBg: "#FFFFFF",
      restBorder: "1px solid #DFDFDF",
      restColor: "#1B1B1B",
      hoverBg: "#F6F6F6",
      hoverBorder: "1px solid #1B1B1B",
      hoverColor: "#000000",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #F6F6F6; border-color: #1B1B1B; }"
    }
  ]
};
