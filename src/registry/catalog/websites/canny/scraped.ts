import type { CatalogScrapedData } from "@/core/design-md";

export const cannyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://canny.io/",
      desktopImg: "/catalog/canny/pages/home-desktop.webp",
      mobileImg: "/catalog/canny/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与纯白吸顶顶栏",
          nameEn: "Announcement & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 126px（含公告横条），移动端 135px；左侧标志性靛蓝笑脸徽标，右侧 12px 圆角 #525DF9 注册钮。",
          noteEn: "126px desktop / 135px mobile header including the announcement bar, Canny mark, and #525DF9 Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.55 },
            mobile: { topPct: 0, heightPct: 1.08 }
          }
        },
        {
          index: "02",
          nameZh: "AI 反馈管理居中首屏",
          nameEn: "AI Feedback Hero Stage",
          layoutZh: "居中大屏框",
          layoutEn: "Centered Hero",
          noteZh: "明亮纯白画布托起清晰的产品看板截图与双行动按钮。",
          noteEn: "Bright white hero framing a crisp product feedback board mockup and primary CTA buttons.",
          bounds: {
            desktop: { topPct: 1.55, heightPct: 7.79 },
            mobile: { topPct: 1.08, heightPct: 6.77 }
          }
        },
        {
          index: "03",
          nameZh: "行业领军标志信任条",
          nameEn: "Customer Logo Trust Bar",
          layoutZh: "横排标识带",
          layoutEn: "Logo Strip",
          noteZh: "低调单色排列 Ahrefs、CircleCI、ClickUp 等核心产品团队标志。",
          noteEn: "Quiet monochrome strip featuring product-led SaaS teams.",
          bounds: {
            desktop: { topPct: 9.34, heightPct: 4.88 },
            mobile: { topPct: 7.85, heightPct: 5.13 }
          }
        },
        {
          index: "04",
          nameZh: "淡薰衣草营收转化演示",
          nameEn: "Revenue Insights Showcase",
          layoutZh: "柔彩卡带流",
          layoutEn: "Pastel Feature",
          noteZh: "柔和淡紫（#F2F3FF / #DEE0FC）底板托起客户对话聚类与趋势分析卡片。",
          noteEn: "Soft #F2F3FF and #DEE0FC lavender surfaces wrapping feedback clustering previews.",
          bounds: {
            desktop: { topPct: 14.22, heightPct: 27.05 },
            mobile: { topPct: 12.98, heightPct: 23.47 }
          }
        },
        {
          index: "05",
          nameZh: "晴空蓝趋势与证言区",
          nameEn: "Trends, Metrics & Proof",
          layoutZh: "指标加证言",
          layoutEn: "Metrics + Quote",
          noteZh: "引入 #C1ECF9 晴空蓝点缀块与 100K+ 等核心数据背书。",
          noteEn: "Accented by #C1ECF9 sky washes framing bold adoption counters and testimonials.",
          bounds: {
            desktop: { topPct: 41.27, heightPct: 43.73 },
            mobile: { topPct: 36.45, heightPct: 48.55 }
          }
        },
        {
          index: "06",
          nameZh: "浅白多栏企业目录页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "五列浅底栏",
          layoutEn: "5-Col Footer",
          noteZh: "清爽浅白（#F7F8FC / #FFFFFF）多列页脚配细线分隔，轻盈收束全站柔彩节奏。",
          noteEn: "Clean off-white (#F7F8FC / #FFFFFF) multi-column footer closing the soft pastel SaaS experience.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://canny.io/pricing",
      desktopImg: "/catalog/canny/pages/pricing-desktop.webp",
      mobileImg: "/catalog/canny/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白轻量吸顶导航栏",
          nameEn: "White Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "无公告条状态高 80px（移动端 70px）。",
          noteEn: "Compact 80px desktop / 70px mobile header matching the site system.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 0.75 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐与对比矩阵",
          nameEn: "Pricing Tiers & Matrix",
          layoutZh: "卡片加长表",
          layoutEn: "Tiers + Matrix",
          noteZh: "清晰呈现 Free、Starter、Growth、Business 档位与精细 #D9D9D9 细线对比表。",
          noteEn: "Clean hairline cards across 4 plans leading directly into a detailed feature matrix.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 86.16 },
            mobile: { topPct: 0.75, heightPct: 84.25 }
          }
        },
        {
          index: "03",
          nameZh: "浅白多栏站点目录页脚",
          nameEn: "Clean Light Footer",
          layoutZh: "五列浅底栏",
          layoutEn: "5-Col Footer",
          noteZh: "与首页统一的 #F7F8FC 浅白底部导航收尾。",
          noteEn: "Consistent #F7F8FC light multi-column footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 87.5, heightPct: 12.5 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://canny.io/features",
      desktopImg: "/catalog/canny/pages/features-desktop.webp",
      mobileImg: "/catalog/canny/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白轻量吸顶导航栏",
          nameEn: "White Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "80px / 70px 轻量白底顶栏。",
          noteEn: "Consistent minimal white navigation across feature breakdowns.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.45 },
            mobile: { topPct: 0, heightPct: 1.16 }
          }
        },
        {
          index: "02",
          nameZh: "全量产品特性功能流",
          nameEn: "Full Feature Directory",
          layoutZh: "分组图文块",
          layoutEn: "Feature Grid",
          noteZh: "逐模块展示反馈收集、路线图、更新日志与 AI 分析工具。",
          noteEn: "Structured grid covering feedback capture, roadmaps, changelogs, and AI triage.",
          bounds: {
            desktop: { topPct: 1.45, heightPct: 83.55 },
            mobile: { topPct: 1.16, heightPct: 82.84 }
          }
        },
        {
          index: "03",
          nameZh: "浅白多栏站点目录页脚",
          nameEn: "Clean Light Footer",
          layoutZh: "五列浅底栏",
          layoutEn: "5-Col Footer",
          noteZh: "统一 #F7F8FC 浅白页脚结束特性一览。",
          noteEn: "Consistent #F7F8FC light footer grounding the feature index.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "canny-sec-01",
      index: "01",
      nameZh: "公告条与纯白导航顶栏",
      nameEn: "Announcement & Header",
      selector: "<header>",
      bbox: "1440 × 126px (y: 0px)",
      img: "/catalog/canny/sections/01-header.webp",
      noteZh: "顶部深蓝活动条配纯白 80px 导航与 12px 圆角 #525DF9 按钮。",
      noteEn: "Announcement ribbon paired with a crisp white bar and 12px #525DF9 Sign up CTA."
    },
    {
      id: "canny-sec-02",
      index: "02",
      nameZh: "AI 反馈管理首屏主舞台",
      nameEn: "AI Feedback Hero",
      selector: "<section>",
      bbox: "1440 × 632px (y: 126px)",
      img: "/catalog/canny/sections/02-section.webp",
      noteZh: "简洁清晰的 Inter 排印与核心产品看板界面直击需求痛点。",
      noteEn: "Clean Inter typography highlighting AI feedback clustering directly above the fold."
    },
    {
      id: "canny-sec-03",
      index: "03",
      nameZh: "SaaS 标杆企业标识带",
      nameEn: "Customer Trust Logos",
      selector: "<div>",
      bbox: "1440 × 396px (y: 758px)",
      img: "/catalog/canny/sections/03-div.webp",
      noteZh: "简洁居中排列核心客户品牌矩阵。",
      noteEn: "Balanced monochrome logo grid building immediate SaaS trust."
    },
    {
      id: "canny-sec-04",
      index: "04",
      nameZh: "淡薰衣草洞察转化模块",
      nameEn: "Lavender Insights Module",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1154px)",
      img: "/catalog/canny/sections/04-div.webp",
      noteZh: "柔和 #F2F3FF 底色与 #D9D9D9 细框呈现亲和的产品仪表盘。",
      noteEn: "Soft #F2F3FF wash framing crisp #D9D9D9 hairline feedback UI cards."
    },
    {
      id: "canny-sec-05",
      index: "05",
      nameZh: "产品负责人证言引语块",
      nameEn: "Customer Quote Highlight",
      selector: "<div>",
      bbox: "1440 × 531px (y: 2015px)",
      img: "/catalog/canny/sections/05-div.webp",
      noteZh: "人物肖像与简洁引用排版凸显真实落地价值。",
      noteEn: "Clean portrait-backed testimonial highlighting revenue impact."
    },
    {
      id: "canny-sec-06",
      index: "06",
      nameZh: "用户互动通道双列展板",
      nameEn: "Customer Engagement Grid",
      selector: "<div>",
      bbox: "1440 × 804px (y: 2546px)",
      img: "/catalog/canny/sections/06-div.webp",
      noteZh: "规整卡片网格呈现投票看板、路线图与更新日志联动。",
      noteEn: "Structured feature cards tying feedback boards to public roadmaps."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布背景色",
      roleEn: "Pure White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "73.2%"
    },
    {
      roleZh: "浅白柔和页脚底色",
      roleEn: "Soft Off-White Footer",
      cssVar: "--brand-footer",
      hex: "#F7F8FC",
      share: "11.0%"
    },
    {
      roleZh: "极浅薰衣草柔和卡片",
      roleEn: "Soft Lavender Surface",
      cssVar: "--brand-surface",
      hex: "#F2F3FF",
      share: "6.6%"
    },
    {
      roleZh: "淡紫雾高亮强调底板",
      roleEn: "Iris Mist Tint",
      cssVar: "--brand-elevated",
      hex: "#DEE0FC",
      share: "4.8%"
    },
    {
      roleZh: "晴空浅蓝数据点缀洗",
      roleEn: "Sky Ice Accent Wash",
      cssVar: "--brand-sky",
      hex: "#C1ECF9",
      share: "1.9%"
    },
    {
      roleZh: "电靛蓝主按钮品牌色",
      roleEn: "Electric Indigo Accent",
      cssVar: "--brand-accent",
      hex: "#525DF9",
      share: "0.5%"
    },
    {
      roleZh: "石墨黑主标题与正文",
      roleEn: "Graphite Primary Ink",
      cssVar: "--brand-ink",
      hex: "#202020",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "56px (1.17)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.17; letter-spacing: -0.025em; color: #202020;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "48px (1.20)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.2; letter-spacing: -0.025em; color: #202020;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #646464;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #414CE7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电靛蓝 12px 圆角主钮",
      targetEn: "Indigo 12px Primary CTA",
      radius: "12px",
      border: "1px solid #525DF9",
      shadow: "none",
      extra: "height: 44px · padding: 0 16px",
      cssSnippet: "height: 44px; padding: 0 16px; border-radius: 12px; background: #525DF9; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "薰衣草柔和展示卡片",
      targetEn: "Soft Lavender Feature Card",
      radius: "16px",
      border: "1px solid #D9D9D9",
      shadow: "none",
      extra: "background: #F2F3FF",
      cssSnippet: "background: #F2F3FF; border: 1px solid #D9D9D9; border-radius: 16px;"
    },
    {
      targetZh: "晴空浅蓝数据高亮卡",
      targetEn: "Sky Blue Accent Tile",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #C1ECF9",
      cssSnippet: "background: #C1ECF9; border-radius: 16px; color: #202020;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电靛蓝主要行动按钮",
      targetEn: "Electric Indigo Sign-up CTA",
      restBg: "#414CE7",
      restBorder: "#414CE7",
      restColor: "#FFFFFF",
      hoverBg: "#333ED1",
      hoverBorder: "#333ED1",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in",
      cssSnippet: ".canny-cta { background: #414CE7; color: #FFFFFF; border-radius: 12px; transition: background-color 200ms ease-in; }\n.canny-cta:hover { background: #333ED1; }"
    },
    {
      targetZh: "纯白细框次级按钮",
      targetEn: "Outlined Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#D9D9D9",
      restColor: "#202020",
      hoverBg: "#F2F3FF",
      hoverBorder: "#525DF9",
      hoverColor: "#414CE7",
      transition: "200ms ease-in",
      cssSnippet: ".canny-ghost { background: #FFFFFF; border: 1px solid #D9D9D9; color: #202020; border-radius: 12px; transition: all 200ms ease-in; }\n.canny-ghost:hover { background: #F2F3FF; border-color: #525DF9; color: #414CE7; }"
    }
  ]
};
