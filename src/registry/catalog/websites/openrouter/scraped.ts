import type { CatalogScrapedData } from "@/core/design-md";

export const openrouterScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://openrouter.ai/",
      desktopImg: "/catalog/openrouter/pages/home-desktop.webp",
      mobileImg: "/catalog/openrouter/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "紫标全局吸顶顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，浅白底集成品牌路由标、⌘K 模型搜索栏、频道导航与 #7624F4 电光紫按钮。",
          noteEn: "64px #FCFCFE bar integrating the router mark, ⌘K search input, nav links, and #7624F4 accent CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.25 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "双栏多模型首屏与标志带",
          nameEn: "Multi-Model Hero & Logo Bar",
          layoutZh: "左文右路由",
          layoutEn: "Split Hero",
          noteZh: "72px Gordita 超大黑字标题左对齐配右侧浅灰拓扑路由插画与紫钮 Get API key，下接单色客户标志栏。",
          noteEn: "72px bold tight-tracked headline paired with a subtle routing diagram, purple Get API key CTA, and logo strip.",
          bounds: {
            desktop: { topPct: 1.25, heightPct: 18.75 },
            mobile: { topPct: 0.85, heightPct: 19.15 }
          }
        },
        {
          index: "03",
          nameZh: "统一 API 代码接入区",
          nameEn: "Unified API Code Showcase",
          layoutZh: "双栏代码框",
          layoutEn: "2-Col Code",
          noteZh: "左列精炼价值说明，右列以浅底 1px 细线代码框演示一行切换任意大模型的接口调用。",
          noteEn: "Left value proposition paired with a crisp hairline-bordered single-endpoint SDK snippet.",
          bounds: {
            desktop: { topPct: 20, heightPct: 14 },
            mobile: { topPct: 20, heightPct: 13.5 }
          }
        },
        {
          index: "04",
          nameZh: "低延迟路由与成本趋势图",
          nameEn: "Routing Speed & Telemetry",
          layoutZh: "图文加图表",
          layoutEn: "Copy + Charts",
          noteZh: "以蓝 #0088FE、青绿 #00C49F 与琥珀 #FFBB28 三色堆叠柱状图直观呈现 Token 吞吐量与可用率。",
          noteEn: "Clean telemetry section featuring #0088FE, #00C49F, and #FFBB28 stacked usage bars.",
          bounds: {
            desktop: { topPct: 34, heightPct: 33 },
            mobile: { topPct: 33.5, heightPct: 30.5 }
          }
        },
        {
          index: "05",
          nameZh: "开发者案例与纯白页脚",
          nameEn: "Builder Stories & Footer",
          layoutZh: "三卡加五列",
          layoutEn: "Cards + Footer",
          noteZh: "三列深浅穿插精选应用卡衔接底部五栏站点地图与状态页链接。",
          noteEn: "3-column builder showcase cards anchored by the clean 5-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 67, heightPct: 33 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://openrouter.ai/pricing",
      desktopImg: "/catalog/openrouter/pages/pricing-desktop.webp",
      mobileImg: "/catalog/openrouter/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "紫标全局吸顶顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持跨频道统一的检索顶栏与主操作入口。",
          noteEn: "64px global navigation bar consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "三档计费卡与对比矩阵",
          nameEn: "3-Tier Cards & Rate Matrix",
          layoutZh: "三列对账表",
          layoutEn: "3-Col + Table",
          noteZh: "简洁纯白卡片配极淡灰框，中间主推档顶部以 #7624F4 电光紫实心条标记，下接详尽费率明细。",
          noteEn: "Minimal hairline 3-tier plan cards highlighted by a #7624F4 accent banner above a tabular fee matrix.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 40.8 },
            mobile: { topPct: 1.0, heightPct: 46.0 }
          }
        },
        {
          index: "03",
          nameZh: "常见计费问答折叠列表",
          nameEn: "Billing FAQ Accordion",
          layoutZh: "单栏折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "清晰分类答复充值手续费、BYOK、速率限制与企业隐私条款。",
          noteEn: "Categorized accordion detailing credit fees, BYOK, rate limits, and data privacy.",
          bounds: {
            desktop: { topPct: 42, heightPct: 45.38 },
            mobile: { topPct: 47, heightPct: 29.14 }
          }
        },
        {
          index: "04",
          nameZh: "五栏纯白站点页脚",
          nameEn: "5-Column White Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "与首页统一的五组目录链接及品牌版权栏。",
          noteEn: "Unified 5-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 87.38, heightPct: 12.62 },
            mobile: { topPct: 76.14, heightPct: 23.86 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://openrouter.ai/docs",
      desktopImg: "/catalog/openrouter/pages/docs-desktop.webp",
      mobileImg: "/catalog/openrouter/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深色文档顶栏与搜索框",
          nameEn: "Dark Docs Header & Search",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 112px（含双层子导航标签条），深炭底承载 Quickstart、API Reference 与全局文档检索。",
          noteEn: "112px dual-row dark docs bar carrying Quickstart, API Reference tabs, and instant search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.44 },
            mobile: { topPct: 0, heightPct: 1.15 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开发指南与代码块",
          nameEn: "3-Pane Docs & Code Examples",
          layoutZh: "左树中正文",
          layoutEn: "3-Pane Docs",
          noteZh: "左侧目录导航、居中快速上手文档与多语言 SDK 代码块、右侧 On this page 锚点大纲。",
          noteEn: "Classic 3-pane dark developer documentation pairing sidebar nav, syntax-highlighted examples, and right TOC.",
          bounds: {
            desktop: { topPct: 1.44, heightPct: 96.6 },
            mobile: { topPct: 1.15, heightPct: 97.23 }
          }
        },
        {
          index: "03",
          nameZh: "精简文档底栏",
          nameEn: "Compact Docs Footer",
          layoutZh: "单行极简底",
          layoutEn: "Compact Footer",
          noteZh: "细边线收尾并保留社区与状态链接。",
          noteEn: "Compact bottom rule linking back to community and API status.",
          bounds: {
            desktop: { topPct: 98.04, heightPct: 1.96 },
            mobile: { topPct: 98.38, heightPct: 1.62 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/sign-in",
      url: "https://openrouter.ai/sign-in",
      desktopImg: "/catalog/openrouter/pages/login-desktop.webp",
      mobileImg: "/catalog/openrouter/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰居中认证卡片",
          nameEn: "Centered Auth Card",
          layoutZh: "单列居中卡",
          layoutEn: "Centered Card",
          noteZh: "纯 #FCFCFE 背景正中悬浮极简白底登录卡，支持社交一键登录与邮箱验证码，主按钮为 #7624F4 电光紫。",
          noteEn: "Minimal white auth card centered on #FCFCFE canvas featuring SSO buttons, email input, and a #7624F4 primary action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "openrouter-sec-01",
      index: "01",
      nameZh: "多模型路由双栏首屏",
      nameEn: "Multi-Model Split Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/openrouter/sections/01-div.webp",
      noteZh: "72px Gordita 大标题左对齐配 #7624F4 紫钮 Get API key，右侧呈现多模型实时连线拓扑图。",
      noteEn: "72px tight-tracked headline paired with a #7624F4 Get API key CTA and live multi-model routing diagram."
    },
    {
      id: "openrouter-sec-02",
      index: "02",
      nameZh: "数据隐私与低延迟特性",
      nameEn: "Speed & Privacy Feature Band",
      selector: "<section>",
      bbox: "1440 × 822px (y: 1387px)",
      img: "/catalog/openrouter/sections/03-features.webp",
      noteZh: "浅白底搭配简洁双栏结构与细描边图示，强调零日志隐私合规与智能故障转移。",
      noteEn: "Minimal light two-column cards illustrating automatic failover and privacy-first routing."
    },
    {
      id: "openrouter-sec-03",
      index: "03",
      nameZh: "多模型吞吐量堆叠图表",
      nameEn: "Token Telemetry Bar Charts",
      selector: "<section>",
      bbox: "1440 × 822px (y: 2261px)",
      img: "/catalog/openrouter/sections/04-charts.webp",
      noteZh: "蓝 #0088FE / 青绿 #00C49F / 琥珀 #FFBB28 三色堆叠柱状图干净直观呈现模型调用分布。",
      noteEn: "Stacked #0088FE, #00C49F, and #FFBB28 telemetry bars visualizing multi-model token volume."
    },
    {
      id: "openrouter-sec-04",
      index: "04",
      nameZh: "五栏纯白站点页脚",
      nameEn: "5-Column White Footer",
      selector: "<footer>",
      bbox: "1440 × 667px (y: 4473px)",
      img: "/catalog/openrouter/sections/02-footer.webp",
      noteZh: "实测 667px 浅白页脚，结构清晰、零装饰干扰，延续克制开发者平台质感。",
      noteEn: "Measured 667px clean white footer organizing five well-spaced sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "微冷白主画布底",
      roleEn: "Cool Off-White Canvas",
      cssVar: "--or-canvas",
      hex: "#FCFCFE",
      share: "76.7%"
    },
    {
      roleZh: "纯白卡片与表格底",
      roleEn: "Pure White Card Surface",
      cssVar: "--or-surface",
      hex: "#FFFFFF",
      share: "22.6%"
    },
    {
      roleZh: "主文字深墨黑",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--or-ink",
      hex: "#03080A",
      share: "1.5%"
    },
    {
      roleZh: "品牌电光紫主钮",
      roleEn: "Brand Electric Purple",
      cssVar: "--or-accent",
      hex: "#7624F4",
      share: "0.5%"
    },
    {
      roleZh: "辅助冷石板灰字",
      roleEn: "Secondary Slate Copy",
      cssVar: "--or-muted",
      hex: "#505456",
      share: "0.5%"
    },
    {
      roleZh: "图表蔚蓝系列色",
      roleEn: "Telemetry Azure Series",
      cssVar: "--or-blue",
      hex: "#0088FE",
      share: "0.5%"
    },
    {
      roleZh: "图表翡翠绿系列色",
      roleEn: "Telemetry Emerald Series",
      cssVar: "--or-teal",
      hex: "#00C49F",
      share: "0.5%"
    },
    {
      roleZh: "图表琥珀金系列色",
      roleEn: "Telemetry Amber Series",
      cssVar: "--or-amber",
      hex: "#FFBB28",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "gordita",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "79.2px (1.10)",
      tracking: "-2.88px (-0.04em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1.1; letter-spacing: -0.04em; color: #03080A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "600",
      lineHeight: "30px (1.25)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; color: #03080A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "14px",
      weight: "450",
      lineHeight: "22.75px (1.63)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 450; line-height: 1.63; color: #505456;"
    },
    {
      level: "Shortcut & Code Mono",
      detectedFamily: "geistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #505456;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫主行动按钮（Get API key）",
      targetEn: "Electric Purple Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 32px · bg: #7624F4",
      cssSnippet:
        "height: 44px; padding: 0 32px; border-radius: 6px; background: #7624F4; color: #FCFCFE; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "极浅白细边框数据卡",
      targetEn: "Hairline Telemetry Surface",
      radius: "10px",
      border: "1px solid rgba(3, 8, 10, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(3, 8, 10, 0.08); border-radius: 10px;"
    },
    {
      targetZh: "顶栏 ⌘K 全局模型搜索框",
      targetEn: "Navbar ⌘K Search Input",
      radius: "8px",
      border: "1px solid rgba(3, 8, 10, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF · mono shortcut badge",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(3, 8, 10, 0.08); border-radius: 8px; padding: 0 12px; color: #505456;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主按钮（Get API key）",
      targetEn: "Primary Electric Purple CTA",
      restBg: "#7624F4",
      restBorder: "#7624F4",
      restColor: "#FCFCFE",
      hoverBg: "#6419D9",
      hoverBorder: "#6419D9",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".or-cta { background: #7624F4; color: #FCFCFE; border-radius: 6px; transition: background-color 150ms ease; }\n.or-cta:hover { background: #6419D9; }"
    },
    {
      targetZh: "细边框次级按钮与链接",
      targetEn: "Hairline Secondary Control",
      restBg: "#FFFFFF",
      restBorder: "#E4E5EA",
      restColor: "#03080A",
      hoverBg: "#F3F3F8",
      hoverBorder: "#C8C9D4",
      hoverColor: "#03080A",
      transition: "150ms ease",
      cssSnippet:
        ".or-ghost { background: #FFFFFF; border: 1px solid #E4E5EA; color: #03080A; border-radius: 6px; transition: all 150ms ease; }\n.or-ghost:hover { background: #F3F3F8; }"
    }
  ]
};
