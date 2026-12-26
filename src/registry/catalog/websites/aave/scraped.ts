import type { CatalogScrapedData } from "@/core/design-md";

export const aaveScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "986px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://aave.com/",
      desktopImg: "/catalog/aave/pages/home-desktop.jpg",
      mobileImg: "/catalog/aave/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "82px Topbar",
          noteZh: "82px 无边框顶栏，左侧嵌入 Aave 拱形徽标，右侧收拢产品链接与 #252228 胶囊主按钮。",
          noteEn: "82px borderless header anchoring the Aave wordmark, compact nav links, and pill-shaped Use Aave CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.0 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "链上储蓄主视觉首屏",
          nameEn: "Savings App Hero",
          layoutZh: "居中手机框",
          layoutEn: "Centered Hero",
          noteZh: "72px 紧字距标题配合移动端储蓄应用样机与柔和薰衣草紫光带，直白呈现实时计息体验。",
          noteEn: "72px tight display headline paired with mobile app mockups over a soft lavender glow wash.",
          bounds: {
            desktop: { topPct: 1.0, heightPct: 18.61 },
            mobile: { topPct: 0.58, heightPct: 15.94 }
          }
        },
        {
          index: "03",
          nameZh: "暗色 DeFi 全栈能力区",
          nameEn: "Dark DeFi Showcase",
          layoutZh: "暗底对比带",
          layoutEn: "Dark Band",
          noteZh: "中段切入 #0F0F10 深黑画布，呈现多市场流动性面板与借贷策略矩阵卡片。",
          noteEn: "Sharp transition into a #0F0F10 dark band highlighting live market cards and borrowing strategies.",
          bounds: {
            desktop: { topPct: 19.61, heightPct: 21.6 },
            mobile: { topPct: 16.52, heightPct: 20.64 }
          }
        },
        {
          index: "04",
          nameZh: "开发者集成与构建带",
          nameEn: "Build with Aave Band",
          layoutZh: "亮底图文格",
          layoutEn: "Dev Grid",
          noteZh: "回到纯白底色，以紫白 3D 几何插画和简洁卡片展示 SDK 与协议接入路径。",
          noteEn: "Returns to pure white with minimalist lavender-white 3D visuals and concise integration cards.",
          bounds: {
            desktop: { topPct: 41.21, heightPct: 15.44 },
            mobile: { topPct: 37.16, heightPct: 11.77 }
          }
        },
        {
          index: "05",
          nameZh: "审计安全与历史曲线",
          nameEn: "Trust & Scale Metrics",
          layoutZh: "图表信任区",
          layoutEn: "Proof & Chart",
          noteZh: "用干净的累积存款趋势折线图与六年零停机背书巩固机构信任。",
          noteEn: "Clean lavender area chart paired with six-year uptime and audit guarantees for institutional confidence.",
          bounds: {
            desktop: { topPct: 56.65, heightPct: 23.09 },
            mobile: { topPct: 48.93, heightPct: 26.67 }
          }
        },
        {
          index: "06",
          nameZh: "常见问题折叠问答区",
          nameEn: "FAQ Accordion",
          layoutZh: "单列细线表",
          layoutEn: "FAQ List",
          noteZh: "轻盈细线分割的问答条目解答储蓄安全与借贷机制。",
          noteEn: "Hairline-separated accordion explaining savings yield, audits, and borrowing mechanics.",
          bounds: {
            desktop: { topPct: 79.74, heightPct: 6.94 },
            mobile: { topPct: 75.6, heightPct: 4.43 }
          }
        },
        {
          index: "07",
          nameZh: "邮件订阅转化横幅",
          nameEn: "Newsletter Strip",
          layoutZh: "横幅订阅条",
          layoutEn: "Signup Strip",
          noteZh: "简洁的居中邮箱输入与深色订阅按钮，承接底部留存转化。",
          noteEn: "Compact centered email subscription input anchored above the directory footer.",
          bounds: {
            desktop: { topPct: 86.68, heightPct: 4.81 },
            mobile: { topPct: 80.03, heightPct: 3.55 }
          }
        },
        {
          index: "08",
          nameZh: "多栏站点总页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多栏浅底脚",
          layoutEn: "Light Footer",
          noteZh: "整齐收纳产品、资源、治理入口以及标志性巨型彩虹渐变底部徽标。",
          noteEn: "Structured light directory covering products, resources, governance, and legal links.",
          bounds: {
            desktop: { topPct: 91.49, heightPct: 8.51 },
            mobile: { topPct: 83.58, heightPct: 16.42 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://aave.com/docs",
      desktopImg: "/catalog/aave/pages/docs-desktop.webp",
      mobileImg: "/catalog/aave/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航与搜索",
          nameEn: "Docs Topbar",
          layoutZh: "单行导航栏",
          layoutEn: "64px Topbar",
          noteZh: "64px 紧凑亮白导航栏集成全局搜索与协议版本入口。",
          noteEn: "Compact 64px light docs bar housing global search and protocol navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.32 },
            mobile: { topPct: 0, heightPct: 2.37 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开发者文档主体",
          nameEn: "Docs Reading Shell",
          layoutZh: "三栏文档体",
          layoutEn: "Docs Shell",
          noteZh: "左侧目录树、居中快速入门卡片与右侧锚点目录构成高可读技术手册。",
          noteEn: "Sidebar tree, quickstart cards for Aave V4, and right-hand table of contents on crisp white.",
          bounds: {
            desktop: { topPct: 3.32, heightPct: 96.68 },
            mobile: { topPct: 2.37, heightPct: 97.63 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "透明极简顶部导航栏",
      nameEn: "Minimal Top Navbar",
      selector: "<header>",
      bbox: "1440 × 82px (y: 0px)",
      img: "/catalog/aave/sections/01-header.webp",
      noteZh: "82px 纯白通透顶栏，配双圆点拱形徽标与 50px 全圆角深色按钮。",
      noteEn: "82px transparent white header pairing the iconic Aave ghost mark with a 50px pill CTA."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "链上储蓄应用首屏",
      nameEn: "Savings Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 82px)",
      img: "/catalog/aave/sections/02-section.webp",
      noteZh: "72px 紧字距大标题居中压阵，下方双手机样机展示稳定币余额与年化收益。",
      noteEn: "Centered 72px display headline introducing mobile savings mockups and live APY widgets."
    },
    {
      id: "defi-dark",
      index: "03",
      nameZh: "暗黑 DeFi 全栈对比段",
      nameEn: "Full Power of DeFi",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1607px)",
      img: "/catalog/aave/sections/03-div.webp",
      noteZh: "白底骤然转入 #0F0F10 深黑区域，呈现链上市场仪表盘与流动性卡片。",
      noteEn: "High-contrast #0F0F10 showcase band detailing markets, borrowing pairs, and yield rails."
    },
    {
      id: "build",
      index: "04",
      nameZh: "开发者协议集成区",
      nameEn: "Build with Aave",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3376px)",
      img: "/catalog/aave/sections/04-div.webp",
      noteZh: "薰衣草紫几何插画搭配极简卡片指引开发者快速接入 Aave 流动性层。",
      noteEn: "Soft lavender geometric visuals framing clean developer entry cards for Aave SDKs."
    },
    {
      id: "trust",
      index: "05",
      nameZh: "安全审计与规模背书",
      nameEn: "Trusted by Default",
      selector: "<div>",
      bbox: "1440 × 840px (y: 4641px)",
      img: "/catalog/aave/sections/05-div.webp",
      noteZh: "清爽的图标网格列示独立审计机构与长期安全运行数据。",
      noteEn: "Structured grid emphasizing independent security audits and uninterrupted protocol uptime."
    },
    {
      id: "faqs",
      index: "06",
      nameZh: "细线折叠问答列表",
      nameEn: "FAQ Accordion",
      selector: "<section>",
      bbox: "1440 × 569px (y: 6533px)",
      img: "/catalog/aave/sections/06-section.webp",
      noteZh: "低噪音水平分割线问答区，延续 986px 居中单栏阅读节奏。",
      noteEn: "Low-noise hairline accordion aligned to the 986px centered editorial reading measure."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主舞台画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "81.8%"
    },
    {
      roleZh: "暗黑对比展示区底色",
      roleEn: "Obsidian Showcase Band",
      cssVar: "--brand-dark-band",
      hex: "#0F0F10",
      share: "17.9%"
    },
    {
      roleZh: "主胶囊按钮深炭灰底",
      roleEn: "Pill CTA Charcoal",
      cssVar: "--brand-accent",
      hex: "#252228",
      share: "0.5%"
    },
    {
      roleZh: "核心正文字色深褐黑",
      roleEn: "Primary Warm Ink",
      cssVar: "--brand-ink",
      hex: "#221D1D",
      share: "0.5%"
    },
    {
      roleZh: "品牌薰衣草紫点缀色",
      roleEn: "Aave Lavender Accent",
      cssVar: "--brand-lavender",
      hex: "#998EFF",
      share: "0.5%"
    },
    {
      roleZh: "次级说明中灰文字色",
      roleEn: "Muted Neutral Copy",
      cssVar: "--brand-muted",
      hex: "#636161",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aave Repro",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "550",
      lineHeight: "79.2px (1.10)",
      tracking: "-0.05em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 72px; font-weight: 600; line-height: 1.1; letter-spacing: -0.05em; color: #282228;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Aave Repro",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "450",
      lineHeight: "32.4px (1.35)",
      tracking: "-0.03em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.35; letter-spacing: -0.03em; color: #262228;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Aave Repro",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "27.2px (1.36)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 20px; line-height: 1.36; letter-spacing: -0.01em; color: #282228;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "0em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; line-height: 20px; color: #636161;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "50px 全圆角深色主钮",
      targetEn: "50px Charcoal Pill CTA",
      radius: "50px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 16px",
      cssSnippet: "height: 32px; padding: 0 16px; border-radius: 50px; background: #252228; color: #FFFFFF;"
    },
    {
      targetZh: "浅灰极细分割容器卡",
      targetEn: "Subtle Hairline Card",
      radius: "20px",
      border: "1px solid rgba(39, 39, 39, 0.05)",
      shadow: "none",
      extra: "background: #F5F5F7",
      cssSnippet: "background: #F5F5F7; border: 1px solid rgba(39, 39, 39, 0.05); border-radius: 20px;"
    },
    {
      targetZh: "暗黑市场模块对比卡",
      targetEn: "Dark Market Panel",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "none",
      extra: "background: #1A191D",
      cssSnippet: "background: #1A191D; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Use Aave 主胶囊按钮",
      targetEn: "Use Aave Pill CTA",
      restBg: "#252228",
      restBorder: "#252228",
      restColor: "#FFFFFF",
      hoverBg: "#3C3841",
      hoverBorder: "#3C3841",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".aave-cta { background: #252228; color: #FFFFFF; border-radius: 50px; transition: transform 150ms, background-color 150ms; }\n.aave-cta:hover { background: #3C3841; }"
    },
    {
      targetZh: "暗黑面板次级操作钮",
      targetEn: "Dark Band Ghost CTA",
      restBg: "rgba(255, 255, 255, 0.06)",
      restBorder: "rgba(255, 255, 255, 0.12)",
      restColor: "#FFFFFF",
      hoverBg: "rgba(255, 255, 255, 0.14)",
      hoverBorder: "rgba(255, 255, 255, 0.28)",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".aave-ghost { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #FFFFFF; border-radius: 50px; transition: all 150ms ease; }\n.aave-ghost:hover { background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.28); }"
    }
  ]
};
