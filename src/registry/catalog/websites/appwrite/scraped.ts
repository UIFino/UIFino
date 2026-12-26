import type { CatalogScrapedData } from "@/core/design-md";

export const appwriteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://appwrite.io/",
      desktopImg: "/catalog/appwrite/pages/home-desktop.jpg",
      mobileImg: "/catalog/appwrite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑顶部导航栏",
          nameEn: "Dark Charcoal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "56px #19191C 顶栏配细底线，承载 Appwrite 粉标、产品/文档/定价入口与 #FD366E 玫粉注册按钮。",
          noteEn: "56px #19191C topbar pairing the pink-accented Appwrite logo, product links, and a vibrant #FD366E Sign up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "开源云首屏与控制台",
          nameEn: "Hero & Cloud Console",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Console",
          noteZh: "76px Aeonik Pro 标题配 CLI 命令条与深炭云端 Auth/Database/Storage 实时控制台窗口。",
          noteEn: "Sleek 76px Aeonik Pro headline paired with a CLI prompt and dark interactive Appwrite cloud dashboard.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 56.24 },
            mobile: { topPct: 0.59, heightPct: 51.7 }
          }
        },
        {
          index: "03",
          nameZh: "安全合规与全球节点",
          nameEn: "Security & Edge Network",
          layoutZh: "网格加地球",
          layoutEn: "Grid + Globe",
          noteZh: "展示 DDoS 防护、加密、GDPR/SOC2 合规卡片及深色全球边缘节点地球可视化。",
          noteEn: "Highlights DDoS, encryption, GDPR, and SOC 2 compliance tiles above a dark glowing global edge globe.",
          bounds: {
            desktop: { topPct: 56.87, heightPct: 27.98 },
            mobile: { topPct: 52.29, heightPct: 31 }
          }
        },
        {
          index: "04",
          nameZh: "套餐摘要与多列页脚",
          nameEn: "Plans Summary & Footer",
          layoutZh: "卡片加页脚",
          layoutEn: "Plans + Footer",
          noteZh: "底端呈现精简套餐卡片并收束至全站 Quick starts 与开发资源多列页脚。",
          noteEn: "Compact plan preview cards flowing cleanly into a comprehensive multi-column Quick starts footer.",
          bounds: {
            desktop: { topPct: 84.85, heightPct: 15.15 },
            mobile: { topPct: 83.29, heightPct: 16.71 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://appwrite.io/pricing",
      desktopImg: "/catalog/appwrite/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/appwrite/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑顶部导航栏",
          nameEn: "Dark Charcoal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 56px 统一深炭导航栏。",
          noteEn: "Consistent 56px dark navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.37 }
          }
        },
        {
          index: "02",
          nameZh: "方案层级与权益明细表",
          nameEn: "Plans & Quota Matrix",
          layoutZh: "表格式布局",
          layoutEn: "Tiers + Table",
          noteZh: "详列 Free、Pro、Enterprise 全部资源配额与单价对照表。",
          noteEn: "Exhaustive dark-mode quota matrix covering Free, Pro, and Enterprise cloud subscriptions.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 92.34 },
            mobile: { topPct: 0.37, heightPct: 94.86 }
          }
        },
        {
          index: "03",
          nameZh: "多列开发资源页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "复用全站多列快速入门与链接页脚。",
          noteEn: "Shared multi-column footer directory.",
          bounds: {
            desktop: { topPct: 92.76, heightPct: 7.24 },
            mobile: { topPct: 95.23, heightPct: 4.77 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://appwrite.io/changelog",
      desktopImg: "/catalog/appwrite/pages/changelog-desktop.webp",
      mobileImg: "/catalog/appwrite/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑顶部导航栏",
          nameEn: "Dark Charcoal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 56px 统一深炭导航栏。",
          noteEn: "Shared 56px dark header bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 1.44 }
          }
        },
        {
          index: "02",
          nameZh: "版本更新图文时间轴",
          nameEn: "Release Timeline Feed",
          layoutZh: "双栏时间轴",
          layoutEn: "Timeline Feed",
          noteZh: "呈现 Appwrite 2.8.2 等自托管与云端发布日志与大图封面。",
          noteEn: "Chronological release stream highlighting Appwrite 2.8.2 and agent integrations.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 76.66 },
            mobile: { topPct: 1.44, heightPct: 88.09 }
          }
        },
        {
          index: "03",
          nameZh: "多列开发资源页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "收束文档与社群入口。",
          noteEn: "Standard multi-column footer.",
          bounds: {
            desktop: { topPct: 77.95, heightPct: 22.05 },
            mobile: { topPct: 89.53, heightPct: 10.47 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://appwrite.io/docs",
      desktopImg: "/catalog/appwrite/pages/docs-desktop.webp",
      mobileImg: "/catalog/appwrite/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑顶部导航栏",
          nameEn: "Dark Charcoal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 56px 文档统一导航栏。",
          noteEn: "Shared 56px dark docs header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "三栏文档主体与 MCP",
          nameEn: "Three-Column Docs & MCP",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "展开 SDK 快速入门、Agent Skills 与 MCP 服务配置指南。",
          noteEn: "Structured dark docs body presenting MCP setup, agent skills, and SDK quickstarts.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 97.62 },
            mobile: { topPct: 0.71, heightPct: 98.59 }
          }
        },
        {
          index: "03",
          nameZh: "极简文档底栏",
          nameEn: "Mini Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "极简版权与反馈收尾。",
          noteEn: "Compact docs closing bar.",
          bounds: {
            desktop: { topPct: 98.82, heightPct: 1.18 },
            mobile: { topPct: 99.3, heightPct: 0.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "appwrite-sec-01",
      index: "01",
      nameZh: "深炭黑顶部导航栏",
      nameEn: "Charcoal Top Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/appwrite/sections/01-header.webp",
      noteZh: "精炼 56px #19191C 顶栏搭配玫粉 #FD366E 主按钮形成视觉聚焦。",
      noteEn: "Sleek 56px #19191C header anchored by a vivid #FD366E Sign up button."
    },
    {
      id: "appwrite-sec-02",
      index: "02",
      nameZh: "软件工厂首屏主视觉",
      nameEn: "Software Factory Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/appwrite/sections/02-div.webp",
      noteZh: "76px Aeonik Pro 轻盈紧字距标题搭配深色云端控制台演示。",
      noteEn: "Airy 76px Aeonik Pro headline over dark Auth/Database cloud console UI."
    },
    {
      id: "appwrite-sec-03",
      index: "03",
      nameZh: "DDoS 安全防护条",
      nameEn: "DDoS Protection Strip",
      selector: "<article>",
      bbox: "1440 × 150px (y: 5022px)",
      img: "/catalog/appwrite/sections/03-article.webp",
      noteZh: "低对比发丝细线卡片简洁阐述基础安全保障。",
      noteEn: "Hairline-bordered dark strip highlighting built-in DDoS mitigation."
    },
    {
      id: "appwrite-sec-04",
      index: "04",
      nameZh: "全球网络与合规矩阵",
      nameEn: "Global Network & Compliance",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5172px)",
      img: "/catalog/appwrite/sections/04-article.webp",
      noteZh: "醒目地球线框图形搭配 GDPR / SOC2 认证说明。",
      noteEn: "Atmospheric global edge globe visualization paired with GDPR and SOC 2 compliance cards."
    },
    {
      id: "appwrite-sec-05",
      index: "05",
      nameZh: "免费版套餐预告卡片",
      nameEn: "Free Tier Preview Card",
      selector: "<article>",
      bbox: "1440 × 381px (y: 7493px)",
      img: "/catalog/appwrite/sections/05-article.webp",
      noteZh: "简洁对比免费起步额度并引导立即注册。",
      noteEn: "Clean tier preview card detailing starter quotas and signup path."
    },
    {
      id: "appwrite-sec-06",
      index: "06",
      nameZh: "多列开发资源页脚",
      nameEn: "Quick Starts Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7874px)",
      img: "/catalog/appwrite/sections/06-footer.webp",
      noteZh: "有序收纳 Web/Mobile/AI 框架快速上手索引与合规入口。",
      noteEn: "Comprehensive multi-column footer indexing framework quickstarts and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "深炭灰全局主画布",
      roleEn: "Deep Charcoal Canvas",
      cssVar: "--bg-canvas",
      hex: "#19191C",
      share: "87.2%"
    },
    {
      roleZh: "抬升暗灰卡片表面",
      roleEn: "Elevated Card Surface",
      cssVar: "--bg-surface",
      hex: "#1D1D21",
      share: "6.3%"
    },
    {
      roleZh: "深邃黑曜内嵌代码面",
      roleEn: "Obsidian Code Panel",
      cssVar: "--bg-code",
      hex: "#0F0F11",
      share: "5.9%"
    },
    {
      roleZh: "品牌玫粉主行动色",
      roleEn: "Appwrite Pink Accent",
      cssVar: "--color-accent",
      hex: "#FD366E",
      share: "0.5%"
    },
    {
      roleZh: "亮白主要标题字色",
      roleEn: "Primary Crisp White",
      cssVar: "--text-primary",
      hex: "#FAFAFA",
      share: "8%"
    },
    {
      roleZh: "冷银正文与说明灰",
      roleEn: "Cool Silver Prose",
      cssVar: "--text-muted",
      hex: "#9F9FA9",
      share: "5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "76px",
      weight: "400",
      lineHeight: "79px",
      tracking: "-1.67px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 76px; font-weight: 400; letter-spacing: -1.67px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px",
      tracking: "-0.45px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 18px; font-weight: 400; letter-spacing: -0.45px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.75;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Source Code Pro",
      freeAlternative: "Source Code Pro",
      size: "12px",
      weight: "400",
      lineHeight: "18px",
      tracking: "normal",
      cssSnippet: "font-family: \"Source Code Pro\", monospace; font-size: 12px; font-weight: 400; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑顶部导航栏",
      targetEn: "Slim Dark Header",
      radius: "0px",
      border: "1px solid #222224",
      shadow: "none",
      cssSnippet: "height: 56px; background: #19191C; border-bottom: 1px solid #222224;"
    },
    {
      targetZh: "玫粉圆角主行动按钮",
      targetEn: "Pink Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 36px; padding: 0 12px; border-radius: 8px; background: #FD366E; color: #FFFFFF;"
    },
    {
      targetZh: "控制台暗色细边卡片",
      targetEn: "Cloud Feature Card",
      radius: "12px",
      border: "1px solid #2D2D31",
      shadow: "none",
      cssSnippet: "border-radius: 12px; background: #1D1D21; border: 1px solid #2D2D31;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "玫粉主行动按钮",
      targetEn: "Primary Pink Button",
      restBg: "#FD366E",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#E32A5F",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cta { background: #FD366E; color: #FFFFFF; } .cta:hover { background: #E32A5F; }"
    },
    {
      targetZh: "暗底描边文档按钮",
      targetEn: "Dark Outline Button",
      restBg: "#1D1D21",
      restBorder: "1px solid #3D3D44",
      restColor: "#FAFAFA",
      hoverBg: "#2D2D32",
      hoverBorder: "1px solid #52525B",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #2D2D32; border-color: #52525B; }"
    }
  ]
};
