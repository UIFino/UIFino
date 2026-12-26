import type { CatalogScrapedData } from "@/core/design-md";

export const thoropassScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1156px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://thoropass.com/",
      desktopImg: "/catalog/thoropass/pages/home-desktop.jpg",
      mobileImg: "/catalog/thoropass/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简全局顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "紧凑白底顶栏，左侧蓝紫渐变盾形徽标，右侧深墨登录与预约按钮。",
          noteEn: "Compact white navbar pairing the shield emblem with crisp dark login and demo buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.58 },
            mobile: { topPct: 0, heightPct: 0.42 }
          }
        },
        {
          index: "02",
          nameZh: "冰雾蓝审计平台首屏",
          nameEn: "Ice-Blue Auditor Hero",
          layoutZh: "居中大标题",
          layoutEn: "Centered Hero",
          noteZh: "80px 半粗体标题居中于浅雾蓝渐变底之上，下方呈现审计师人像与客户端交互浮层。",
          noteEn: "80px semibold headline centered on ice-blue gradient above auditor photography and trust logos.",
          bounds: {
            desktop: { topPct: 0.58, heightPct: 16.94 },
            mobile: { topPct: 0.42, heightPct: 8.31 }
          }
        },
        {
          index: "03",
          nameZh: "统一合规评估矩阵",
          nameEn: "One Platform Assessment Band",
          layoutZh: "多列功能卡",
          layoutEn: "Framework Grid",
          noteZh: "浅紫蓝底板整齐呈现 SOC 2、ISO 27001、PCI DSS 与 HIPAA 跨框架合规能力。",
          noteEn: "Soft lavender-blue showcase detailing SOC 2, ISO 27001, PCI DSS, and HIPAA workflows.",
          bounds: {
            desktop: { topPct: 17.52, heightPct: 10.03 },
            mobile: { topPct: 8.73, heightPct: 14.25 }
          }
        },
        {
          index: "04",
          nameZh: "审计专家团队肖像墙",
          nameEn: "Audit Expert Portraits",
          layoutZh: "三列人像卡",
          layoutEn: "3-Col Experts",
          noteZh: "黄、蓝、珊瑚高对比底色肖像卡直观塑造专业 CPA 审计团队形象。",
          noteEn: "Color-blocked portrait cards spotlighting accredited in-house audit specialists.",
          bounds: {
            desktop: { topPct: 27.55, heightPct: 10.93 },
            mobile: { topPct: 22.98, heightPct: 29.1 }
          }
        },
        {
          index: "05",
          nameZh: "多色堆叠客户证言卡片",
          nameEn: "Vibrant Stacked Testimonials",
          layoutZh: "叠层撞色卡",
          layoutEn: "Stacked Quotes",
          noteZh: "琥珀黄、珊瑚橙、亮红与靛紫全宽证言卡依次叠加，极大增强页面活力。",
          noteEn: "Full-width stacked quotes in amber, coral, crimson, and violet lifting B2B trust.",
          bounds: {
            desktop: { topPct: 38.48, heightPct: 25.78 },
            mobile: { topPct: 52.08, heightPct: 18.33 }
          }
        },
        {
          index: "06",
          nameZh: "专家洞察与高频问答",
          nameEn: "Insights, CTA & FAQ Band",
          layoutZh: "图文加问答",
          layoutEn: "Blog + FAQ",
          noteZh: "三列研究文章、冰雾蓝行动横幅与 1px 细线折叠 FAQ 过渡至深色页脚。",
          noteEn: "Three-column blog insights, demo CTA card, and clean accordion FAQ.",
          bounds: {
            desktop: { topPct: 64.26, heightPct: 24.74 },
            mobile: { topPct: 70.41, heightPct: 18.59 }
          }
        },
        {
          index: "07",
          nameZh: "深墨青页脚与认证徽章墙",
          nameEn: "Dark Footer & Certifications",
          layoutZh: "多列加徽章",
          layoutEn: "Certs Footer",
          noteZh: "#000D14 深墨底色承载完整站点目录及 SOC 2、GDPR、HITRUST 圆形认证墙。",
          noteEn: "#000D14 footer uniting sitemap columns with a circular certification badge matrix.",
          bounds: {
            desktop: { topPct: 89, heightPct: 11 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tp-sec-01",
      index: "01",
      nameZh: "冰雾蓝审计平台首屏",
      nameEn: "Ice-Blue Compliance Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/thoropass/sections/01-div.webp",
      noteZh: "80px 居中大标题搭配明亮人像与柔和冰雾蓝光晕。",
      noteEn: "Centered 80px display title framed by bright portrait photography and soft blue aura."
    },
    {
      id: "tp-sec-02",
      index: "02",
      nameZh: "客户信任徽标条",
      nameEn: "Customer Logo Proof Strip",
      selector: "<section>",
      bbox: "1440 × 282px (y: 1045px)",
      img: "/catalog/thoropass/sections/02-section.webp",
      noteZh: "单色轻量排布安全审计标杆企业客户徽标。",
      noteEn: "Restrained monochrome customer logo bar anchored on crisp white."
    },
    {
      id: "tp-sec-03",
      index: "03",
      nameZh: "多彩产品核心界面展示",
      nameEn: "Product Core Visual Frame",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1327px)",
      img: "/catalog/thoropass/sections/03-div.webp",
      noteZh: "极简居中展示多框架合规控制核心卡片。",
      noteEn: "Centered colorful visual spotlighting unified automated compliance monitoring."
    },
    {
      id: "tp-sec-04",
      index: "04",
      nameZh: "多框架合规矩阵展区",
      nameEn: "Multi-Framework Grid Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2227px)",
      img: "/catalog/thoropass/sections/04-section.webp",
      noteZh: "浅紫蓝背景突出 30+ 国际安全审计认证支持能力。",
      noteEn: "Soft lavender band showcasing 30+ global security audit frameworks."
    },
    {
      id: "tp-sec-05",
      index: "05",
      nameZh: "撞色背景专家团队卡",
      nameEn: "Color-Blocked Expert Roster",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3502px)",
      img: "/catalog/thoropass/sections/05-section.webp",
      noteZh: "黄、蓝、珊瑚高饱和肖像卡片传递真实专家温度。",
      noteEn: "Vibrant amber, cobalt, and coral portrait cards introducing accredited auditors."
    },
    {
      id: "tp-sec-06",
      index: "06",
      nameZh: "琥珀黄客户证言卡片",
      nameEn: "Amber Testimonial Highlight",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4891px)",
      img: "/catalog/thoropass/sections/06-section.webp",
      noteZh: "大号引语配实拍高管人像，以暖黄撞色强化品牌记忆点。",
      noteEn: "Large quote typography beside executive portrait set in bold amber and slate."
    }
  ],
  measuredColors: [
    {
      roleZh: "冰雾蓝品牌辅底",
      roleEn: "Periwinkle Ice Wash",
      cssVar: "--tp-ice",
      hex: "#DCE3F7",
      share: "34.7%"
    },
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--tp-canvas",
      hex: "#FFFFFF",
      share: "32.3%"
    },
    {
      roleZh: "柔灰次级背景面",
      roleEn: "Soft Cloud Surface",
      cssVar: "--tp-surface",
      hex: "#F8F8F8",
      share: "31.6%"
    },
    {
      roleZh: "深墨青页脚底色",
      roleEn: "Deep Ink Teal Footer",
      cssVar: "--tp-ink",
      hex: "#000D14",
      share: "1%"
    },
    {
      roleZh: "钴蓝品牌强调色",
      roleEn: "Royal Blue Accent",
      cssVar: "--tp-blue",
      hex: "#155BCD",
      share: "0.7%"
    },
    {
      roleZh: "珊瑚橙证言撞色",
      roleEn: "Coral Quote Block",
      cssVar: "--tp-coral",
      hex: "#F45D48",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "600",
      lineHeight: "88px (1.10)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 80px; font-weight: 600; line-height: 1.1; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "600",
      lineHeight: "67.5px (1.13)",
      tracking: "-2px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.13; letter-spacing: -2px; color: #001B29;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24.8px (1.55)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.55; color: #000D14;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深墨青主行动按钮",
      targetEn: "Ink-Teal Primary CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "background: #000D14 · color: #FFFFFF",
      cssSnippet:
        "padding: 12px 24px; border-radius: 9999px; background: #000D14; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "撞色大圆角客户证言卡",
      targetEn: "Vibrant Stacked Quote Card",
      radius: "24px",
      border: "0px none",
      shadow: "none",
      extra: "background: #F45D48 · color: #FFFFFF",
      cssSnippet:
        "border-radius: 24px; padding: 48px; background: #F45D48; color: #FFFFFF;"
    },
    {
      targetZh: "冰雾蓝描边合规框",
      targetEn: "Ice-Blue Hairline Card",
      radius: "16px",
      border: "1px solid #E8ECFA",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E8ECFA; border-radius: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨青胶囊主按钮",
      targetEn: "Ink-Teal Pill Button",
      restBg: "#000D14",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#155BCD",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".tp-cta { background: #000D14; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.tp-cta:hover { background: #155BCD; }"
    },
    {
      targetZh: "钴蓝描边次级按钮",
      targetEn: "Royal Blue Ghost CTA",
      restBg: "transparent",
      restBorder: "#155BCD",
      restColor: "#155BCD",
      hoverBg: "#DCE3F7",
      hoverBorder: "#155BCD",
      hoverColor: "#000D14",
      transition: "180ms ease",
      cssSnippet:
        ".tp-ghost { border: 1px solid #155BCD; color: #155BCD; border-radius: 9999px; }\n.tp-ghost:hover { background: #DCE3F7; color: #000D14; }"
    }
  ]
};
