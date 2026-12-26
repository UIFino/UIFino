import type { CatalogScrapedData } from "@/core/design-md";

export const osoHqScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.osohq.com/",
      desktopImg: "/catalog/oso-hq/pages/home-desktop.webp",
      mobileImg: "/catalog/oso-hq/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛紫单行主导航",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "透明导航栏融入深靛紫首屏（桌面 76px / 移动 64px），左侧小熊品牌标，右侧亮黄与浅紫胶囊按钮。",
          noteEn: "Borderless ~76px desktop / 64px mobile bar blended into the royal-indigo hero with bear logo and pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.24 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "皇室靛紫 AI 安全首屏",
          nameEn: "Indigo Agent Security Hero",
          layoutZh: "居中暗首屏",
          layoutEn: "Indigo Hero Stage",
          noteZh: "56px Poppins 标题置于 #392396 深皇室靛紫底板，下方接白底权限管控台与客户标志墙。",
          noteEn: "56px Poppins headline over #392396 royal indigo introducing AI agent observability and access controls.",
          bounds: {
            desktop: { topPct: 1.24, heightPct: 13.76 },
            mobile: { topPct: 0.91, heightPct: 11.09 }
          }
        },
        {
          index: "03",
          nameZh: "白底集成与权限治理流程",
          nameEn: "White Integrations & Controls",
          layoutZh: "左文右界卡",
          layoutEn: "2-Col Split UI",
          noteZh: "纯净白与浅薰衣草 #EDF1FE 卡片交替拆解 Discover / Monitor / Detect / Control 五步权限治理。",
          noteEn: "Crisp white and #EDF1FE lavender blocks breaking down Discover, Monitor, Detect, and Control workflows.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 45.0 },
            mobile: { topPct: 12.0, heightPct: 43.0 }
          }
        },
        {
          index: "04",
          nameZh: "深紫客户证言与转化横幅",
          nameEn: "Indigo Testimonials & CTA",
          layoutZh: "暗紫评语墙",
          layoutEn: "Quotes + CTA Row",
          noteZh: "三列深靛紫圆角证言卡搭配明亮 #FFD803 警示黄重点转化条，视觉节奏鲜明。",
          noteEn: "Deep indigo customer quote cards anchored above a bright #FFD803 conversion banner.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 30.32 },
            mobile: { topPct: 55.0, heightPct: 24.21 }
          }
        },
        {
          index: "05",
          nameZh: "深靛夜蓝四栏页脚",
          nameEn: "Deep Indigo 4-Col Footer",
          layoutZh: "暗底四列格",
          layoutEn: "Dark 4-Col Footer",
          noteZh: "收尾于极深靛蓝底板，左侧反白小熊标，右侧四列整齐排列产品、文档、安全合规与社区链接。",
          noteEn: "Grounded deep-indigo footer pairing the white bear mark with four structured navigation columns.",
          bounds: {
            desktop: { topPct: 90.32, heightPct: 9.68 },
            mobile: { topPct: 79.21, heightPct: 20.79 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.osohq.com/pricing",
      desktopImg: "/catalog/oso-hq/pages/pricing-desktop.webp",
      mobileImg: "/catalog/oso-hq/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛紫定价导航栏",
          nameEn: "Indigo Pricing Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持与首页一致的深靛紫无边框顶部导航。",
          noteEn: "Consistent deep-indigo global navbar spanning the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.15 },
            mobile: { topPct: 0, heightPct: 1.08 }
          }
        },
        {
          index: "02",
          nameZh: "三档授权套件暗紫方案卡",
          nameEn: "3-Tier Indigo Plan Cards",
          layoutZh: "三列暗紫卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "深紫背景上并排展示 Developer / Growth / Custom 方案卡，辅以淡紫 #8E75FF 细框界定层次。",
          noteEn: "Three dark-indigo plan cards bordered in crisp #8E75FF hairlines across free, team, and enterprise tiers.",
          bounds: {
            desktop: { topPct: 2.15, heightPct: 47.85 },
            mobile: { topPct: 1.08, heightPct: 43.92 }
          }
        },
        {
          index: "03",
          nameZh: "媒体证言墙与深蓝页脚",
          nameEn: "Proof Logos & Dark Footer",
          layoutZh: "徽标加暗脚",
          layoutEn: "Logos + Footer",
          noteZh: "纯白区汇聚客户标志与证言卡片，底部衔接深靛夜蓝四栏站点地图。",
          noteEn: "White proof band showcasing customer cards above the deep-indigo sitemap footer.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 50.0 },
            mobile: { topPct: 45.0, heightPct: 55.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.osohq.com/docs",
      desktopImg: "/catalog/oso-hq/pages/docs-desktop.webp",
      mobileImg: "/catalog/oso-hq/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与导航顶栏",
          nameEn: "Docs Search Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "清爽白底高可读文档头部，集成快捷搜索与侧栏导航。",
          noteEn: "Clean white documentation bar with integrated search and navigation controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.2 },
            mobile: { topPct: 0, heightPct: 4.0 }
          }
        },
        {
          index: "02",
          nameZh: "Oso Cloud 文档正文区",
          nameEn: "Oso Cloud Documentation Body",
          layoutZh: "左导右正文",
          layoutEn: "Sidebar + Article",
          noteZh: "高密度双栏结构呈现快速开始、策略语言 Polar 与 SDK 接入文档。",
          noteEn: "Crisp two-column layout organizing quickstarts, Polar policy guides, and SDK references.",
          bounds: {
            desktop: { topPct: 6.2, heightPct: 82.46 },
            mobile: { topPct: 4.0, heightPct: 86.59 }
          }
        },
        {
          index: "03",
          nameZh: "精简文档底部版权条",
          nameEn: "Minimal Docs Footer",
          layoutZh: "浅底单行脚",
          layoutEn: "Minimal Footer",
          noteZh: "简洁细线分隔文档反馈投票、GitHub 与版权说明。",
          noteEn: "Subtle hairline-divided footer with helpfulness feedback and links.",
          bounds: {
            desktop: { topPct: 88.66, heightPct: 11.34 },
            mobile: { topPct: 90.59, heightPct: 9.41 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/product",
      url: "https://www.osohq.com/product",
      desktopImg: "/catalog/oso-hq/pages/features-desktop.webp",
      mobileImg: "/catalog/oso-hq/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛紫产品页首屏",
          nameEn: "Indigo Product Hero",
          layoutZh: "暗紫双栏头",
          layoutEn: "Indigo Split Hero",
          noteZh: "突出 Agents are here. Oso makes them safe. 产品主张与策略图示。",
          noteEn: "Bold indigo hero outlining safe production AI agent authorization.",
          bounds: {
            desktop: { topPct: 0, heightPct: 15.07 },
            mobile: { topPct: 0, heightPct: 10.92 }
          }
        },
        {
          index: "02",
          nameZh: "工作原理与常见问答",
          nameEn: "How It Works & FAQs",
          layoutZh: "白底交替叠",
          layoutEn: "Light Split Flow",
          noteZh: "白底展示 Polar 代码示例、系统架构图与手风琴折叠常见问题。",
          noteEn: "White stages detailing Polar code snippets, architecture diagrams, and FAQs.",
          bounds: {
            desktop: { topPct: 15.07, heightPct: 70.64 },
            mobile: { topPct: 10.92, heightPct: 64.4 }
          }
        },
        {
          index: "03",
          nameZh: "深靛夜蓝四栏页脚",
          nameEn: "Deep Indigo 4-Col Footer",
          layoutZh: "暗底四列格",
          layoutEn: "Dark 4-Col Footer",
          noteZh: "沿用首页统一的深靛夜蓝四栏目录收尾。",
          noteEn: "Shared deep-indigo four-column sitemap footer closing the product page.",
          bounds: {
            desktop: { topPct: 85.71, heightPct: 14.29 },
            mobile: { topPct: 75.32, heightPct: 24.68 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "oso-hq-sec-01",
      index: "01",
      nameZh: "皇室靛紫 AI 安全首屏",
      nameEn: "Royal Indigo Agent Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/oso-hq/sections/01-div.webp",
      noteZh: "#392396 皇室靛紫背景托起 56px Poppins 标题与 #D9D4F0 柔和紫光胶囊入口。",
      noteEn: "Rich #392396 indigo canvas framing 56px Poppins display copy and glowing pill CTAs."
    },
    {
      id: "oso-hq-sec-02",
      index: "02",
      nameZh: "多步权限控制交互控制台",
      nameEn: "Agent Access Control Console",
      selector: "<section>",
      bbox: "1440 × 800px (y: 920px)",
      img: "/catalog/oso-hq/sections/03-integrations.webp",
      noteZh: "纯白底板搭配 Discover / Monitor / Detect 左侧导航与清爽右侧智能体清单界面。",
      noteEn: "Clean white band pairing stepped access tabs with a crisp live agent permissions table."
    },
    {
      id: "oso-hq-sec-03",
      index: "03",
      nameZh: "真实攻防与风险注册表",
      nameEn: "AI Exploit Registry Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1900px)",
      img: "/catalog/oso-hq/sections/04-features.webp",
      noteZh: "左文右紫调机器人警告插画卡片，生动阐明智能体最小权限防护价值。",
      noteEn: "Two-column split featuring bold indigo rogue-agent artwork and security registry link."
    },
    {
      id: "oso-hq-sec-04",
      index: "04",
      nameZh: "媒体报道与深紫客户证言",
      nameEn: "Featured Press & Testimonials",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3720px)",
      img: "/catalog/oso-hq/sections/05-testimonials.webp",
      noteZh: "浅薰衣草底单色媒体徽标条下接多列深靛紫圆角工程团队背书卡片。",
      noteEn: "Soft lavender press strip positioned cleanly above deep-indigo customer quote cards."
    },
    {
      id: "oso-hq-sec-05",
      index: "05",
      nameZh: "深靛夜蓝四栏页脚",
      nameEn: "Deep Indigo Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 591px (y: 5517px)",
      img: "/catalog/oso-hq/sections/02-footer.webp",
      noteZh: "稳重深紫夜色底面排列反白小熊品牌标与四列简洁站点导航目录。",
      noteEn: "Deep indigo footer anchoring the white Oso bear mark and four balanced sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白内容主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "82.4%"
    },
    {
      roleZh: "浅薰衣草辅助底面",
      roleEn: "Soft Lavender Surface",
      cssVar: "--brand-surface",
      hex: "#EDF1FE",
      share: "7.8%"
    },
    {
      roleZh: "皇室靛紫首屏主色",
      roleEn: "Royal Indigo Hero Accent",
      cssVar: "--brand-accent",
      hex: "#392396",
      share: "5.2%"
    },
    {
      roleZh: "柔雾淡紫胶囊底色",
      roleEn: "Mist Violet Pill Tint",
      cssVar: "--brand-pill",
      hex: "#D9D4F0",
      share: "1.6%"
    },
    {
      roleZh: "亮紫细线描边高亮",
      roleEn: "Electric Violet Border",
      cssVar: "--brand-violet-border",
      hex: "#8E75FF",
      share: "1.1%"
    },
    {
      roleZh: "深靛黑主字与暗底",
      roleEn: "Midnight Indigo Ink",
      cssVar: "--brand-ink",
      hex: "#1B1049",
      share: "0.8%"
    },
    {
      roleZh: "警示亮黄转化焦点",
      roleEn: "Signal Yellow Highlight",
      cssVar: "--brand-yellow",
      hex: "#FFD803",
      share: "0.6%"
    },
    {
      roleZh: "天青色淡边框线条",
      roleEn: "Periwinkle Hairline",
      cssVar: "--brand-border",
      hex: "#A6BDFE",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "67px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 600; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "H3 Section Label",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "28px",
      weight: "500",
      lineHeight: "33.6px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 28px; font-weight: 500; line-height: 1.2; color: #8E75FF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #222222;"
    },
    {
      level: "Polar Policy Code",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54; color: #1B1049;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "淡紫光晕全圆角胶囊",
      targetEn: "Lavender Glowing Pill CTA",
      radius: "9999px",
      border: "1px solid #8E75FF",
      shadow: "0 0 11px rgba(255, 255, 255, 0.24)",
      extra: "height: 36px · bg: #D9D4F0 · fg: #1B1049",
      cssSnippet: "height: 36px; padding: 0 24px; border-radius: 9999px; background: #D9D4F0; border: 1px solid #8E75FF; color: #1B1049; font-weight: 500;"
    },
    {
      targetZh: "皇室靛紫实心行动按钮",
      targetEn: "Royal Indigo Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #392396 · fg: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 8px; background: #392396; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "天青细边权限说明卡片",
      targetEn: "Periwinkle-Bordered Card",
      radius: "12px",
      border: "1px solid #A6BDFE",
      shadow: "none",
      extra: "background: #FFFFFF / #EDF1FE",
      cssSnippet: "background: #FFFFFF; border: 1px solid #A6BDFE; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇室靛紫主行动按钮",
      targetEn: "Royal Indigo Primary Button",
      restBg: "#392396",
      restBorder: "#392396",
      restColor: "#FFFFFF",
      hoverBg: "#5641A5",
      hoverBorder: "#5641A5",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".oso-btn-indigo { background: #392396; color: #FFFFFF; border-radius: 8px; transition: background-color 200ms ease; }\n.oso-btn-indigo:hover { background: #5641A5; }"
    },
    {
      targetZh: "淡紫光晕胶囊标签按钮",
      targetEn: "Lavender Pill Toggle",
      restBg: "#D9D4F0",
      restBorder: "#8E75FF",
      restColor: "#1B1049",
      hoverBg: "#392396",
      hoverBorder: "#8E75FF",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".oso-pill { background: #D9D4F0; border: 1px solid #8E75FF; color: #1B1049; border-radius: 9999px; transition: all 250ms ease; }\n.oso-pill:hover { background: #392396; color: #FFFFFF; }"
    },
    {
      targetZh: "高亮警示黄焦点行动按钮",
      targetEn: "Signal Yellow Highlight CTA",
      restBg: "#FFD803",
      restBorder: "#FFD803",
      restColor: "#1B1049",
      hoverBg: "#FFE240",
      hoverBorder: "#FFE240",
      hoverColor: "#1B1049",
      transition: "180ms ease",
      cssSnippet: ".oso-btn-yellow { background: #FFD803; color: #1B1049; border-radius: 8px; transition: background-color 180ms ease; }\n.oso-btn-yellow:hover { background: #FFE240; }"
    }
  ]
};
