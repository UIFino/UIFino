import type { CatalogScrapedData } from "@/core/design-md";

export const navanScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://navan.com/",
      desktopImg: "/catalog/navan/pages/home-desktop.jpg",
      mobileImg: "/catalog/navan/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫公告条与顶部导航栏",
          nameEn: "Plum Banner & Top Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Bar",
          noteZh: "顶部深皇家紫通知带衔接洁白顶栏，承载黑色 Navan 字标、精简商旅财税菜单与主按钮。",
          noteEn: "Deep-plum top strip above a crisp white header holding the Navan wordmark and streamlined links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.3 },
            mobile: { topPct: 0, heightPct: 1.24 }
          }
        },
        {
          index: "02",
          nameZh: "商旅费控图文双栏首屏",
          nameEn: "Travel & Expense Split Hero",
          layoutZh: "左文右摄影",
          layoutEn: "Split Hero",
          noteZh: "45px Sanomat 深紫黑（#15002C）标题配醒目 #5A2AE8 按钮，右侧展示商务差旅实拍画面与伙伴带。",
          noteEn: "45px Sanomat deep-plum headline paired with a #5A2AE8 button and documentary business-travel photography.",
          bounds: {
            desktop: { topPct: 1.3, heightPct: 14.7 },
            mobile: { topPct: 1.24, heightPct: 13.76 }
          }
        },
        {
          index: "03",
          nameZh: "全链路差旅与费控产品卡",
          nameEn: "Unified Platform Card Grid",
          layoutZh: "三列产品卡",
          layoutEn: "3-Col Modules",
          noteZh: "柔和浅紫灰底板陈列差旅预订、企业卡、自动报销与实时财务对账界面截图。",
          noteEn: "Soft lavender-white cards showcasing travel booking, corporate cards, and automated expense tracking.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 24.0 },
            mobile: { topPct: 15.0, heightPct: 23.5 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑 AI 助手与客户证言",
          nameEn: "Dark AI Assistant & Proof",
          layoutZh: "暗卡加图文",
          layoutEn: "Dark + Proof",
          noteZh: "中段切入深紫黑 AI 助手对话框与 1-2-3 量化省钱步骤，结合真实 CFO 证言摄影。",
          noteEn: "High-contrast dark AI stage paired with 1-2-3 savings milestones and real customer testimonials.",
          bounds: {
            desktop: { topPct: 40.0, heightPct: 26.0 },
            mobile: { topPct: 38.5, heightPct: 29.0 }
          }
        },
        {
          index: "05",
          nameZh: "全球客户案例与深紫页脚",
          nameEn: "Case Studies & Plum Footer",
          layoutZh: "案例加页脚",
          layoutEn: "Proof + Footer",
          noteZh: "简洁企业服务承诺衔接转化横幅与厚重 #15002C 深皇家紫多列站点页脚。",
          noteEn: "Enterprise support showcase resolving into a deep #15002C royal-plum multi-column footer.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 34.0 },
            mobile: { topPct: 67.5, heightPct: 32.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://navan.com/pricing",
      desktopImg: "/catalog/navan/pages/pricing-desktop.webp",
      mobileImg: "/catalog/navan/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与免费版权益卡",
          nameEn: "Pricing Hero & Free Tier Card",
          layoutZh: "居中方案卡",
          layoutEn: "Hero + Tier",
          noteZh: "浅紫渐变首屏居中呈现 Get ready for takeoff 与醒目的紫框 Free / 企业方案卡。",
          noteEn: "Airy lavender hero spotlighting transparent Free and enterprise travel-management pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 33.0 },
            mobile: { topPct: 0, heightPct: 26.0 }
          }
        },
        {
          index: "02",
          nameZh: "G2 徽章墙与 Canva 证言",
          nameEn: "G2 Badges & Canva Quote",
          layoutZh: "徽章加引语",
          layoutEn: "Badges + Quote",
          noteZh: "整齐排列 G2 行业领先徽章并搭配 Canva 客户大字引语。",
          noteEn: "Balanced G2 award badges leading into an editorial Canva customer endorsement.",
          bounds: {
            desktop: { topPct: 33.0, heightPct: 21.0 },
            mobile: { topPct: 26.0, heightPct: 19.0 }
          }
        },
        {
          index: "03",
          nameZh: "常见问题与深紫底部页脚",
          nameEn: "FAQ Accordion & Plum Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "单栏细线折叠问答衔接收尾 CTA 与深皇家紫 #15002C 站点地图页脚。",
          noteEn: "Clean hairline FAQ accordion ending in the signature #15002C plum footer.",
          bounds: {
            desktop: { topPct: 54.0, heightPct: 46.0 },
            mobile: { topPct: 45.0, heightPct: 55.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "navan-sec-01",
      index: "01",
      nameZh: "深紫顶带与商旅双栏首屏",
      nameEn: "Plum Strip & Split Hero",
      selector: '<section class="hero">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/navan/sections/01-hero.webp",
      noteZh: "深紫公告带与纯白顶栏搭配 45px 标题与真实商务旅行摄影，权威又亲和。",
      noteEn: "Royal-plum banner and white navbar framing a confident split hero with real travel photography."
    },
    {
      id: "navan-sec-02",
      index: "02",
      nameZh: "一体化商旅费控界面展示",
      nameEn: "All-in-One Travel Suite",
      selector: '<section class="suite">',
      bbox: "1440 × 880px (y: 1040px)",
      img: "/catalog/navan/sections/02-suite.webp",
      noteZh: "柔和浅紫灰背景承托清晰的机酒预订与费用报销 UI 预览卡片。",
      noteEn: "Soft lavender surfaces showcasing clean flight-booking and expense UI panels."
    },
    {
      id: "navan-sec-03",
      index: "03",
      nameZh: "企业卡与自动记账模块",
      nameEn: "Corporate Cards & Controls",
      selector: '<section class="cards">',
      bbox: "1440 × 900px (y: 2060px)",
      img: "/catalog/navan/sections/03-cards.webp",
      noteZh: "圆角浅底卡直观对比预算策略、实体卡消费与实时审批流程。",
      noteEn: "Rounded light cards illustrating spend policies, cards, and instant approvals."
    },
    {
      id: "navan-sec-04",
      index: "04",
      nameZh: "深紫黑 AI 助手对话舞台",
      nameEn: "Dark AI Assistant Stage",
      selector: '<section class="ai-stage">',
      bbox: "1440 × 880px (y: 4120px)",
      img: "/catalog/navan/sections/04-dark-ai.webp",
      noteZh: "在纯白页面切入深紫黑 AI 聊天演示块，精准聚焦智能化产品亮点。",
      noteEn: "High-contrast dark-plum AI conversation spotlight breaking up the airy white scroll."
    },
    {
      id: "navan-sec-05",
      index: "05",
      nameZh: "1-2-3 省钱指标与客户故事",
      nameEn: "Savings Steps & Proof",
      selector: '<section class="proof">',
      bbox: "1440 × 900px (y: 5900px)",
      img: "/catalog/navan/sections/05-proof.webp",
      noteZh: "醒目粗体编号配合清晰收益数据，增强企业级购买决策信心。",
      noteEn: "Bold numbered savings milestones paired with authentic enterprise storytelling."
    },
    {
      id: "navan-sec-06",
      index: "06",
      nameZh: "深皇家紫多列机构页脚",
      nameEn: "Deep Plum Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 1316px (y: 9400px)",
      img: "/catalog/navan/sections/06-footer.webp",
      noteZh: "厚重 #15002C 皇家紫收束转化带、评奖徽章与完整多列站点地图。",
      noteEn: "Substantial #15002C plum footer unifying closing CTA, award badges, and sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--navan-canvas",
      hex: "#FFFFFF",
      share: "64.0%"
    },
    {
      roleZh: "浅薰衣草辅助卡片底",
      roleEn: "Soft Lavender Surface",
      cssVar: "--navan-surface",
      hex: "#F5F3FA",
      share: "18.5%"
    },
    {
      roleZh: "深皇家紫墨字与页脚",
      roleEn: "Deep Royal Plum",
      cssVar: "--navan-plum",
      hex: "#15002C",
      share: "11.2%"
    },
    {
      roleZh: "品牌电光紫主按钮色",
      roleEn: "Electric Violet CTA",
      cssVar: "--navan-violet",
      hex: "#5A2AE8",
      share: "3.4%"
    },
    {
      roleZh: "浅紫灰细线分隔边框",
      roleEn: "Lavender Mist Border",
      cssVar: "--navan-border",
      hex: "#E1D9F0",
      share: "1.9%"
    },
    {
      roleZh: "柔和灰紫次级说明字",
      roleEn: "Muted Plum Slate",
      cssVar: "--navan-muted",
      hex: "#5A4B6E",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sanomat",
      freeAlternative: "Plus Jakarta Sans",
      size: "45px",
      weight: "600",
      lineHeight: "54px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 45px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #15002C;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Sanomat",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "54px (1.35)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.35; letter-spacing: -0.015em; color: #15002C;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #5A4B6E;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.03em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #5A2AE8;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫微圆角主按钮",
      targetEn: "Electric Violet Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bold white ink",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 8px; background: #5A2AE8; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅薰衣草企业功能卡片",
      targetEn: "Lavender Feature Card",
      radius: "16px",
      border: "1px solid #E1D9F0",
      shadow: "none",
      extra: "background: #F5F3FA · clean UI mockup",
      cssSnippet: "border-radius: 16px; background: #F5F3FA; border: 1px solid #E1D9F0; padding: 28px;"
    },
    {
      targetZh: "深皇家紫 AI 助手舞台面板",
      targetEn: "Royal Plum AI Stage Panel",
      radius: "16px",
      border: "1px solid #35145E",
      shadow: "none",
      extra: "background: #15002C · crisp contrast",
      cssSnippet: "border-radius: 16px; background: #15002C; border: 1px solid #35145E; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主按钮",
      targetEn: "Violet Action Button",
      restBg: "#5A2AE8",
      restBorder: "#5A2AE8",
      restColor: "#FFFFFF",
      hoverBg: "#4319C2",
      hoverBorder: "#4319C2",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".navan-btn { background: #5A2AE8; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.navan-btn:hover { background: #4319C2; }"
    },
    {
      targetZh: "浅底紫框次级按钮",
      targetEn: "Lavender Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#E1D9F0",
      restColor: "#15002C",
      hoverBg: "#F5F3FA",
      hoverBorder: "#5A2AE8",
      hoverColor: "#5A2AE8",
      transition: "180ms ease",
      cssSnippet: ".navan-ghost { background: #FFFFFF; border: 1px solid #E1D9F0; color: #15002C; border-radius: 8px; transition: all 180ms ease; }\n.navan-ghost:hover { background: #F5F3FA; border-color: #5A2AE8; color: #5A2AE8; }"
    }
  ]
};
