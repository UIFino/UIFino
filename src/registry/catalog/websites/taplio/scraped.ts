import type { CatalogScrapedData } from "@/core/design-md";

export const taplioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://taplio.com/",
      desktopImg: "/catalog/taplio/pages/home-desktop.jpg",
      mobileImg: "/catalog/taplio/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白轻量顶部导航栏",
          nameEn: "Clean Light Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 88px，纯白背景承载品牌图标、精简菜单与皇家蓝免费试用入口。",
          noteEn: "88px crisp white bar pairing the Taplio emblem with streamlined links and a royal-blue trial CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "蓝白高对比写作首屏",
          nameEn: "Royal-Blue Split Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "60px 粗体标题以皇家蓝（#3556E6）局部高亮关键词，下方直连 AI 互动演示卡片。",
          noteEn: "60px bold headline highlighting key phrases in royal blue (#3556E6) above the Ask Taplio live card.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 16.48 },
            mobile: { topPct: 0.56, heightPct: 17.84 }
          }
        },
        {
          index: "03",
          nameZh: "灵感生成与排期工作流",
          nameEn: "Ideation & Scheduling Tour",
          layoutZh: "双栏图文",
          layoutEn: "Split Tour",
          noteZh: "浅冰蓝（#F0F5FF）与纯白交替展现选题推荐、个人口吻生成、自动排期与线索跟进。",
          noteEn: "Alternates ice-blue (#F0F5FF) and white bands showcasing viral ideation, voice matching, and scheduling.",
          bounds: {
            desktop: { topPct: 17.2, heightPct: 40.24 },
            mobile: { topPct: 18.4, heightPct: 38.87 }
          }
        },
        {
          index: "04",
          nameZh: "增长指南与客户数据背书",
          nameEn: "Growth Proof & Case Cards",
          layoutZh: "指标加卡片",
          layoutEn: "KPI + Cards",
          noteZh: "蓝色通栏 KPI 带承接深蓝视频教学与真实涨粉案例卡片。",
          noteEn: "Royal-blue KPI banner followed by creator tutorials, testimonials, and verified growth stories.",
          bounds: {
            desktop: { topPct: 57.44, heightPct: 34.56 },
            mobile: { topPct: 57.27, heightPct: 32.73 }
          }
        },
        {
          index: "05",
          nameZh: "底部转化带与多列页脚",
          nameEn: "Blue CTA Banner & Footer",
          layoutZh: "通栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "饱和皇家蓝收尾号召卡片坐落于清爽多列白底目录页脚之上。",
          noteEn: "Saturated blue conversion block anchored above a clean white multi-column directory footer.",
          bounds: {
            desktop: { topPct: 92, heightPct: 8 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://taplio.com/pricing",
      desktopImg: "/catalog/taplio/pages/pricing-desktop.webp",
      mobileImg: "/catalog/taplio/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页顶部导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 88px，延续首页极简白底蓝按钮视觉语言。",
          noteEn: "88px white navigation header matching the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.43 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "三档套餐与权限对比表",
          nameEn: "Plan Cards & Feature Matrix",
          layoutZh: "三列加细表",
          layoutEn: "3-Col + Matrix",
          noteZh: "浅灰细框对齐三档方案与年付切换开关，下方展开完整对比表格。",
          noteEn: "Hairline-bordered tier cards with billing toggle positioned above a scannable comparison grid.",
          bounds: {
            desktop: { topPct: 1.43, heightPct: 76.57 },
            mobile: { topPct: 0.91, heightPct: 79.09 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答与站点页脚",
          nameEn: "FAQ Stack & Site Footer",
          layoutZh: "折叠加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "底部问答折叠面板过渡至清晰白底全站导航页脚。",
          noteEn: "FAQ accordion rows grounded above the multi-column light footer.",
          bounds: {
            desktop: { topPct: 78, heightPct: 22 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "taplio-sec-01",
      index: "01",
      nameZh: "纯白轻量顶部导航",
      nameEn: "Clean Light Navbar",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/taplio/sections/01-header.webp",
      noteZh: "88px 纯白顶部导航栏配清晰品牌徽标、功能菜单与高对比免费试用按钮。",
      noteEn: "88px crisp white top bar pairing the Taplio mark with clean menus and a high-contrast trial CTA."
    },
    {
      id: "taplio-sec-02",
      index: "02",
      nameZh: "皇家蓝关键词首屏",
      nameEn: "Royal-Blue Split Hero",
      selector: "<section>",
      bbox: "1440 × 832px (y: 88px)",
      img: "/catalog/taplio/sections/02-hero.webp",
      noteZh: "皇家蓝分屏舞台突出 LinkedIn 增长定位文案与实时数据看板预览。",
      noteEn: "Royal-blue split stage showcasing LinkedIn growth messaging alongside a live analytics preview."
    },
    {
      id: "taplio-sec-03",
      index: "03",
      nameZh: "皇家蓝对话演示区",
      nameEn: "Ask Taplio Showcase",
      selector: "<section>",
      bbox: "1440 × 880px (y: 1220px)",
      img: "/catalog/taplio/sections/03-ask-ai.webp",
      noteZh: "演示以对话方式批量生成选题灵感、优化钩子与拟定帖子草稿的 AI 工作流。",
      noteEn: "Interactive showcase of conversational AI ideation, hook refinement, and rapid post drafting."
    },
    {
      id: "taplio-sec-04",
      index: "04",
      nameZh: "写作排期功能卡片",
      nameEn: "Writing Feature Cards",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3360px)",
      img: "/catalog/taplio/sections/04-features.webp",
      noteZh: "冰蓝与纯白圆角卡片并列拆解爆款灵感库、定时发布与互动管理功能。",
      noteEn: "Ice-blue and white rounded cards breaking down viral inspiration, scheduling, and engagement queues."
    },
    {
      id: "taplio-sec-05",
      index: "05",
      nameZh: "涨粉规模指标蓝带",
      nameEn: "Growth Metrics Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5380px)",
      img: "/catalog/taplio/sections/05-metrics.webp",
      noteZh: "高对比蓝底数据带集中呈现创作者触达量、互动提升幅度与活跃用户规模。",
      noteEn: "High-contrast blue metrics band highlighting creator impressions, engagement lift, and user scale."
    },
    {
      id: "taplio-sec-06",
      index: "06",
      nameZh: "蓝色转化与白底页脚",
      nameEn: "Blue CTA & White Footer",
      selector: "<footer>",
      bbox: "1440 × 954px (y: 11260px)",
      img: "/catalog/taplio/sections/06-footer.webp",
      noteZh: "蓝色收尾行动带自然衔接纯白多列目录页脚，汇总工具入口与合规声明。",
      noteEn: "Blue closing CTA flowing into a structured white sitemap footer with tools and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体画布底板",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "60.8%"
    },
    {
      roleZh: "浅冰蓝辅助板块底色",
      roleEn: "Soft Ice-Blue Tint",
      cssVar: "--brand-ice",
      hex: "#F0F5FF",
      share: "18.1%"
    },
    {
      roleZh: "皇家蓝品牌主高亮色",
      roleEn: "Royal Blue Brand Accent",
      cssVar: "--brand-accent",
      hex: "#3556E6",
      share: "8.7%"
    },
    {
      roleZh: "暖米纸浅色过渡带",
      roleEn: "Warm Paper Neutral",
      cssVar: "--brand-oat",
      hex: "#F0EEE6",
      share: "7.8%"
    },
    {
      roleZh: "极浅灰细边框与底色",
      roleEn: "Hairline Card Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "3.3%"
    },
    {
      roleZh: "深墨黑主标题文字色",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#121212",
      share: "1.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lemfont",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "700",
      lineHeight: "64.8px (1.08)",
      tracking: "0.6px (0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 60px; font-weight: 700; line-height: 1.08; color: #121212;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lemfont",
      freeAlternative: "Plus Jakarta Sans",
      size: "96px",
      weight: "700",
      lineHeight: "96px (1.00)",
      tracking: "-1.9px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 64px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "700",
      lineHeight: "24px (1.33)",
      tracking: "-0.3px (-0.016em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 700; line-height: 1.33; color: #121212;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "25.2px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #595D66;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝试用胶囊按钮",
      targetEn: "Royal-Blue Trial Pill",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 12px; background: #3556E6; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "浅灰细框功能展示卡",
      targetEn: "Hairline Feature Card",
      radius: "16px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 16px; padding: 28px;"
    },
    {
      targetZh: "皇家蓝指标数据横幅",
      targetEn: "Blue Metrics Banner",
      radius: "20px",
      border: "0px none",
      shadow: "none",
      extra: "background: #3556E6 · color: #FFFFFF",
      cssSnippet: "background: #3556E6; color: #FFFFFF; border-radius: 20px; padding: 36px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝主行动按钮",
      targetEn: "Primary Royal-Blue CTA",
      restBg: "#3556E6",
      restBorder: "#3556E6",
      restColor: "#FFFFFF",
      hoverBg: "#2745CC",
      hoverBorder: "#2745CC",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".taplio-cta { background: #3556E6; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.taplio-cta:hover { background: #2745CC; }"
    },
    {
      targetZh: "冰蓝辅助切换标签",
      targetEn: "Soft Ice Secondary Tab",
      restBg: "#F0F5FF",
      restBorder: "#D6E2FF",
      restColor: "#121212",
      hoverBg: "#E1EAFF",
      hoverBorder: "#3556E6",
      hoverColor: "#2745CC",
      transition: "150ms ease",
      cssSnippet: ".taplio-tab { background: #F0F5FF; border: 1px solid #D6E2FF; color: #121212; transition: all 150ms ease; }\n.taplio-tab:hover { border-color: #3556E6; color: #2745CC; }"
    }
  ]
};
