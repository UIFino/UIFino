import type { CatalogScrapedData } from "@/core/design-md";

export const upstashScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://upstash.com/",
      desktopImg: "/catalog/upstash/pages/home-desktop.jpg",
      mobileImg: "/catalog/upstash/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "薄荷通告与吸顶导航栏",
          nameEn: "Mint Announcement & Sticky Navbar",
          layoutZh: "淡翠绿通告条 + 极简三段顶栏",
          layoutEn: "Mint Banner + 3-Zone Bar",
          noteZh: "顶部 #ECFDF5 薄荷绿 MCP 通告条承接清爽透明导航，右侧薄荷浅底 Login 按钮配深松绿（#022C22）字色。",
          noteEn: "Soft #ECFDF5 mint announcement strip above a clean 3-zone navbar with a mint-tinted Login button in #022C22 pine ink.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.71 },
            mobile: { topPct: 0, heightPct: 1.3 }
          }
        },
        {
          index: "02",
          nameZh: "超大渐变标题首屏与六产品标签舱",
          nameEn: "128px Gradient Hero & 6-Product Tab Deck",
          layoutZh: "居中巨幅标题 + 6 产品切换卡",
          layoutEn: "128px Hero + 6-Product Tabs",
          noteZh: "128px Inter Tight 700 粗体绿金渐层大标题居中展开，下方翠绿 #10B981 主按钮与 Redis / QStash / Workflow / Vector / Box / Blob 六联产品选项卡直连交互代码框。",
          noteEn: "128px Inter Tight 700 emerald-to-gold headline above #10B981 Start for Free CTA and 6 product switcher tabs (Redis, QStash, Workflow, Vector, Box, Blob).",
          bounds: {
            desktop: { topPct: 1.71, heightPct: 12.11 },
            mobile: { topPct: 1.3, heightPct: 10.05 }
          }
        },
        {
          index: "03",
          nameZh: "三列核心优势卡与深色代码对照窗",
          nameEn: "3-Pillar Cards & Dark Code Inspector",
          layoutZh: "3 列薄荷卡片 + 深炭代码台",
          layoutEn: "3-Col Mint Cards + Code Stage",
          noteZh: "16px 圆角浅薄荷卡片呈现高可用、全球低延迟与持久化三大特性，下方以 #09090B 纯黑终端切换 TypeScript / Python 接入代码。",
          noteEn: "16px-radius soft-mint feature cards leading into a #09090B dark multi-language SDK code preview.",
          bounds: {
            desktop: { topPct: 13.82, heightPct: 12.39 },
            mobile: { topPct: 11.35, heightPct: 14.48 }
          }
        },
        {
          index: "04",
          nameZh: "全球边缘延迟实测与无服务器架构",
          nameEn: "Fast Anywhere Global Edge & Serverless Band",
          layoutZh: "全球节点延迟图 + 架构卡片",
          layoutEn: "Latency Map + Edge Specs",
          noteZh: "结合 JetBrains Mono 毫秒延迟读数展示 HTTP/REST 无连接池直连边缘函数的架构优势。",
          noteEn: "Global edge latency telemetry in JetBrains Mono highlighting HTTP-native serverless execution without connection pooling.",
          bounds: {
            desktop: { topPct: 26.21, heightPct: 25.79 },
            mobile: { topPct: 25.83, heightPct: 28.17 }
          }
        },
        {
          index: "05",
          nameZh: "客户背书、开发者评价与极简页脚",
          nameEn: "Customer Proof, Testimonials & Footer",
          layoutZh: "标志墙 + 口碑网格 + 多栏页脚",
          layoutEn: "Logos + Quotes + Footer",
          noteZh: "收尾于生产团队口碑卡片、免费建库引导与清爽多栏站点地图。",
          noteEn: "Production testimonials, instant database creation CTA, and clean multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 52, heightPct: 48 },
            mobile: { topPct: 54, heightPct: 46 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://upstash.com/docs",
      desktopImg: "/catalog/upstash/pages/docs-desktop.jpg",
      mobileImg: "/catalog/upstash/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部索引区",
          nameEn: "Docs Top Index Bar",
          layoutZh: "左标 + 全局搜索 + 快速入口",
          layoutEn: "Logo + Search + Links",
          noteZh: "高度 64px，简洁白底细边栏内置文档搜索快捷键与产品文档切换入口。",
          noteEn: "64px height clean white docs header with command search trigger and product tabs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.71 },
            mobile: { topPct: 0, heightPct: 2.41 }
          }
        },
        {
          index: "02",
          nameZh: "分产品文档卡片矩阵",
          nameEn: "Product Documentation Card Hub",
          layoutZh: "居中导语 + 多列产品入口卡",
          layoutEn: "Centered Intro + Product Grid",
          noteZh: "按 Redis、Vector、QStash、Workflow、Search 拆分清爽入口卡片与 SDK 快速上手链接。",
          noteEn: "Modular documentation launchpad cards organized by Redis, Vector, QStash, Workflow, and Search.",
          bounds: {
            desktop: { topPct: 3.71, heightPct: 91.37 },
            mobile: { topPct: 2.41, heightPct: 94.39 }
          }
        },
        {
          index: "03",
          nameZh: "极简文档底栏",
          nameEn: "Minimal Docs Footer",
          layoutZh: "单行细线底栏",
          layoutEn: "Compact Single-Row Footer",
          noteZh: "85px 紧凑底栏放置社区 Discord、GitHub 与状态页链接。",
          noteEn: "Compact 85px footer linking status, GitHub, and developer community.",
          bounds: {
            desktop: { topPct: 95.08, heightPct: 4.92 },
            mobile: { topPct: 96.8, heightPct: 3.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "upstash-sec-01",
      index: "01",
      nameZh: "薄荷通告与吸顶顶栏",
      nameEn: "Mint Banner & Header",
      selector: "<header>",
      bbox: "1440 × 116px (y: 0px)",
      img: "/catalog/upstash/sections/01-header.jpg",
      noteZh: "实测高 116px，薄荷绿通告横条配清爽极简透明导航与 #ECFDF5 淡绿 Login 按钮。",
      noteEn: "Measured 116px mint banner and minimalist navbar featuring a soft #ECFDF5 Login action."
    },
    {
      id: "upstash-sec-02",
      index: "02",
      nameZh: "128px 巨幅渐变标题首屏",
      nameEn: "128px Inter Tight Display Hero",
      selector: "<section>",
      bbox: "1440 × 508px (y: 116px)",
      img: "/catalog/upstash/sections/02-section.jpg",
      noteZh: "128px Inter Tight 700 字重深翠绿至暖金渐变标题居中排布，辅以翠绿主按钮与 Agent 提示词复制器。",
      noteEn: "Centered 128px Inter Tight 700 emerald-to-gold headline paired with #10B981 primary CTA and copyable agent prompt."
    },
    {
      id: "upstash-sec-03",
      index: "03",
      nameZh: "六产品切换标签与动作条",
      nameEn: "6-Product Tab Bar & Quick Actions",
      selector: "<section>",
      bbox: "1440 × 266px (y: 624px)",
      img: "/catalog/upstash/sections/03-section.jpg",
      noteZh: "以纯白抬升选中态标签承载 Redis / QStash / Workflow / Vector / Box / Blob 六大无服务器数据产品。",
      noteEn: "Elevated white active-tab switcher bridging all 6 serverless data products with direct doc and creation buttons."
    },
    {
      id: "upstash-sec-04",
      index: "04",
      nameZh: "三列薄荷特性卡与暗色代码窗",
      nameEn: "3-Col Mint Cards & Dark Code Stage",
      selector: "<article>",
      bbox: "1440 × 798px (y: 890px)",
      img: "/catalog/upstash/sections/04-article.jpg",
      noteZh: "三列 16px 圆角浅薄荷卡片配编号勾选条目，下方紧接纯黑 #09090B 多语言代码演示窗。",
      noteEn: "Three 16px-radius mint-tinted pillar cards above a #09090B dark interactive SDK editor."
    },
    {
      id: "upstash-sec-05",
      index: "05",
      nameZh: "全球低延迟边缘实测面板",
      nameEn: "Fast Anywhere Global Latency Stage",
      selector: "<section>",
      bbox: "1440 × 580px (y: 1688px)",
      img: "/catalog/upstash/sections/05-section.jpg",
      noteZh: "等宽延迟数据与多区域拓扑节点展示无服务器就近读写能力。",
      noteEn: "Monospace latency metrics and multi-region topology demonstrating low-latency edge reads."
    },
    {
      id: "upstash-sec-06",
      index: "06",
      nameZh: "无服务器与边缘生态标题带",
      nameEn: "Serverless & Edge Ecosystem Band",
      selector: "<section>",
      bbox: "1440 × 112px (y: 2268px)",
      img: "/catalog/upstash/sections/06-section.jpg",
      noteZh: "衔接 Vercel、Cloudflare Workers、Next.js 等主流无服务器运行时的集成展示区。",
      noteEn: "Section bridge introducing Vercel, Cloudflare Workers, and Next.js native integrations."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白画布底板", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "88.3%" },
    { roleZh: "代码演示深炭底", roleEn: "Dark Code Terminal", cssVar: "--brand-terminal", hex: "#09090B", share: "5.8%" },
    { roleZh: "深松绿主文字墨", roleEn: "Deep Pine Ink", cssVar: "--brand-ink", hex: "#022C22", share: "2.4%" },
    { roleZh: "薄荷柔白卡片底", roleEn: "Soft Mint Wash", cssVar: "--brand-surface", hex: "#ECFDF5", share: "1.4%" },
    { roleZh: "森林翠绿次级字", roleEn: "Forest Emerald Copy", cssVar: "--brand-muted", hex: "#065F46", share: "0.9%" },
    { roleZh: "翡翠主按钮焦点色", roleEn: "Emerald Action Accent", cssVar: "--brand-accent", hex: "#10B981", share: "0.7%" },
    { roleZh: "薄荷青亮高光色", roleEn: "Bright Mint Highlight", cssVar: "--brand-highlight", hex: "#34D399", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Tight",
      freeAlternative: "Inter Tight",
      size: "128px",
      weight: "700",
      lineHeight: "128px (1.00)",
      tracking: "-3.2px (-0.025em)",
      cssSnippet: "font-family: \"Inter Tight\", system-ui, sans-serif; font-size: 128px; font-weight: 700; line-height: 1; letter-spacing: -0.025em; color: #047857;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter Tight",
      freeAlternative: "Inter Tight",
      size: "24px",
      weight: "600",
      lineHeight: "32px (1.33)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Inter Tight\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.33; color: #022C22;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #065F46;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 22px; color: #34D399;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翠绿主行动按钮（Start for Free / Create Database）",
      targetEn: "Emerald Primary CTA Button",
      radius: "10px",
      border: "1px solid #059669",
      shadow: "none",
      extra: "height: 40px · padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 10px; background: #10B981; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "薄荷柔白三栏特性卡",
      targetEn: "Soft Mint Feature Card",
      radius: "16px",
      border: "1px solid rgba(4, 120, 87, 0.08)",
      shadow: "none",
      extra: "background: #ECFDF5",
      cssSnippet: "background: #ECFDF5; border: 1px solid rgba(4, 120, 87, 0.08); border-radius: 16px; padding: 24px;"
    },
    {
      targetZh: "深炭黑多语言代码演示窗",
      targetEn: "Dark SDK Code Window",
      radius: "16px",
      border: "1px solid #27272A",
      shadow: "0 20px 50px rgba(2, 44, 34, 0.14)",
      extra: "background: #09090B",
      cssSnippet: "background: #09090B; border: 1px solid #27272A; border-radius: 16px; box-shadow: 0 20px 50px rgba(2, 44, 34, 0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翡翠绿主按钮（Start for Free）",
      targetEn: "Emerald Primary CTA",
      restBg: "#10B981",
      restBorder: "#059669",
      restColor: "#FFFFFF",
      hoverBg: "#059669",
      hoverBorder: "#047857",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".upstash-cta { background: #10B981; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.upstash-cta:hover { background: #059669; }"
    },
    {
      targetZh: "顶栏薄荷浅底按钮（Login）",
      targetEn: "Mint Tinted Nav Button",
      restBg: "#ECFDF5",
      restBorder: "#D1FAE5",
      restColor: "#022C22",
      hoverBg: "#D1FAE5",
      hoverBorder: "#A7F3D0",
      hoverColor: "#022C22",
      transition: "150ms ease",
      cssSnippet: ".upstash-login { background: #ECFDF5; color: #022C22; border-radius: 8px; transition: background-color 150ms ease; }\n.upstash-login:hover { background: #D1FAE5; }"
    },
    {
      targetZh: "产品切换选项卡（Redis / QStash / Vector）",
      targetEn: "Product Switcher Tab",
      restBg: "#F4FBF8",
      restBorder: "#E2F5EC",
      restColor: "#065F46",
      hoverBg: "#FFFFFF",
      hoverBorder: "#A7F3D0",
      hoverColor: "#022C22",
      transition: "150ms ease",
      cssSnippet: ".upstash-tab { background: #F4FBF8; border: 1px solid #E2F5EC; color: #065F46; border-radius: 12px; transition: all 150ms ease; }\n.upstash-tab:hover { background: #FFFFFF; color: #022C22; }"
    }
  ]
};
