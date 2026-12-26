import type { CatalogScrapedData } from "@/core/design-md";

export const kolideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.kolide.com/",
      desktopImg: "/catalog/kolide/pages/home-desktop.webp",
      mobileImg: "/catalog/kolide/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与深蓝导航栏",
          nameEn: "Banner & Dark Navy Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部 1Password 合并蓝底通告条衔接 #0D1122 导航栏，左侧紫色菱标，右侧配置登录与白底 CTA。",
          noteEn: "1Password announcement strip above the #0D1122 top bar featuring the violet Kolide emblem and crisp CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.1 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "插画撞色首屏与客户标志带",
          nameEn: "Editorial Hero & Logo Strip",
          layoutZh: "左文右插画",
          layoutEn: "Split Hero Art",
          noteZh: "深邃 #0D1122 左栏承载 48px 粗体主张，右侧大胆撞入珊瑚红斜切插画与设备信任徽章条。",
          noteEn: "Deep #0D1122 copy column paired with bold coral-red editorial device artwork above a dark logo strip.",
          bounds: {
            desktop: { topPct: 3.1, heightPct: 23.35 },
            mobile: { topPct: 2.1, heightPct: 21.69 }
          }
        },
        {
          index: "03",
          nameZh: "以人为本设备信任特性流",
          nameEn: "User-First Security Features",
          layoutZh: "浅灰交替叠",
          layoutEn: "Light Split Rows",
          noteZh: "回归 #F6F7F9 与 #F4F7FB 柔和浅灰蓝，展示 Slack 交互通知、设备检查清单与员工自助修复界面。",
          noteEn: "Soft #F6F7F9 and #F4F7FB bands detailing human-friendly Slack nudges, device checks, and remediation.",
          bounds: {
            desktop: { topPct: 26.45, heightPct: 41.55 },
            mobile: { topPct: 23.79, heightPct: 41.53 }
          }
        },
        {
          index: "04",
          nameZh: "延伸阅读与深紫蓝多栏页脚",
          nameEn: "Resources & Dark Footer",
          layoutZh: "卡片加暗脚",
          layoutEn: "Cards + Footer",
          noteZh: "白底 More From Kolide 资讯卡后，衔接 Get Started 行动条与深夜蓝 #0D1122 四栏目录页脚。",
          noteEn: "More From Kolide editorial cards leading into the closing CTA and #0D1122 four-column footer.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 32.0 },
            mobile: { topPct: 65.32, heightPct: 34.68 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.kolide.com/pricing",
      desktopImg: "/catalog/kolide/pages/pricing-desktop.webp",
      mobileImg: "/catalog/kolide/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与深蓝导航栏",
          nameEn: "Banner & Dark Navy Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "延续首页顶部蓝底公告条与深蓝导航结构。",
          noteEn: "Consistent announcement strip and dark navy top navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 7.5 },
            mobile: { topPct: 0, heightPct: 4.5 }
          }
        },
        {
          index: "02",
          nameZh: "1Password 整合定价说明卡",
          nameEn: "1Password Integration Pricing",
          layoutZh: "居中插画卡",
          layoutEn: "Centered Card",
          noteZh: "纯白画布居中展示标志性紫黑吉祥物插画、合并说明与 1Password 定价页直达蓝色按钮。",
          noteEn: "Clean white centered announcement card featuring mascot artwork and a blue button linking to 1Password pricing.",
          bounds: {
            desktop: { topPct: 7.5, heightPct: 61.87 },
            mobile: { topPct: 4.5, heightPct: 57.67 }
          }
        },
        {
          index: "03",
          nameZh: "深夜蓝四栏建筑页脚",
          nameEn: "Deep Navy 4-Col Footer",
          layoutZh: "暗底四列格",
          layoutEn: "Dark 4-Col Footer",
          noteZh: "统一收尾于 #0D1122 深夜蓝底板及四列精简站点导航。",
          noteEn: "Grounded #0D1122 four-column footer closing the pricing route.",
          bounds: {
            desktop: { topPct: 69.37, heightPct: 30.63 },
            mobile: { topPct: 62.17, heightPct: 37.83 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.kolide.com/docs",
      desktopImg: "/catalog/kolide/pages/docs-desktop.webp",
      mobileImg: "/catalog/kolide/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "亮蓝单行文档导航栏",
          nameEn: "Docs Top Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高约 78px（移动 66px）的亮蓝导航栏，衔接主站与 Device Trust 文档频道。",
          noteEn: "Crisp ~78px desktop / 66px mobile blue header linking the main site and docs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "亮蓝设备信任文档首屏",
          nameEn: "Bright Blue Docs Hero",
          layoutZh: "左对齐标题",
          layoutEn: "Blue Hero Band",
          noteZh: "清爽亮蓝（#0364D3）横幅清晰标示 Device Trust 文档频道标题与检索入口。",
          noteEn: "Bold #0364D3 blue banner introducing the Device Trust documentation hub.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 8.48 },
            mobile: { topPct: 0.72, heightPct: 4.57 }
          }
        },
        {
          index: "03",
          nameZh: "白底左侧栏与说明正文",
          nameEn: "Docs Sidebar & Body Article",
          layoutZh: "左导右正文",
          layoutEn: "Sidebar + Article",
          noteZh: "高可读纯白文档区，左侧层级目录，右侧图文并茂拆解端点安全检测原理。",
          noteEn: "High-readability white documentation layout pairing a structured left rail with clear technical prose.",
          bounds: {
            desktop: { topPct: 10.08, heightPct: 78.6 },
            mobile: { topPct: 5.29, heightPct: 74.35 }
          }
        },
        {
          index: "04",
          nameZh: "深灰蓝文档页脚",
          nameEn: "Slate Docs Footer",
          layoutZh: "暗底四列格",
          layoutEn: "Dark Footer",
          noteZh: "收束于 #3A425A 深灰蓝页脚与合规认证徽章。",
          noteEn: "Clean dark slate footer with compliance certifications and community links.",
          bounds: {
            desktop: { topPct: 88.68, heightPct: 11.32 },
            mobile: { topPct: 79.64, heightPct: 20.36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "kolide-sec-01",
      index: "01",
      nameZh: "1Password 联动通告栏",
      nameEn: "1Password Announcement Strip",
      selector: "<div>",
      bbox: "1440 × 194px (y: 0px)",
      img: "/catalog/kolide/sections/01-div.webp",
      noteZh: "鲜明 #0364D3 蓝底公告条整合品牌合并动态与白底圆角阅读入口。",
      noteEn: "Vibrant #0364D3 top strip spotlighting the 1Password Extended Access Management update."
    },
    {
      id: "kolide-sec-02",
      index: "02",
      nameZh: "深夜蓝与珊瑚红插画首屏",
      nameEn: "Navy & Coral Editorial Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 194px)",
      img: "/catalog/kolide/sections/02-div.webp",
      noteZh: "#0D1122 深蓝底面撞入极具张力的红白斜切手绘设备插画，建立亲切安全品牌感。",
      noteEn: "Deep #0D1122 canvas paired with striking coral-red diagonal device artwork."
    },
    {
      id: "kolide-sec-03",
      index: "03",
      nameZh: "员工友好型安全交互板块",
      nameEn: "User-First Security Section",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1154px)",
      img: "/catalog/kolide/sections/03-div.webp",
      noteZh: "浅灰蓝 #F6F7F9 背景搭配真实 Slack 提醒弹窗截图，直观演示自助修复体验。",
      noteEn: "Airy #F6F7F9 band featuring authentic Slack notification previews for user remediation."
    },
    {
      id: "kolide-sec-04",
      index: "04",
      nameZh: "品牌内容卡片与开通引导",
      nameEn: "More From Kolide & CTA",
      selector: "<header>",
      bbox: "1440 × 840px (y: 2967px)",
      img: "/catalog/kolide/sections/04-header.webp",
      noteZh: "色彩丰富的科普漫画封面整齐并排，下方以精简白底引导条衔接深蓝页脚。",
      noteEn: "Vibrant illustrated resource cards leading into a clean white Get Started conversion strip."
    },
    {
      id: "kolide-sec-05",
      index: "05",
      nameZh: "深夜蓝四栏站点地图页脚",
      nameEn: "Deep Navy 4-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 480px (y: 3883px)",
      img: "/catalog/kolide/sections/05-footer.webp",
      noteZh: "#0D1122 纯净暗底搭配紫色标徽、四列导航与 GDPR / SOC 2 认证标志。",
      noteEn: "Clean #0D1122 footer uniting the violet mark, four sitemap columns, and compliance badges."
    }
  ],
  measuredColors: [
    {
      roleZh: "深夜蓝首屏与页脚底",
      roleEn: "Deep Navy Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#0D1122",
      share: "57.1%"
    },
    {
      roleZh: "柔和浅灰主内容面",
      roleEn: "Cool Light Surface",
      cssVar: "--brand-surface",
      hex: "#F6F7F9",
      share: "19.5%"
    },
    {
      roleZh: "冰蓝浅灰辅助卡底",
      roleEn: "Soft Ice-Blue Tint",
      cssVar: "--brand-ice",
      hex: "#F4F7FB",
      share: "9.3%"
    },
    {
      roleZh: "纯白卡片与文档底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "6.0%"
    },
    {
      roleZh: "深石板蓝文档页脚底",
      roleEn: "Slate Gray Dark Surface",
      cssVar: "--brand-slate",
      hex: "#3A425A",
      share: "4.3%"
    },
    {
      roleZh: "品牌亮钴蓝通告与链接",
      roleEn: "Brand Cobalt Blue",
      cssVar: "--brand-blue",
      hex: "#0364D3",
      share: "3.2%"
    },
    {
      roleZh: "品牌电紫标志主强调",
      roleEn: "Kolide Violet Accent",
      cssVar: "--brand-accent",
      hex: "#7450F6",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "55px (1.15)",
      tracking: "-0.35px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.15; letter-spacing: -0.01em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "52px (1.08)",
      tracking: "-0.8px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; letter-spacing: -0.017em; color: #181B29;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px (1.75)",
      tracking: "-0.35px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.75; color: #181B29;"
    },
    {
      level: "Device Checks & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54; color: #0A2440;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌主行动按钮（10px 圆角）",
      targetEn: "Primary 10px Rounded CTA",
      radius: "10px",
      border: "none",
      shadow: "0 4px 14px rgba(13, 17, 34, 0.14)",
      extra: "height: 48px · bg: #0364D3 / #5D3ECE",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 10px; background: #0364D3; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "浅灰蓝 Slack 交互演示卡",
      targetEn: "Soft Light Device Card",
      radius: "12px",
      border: "1px solid #DDE5F0",
      shadow: "0 12px 32px rgba(13, 17, 34, 0.06)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DDE5F0; border-radius: 12px; box-shadow: 0 12px 32px rgba(13, 17, 34, 0.06);"
    },
    {
      targetZh: "1Password 蓝底顶部通告带",
      targetEn: "Top Cobalt Announcement Strip",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #0364D3 · white typography",
      cssSnippet: "background: #0364D3; color: #FFFFFF; padding: 12px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮钴蓝主行动按钮",
      targetEn: "Cobalt Primary CTA Button",
      restBg: "#0364D3",
      restBorder: "#0364D3",
      restColor: "#FFFFFF",
      hoverBg: "#0251AE",
      hoverBorder: "#0251AE",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.455, 0.03, 0.515, 0.955)",
      cssSnippet: ".kolide-btn-blue { background: #0364D3; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.kolide-btn-blue:hover { background: #0251AE; }"
    },
    {
      targetZh: "电紫品牌强调操作按钮",
      targetEn: "Violet Brand Action Button",
      restBg: "#5D3ECE",
      restBorder: "#5D3ECE",
      restColor: "#FFFFFF",
      hoverBg: "#4B2FB2",
      hoverBorder: "#4B2FB2",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kolide-btn-violet { background: #5D3ECE; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.kolide-btn-violet:hover { background: #4B2FB2; }"
    },
    {
      targetZh: "深蓝底白字描边按钮",
      targetEn: "Outlined White Hero CTA",
      restBg: "#0D1122",
      restBorder: "#4D5670",
      restColor: "#FFFFFF",
      hoverBg: "#1A213D",
      hoverBorder: "#7450F6",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kolide-btn-ghost { background: transparent; border: 1px solid rgba(255,255,255,0.3); color: #FFFFFF; border-radius: 10px; transition: all 150ms ease; }\n.kolide-btn-ghost:hover { border-color: #7450F6; background: #1A213D; }"
    }
  ]
};
