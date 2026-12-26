import type { CatalogScrapedData } from "@/core/design-md";

export const contraScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://contra.com/",
      desktopImg: "/catalog/contra/pages/home-desktop.webp",
      mobileImg: "/catalog/contra/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 75px，纯白底板搭配经典 Contra 四芒星徽标、精简导航与深石板圆角注册胶囊。",
          noteEn: "75px crisp white bar pairing the Contra four-point star wordmark with concise links and a slate pill signup CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.76 },
            mobile: { topPct: 0, heightPct: 2.84 }
          }
        },
        {
          index: "02",
          nameZh: "巨幅画廊拼贴首屏",
          nameEn: "Editorial Collage Hero",
          layoutZh: "满屏拼贴",
          layoutEn: "Collage Stage",
          noteZh: "112px 紧凑无衬线白字居于创意作品多图拼贴之上，直达独立设计师与品牌合作入口。",
          noteEn: "112px tight-tracked white display headline layered over a curated grid of independent creative portfolios.",
          bounds: {
            desktop: { topPct: 3.76, heightPct: 60.24 },
            mobile: { topPct: 2.84, heightPct: 35.16 }
          }
        },
        {
          index: "03",
          nameZh: "多列创意网络页脚",
          nameEn: "Multi-Column Network Footer",
          layoutZh: "多列目录",
          layoutEn: "Sitemap Grid",
          noteZh: "柔和浅灰细线分隔多组独立创作者与企业招聘索引，保留简洁版权与社交入口。",
          noteEn: "Clean hairline-separated sitemap covering independent creators, hiring teams, and social channels.",
          bounds: {
            desktop: { topPct: 64, heightPct: 36 },
            mobile: { topPct: 38, heightPct: 62 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://contra.com/pricing",
      desktopImg: "/catalog/contra/pages/pricing-desktop.webp",
      mobileImg: "/catalog/contra/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页纯白首屏标题",
          nameEn: "Pricing Hero Statement",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "简洁声明零佣金与升级增收优势，视觉焦点直指下方对比套餐卡片。",
          noteEn: "Clear headline framing commission-free payouts and Pro upgrades directly above tier cards.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.49 },
            mobile: { topPct: 0, heightPct: 5.09 }
          }
        },
        {
          index: "02",
          nameZh: "双档套餐卡片对比",
          nameEn: "Dual Plan Tier Matrix",
          layoutZh: "双列细框",
          layoutEn: "2-Col Cards",
          noteZh: "纯白描边卡片对比免费基础版与 Pro 专业版核心权益与结账按钮。",
          noteEn: "Clean bordered cards comparing Free and Pro creator memberships with pill checkout CTAs.",
          bounds: {
            desktop: { topPct: 8.49, heightPct: 24.36 },
            mobile: { topPct: 5.09, heightPct: 18.84 }
          }
        },
        {
          index: "03",
          nameZh: "会员口碑与功能明细",
          nameEn: "Member Proof & Features",
          layoutZh: "网格卡片",
          layoutEn: "Card Grid",
          noteZh: "集中呈现真实创意从业者评价卡片与零手续费合同、发票工具对比清单。",
          noteEn: "Curated independent member testimonials paired with contracts, invoicing, and analytics perks.",
          bounds: {
            desktop: { topPct: 32.85, heightPct: 32.95 },
            mobile: { topPct: 23.93, heightPct: 45.58 }
          }
        },
        {
          index: "04",
          nameZh: "体验号召与站点页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "居中加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "以深石板胶囊按钮收束页面转化，下方衔接全站统一多列目录页脚。",
          noteEn: "Deep-slate signup callout anchored above the unified Contra directory footer.",
          bounds: {
            desktop: { topPct: 65.8, heightPct: 34.2 },
            mobile: { topPct: 69.51, heightPct: 30.49 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "contra-sec-01",
      index: "01",
      nameZh: "纯白极简顶部导航",
      nameEn: "Clean White Topbar",
      selector: "<header>",
      bbox: "1440 × 75px (y: 0px)",
      img: "/catalog/contra/sections/01-header.webp",
      noteZh: "高度 75px 的纯白吸顶栏，左置 Contra 四芒星标志，右置精简导航与深石板注册胶囊。",
      noteEn: "75px crisp white bar pairing the Contra four-point star wordmark with concise links and a slate signup pill."
    },
    {
      id: "contra-sec-02",
      index: "02",
      nameZh: "满屏作品拼贴首屏",
      nameEn: "Collage Creative Hero",
      selector: "<section>",
      bbox: "1440 × 785px (y: 75px)",
      img: "/catalog/contra/sections/02-hero.webp",
      noteZh: "高反差无衬线大标题悬浮于多图创意作品拼贴之上，直达独立设计师合作入口。",
      noteEn: "Oversized tight-tracked white headline layered over a curated collage of independent creative portfolios."
    },
    {
      id: "contra-sec-03",
      index: "03",
      nameZh: "创意网络多列页脚",
      nameEn: "Network Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 634px (y: 1360px)",
      img: "/catalog/contra/sections/03-footer.webp",
      noteZh: "浅灰细线分隔多组独立创作者与企业招聘目录，收束版权说明与社交入口。",
      noteEn: "Hairline-separated multi-column directory indexing creators, hiring teams, and social channels."
    },
    {
      id: "contra-sec-04",
      index: "04",
      nameZh: "定价首屏与套餐卡",
      nameEn: "Pricing Hero & Plans",
      selector: "<section>",
      bbox: "1440 × 880px (y: 0px)",
      img: "/catalog/contra/sections/04-pricing-hero.webp",
      noteZh: "居中阐明零佣金与 Pro 升级权益，紧接双列纯白细框套餐对比卡片。",
      noteEn: "Centered value proposition on commission-free payouts directly above bordered Free vs. Pro tier cards."
    },
    {
      id: "contra-sec-05",
      index: "05",
      nameZh: "会员社区真实口碑墙",
      nameEn: "Member Proof Grid",
      selector: "<section>",
      bbox: "1440 × 1030px (y: 1290px)",
      img: "/catalog/contra/sections/05-community.webp",
      noteZh: "多列网格汇集真实独立设计师与品牌主理人评价卡片，强化网络信任度。",
      noteEn: "Multi-column grid of verified independent designer and client testimonials reinforcing platform trust."
    },
    {
      id: "contra-sec-06",
      index: "06",
      nameZh: "定价页转化收尾带",
      nameEn: "Pricing Closing CTA",
      selector: "<section>",
      bbox: "1440 × 860px (y: 2590px)",
      img: "/catalog/contra/sections/06-cta.webp",
      noteZh: "以深石板胶囊注册按钮收束定价转化路径，视觉重心简洁克制。",
      noteEn: "Focused closing band anchored by a deep-slate signup pill button to complete the pricing funnel."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "51.9%"
    },
    {
      roleZh: "冷雾浅灰卡片衬底",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F2F4F7",
      share: "20.3%"
    },
    {
      roleZh: "深墨黑主标题与导航",
      roleEn: "Deep Ink Typography",
      cssVar: "--brand-ink",
      hex: "#14171F",
      share: "6.9%"
    },
    {
      roleZh: "暖沙作品拼贴衬底色",
      roleEn: "Warm Sand Gallery Tint",
      cssVar: "--brand-sand",
      hex: "#E0D1C2",
      share: "2.8%"
    },
    {
      roleZh: "深石板注册主按钮底",
      roleEn: "Slate Primary Pill CTA",
      cssVar: "--brand-accent",
      hex: "#222834",
      share: "1%"
    },
    {
      roleZh: "说明文本中性板岩灰",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#677084",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Standard L",
      freeAlternative: "Plus Jakarta Sans",
      size: "112px",
      weight: "400",
      lineHeight: "104px (0.93)",
      tracking: "-3.92px (-0.035em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 112px; font-weight: 500; line-height: 0.93; letter-spacing: -0.035em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GT Standard M",
      freeAlternative: "Inter",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "1.2px (0.10em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 12px; font-weight: 500; line-height: 1.33; letter-spacing: 0.1em; color: #677084;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GT Standard M",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "-0.12px (-0.01em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; color: #555D70;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深石板圆角注册胶囊",
      targetEn: "Slate Signup Pill Button",
      radius: "24px",
      border: "1px solid #222834",
      shadow: "none",
      extra: "height: 40px · padding: 0 24px",
      cssSnippet: "height: 40px; padding: 0 24px; border-radius: 24px; background: #222834; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "套餐对比与口碑卡片",
      targetEn: "Plan & Testimonial Card",
      radius: "16px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 16px; padding: 28px;"
    },
    {
      targetZh: "纯白无边顶部导航栏",
      targetEn: "Borderless White Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 75px · background: #FFFFFF",
      cssSnippet: "height: 75px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深石板主注册胶囊按钮",
      targetEn: "Primary Slate Pill CTA",
      restBg: "#222834",
      restBorder: "#222834",
      restColor: "#FFFFFF",
      hoverBg: "#14171F",
      hoverBorder: "#14171F",
      hoverColor: "#FFFFFF",
      transition: "170ms ease-out",
      cssSnippet: ".contra-cta { background: #222834; color: #FFFFFF; border-radius: 24px; transition: background-color 170ms ease-out; }\n.contra-cta:hover { background: #14171F; }"
    },
    {
      targetZh: "导航与页脚文字链接",
      targetEn: "Nav & Directory Text Link",
      restBg: "#FFFFFF",
      restBorder: "#F2F4F7",
      restColor: "#555D70",
      hoverBg: "#F2F4F7",
      hoverBorder: "#E5E7EB",
      hoverColor: "#14171F",
      transition: "170ms ease-out",
      cssSnippet: ".contra-link { color: #555D70; transition: color 170ms ease-out; }\n.contra-link:hover { color: #14171F; }"
    }
  ]
};
