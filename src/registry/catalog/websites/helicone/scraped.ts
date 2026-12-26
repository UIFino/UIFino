import type { CatalogScrapedData } from "@/core/design-md";

export const heliconeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.helicone.ai/",
      desktopImg: "/catalog/helicone/pages/home-desktop.jpg",
      mobileImg: "/catalog/helicone/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与晴空蓝顶栏",
          nameEn: "Announcement & Sky Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Navbar",
          noteZh: "顶部天蓝公告提示衔接纯净白底单行主导航与 Try for free 天蓝主按钮。",
          noteEn: "Slim sky-blue announcement strip above a crisp white header with a rounded-8px #0CA5EA CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 1.08 }
          }
        },
        {
          index: "02",
          nameZh: "巨字首屏与百模型图标云",
          nameEn: "Display Hero & Model Cloud",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Logos",
          noteZh: "84px Inter 600 巨幅黑字标题配亮天蓝主按钮，周围悬浮 OpenAI、Anthropic 等百款模型图标。",
          noteEn: "84px Inter 600 headline anchored by sky-blue CTAs and floating LLM provider marks.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 14.35 },
            mobile: { topPct: 1.08, heightPct: 13.42 }
          }
        },
        {
          index: "03",
          nameZh: "单 SDK 代码台与路由演示",
          nameEn: "One SDK Console & Routing",
          layoutZh: "双栏代码框",
          layoutEn: "Code + Diagram",
          noteZh: "嵌入深灰 #24292E 代码卡片展示一行 baseURL 接入百种模型与智能故障切换。",
          noteEn: "Contrasts the airy white canvas with a #24292E code window demonstrating one-line SDK routing.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 26.5 },
            mobile: { topPct: 14.5, heightPct: 27.5 }
          }
        },
        {
          index: "04",
          nameZh: "追踪调试与冰蓝指标带",
          nameEn: "Trace Debug & Ice-Blue KPIs",
          layoutZh: "图文加指标",
          layoutEn: "Split + KPIs",
          noteZh: "极淡冰蓝（#F2F9FC）底色衬托 12.6B 请求量与 3.5T Token 规模等宽数据。",
          noteEn: "Soft #F2F9FC mist wash highlighting 12.6B requests, 3.5T tokens, and 90.5M tracked users.",
          bounds: {
            desktop: { topPct: 42.0, heightPct: 26.5 },
            mobile: { topPct: 42.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "开源生态与常见问答区",
          nameEn: "Open Source & FAQ Accordion",
          layoutZh: "生态加问答",
          layoutEn: "OSS + FAQ",
          noteZh: "展示开源社区贡献与精炼浅灰细线折叠问答。",
          noteEn: "Highlights open-source heritage followed by clean hairline FAQ disclosures.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 28.01 },
            mobile: { topPct: 67.0, heightPct: 25.29 }
          }
        },
        {
          index: "06",
          nameZh: "简洁白底多栏页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "多列白底栏",
          layoutEn: "Multi-Col Bar",
          noteZh: "高度 316px，轻量收敛产品、文档与社区链接。",
          noteEn: "Compact 316px white sitemap footer closing the landing page cleanly.",
          bounds: {
            desktop: { topPct: 96.51, heightPct: 3.49 },
            mobile: { topPct: 92.29, heightPct: 7.71 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.helicone.ai/pricing",
      desktopImg: "/catalog/helicone/pages/pricing-desktop.webp",
      mobileImg: "/catalog/helicone/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "单行晴空蓝顶栏导航",
          nameEn: "Sky Blue Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，跨路由保持一致的清爽白底顶栏。",
          noteEn: "Consistent 72px light navigation bar across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.75 }
          }
        },
        {
          index: "02",
          nameZh: "透明定价卡与用量计算器",
          nameEn: "Pricing Tiers & Calculator",
          layoutZh: "多列加滑块",
          layoutEn: "Tiers + Calc",
          noteZh: "清晰四档透明套餐卡配合交互式 Token 用量估算器。",
          noteEn: "Transparent tier cards anchored by an interactive request/usage pricing calculator.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 28.9 },
            mobile: { topPct: 0.75, heightPct: 28.25 }
          }
        },
        {
          index: "03",
          nameZh: "功能对账表与竞品对比",
          nameEn: "Feature Matrix & Compares",
          layoutZh: "五列对照表",
          layoutEn: "5-Col Matrix",
          noteZh: "细线网格呈现日志留存、折扣计划以及与同类网关的横向对比。",
          noteEn: "Hairline matrix detailing plan capabilities, startup discounts, and competitor benchmarks.",
          bounds: {
            desktop: { topPct: 30.0, heightPct: 48.0 },
            mobile: { topPct: 29.0, heightPct: 48.0 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与简洁页脚",
          nameEn: "FAQ & Clean Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "简洁计费问答区自然衔接轻盈白底多栏页脚。",
          noteEn: "Structured billing FAQ flowing directly into the compact white footer.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 77.0, heightPct: 23.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "helicone-sec-01",
      index: "01",
      nameZh: "84px 巨字首屏与模型云",
      nameEn: "84px Hero & Model Cloud",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/helicone/sections/01-div.webp",
      noteZh: "纯白底配 84px 粗体标题、#0CA5EA 天蓝行动按钮与周围环绕的百款 AI 模型标志。",
      noteEn: "Pure white canvas featuring 84px bold type, #0CA5EA sky-blue CTA, and floating LLM marks."
    },
    {
      id: "helicone-sec-02",
      index: "02",
      nameZh: "轻盈白底多栏页脚",
      nameEn: "Compact Light Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 316px (y: 8736px)",
      img: "/catalog/helicone/sections/02-footer.webp",
      noteZh: "316px 紧凑目录页脚，冷灰文字与品牌图标保持清新留白。",
      noteEn: "Compact 316px white sitemap footer with balanced muted slate link groups."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净主画布白底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "71.1%"
    },
    {
      roleZh: "冰川浅蓝分层底",
      roleEn: "Ice Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F2F9FC",
      share: "14.0%"
    },
    {
      roleZh: "极浅冷灰辅助底",
      roleEn: "Slate Mist Background",
      cssVar: "--brand-elevated",
      hex: "#F8FAFC",
      share: "8.6%"
    },
    {
      roleZh: "晴空蓝高亮底板",
      roleEn: "Sky Wash Highlight",
      cssVar: "--brand-sky-wash",
      hex: "#E2F1FD",
      share: "2.8%"
    },
    {
      roleZh: "深灰代码终端底",
      roleEn: "Code Console Slate",
      cssVar: "--brand-console",
      hex: "#24292E",
      share: "2.2%"
    },
    {
      roleZh: "品牌晴空天蓝色",
      roleEn: "Sky Cyan Primary",
      cssVar: "--brand-sky",
      hex: "#0CA5EA",
      share: "0.6%"
    },
    {
      roleZh: "墨黑主标题字色",
      roleEn: "Primary Ink Black",
      cssVar: "--brand-ink",
      hex: "#09090B",
      share: "0.4%"
    },
    {
      roleZh: "冷灰正文辅助字",
      roleEn: "Slate Muted Copy",
      cssVar: "--brand-muted",
      hex: "#5D6673",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "84px",
      weight: "600",
      lineHeight: "84px (1.00)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 84px; font-weight: 600; line-height: 1; letter-spacing: -0.03em; color: #09090B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "48px (1.00)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1; letter-spacing: -0.025em; color: #18181B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5D6673;"
    },
    {
      level: "Code & SDK",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 20px; color: #E1E4E8;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空天蓝主行动按钮",
      targetEn: "Sky Blue Primary Button",
      radius: "8px",
      border: "none",
      shadow: "0 1px 3px rgba(0, 0, 0, 0.10)",
      extra: "height: 48px · padding: 0 40px",
      cssSnippet: "height: 48px; padding: 0 40px; border-radius: 8px; background: #0284C7; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "浅灰细框定价与特性卡",
      targetEn: "Crisp Mist Feature Card",
      radius: "12px",
      border: "1px solid #E2E8F0",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px;"
    },
    {
      targetZh: "深灰单行接入代码窗",
      targetEn: "Dark SDK Code Frame",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "0 12px 32px rgba(9, 9, 11, 0.12)",
      extra: "background: #24292E",
      cssSnippet: "background: #24292E; border-radius: 12px; color: #E1E4E8;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴空蓝主行动按钮",
      targetEn: "Sky Blue Primary CTA",
      restBg: "#0369A1",
      restBorder: "#0369A1",
      restColor: "#FFFFFF",
      hoverBg: "#075985",
      hoverBorder: "#075985",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".helicone-cta { background: #0369A1; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.helicone-cta:hover { background: #075985; }"
    },
    {
      targetZh: "白底细框次级按钮",
      targetEn: "White Hairline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E2E8F0",
      restColor: "#18181B",
      hoverBg: "#F2F9FC",
      hoverBorder: "#0CA5EA",
      hoverColor: "#0369A1",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".helicone-ghost { background: #FFFFFF; border: 1px solid #E2E8F0; color: #18181B; border-radius: 8px; transition: all 150ms ease; }\n.helicone-ghost:hover { background: #F2F9FC; border-color: #0CA5EA; color: #0369A1; }"
    }
  ]
};
