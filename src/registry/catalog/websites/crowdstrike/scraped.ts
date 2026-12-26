import type { CatalogScrapedData } from "@/core/design-md";

export const crowdstrikeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.crowdstrike.com/",
      desktopImg: "/catalog/crowdstrike/pages/home-desktop.jpg",
      mobileImg: "/catalog/crowdstrike/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "主视觉轮播与安全指标",
          nameEn: "Falcon Hero & Stats Bar",
          layoutZh: "暗底主屏指标",
          layoutEn: "Hero + Trust Bar",
          noteZh: "醒目顶部红标导航承接 AI 智能体防护主屏，下方紧跟客户与权威评测数据条。",
          noteEn: "Crimson-accented header framing an AI-agent security hero above analyst validation metrics.",
          bounds: {
            desktop: { topPct: 0, heightPct: 13.29 },
            mobile: { topPct: 0, heightPct: 9.63 }
          }
        },
        {
          index: "02",
          nameZh: "最新安全动态四卡区",
          nameEn: "The Latest Threat Row",
          layoutZh: "四列资讯卡片",
          layoutEn: "4-Col Brief Row",
          noteZh: "浅灰 #F8F8F8 画布整齐陈列漏洞响应、产品发布与研究报告四张扁平卡片。",
          noteEn: "Crisp #F8F8F8 plane organizing four flat news cards for advisories, launches, and reports.",
          bounds: {
            desktop: { topPct: 13.29, heightPct: 7.5 },
            mobile: { topPct: 9.63, heightPct: 5.24 }
          }
        },
        {
          index: "03",
          nameZh: "统一平台架构与行业方案",
          nameEn: "Unified Platform Diagram",
          layoutZh: "赤红环图加行",
          layoutEn: "Diagram + Cases",
          noteZh: "纯白区突出 #EC0000 猎鹰平台生态环图，下接暗底行业效率指标与轮播模块。",
          noteEn: "Stark white stage featuring a crimson platform ring diagram above dark industry metrics.",
          bounds: {
            desktop: { topPct: 20.79, heightPct: 21.21 },
            mobile: { topPct: 14.87, heightPct: 32.11 }
          }
        },
        {
          index: "04",
          nameZh: "全球领导者与客户证言",
          nameEn: "Leader Reports & Customers",
          layoutZh: "黑底评测加卡",
          layoutEn: "Proof + Stories",
          noteZh: "纯黑幕布展示 Gartner 等权威报告卡片，随后切回白底呈现三列客户案例。",
          noteEn: "Dark #000000 analyst showcase transitioning cleanly back to light three-column case studies.",
          bounds: {
            desktop: { topPct: 42.0, heightPct: 24.0 },
            mobile: { topPct: 46.98, heightPct: 10.02 }
          }
        },
        {
          index: "05",
          nameZh: "四档猎鹰安全订阅套装",
          nameEn: "Falcon Bundle Pricing",
          layoutZh: "四列定价卡片",
          layoutEn: "4-Col Bundles",
          noteZh: "齐整陈列免费试用、Falcon Go、Pro 与企业版卡片，仅借细红顶线与黑红钮区分。",
          noteEn: "Four balanced pricing tiers structured with crisp #EC0000 top hairlines and bold CTA buttons.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 8.5 },
            mobile: { topPct: 57.0, heightPct: 19.0 }
          }
        },
        {
          index: "06",
          nameZh: "未来洞察与暗红收尾页脚",
          nameEn: "Insights, CTA & Footer",
          layoutZh: "黑红转化页脚",
          layoutEn: "CTA + Mega Footer",
          noteZh: "深炭黑洞察画廊衔接 #EC0000 醒目试用横条，底部完整展开企业多列站点地图。",
          noteEn: "Dark editorial insights leading into a bold crimson trial strip and structured sitemap footer.",
          bounds: {
            desktop: { topPct: 74.5, heightPct: 25.5 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "crowdstrike-sec-01",
      index: "01",
      nameZh: "首屏轮播与安全宣传卡",
      nameEn: "Hero Banner & Feature",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/crowdstrike/sections/01-div.webp",
      noteZh: "猎鹰锐红 #EC0000 与白底黑字形成极强安全告警辨识度。",
      noteEn: "Signature #EC0000 crimson sparks high-urgency contrast against stark white and black planes."
    },
    {
      id: "crowdstrike-sec-02",
      index: "02",
      nameZh: "最新威胁动态资讯行",
      nameEn: "Latest Threat Advisories",
      selector: "<article>",
      bbox: "1440 × 428px (y: 1430px)",
      img: "/catalog/crowdstrike/sections/02-article.webp",
      noteZh: "浅灰 #F8F8F8 承接多列高密度安全简报，排版利落直观。",
      noteEn: "Structured #F8F8F8 grid carrying urgent threat advisories with crisp typographic hierarchy."
    },
    {
      id: "crowdstrike-sec-03",
      index: "03",
      nameZh: "统一平台生态架构区",
      nameEn: "Unified Platform Stage",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1858px)",
      img: "/catalog/crowdstrike/sections/03-article.webp",
      noteZh: "清爽留白居中展示 AI 原生安全平台架构与智能体防御能力。",
      noteEn: "Balanced white editorial canvas framing the unified AI-native security platform."
    },
    {
      id: "crowdstrike-sec-04",
      index: "04",
      nameZh: "客户故事与套装定价区",
      nameEn: "Customer Stories & Bundles",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6331px)",
      img: "/catalog/crowdstrike/sections/04-article.webp",
      noteZh: "实拍客户案例无缝过渡至四档订阅套装表，高效支撑企业转化。",
      noteEn: "Customer proof tiles flow cleanly into the four-column Falcon bundle comparison."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅灰模块画布底色",
      roleEn: "Soft Gray Surface",
      cssVar: "--cs-surface",
      hex: "#F8F8F8",
      share: "60.8%"
    },
    {
      roleZh: "纯净白核心排版底",
      roleEn: "Pure White Canvas",
      cssVar: "--cs-canvas",
      hex: "#FFFFFF",
      share: "20.1%"
    },
    {
      roleZh: "纯墨黑强调与暗区",
      roleEn: "Pure Black Band",
      cssVar: "--cs-black",
      hex: "#000000",
      share: "16.4%"
    },
    {
      roleZh: "标志猎鹰赤红主色",
      roleEn: "Falcon Crimson Accent",
      cssVar: "--cs-red",
      hex: "#EC0000",
      share: "2.7%"
    },
    {
      roleZh: "浅灰细框分隔线条",
      roleEn: "Neutral Border Line",
      cssVar: "--cs-border",
      hex: "#CCCCCC",
      share: "0.0%"
    },
    {
      roleZh: "中性说明文字深灰",
      roleEn: "Muted Copy Slate",
      cssVar: "--cs-muted",
      hex: "#525252",
      share: "0.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "crowdstrikeSharpSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "86.4px (1.20)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.2; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "crowdstrikeSharpSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 32px; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "crowdstrikeSharpSans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #000000;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "猎鹰赤红主行动按钮",
      targetEn: "Crimson Primary CTA",
      radius: "6px",
      border: "1px solid #EC0000",
      shadow: "none",
      extra: "height: 45px · #FFFFFF ink",
      cssSnippet:
        "height: 45px; padding: 0 22px; border-radius: 6px; background: #EC0000; color: #FFFFFF; border: 1px solid #EC0000; font-weight: 700;"
    },
    {
      targetZh: "红顶线套装定价卡片",
      targetEn: "Crimson-Top Bundle Card",
      radius: "6px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "3px solid #EC0000 top accent",
      cssSnippet:
        "padding: 24px; border-radius: 6px; background: #FFFFFF; border: 1px solid #E5E5E5; border-top: 3px solid #EC0000;"
    },
    {
      targetZh: "浅灰安全动态简报卡",
      targetEn: "Threat Brief Card",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #F8F8F8",
      cssSnippet:
        "padding: 20px; border-radius: 6px; background: #F8F8F8; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "猎鹰赤红主行动按钮",
      targetEn: "Primary Crimson CTA",
      restBg: "#EC0000",
      restBorder: "#EC0000",
      restColor: "#FFFFFF",
      hoverBg: "#C40000",
      hoverBorder: "#C40000",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".cs-btn { background: #EC0000; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.cs-btn:hover { background: #C40000; }"
    },
    {
      targetZh: "纯黑次级动作按钮",
      targetEn: "Dark Outline Button",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#EC0000",
      hoverBorder: "#EC0000",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".cs-btn-dark { background: #000000; color: #FFFFFF; border-radius: 6px; }\n.cs-btn-dark:hover { background: #EC0000; }"
    }
  ]
};
