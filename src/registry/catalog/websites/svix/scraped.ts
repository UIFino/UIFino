import type { CatalogScrapedData } from "@/core/design-md";

export const svixScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.svix.com/",
      desktopImg: "/catalog/svix/pages/home-desktop.jpg",
      mobileImg: "/catalog/svix/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "冰灰极简顶部导航栏",
          nameEn: "Ice-Slate Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 68px，#E5EBEB 冰灰雾底承载左侧皇家蓝 Svix 六边徽标、产品与文档入口及右侧登录注册按钮。",
          noteEn: "~68px #E5EBEB ice-slate header aligning the cobalt Svix hexagon mark, route links, and primary sign-up actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.68 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "巨字首屏与皇家蓝行动带",
          nameEn: "Display Hero & Cobalt CTA Bar",
          layoutZh: "图文加蓝带",
          layoutEn: "Hero + CTA Bar",
          noteZh: "80px Neue Haas 紧凑负字距（-3.2px）大字配精密浅灰工程细线格，下方嵌入全宽皇家蓝（#245CC4）行动条与客户徽标墙。",
          noteEn: "80px tightly tracked (-3.2px) Neue Haas headline over crisp hairline blueprints anchored by a #245CC4 cobalt CTA strip and customer logos.",
          bounds: {
            desktop: { topPct: 0.68, heightPct: 19.32 },
            mobile: { topPct: 0.46, heightPct: 15.54 }
          }
        },
        {
          index: "03",
          nameZh: "可靠性特性与立体示意图",
          nameEn: "Reliability Bento & Diagrams",
          layoutZh: "双栏蓝图卡",
          layoutEn: "Diagram Grid",
          noteZh: "1px #ACB3B3 蓝图灰细线划定等宽栅格，展示自动重试、签名验证、多租户隔离与等距架构插画。",
          noteEn: "1px #ACB3B3 architectural hairlines framing Automatic Retries, HMAC verification, and isometric delivery diagrams.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 24.0 },
            mobile: { topPct: 16.0, heightPct: 26.0 }
          }
        },
        {
          index: "04",
          nameZh: "开发者集成与多语言生态",
          nameEn: "Developer SDK & Integrations",
          layoutZh: "网格加图标",
          layoutEn: "SDK + Icons",
          noteZh: "清晰呈现多语言 SDK、可视化门户与开源 Terraform / Stream 集成生态，兼顾工程可读性。",
          noteEn: "Showcases multi-language SDKs, hosted customer portals, and ecosystem integrations across clean light cards.",
          bounds: {
            desktop: { topPct: 44.0, heightPct: 13.0 },
            mobile: { topPct: 42.0, heightPct: 12.0 }
          }
        },
        {
          index: "05",
          nameZh: "深炭黑代码演示与安全区",
          nameEn: "Dark Code Stage & Security",
          layoutZh: "深底代码块",
          layoutEn: "Dark Code Band",
          noteZh: "局部反转至 #262929 深炭灰面板高亮等宽 Webhook 发送代码，下方接续 SOC 2 安全合规与客户证言。",
          noteEn: "Contrasting #262929 charcoal code window with Geist Mono API snippets flowing into compliance guarantees and quotes.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 19.0 },
            mobile: { topPct: 54.0, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "巨幅蓝字横幅与深灰页脚",
          nameEn: "Giant SVIX Banner & Footer",
          layoutZh: "横幅加五列",
          layoutEn: "Banner + Footer",
          noteZh: "电光蓝（#2C70FF）底衬巨型 SVIX 字标形成强烈收尾记忆点，底部衔接 #262929 多栏站点地图。",
          noteEn: "Full-width #2C70FF cobalt closing banner carrying the oversized SVIX wordmark above a structured dark footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.svix.com/pricing/",
      desktopImg: "/catalog/svix/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/svix/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "冰灰极简顶部导航栏",
          nameEn: "Ice-Slate Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 68px，跨营销与定价页保持一致的顶栏布局。",
          noteEn: "~68px consistent global header bar across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "四档蓝图细线定价卡片",
          nameEn: "4-Tier Blueprint Pricing Cards",
          layoutZh: "四列定价卡",
          layoutEn: "4-Col Tiers",
          noteZh: "并排展示 Free（$0）、Pro（$69）、Growth（$199）与 Enterprise 深炭灰主推卡，辅以清晰额度指标。",
          noteEn: "4 crisp pricing columns ($0, $69, $199, and dark charcoal Enterprise card) anchored on ice-slate surfaces.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 20.25 },
            mobile: { topPct: 0.53, heightPct: 25.47 }
          }
        },
        {
          index: "03",
          nameZh: "全量工程特性对比矩阵",
          nameEn: "Full Feature Comparison Table",
          layoutZh: "分组对账表",
          layoutEn: "Feature Matrix",
          noteZh: "1px #ACB3B3 蓝图灰横线整齐对齐数十项发送配额、安全性、SLA 与客服支持细节。",
          noteEn: "Clean hairline-ruled matrix aligning throughput quotas, SSO, audit logs, and support tiers.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 58.0 },
            mobile: { topPct: 26.0, heightPct: 53.0 }
          }
        },
        {
          index: "04",
          nameZh: "深炭灰多栏站点地图页脚",
          nameEn: "Dark Multi-Col Sitemap Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "与首页统一的深炭灰站点地图与企业合规徽章。",
          noteEn: "Consistent dark charcoal sitemap footer and compliance links.",
          bounds: {
            desktop: { topPct: 79.0, heightPct: 21.0 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "指南文档",
      titleEn: "Guides",
      path: "/guides/",
      url: "https://www.svix.com/guides/",
      desktopImg: "/catalog/svix/pages/docs-desktop.webp",
      mobileImg: "/catalog/svix/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "冰灰极简顶部导航栏",
          nameEn: "Ice-Slate Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 68px，延续全站统一的蓝图灰顶栏风格。",
          noteEn: "~68px global ice-slate header anchoring the Guides index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.7 },
            mobile: { topPct: 0, heightPct: 0.97 }
          }
        },
        {
          index: "02",
          nameZh: "双栏教程与参考手册索引",
          nameEn: "Guides & Tutorials Index",
          layoutZh: "双栏目录表",
          layoutEn: "2-Col Index",
          noteZh: "以极简网格列出 Webhook 最佳实践、签名校验、重试策略与多语言接入教程。",
          noteEn: "Clean architectural 2-column index covering webhook signing, retries, scaling, and SDK tutorials.",
          bounds: {
            desktop: { topPct: 1.7, heightPct: 50.3 },
            mobile: { topPct: 0.97, heightPct: 68.03 }
          }
        },
        {
          index: "03",
          nameZh: "深炭灰多栏站点地图页脚",
          nameEn: "Dark Multi-Col Sitemap Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "深炭灰底部导航区块与版权信息。",
          noteEn: "Standard #262929 dark multi-column footer and copyright row.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 48.0 },
            mobile: { topPct: 69.0, heightPct: 31.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "svix-sec-01",
      index: "01",
      nameZh: "蓝图细线首屏与皇家蓝行动带",
      nameEn: "Blueprint Hero & Cobalt Strip",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/svix/sections/01-footer.webp",
      noteZh: "80px 紧凑 Neue Haas 标题置于 #E5EBEB 冰灰雾底与 1px 细线格之上，下方嵌入全宽皇家蓝行动条。",
      noteEn: "80px tight Neue Haas hero over #E5EBEB ice-slate blueprint grid anchored by a solid #245CC4 cobalt CTA strip."
    },
    {
      id: "svix-sec-02",
      index: "02",
      nameZh: "等距架构图与可靠性特性格",
      nameEn: "Isometric Diagrams & Bento",
      selector: "<section>",
      bbox: "1440 × 1004px (y: 2008px)",
      img: "/catalog/svix/sections/02-features.webp",
      noteZh: "冷静工业蓝图灰配线描等距架构图，清晰呈现重试队列与高可用投递机制。",
      noteEn: "Technical blueprint cards featuring monochrome isometric diagrams illustrating reliable webhook delivery."
    },
    {
      id: "svix-sec-03",
      index: "03",
      nameZh: "深炭灰代码演示与安全区",
      nameEn: "Dark Code Stage & Security",
      selector: "<section>",
      bbox: "1440 × 1004px (y: 5624px)",
      img: "/catalog/svix/sections/03-dark-band.webp",
      noteZh: "局部反转为 #262929 深炭黑代码窗口展示 Webhook 派发 API 与 SOC 2 合规标识。",
      noteEn: "Contrasting #262929 dark panel presenting Geist Mono API snippets alongside enterprise trust badges."
    },
    {
      id: "svix-sec-04",
      index: "04",
      nameZh: "巨幅 SVIX 钴蓝横幅与页脚",
      nameEn: "Giant SVIX Banner & Footer",
      selector: "<footer>",
      bbox: "1440 × 1005px (y: 9038px)",
      img: "/catalog/svix/sections/04-footer.webp",
      noteZh: "电光蓝（#2C70FF）底衬巨型 SVIX 字标衔接深炭灰多栏页脚，收尾记忆点鲜明。",
      noteEn: "Electric cobalt #2C70FF closing brand banner stacked directly atop the #262929 sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局冰灰蓝图画布",
      roleEn: "Ice-Slate Canvas",
      cssVar: "--brand-canvas",
      hex: "#E5EBEB",
      share: "64%"
    },
    {
      roleZh: "亮雾白卡片表面底",
      roleEn: "Crisp Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F6F9F9",
      share: "24%"
    },
    {
      roleZh: "辅助雾灰与钢蓝块",
      roleEn: "Steel Tint Surface",
      cssVar: "--brand-elevated",
      hex: "#D7DBDB",
      share: "5%"
    },
    {
      roleZh: "1px 蓝图结构细线",
      roleEn: "Blueprint Hairline",
      cssVar: "--brand-border",
      hex: "#ACB3B3",
      share: "2%"
    },
    {
      roleZh: "深炭灰页脚与代码底",
      roleEn: "Charcoal Code & Footer",
      cssVar: "--brand-dark",
      hex: "#262929",
      share: "2%"
    },
    {
      roleZh: "主标题深墨炭黑字",
      roleEn: "Primary Ink",
      cssVar: "--brand-ink",
      hex: "#1D2222",
      share: "1.5%"
    },
    {
      roleZh: "皇家钴蓝主行动色",
      roleEn: "Royal Cobalt Accent",
      cssVar: "--brand-accent",
      hex: "#245CC4",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "neueHaas",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "76px (0.95)",
      tracking: "-3.2px (-0.04em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 0.95; letter-spacing: -0.04em; color: #1D2222;"
    },
    {
      level: "H2 Section",
      detectedFamily: "neueHaas",
      freeAlternative: "Inter",
      size: "32px",
      weight: "400",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: #1D2222;"
    },
    {
      level: "Body Copy",
      detectedFamily: "neueHaas",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #565B5B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.43;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家钴蓝行动条与主按钮",
      targetEn: "Cobalt Primary CTA",
      radius: "4px",
      border: "1px solid #245CC4",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 4px; background: #245CC4; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "冰灰蓝图细线网格卡片",
      targetEn: "Blueprint Grid Card",
      radius: "0px",
      border: "1px solid #ACB3B3",
      shadow: "none",
      extra: "background: #F6F9F9",
      cssSnippet:
        "background: #F6F9F9; border: 1px solid #ACB3B3; border-radius: 0px;"
    },
    {
      targetZh: "深炭灰代码示例窗",
      targetEn: "Charcoal Code Frame",
      radius: "8px",
      border: "1px solid #3C4141",
      shadow: "none",
      extra: "background: #262929",
      cssSnippet:
        "background: #262929; border: 1px solid #3C4141; border-radius: 8px; color: #F6F9F9;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝主操作按钮（Start building）",
      targetEn: "Royal Cobalt Primary CTA",
      restBg: "#245CC4",
      restBorder: "#245CC4",
      restColor: "#FFFFFF",
      hoverBg: "#1E4FA8",
      hoverBorder: "#1E4FA8",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".svix-btn-cobalt { background: #245CC4; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.svix-btn-cobalt:hover { background: #1E4FA8; }"
    },
    {
      targetZh: "冰灰细线次级卡片与按钮",
      targetEn: "Ice-Slate Outlined Tile",
      restBg: "#F6F9F9",
      restBorder: "#ACB3B3",
      restColor: "#1D2222",
      hoverBg: "#FFFFFF",
      hoverBorder: "#245CC4",
      hoverColor: "#1D2222",
      transition: "150ms ease-out",
      cssSnippet:
        ".svix-card { background: #F6F9F9; border: 1px solid #ACB3B3; transition: all 150ms ease-out; }\n.svix-card:hover { background: #FFFFFF; border-color: #245CC4; }"
    }
  ]
};
