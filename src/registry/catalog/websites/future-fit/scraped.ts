import type { CatalogScrapedData } from "@/core/design-md";

export const futureFitScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1000px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.future.co/",
      desktopImg: "/catalog/future-fit/pages/home-desktop.webp",
      mobileImg: "/catalog/future-fit/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮健康顶栏",
          nameEn: "Transparent Floating Header",
          layoutZh: "单行透明栏",
          layoutEn: "Transparent Bar",
          noteZh: "高度 68px，零背景边框悬浮于暖调人像首屏之上，左侧呈现优雅 Future 弯钩标，右侧收敛极简链接与胶囊主钮。",
          noteEn: "68px borderless header resting over the editorial hero portrait with the Future monogram left and compact links + pill CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.94 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "人文摄影首屏与体检入口",
          nameEn: "Editorial Portrait Hero",
          layoutZh: "满幅压字屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "满幅暖光肖像承载 50px Season Mix 常规衬线标语（Health is human. Your care should be too.）与纯黑胶囊主按钮。",
          noteEn: "Full-bleed warm portrait framing a 50px regular Season Mix headline and crisp obsidian #0B0F14 pill CTA.",
          bounds: {
            desktop: { topPct: 0.94, heightPct: 10.51 },
            mobile: { topPct: 0.62, heightPct: 6.93 }
          }
        },
        {
          index: "03",
          nameZh: "健康评估流程与手机界景",
          nameEn: "3-Step Plan & Phone UI",
          layoutZh: "左步右机卡",
          layoutEn: "2-Col Split",
          noteZh: "纯白底板左侧呈现 44px 章节标题与 1-2-3 清晰编号步骤，右侧嵌置暗色圆角健康指标 App 界面实拍。",
          noteEn: "Crisp white band pairing a 44px editorial title and numbered 1-2-3 plan steps beside a framed dark health app mockup.",
          bounds: {
            desktop: { topPct: 11.45, heightPct: 9.83 },
            mobile: { topPct: 7.55, heightPct: 12.17 }
          }
        },
        {
          index: "04",
          nameZh: "多学科专家圆头像矩阵",
          nameEn: "Specialist Avatar Matrix",
          layoutZh: "专家头像行",
          layoutEn: "Avatar Strip",
          noteZh: "暖石浅底（#E7E6E3）展示运动、营养、睡眠与医生四组教练头像组合，强调真人一对一陪伴价值。",
          noteEn: "Warm #E7E6E3 stone band clustering rounded specialist portraits across fitness, nutrition, recovery, and clinicians.",
          bounds: {
            desktop: { topPct: 21.28, heightPct: 7.64 },
            mobile: { topPct: 19.72, heightPct: 10.34 }
          }
        },
        {
          index: "05",
          nameZh: "深度检测卡片与价格对比",
          nameEn: "Lab Insights & Cost Compare",
          layoutZh: "六卡加对比",
          layoutEn: "Cards + Table",
          noteZh: "以自然光质感暗色摄影卡片拆解血液与 DEXA 检测维度，紧接对比分散自购与打包会员的成本清单。",
          noteEn: "Rich photographic tiles covering blood work and DEXA scans leading into a clean side-by-side healthcare cost breakdown.",
          bounds: {
            desktop: { topPct: 28.92, heightPct: 25.11 },
            mobile: { topPct: 30.06, heightPct: 33.73 }
          }
        },
        {
          index: "06",
          nameZh: "双档会员计划细框卡片",
          nameEn: "2-Tier Membership Cards",
          layoutZh: "双列套餐卡",
          layoutEn: "2-Col Pricing",
          noteZh: "两张 1px #CFCDC7 细边框圆角卡片并排呈现 $99 与 $199 方案，克制无花哨角标或重投影。",
          noteEn: "Clean hairline-bordered $99 and $199 membership cards resting quietly on pure white with restrained typography.",
          bounds: {
            desktop: { topPct: 54.03, heightPct: 14.61 },
            mobile: { topPct: 63.79, heightPct: 5.92 }
          }
        },
        {
          index: "07",
          nameZh: "会员故事证言与问答折叠",
          nameEn: "Story Quote & FAQ Accordion",
          layoutZh: "满幅引语加问",
          layoutEn: "Quote + FAQ",
          noteZh: "先以温暖居家拥抱实景承载会员证言，下方回归纯白留白呈现极简细底线常见问题折叠清单。",
          noteEn: "Warm lifestyle quote band transitioning into an airy hairline-ruled FAQ accordion over crisp white.",
          bounds: {
            desktop: { topPct: 68.64, heightPct: 22.86 },
            mobile: { topPct: 69.71, heightPct: 21.79 }
          }
        },
        {
          index: "08",
          nameZh: "深炭黑极简品牌页脚",
          nameEn: "Obsidian Minimal Footer",
          layoutZh: "暗底精简脚",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #111318 深炭黑底收束白色 Future 单体徽标、精简三列导航及合规版权声明。",
          noteEn: "Matte #111318 closing footer unifying the white Future monogram, concise navigation columns, and legal copy.",
          bounds: {
            desktop: { topPct: 91.5, heightPct: 8.5 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "future-fit-sec-01",
      index: "01",
      nameZh: "透明顶栏与人文摄影首屏",
      nameEn: "Transparent Bar & Hero Portrait",
      selector: "<section>",
      bbox: "1440 × 828px (y: 0px)",
      img: "/catalog/future-fit/sections/01-section.webp",
      noteZh: "50px 温润混排衬线标题与纯黑全圆角按钮叠加在低饱和自然光人像之上，安静克制。",
      noteEn: "50px Season Mix headline and obsidian pill button floating calmly over muted warm portrait photography."
    },
    {
      id: "future-fit-sec-02",
      index: "02",
      nameZh: "健康规划步骤与深色 App 界景",
      nameEn: "3-Step Plan & Dark App Stage",
      selector: "<section>",
      bbox: "1440 × 711px (y: 828px)",
      img: "/catalog/future-fit/sections/02-div.webp",
      noteZh: "左侧 1-2-3 清晰步骤引导，右侧暗色圆角手机模型直观展现个体健康指标。",
      noteEn: "Left numbered care journey paired with a crisp dark mobile UI frame displaying personalized telemetry."
    },
    {
      id: "future-fit-sec-03",
      index: "03",
      nameZh: "多学科健康教练头像组",
      nameEn: "Specialist Team Avatar Grid",
      selector: "<section>",
      bbox: "1440 × 552px (y: 1539px)",
      img: "/catalog/future-fit/sections/03-section.webp",
      noteZh: "在 #E7E6E3 暖石灰底板上排布紧凑圆形专家肖像，强化真人陪伴质感。",
      noteEn: "Compact portrait clusters over warm #E7E6E3 stone highlighting real human coaching across disciplines."
    },
    {
      id: "future-fit-sec-04",
      index: "04",
      nameZh: "深度检测摄影卡片网格",
      nameEn: "Biomarker & DEXA Photo Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2091px)",
      img: "/catalog/future-fit/sections/04-section.webp",
      noteZh: "以柔和暗调自然纹理摄影卡片分区展示血液、睡眠、营养与体脂分析主题。",
      noteEn: "Tactile natural-light photography tiles introducing blood panels, metabolic health, and DEXA insights."
    },
    {
      id: "future-fit-sec-05",
      index: "05",
      nameZh: "医疗支出拆解对比清单",
      nameEn: "Healthcare Cost Comparison",
      selector: "<section>",
      bbox: "1440 × 832px (y: 3075px)",
      img: "/catalog/future-fit/sections/05-section.webp",
      noteZh: "极简横线对账清单清晰对比分散购买服务与 Future 会员一体化打包价格。",
      noteEn: "Minimal hairline-ruled breakdown contrasting fragmented specialist costs against a unified Future membership."
    },
    {
      id: "future-fit-sec-06",
      index: "06",
      nameZh: "双档会员计划区标题带",
      nameEn: "Membership Section Heading",
      selector: "<section>",
      bbox: "1440 × 335px (y: 3907px)",
      img: "/catalog/future-fit/sections/06-section.webp",
      noteZh: "充足留白承接 44px 衬线小节标题与月付/年付切换胶囊。",
      noteEn: "Airy transition band framing the 44px editorial heading and pill billing toggle."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖石灰辅助区块底",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#E7E6E3",
      share: "47.0%"
    },
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "45.4%"
    },
    {
      roleZh: "深炭黑页脚与强对比底",
      roleEn: "Obsidian Dark Footer",
      cssVar: "--brand-ink",
      hex: "#111318",
      share: "6.8%"
    },
    {
      roleZh: "曜石黑主按钮强调色",
      roleEn: "Obsidian Primary Pill",
      cssVar: "--brand-accent",
      hex: "#0B0F14",
      share: "0.3%"
    },
    {
      roleZh: "石膏灰 1px 细边框",
      roleEn: "Stone Hairline Border",
      cssVar: "--brand-border",
      hex: "#CFCDC7",
      share: "0.2%"
    },
    {
      roleZh: "深岩灰辅助说明文字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#5A616B",
      share: "0.2%"
    },
    {
      roleZh: "浅暖灰次级浮面",
      roleEn: "Soft Stone Elevated",
      cssVar: "--brand-elevated",
      hex: "#D8D8D5",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "50px",
      weight: "400",
      lineHeight: "52.5px (1.05)",
      tracking: "-1.25px (-0.025em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 50px; font-weight: 400; line-height: 1.05; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "400",
      lineHeight: "48.4px (1.10)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 44px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: #0B0F14;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "25px",
      weight: "400",
      lineHeight: "30px (1.20)",
      tracking: "-0.25px",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 25px; font-weight: 400; line-height: 1.2; color: #17181A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "seasonSans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #1C2127;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "曜石黑全圆角主按钮（Get Your Health Check）",
      targetEn: "Obsidian Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 49px · padding: 0 26px · bg #0B0F14",
      cssSnippet:
        "height: 49px; padding: 0 26px; border-radius: 9999px; background: #0B0F14; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "1px 细线双档会员方案卡",
      targetEn: "Hairline Membership Card",
      radius: "16px",
      border: "1px solid #CFCDC7",
      shadow: "none",
      extra: "background: #FFFFFF · flat quiet border",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #CFCDC7; border-radius: 16px; padding: 32px; box-shadow: none;"
    },
    {
      targetZh: "深色健康指标演示手机框",
      targetEn: "Framed Dark App Stage",
      radius: "20px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      shadow: "0 20px 48px rgba(11, 15, 20, 0.14)",
      extra: "background: #0C1014",
      cssSnippet:
        "background: #0C1014; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 48px rgba(11,15,20,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "曜石黑全圆角主行动钮",
      targetEn: "Obsidian Pill Primary CTA",
      restBg: "#0B0F14",
      restBorder: "#0B0F14",
      restColor: "#FFFFFF",
      hoverBg: "#242A33",
      hoverBorder: "#242A33",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".future-pill-btn { background: #0B0F14; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.future-pill-btn:hover { background: #242A33; }"
    },
    {
      targetZh: "浅底细边框次级按钮",
      targetEn: "Stone Outline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#CFCDC7",
      restColor: "#1C2127",
      hoverBg: "#E7E6E3",
      hoverBorder: "#0B0F14",
      hoverColor: "#0B0F14",
      transition: "150ms ease",
      cssSnippet:
        ".future-outline-btn { background: #FFFFFF; color: #1C2127; border: 1px solid #CFCDC7; border-radius: 9999px; transition: all 150ms ease; }\n.future-outline-btn:hover { background: #E7E6E3; border-color: #0B0F14; }"
    }
  ]
};
