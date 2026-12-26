import type { CatalogScrapedData } from "@/core/design-md";

export const levelsHealthScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.levels.com/",
      desktopImg: "/catalog/levels-health/pages/home-desktop.jpg",
      mobileImg: "/catalog/levels-health/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗底顶栏与公告细条",
          nameEn: "Dark Header & Promo Strip",
          layoutZh: "双层暗顶栏",
          layoutEn: "Header + Strip",
          noteZh: "顶部浅白 HSA/FSA 优惠公告细条衔接深炭毛玻璃（blur 8px）主导航，左侧呈现 Levels 阶梯字标，右侧放置 Login 与纯白 Buy now 圆角主钮。",
          noteEn: "Slim top HSA/FSA promo strip above a frosted dark #131413 navbar featuring the Levels mark left and Login / solid white Buy now actions right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.94 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "暗调人像代谢主首屏",
          nameEn: "Moody Metabolic Hero",
          layoutZh: "满幅叠字屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "全幅低照度运动人像铺底，左侧以 102.4px ttHoves 紧密负字距（-5.12px）白字大标直击核心价值并配白底主行动钮。",
          noteEn: "Atmospheric low-key portrait overlaid with massive 102.4px tight-tracked (-5.12px) ttHoves display typography and crisp white CTA.",
          bounds: {
            desktop: { topPct: 0.94, heightPct: 7.81 },
            mobile: { topPct: 0.58, heightPct: 5.02 }
          }
        },
        {
          index: "03",
          nameZh: "血糖曲线与理念陈述",
          nameEn: "Glucose Curve Statement",
          layoutZh: "左文右曲线",
          layoutEn: "Split + Chart",
          noteZh: "转入清爽浅灰白（#F5F7F7）画布，左侧阐释个性化营养理念，右侧配高识别度青绿（#1D7D6C）血糖波动可视化曲线。",
          noteEn: "Shifts to crisp #F5F7F7 pairing personalized nutrition copy with a signature teal (#1D7D6C) glucose response curve graphic.",
          bounds: {
            desktop: { topPct: 8.75, heightPct: 6.57 },
            mobile: { topPct: 5.6, heightPct: 5.63 }
          }
        },
        {
          index: "04",
          nameZh: "代谢系统与应用预览阵",
          nameEn: "Metabolic System & App UI",
          layoutZh: "多卡加终端",
          layoutEn: "App Showcase",
          noteZh: "穿插纯白卡片与深炭手机界面，系统拆解饮食打分、动态监测与行为反馈闭环。",
          noteEn: "Alternates bright cards with crisp dark-mode phone screens illustrating meal scoring, continuous tracking, and daily insights.",
          bounds: {
            desktop: { topPct: 15.32, heightPct: 18.57 },
            mobile: { topPct: 11.23, heightPct: 14.77 }
          }
        },
        {
          index: "05",
          nameZh: "饮食影响深度图解区",
          nameEn: "Food Impact Visual Band",
          layoutZh: "双栏图解带",
          layoutEn: "2-Col Visual",
          noteZh: "以实测餐后对比数据直观展示不同食物对同一身体的差异反馈。",
          noteEn: "Side-by-side real-world meal comparison charts illustrating individual metabolic responses clearly.",
          bounds: {
            desktop: { topPct: 33.89, heightPct: 6.64 },
            mobile: { topPct: 26, heightPct: 5.47 }
          }
        },
        {
          index: "06",
          nameZh: "核心趋势指标引导条",
          nameEn: "Key Patterns Callout",
          layoutZh: "紧凑标题带",
          layoutEn: "Section Intro",
          noteZh: "362px 清爽过渡模块承接上方实验图解并引入日常饮食记录工具。",
          noteEn: "Concise 362px editorial transition framing daily metabolic pattern discovery.",
          bounds: {
            desktop: { topPct: 40.53, heightPct: 2.78 },
            mobile: { topPct: 31.47, heightPct: 1.79 }
          }
        },
        {
          index: "07",
          nameZh: "多样化饮食记录模块",
          nameEn: "Log Food Your Way",
          layoutZh: "三列交互卡",
          layoutEn: "3-Col Methods",
          noteZh: "展示拍照识餐、语音与条码录入等多种低摩擦记录方式。",
          noteEn: "Highlights photo logging, voice notes, and barcode scanning inside calm hairline cards.",
          bounds: {
            desktop: { topPct: 43.31, heightPct: 10.08 },
            mobile: { topPct: 33.26, heightPct: 2.57 }
          }
        },
        {
          index: "08",
          nameZh: "会员故事、方案与黑底页脚",
          nameEn: "Member Stories & Footer",
          layoutZh: "长卷加黑脚",
          layoutEn: "Stories + Footer",
          noteZh: "串联临床改善指标、真人见证视频卡、常见问答并稳稳收束于深炭黑（#0B0D0C）多栏页脚与医学声明。",
          noteEn: "Unites clinical proof tiles, member video testimonials, FAQ rows, and a full-bleed #0B0D0C footer with regulatory notices.",
          bounds: {
            desktop: { topPct: 53.39, heightPct: 46.61 },
            mobile: { topPct: 35.83, heightPct: 64.17 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.levels.com/login",
      desktopImg: "/catalog/levels-health/pages/login-desktop.webp",
      mobileImg: "/catalog/levels-health/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简居中品牌顶栏",
          nameEn: "Centered Auth Header",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "80px（移动 76px）纯净白底居中呈现黑色 Levels 阶梯标志。",
          noteEn: "80px desktop (76px mobile) minimal white header centering the monochrome Levels mark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.89 },
            mobile: { topPct: 0, heightPct: 9 }
          }
        },
        {
          index: "02",
          nameZh: "青绿按钮登录卡片",
          nameEn: "Teal CTA Login Card",
          layoutZh: "居中单卡框",
          layoutEn: "Centered Card",
          noteZh: "柔和灰白画布中央放置纯白邮箱/密码表单卡片，主登录钮采用品牌医学青绿（#1D7D6C）全圆角。",
          noteEn: "Clean white email and password form card anchored by a signature #1D7D6C teal rounded Log in button.",
          bounds: {
            desktop: { topPct: 8.89, heightPct: 81.78 },
            mobile: { topPct: 9, heightPct: 78.2 }
          }
        },
        {
          index: "03",
          nameZh: "客服帮助轻量页脚",
          nameEn: "Support Hint Footer",
          layoutZh: "居中单行脚",
          layoutEn: "Minimal Footer",
          noteZh: "底部轻量提示 support@levels.com 协助入口，无多余干扰。",
          noteEn: "Quiet closing strip offering direct support@levels.com contact without clutter.",
          bounds: {
            desktop: { topPct: 90.67, heightPct: 9.33 },
            mobile: { topPct: 87.2, heightPct: 12.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "levels-health-sec-01",
      index: "01",
      nameZh: "暗底顶栏与公告细条",
      nameEn: "Dark Glass Header & Strip",
      selector: "<header>",
      bbox: "1440 × 122px (y: 0px)",
      img: "/catalog/levels-health/sections/01-header.webp",
      noteZh: "顶部福利公告条与 85% 透明暗黑毛玻璃导航无缝衔接，右侧 Buy now 反白按钮清晰醒目。",
      noteEn: "Clean promo strip stacked over a translucent dark glass navbar anchored by a sharp white Buy now button."
    },
    {
      id: "levels-health-sec-02",
      index: "02",
      nameZh: "暗调人像超大标题首屏",
      nameEn: "Moody Metabolic Display Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 122px)",
      img: "/catalog/levels-health/sections/02-section.webp",
      noteZh: "102.4px 负字距白字大标压在低照度人物侧影之上，极具精准医学品牌张力。",
      noteEn: "Huge 102.4px tight-tracked white headline layered cleanly against moody editorial portrait photography."
    },
    {
      id: "levels-health-sec-03",
      index: "03",
      nameZh: "浅灰白血糖曲线陈述区",
      nameEn: "Glucose Curve Editorial Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1139px)",
      img: "/catalog/levels-health/sections/03-section.webp",
      noteZh: "56px 标题配合极简青绿折线可视化，一键完成从情绪首屏到科学论证的转场。",
      noteEn: "56px crisp statement paired with a clean teal spike chart shifting smoothly from mood to clinical proof."
    },
    {
      id: "levels-health-sec-04",
      index: "04",
      nameZh: "代谢管理手机终端矩阵",
      nameEn: "Metabolic App Mockup System",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1995px)",
      img: "/catalog/levels-health/sections/04-section.webp",
      noteZh: "浅雾灰展台上对齐摆放深色模式 App 界面，精细呈现全天候指标趋势。",
      noteEn: "Crisp dark-mode mobile UI previews arranged cleanly over a soft mist-gray showcase surface."
    },
    {
      id: "levels-health-sec-05",
      index: "05",
      nameZh: "饮食反馈对比可视化带",
      nameEn: "Meal Response Comparison",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4413px)",
      img: "/catalog/levels-health/sections/05-section.webp",
      noteZh: "将复杂生物传感数据提炼成一目了然的餐后波形对比卡。",
      noteEn: "Distills continuous biosensor data into approachable meal-by-meal curve comparisons."
    },
    {
      id: "levels-health-sec-06",
      index: "06",
      nameZh: "关键健康模式引导横条",
      nameEn: "Patterns Intro Transition",
      selector: "<section>",
      bbox: "1440 × 362px (y: 5278px)",
      img: "/catalog/levels-health/sections/06-section.webp",
      noteZh: "清爽 362px 留白模块收束视觉密度，承接下文多方式饮食记录。",
      noteEn: "Airy 362px typographic pause introducing multi-modal daily food logging workflows."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心卡片画布",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "44.3%"
    },
    {
      roleZh: "暖雾灰交替过渡底色",
      roleEn: "Soft Off-White Band",
      cssVar: "--brand-offwhite",
      hex: "#F7F7F5",
      share: "19.1%"
    },
    {
      roleZh: "浅灰青数据区块底色",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-mist",
      hex: "#F3F5F4",
      share: "12.1%"
    },
    {
      roleZh: "冷雾白全局辅助画布",
      roleEn: "Primary Light Canvas",
      cssVar: "--brand-canvas-light",
      hex: "#F5F7F7",
      share: "9.9%"
    },
    {
      roleZh: "深炭黑终端与首屏底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#131413",
      share: "7.6%"
    },
    {
      roleZh: "暗夜黑多栏页脚底色",
      roleEn: "Abyssal Footer Black",
      cssVar: "--brand-footer",
      hex: "#0B0D0C",
      share: "3.7%"
    },
    {
      roleZh: "医学青绿数据强调色",
      roleEn: "Clinical Teal Accent",
      cssVar: "--brand-accent",
      hex: "#1D7D6C",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ttHoves",
      freeAlternative: "Plus Jakarta Sans",
      size: "102.4px",
      weight: "500",
      lineHeight: "97.28px (0.95)",
      tracking: "-5.12px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 102.4px; font-weight: 500; line-height: 0.95; letter-spacing: -0.05em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ttHoves",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "58.24px (1.04)",
      tracking: "-2.24px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.04; letter-spacing: -0.04em; color: #131413;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ttHoves",
      freeAlternative: "Inter",
      size: "44.8px",
      weight: "500",
      lineHeight: "47.49px (1.06)",
      tracking: "-1.79px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 44.8px; font-weight: 500; line-height: 1.06; letter-spacing: -0.04em; color: #131413;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ttHoves",
      freeAlternative: "Inter",
      size: "14px",
      weight: "600",
      lineHeight: "20px (1.43)",
      tracking: "2.24px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 600; line-height: 1.43; letter-spacing: 0.16em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暗底顶栏反白主按钮（Buy now）",
      targetEn: "Header Crisp White CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px · bg #FFFFFF",
      cssSnippet:
        "height: 36px; padding: 0 16px; border-radius: 8px; background: #FFFFFF; color: #131413; border: none;"
    },
    {
      targetZh: "毛玻璃暗黑顶部导航栏",
      targetEn: "Frosted Dark Navbar",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      shadow: "none",
      extra: "height: 73px · backdrop-filter: blur(8px)",
      cssSnippet:
        "height: 73px; background: rgba(19, 20, 19, 0.85); backdrop-filter: blur(8px); border-bottom: 1px solid rgba(255, 255, 255, 0.1);"
    },
    {
      targetZh: "浅灰细框指标与登录卡",
      targetEn: "Hairline Clinical Card",
      radius: "12px",
      border: "1px solid #C9D0CE",
      shadow: "none",
      extra: "bg #FFFFFF · clean clinical spacing",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #C9D0CE; border-radius: 12px; padding: 28px; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏反白购买主按钮",
      targetEn: "White Header Buy Button",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#131413",
      hoverBg: "#EDF5F2",
      hoverBorder: "#EDF5F2",
      hoverColor: "#131413",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".lvl-buy { background: #FFFFFF; color: #131413; border-radius: 8px; transition: background-color 150ms ease; }\n.lvl-buy:hover { background: #EDF5F2; }"
    },
    {
      targetZh: "医学青绿登录主按钮",
      targetEn: "Clinical Teal Login Pill",
      restBg: "#186A5B",
      restBorder: "#186A5B",
      restColor: "#FFFFFF",
      hoverBg: "#1D7D6C",
      hoverBorder: "#1D7D6C",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".lvl-login { background: #186A5B; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.lvl-login:hover { background: #1D7D6C; }"
    }
  ]
};
