import type { CatalogScrapedData } from "@/core/design-md";

export const spendeskScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.spendesk.com/",
      desktopImg: "/catalog/spendesk/pages/home-desktop.jpg",
      mobileImg: "/catalog/spendesk/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告细条与顶部导航栏",
          nameEn: "Announcement & Top Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Bar",
          noteZh: "顶部精简通知条下接 92px 纯白顶栏，承载 Spendesk 紫标、产品菜单与 #7136ED 主按钮。",
          noteEn: "Slim announcement banner over a 92px navbar holding the Spendesk mark and #7136ED violet CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.41 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "浅紫居中主视觉与伙伴带",
          nameEn: "Pastel Hero & Partner Logos",
          layoutZh: "居中卡片屏",
          layoutEn: "Centered Hero",
          noteZh: "64px 居中大标配简洁多端费用审批界面预览与下方单色欧洲企业客户标志带。",
          noteEn: "64px centered headline over a clean spend-approval UI preview and monochrome partner logo strip.",
          bounds: {
            desktop: { topPct: 1.41, heightPct: 15.59 },
            mobile: { topPct: 0.78, heightPct: 13.22 }
          }
        },
        {
          index: "03",
          nameZh: "粉彩模块化全链路支出平台",
          nameEn: "Pastel Spend Platform Grid",
          layoutZh: "粉彩网格带",
          layoutEn: "Pastel Grid",
          noteZh: "薰衣草紫、薄荷绿与冰雾蓝卡片清晰区分商务卡、采购审批、应付账款与差旅报销。",
          noteEn: "Lavender, mint, and periwinkle cards organizing cards, procurement, payables, and expenses.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 33.0 },
            mobile: { topPct: 14.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "数据分析、团队价值与证言",
          nameEn: "Analytics & Customer Proof",
          layoutZh: "图文交替带",
          layoutEn: "Z-Pattern Flow",
          noteZh: "浅灰与白底交替呈现财务预测、CFO 实拍访谈与 G2 权威评奖背书。",
          noteEn: "Light chapters showcasing real-time analytics, finance-team stories, and G2 proof points.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 26.0 },
            mobile: { topPct: 48.0, heightPct: 28.0 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题、紫卡转化与页脚",
          nameEn: "FAQ, Violet Card CTA & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "细线问答衔接立体紫卡转化横幅与浅薰衣草底多列站点地图页脚。",
          noteEn: "Clean FAQ accordion leading into a violet card promo banner and soft lavender sitemap footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.spendesk.com/pricing/",
      desktopImg: "/catalog/spendesk/pages/pricing-desktop.webp",
      mobileImg: "/catalog/spendesk/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与透明方案卡片",
          nameEn: "Pricing Hero & Plan Cards",
          layoutZh: "居中方案卡",
          layoutEn: "Pricing Hero",
          noteZh: "淡紫背景清晰展示 Complete control. Endless flexibility. 与规整的多档企业方案说明。",
          noteEn: "Clean lavender pricing header presenting flexible plan tiers and enterprise add-ons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 37.0 },
            mobile: { topPct: 0, heightPct: 31.0 }
          }
        },
        {
          index: "02",
          nameZh: "4x/98%/100% 粉彩成效卡",
          nameEn: "Pastel ROI Metric Cards",
          layoutZh: "三等列指标",
          layoutEn: "3-Col KPIs",
          noteZh: "薄荷、冰蓝与薰衣草三色卡片高亮 4x、98% 与 100% 核心财务提效数据。",
          noteEn: "Mint, periwinkle, and lavender cards spotlighting 4x, 98%, and 100% customer ROI figures.",
          bounds: {
            desktop: { topPct: 37.0, heightPct: 16.0 },
            mobile: { topPct: 31.0, heightPct: 18.0 }
          }
        },
        {
          index: "03",
          nameZh: "常见问题、紫卡转化与页脚",
          nameEn: "FAQ, Promo Card & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "复用首页细线问答、紫色实体卡横幅与浅灰多列站点地图页脚。",
          noteEn: "Reuses the home page's FAQ accordion, violet card banner, and light sitemap footer.",
          bounds: {
            desktop: { topPct: 53.0, heightPct: 47.0 },
            mobile: { topPct: 49.0, heightPct: 51.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spendesk-sec-01",
      index: "01",
      nameZh: "顶部通知条与纯白导航栏",
      nameEn: "Banner Strip & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 148px (y: 0px)",
      img: "/catalog/spendesk/sections/01-header.webp",
      noteZh: "明快顶栏搭配 Spendesk 紫字标与 8px 圆角品牌电光紫按钮。",
      noteEn: "Clean top bar combining the Spendesk wordmark with a sharp 8px violet CTA."
    },
    {
      id: "spendesk-sec-02",
      index: "02",
      nameZh: "浅紫居中主视觉与界面浮卡",
      nameEn: "Pastel Hero & UI Preview",
      selector: "<article>",
      bbox: "1440 × 840px (y: 148px)",
      img: "/catalog/spendesk/sections/02-article.webp",
      noteZh: "64px 居中主标配真实多端支出看板预览，亲切而专业。",
      noteEn: "64px centered headline introducing live spend-control dashboards."
    },
    {
      id: "spendesk-sec-03",
      index: "03",
      nameZh: "粉彩全链路支出能力矩阵",
      nameEn: "Pastel Platform Grid",
      selector: '<section class="platform">',
      bbox: "1440 × 900px (y: 1800px)",
      img: "/catalog/spendesk/sections/04-platform.webp",
      noteZh: "柔和薰衣草、薄荷与冰蓝卡片整齐收纳五大企业财务模块。",
      noteEn: "Curated pastel tints organizing core spend, card, and payable modules."
    },
    {
      id: "spendesk-sec-04",
      index: "04",
      nameZh: "实时支出分析与预测视图",
      nameEn: "Live Spend Analytics Stage",
      selector: '<section class="analytics">',
      bbox: "1440 × 880px (y: 3580px)",
      img: "/catalog/spendesk/sections/05-analytics.webp",
      noteZh: "轻盈白底承托清晰的趋势曲线与预算消耗预警界面。",
      noteEn: "Airy white showcase detailing real-time budget pacing and analytics."
    },
    {
      id: "spendesk-sec-05",
      index: "05",
      nameZh: "财务团队价值与客户证言",
      nameEn: "Finance Proof & Testimonials",
      selector: '<section class="proof">',
      bbox: "1440 × 900px (y: 6020px)",
      img: "/catalog/spendesk/sections/06-proof.webp",
      noteZh: "真实客户证言卡片搭配清晰公司标志，增强决策说服力。",
      noteEn: "Authentic CFO testimonials paired with crisp monochrome company marks."
    },
    {
      id: "spendesk-sec-06",
      index: "06",
      nameZh: "浅薰衣草多列机构页脚",
      nameEn: "Soft Lavender Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 9557px)",
      img: "/catalog/spendesk/sections/03-footer.webp",
      noteZh: "浅灰紫多列站点地图与合规信息收尾，通透轻盈零压迫。",
      noteEn: "Airy light-lavender footer closing the page with structured navigation."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--sp-canvas",
      hex: "#FFFFFF",
      share: "48.4%"
    },
    {
      roleZh: "柔和浅灰辅助底板",
      roleEn: "Light Mist Surface",
      cssVar: "--sp-mist",
      hex: "#F7F7F7",
      share: "15.9%"
    },
    {
      roleZh: "暖米纸内容模块底色",
      roleEn: "Warm Cream Neutral",
      cssVar: "--sp-cream",
      hex: "#F3F4EF",
      share: "8.1%"
    },
    {
      roleZh: "浅薰衣草品牌卡片底",
      roleEn: "Soft Lavender Tint",
      cssVar: "--sp-lavender",
      hex: "#F4F0FF",
      share: "16.4%"
    },
    {
      roleZh: "薄荷淡绿指标强调底",
      roleEn: "Pastel Mint Accent",
      cssVar: "--sp-mint",
      hex: "#C7EACE",
      share: "6.4%"
    },
    {
      roleZh: "品牌电光紫主按钮色",
      roleEn: "Royal Violet CTA",
      cssVar: "--sp-violet",
      hex: "#7136ED",
      share: "4.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "76.8px (1.20)",
      tracking: "-0.27px (-0.015em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.2; letter-spacing: -0.015em; color: #191B1B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.27px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.2; color: #191B1B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #515656;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #652AE0;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "8px 圆角电光紫主按钮（Explore now）",
      targetEn: "8px Royal Violet CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · crisp white ink",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 8px; background: #652AE0; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "粉彩薰衣草能力展示卡",
      targetEn: "Pastel Lavender Module Card",
      radius: "16px",
      border: "1px solid #E1D9F0",
      shadow: "none",
      extra: "background: #F4F0FF · flat pastel",
      cssSnippet: "border-radius: 16px; background: #F4F0FF; border: 1px solid #E1D9F0; padding: 28px;"
    },
    {
      targetZh: "薄荷绿 ROI 成效数据卡",
      targetEn: "Pastel Mint ROI Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #C7EACE · ink #191B1B",
      cssSnippet: "border-radius: 16px; background: #C7EACE; color: #191B1B; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主操作按钮",
      targetEn: "Royal Violet Primary CTA",
      restBg: "#652AE0",
      restBorder: "#652AE0",
      restColor: "#FFFFFF",
      hoverBg: "#5118C7",
      hoverBorder: "#5118C7",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".sp-btn { background: #652AE0; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.sp-btn:hover { background: #5118C7; }"
    },
    {
      targetZh: "浅底紫框次级按钮",
      targetEn: "Lavender Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#E1D9F0",
      restColor: "#191B1B",
      hoverBg: "#F4F0FF",
      hoverBorder: "#652AE0",
      hoverColor: "#652AE0",
      transition: "150ms ease",
      cssSnippet: ".sp-ghost { background: #FFFFFF; border: 1px solid #E1D9F0; color: #191B1B; border-radius: 8px; transition: all 150ms ease; }\n.sp-ghost:hover { background: #F4F0FF; border-color: #652AE0; color: #652AE0; }"
    }
  ]
};
