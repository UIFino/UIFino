import type { CatalogScrapedData } from "@/core/design-md";

export const grilliTypeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.grillitype.com/",
      desktopImg: "/catalog/grilli-type/pages/home-desktop.webp",
      mobileImg: "/catalog/grilli-type/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞士极简纯白顶栏",
          nameEn: "Swiss White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动端均为 58px 极简纯白导航，无边框无阴影，仅以锐利无衬线字标与分类链接领航。",
          noteEn: "Minimal 58px pure-white Swiss bar with crisp black sans links and zero chrome clutter.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.79 },
            mobile: { topPct: 0, heightPct: 0.79 }
          }
        },
        {
          index: "02",
          nameZh: "节日巨字与插画首屏",
          nameEn: "Giant Display Hero Stage",
          layoutZh: "巨字加吉祥",
          layoutEn: "Display + Art",
          noteZh: "超大号紧字距标题居中置于纯净白底，配紫蓝趣味插画点亮瑞士字厂的克制气质。",
          noteEn: "Monumental tight-tracked grotesque headline paired with a playful purple studio mascot.",
          bounds: {
            desktop: { topPct: 0.79, heightPct: 9.71 },
            mobile: { topPct: 0.79, heightPct: 8.21 }
          }
        },
        {
          index: "03",
          nameZh: "新作发布与精选字体墙",
          nameEn: "Latest Releases & Families",
          layoutZh: "海报网格墙",
          layoutEn: "Poster Grid",
          noteZh: "高反差全幅彩色样张展示最新字体家族，随后切入规整 3 列黑白/亮彩精选陈列。",
          noteEn: "Vivid full-bleed specimen banners flowing into a structured 3-column featured family grid.",
          bounds: {
            desktop: { topPct: 10.5, heightPct: 24.5 },
            mobile: { topPct: 9.0, heightPct: 23.0 }
          }
        },
        {
          index: "04",
          nameZh: "定制字体与实景应用墙",
          nameEn: "Commissions & Type in Use",
          layoutZh: "双列拼贴流",
          layoutEn: "Editorial Grid",
          noteZh: "并列展示 Figma Sans、TikTok、Decathlon 等商业定制标杆与现实印刷/数字应用摄影。",
          noteEn: "Custom commission cards (Figma Sans, TikTok, Decathlon) paired with real-world photography.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 39.0 },
            mobile: { topPct: 32.0, heightPct: 40.0 }
          }
        },
        {
          index: "05",
          nameZh: "柔彩试用引导三连卡",
          nameEn: "Pastel Onboarding Cards",
          layoutZh: "三列撞色卡",
          layoutEn: "3-Col Pastel",
          noteZh: "以薰衣草（#D0BEFF）、珊瑚橙（#FF8C5D）与淡灰（#C4C4C4）三张插画卡说明先试后买。",
          noteEn: "Flat #D0BEFF lavender, #FF8C5D coral, and #C4C4C4 cards guiding trial licenses and inspiration.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 11.0 },
            mobile: { topPct: 72.0, heightPct: 15.0 }
          }
        },
        {
          index: "06",
          nameZh: "极简试字条与纯黑页脚",
          nameEn: "Type Tester & Black Footer",
          layoutZh: "试字加暗底",
          layoutEn: "Tester + Footer",
          noteZh: "巨型交互输入栏“Type...”后紧接利落纯黑 #000000 瑞士目录页脚收束全页。",
          noteEn: "Oversized live Type... specimen field flowing cleanly into a stark #000000 directory footer.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "grilli-type-sec-01",
      index: "01",
      nameZh: "纯白极简瑞士导航栏",
      nameEn: "Minimal Swiss Top Bar",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/grilli-type/sections/01-header.webp",
      noteZh: "极致克制的 58px 纯白顶栏，留出充分呼吸空间给下方字体主舞台。",
      noteEn: "Restrained 58px pure-white top bar yielding total visual stage to the type specimens."
    },
    {
      id: "grilli-type-sec-02",
      index: "02",
      nameZh: "节日主题巨字与插画首屏",
      nameEn: "Display Headline & Mascot",
      selector: "<section>",
      bbox: "1440 × 840px (y: 58px)",
      img: "/catalog/grilli-type/sections/02-footer.webp",
      noteZh: "巨幅无衬线主标题配俏皮紫色插画，展现当代瑞士字体厂温度。",
      noteEn: "Oversized display lettering warmed by a charming studio illustration on pure white."
    },
    {
      id: "grilli-type-sec-03",
      index: "03",
      nameZh: "最新字体海报与样张墙",
      nameEn: "Latest Typeface Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 767px)",
      img: "/catalog/grilli-type/sections/03-latest.webp",
      noteZh: "高反差全幅样张海报直接展示新字体几何比例与视觉性格。",
      noteEn: "Bold full-bleed specimen artwork showcasing new foundry releases."
    },
    {
      id: "grilli-type-sec-04",
      index: "04",
      nameZh: "商业定制项目经典案例",
      nameEn: "Custom Type Commissions",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2558px)",
      img: "/catalog/grilli-type/sections/04-commissions.webp",
      noteZh: "规整网格呈现 Figma Sans、TikTok、Decathlon 等国际定制字库。",
      noteEn: "Clean grid of bespoke corporate wordmarks and UI typefaces."
    },
    {
      id: "grilli-type-sec-05",
      index: "05",
      nameZh: "薰衣草与珊瑚试用引导卡",
      nameEn: "Pastel Trial & Guide Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5409px)",
      img: "/catalog/grilli-type/sections/05-cards.webp",
      noteZh: "三张饱和度恰到好处的平涂彩卡，配极简 1px 秩序与利落箭头。",
      noteEn: "Crisp flat lavender, coral, and silver cards simplifying licensing and trials."
    },
    {
      id: "grilli-type-sec-06",
      index: "06",
      nameZh: "交互试字栏与纯黑页脚",
      nameEn: "Type Tester & Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 6210px)",
      img: "/catalog/grilli-type/sections/06-footer.webp",
      noteZh: "巨型交互输入栏“Type...”衔接极简纯黑多列页脚。",
      noteEn: "Signature live Type... input field above the stark black Grilli Type footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯净白主画布底",
      roleEn: "Gallery White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "73.1%"
    },
    {
      roleZh: "纯黑字体墨色与页脚",
      roleEn: "Pure Black Ink & Footer",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "12.3%"
    },
    {
      roleZh: "中性银灰试用卡片底",
      roleEn: "Swiss Silver Card Fill",
      cssVar: "--brand-silver",
      hex: "#C4C4C4",
      share: "4.4%"
    },
    {
      roleZh: "暖珊瑚橙引导卡片色",
      roleEn: "Warm Coral Accent Card",
      cssVar: "--brand-coral",
      hex: "#FF8C5D",
      share: "4.4%"
    },
    {
      roleZh: "淡薰衣草紫引导卡色",
      roleEn: "Soft Lavender Accent",
      cssVar: "--brand-lavender",
      hex: "#D0BEFF",
      share: "4.4%"
    },
    {
      roleZh: "明黄局部高亮强调色",
      roleEn: "Signal Yellow Highlight",
      cssVar: "--brand-yellow",
      hex: "#FFD500",
      share: "1.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "120px",
      weight: "400",
      lineHeight: "120px (1.00)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 120px; font-weight: 400; line-height: 1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #000000;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #525252;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薰衣草平涂引导卡片",
      targetEn: "Flat Lavender Feature Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "background: #D0BEFF",
      cssSnippet: "background: #D0BEFF; border-radius: 12px; color: #000000;"
    },
    {
      targetZh: "珊瑚橙平涂说明卡片",
      targetEn: "Flat Coral Feature Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "background: #FF8C5D",
      cssSnippet: "background: #FF8C5D; border-radius: 12px; color: #000000;"
    },
    {
      targetZh: "巨型交互试字输入框",
      targetEn: "Giant Live Type Field",
      radius: "0px",
      border: "1px solid rgba(0, 0, 0, 0.2)",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border-top: 1px solid rgba(0,0,0,0.2); border-bottom: 1px solid rgba(0,0,0,0.2); border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "极简纯黑文本操作钮",
      targetEn: "Crisp Black Action Link",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".gt-btn { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.gt-btn:hover { background: #262626; }"
    },
    {
      targetZh: "纯白描边次级操作钮",
      targetEn: "White Hairline Button",
      restBg: "#FFFFFF",
      restBorder: "#A8A8A8",
      restColor: "#000000",
      hoverBg: "#D0BEFF",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".gt-ghost { background: #FFFFFF; border: 1px solid #A8A8A8; color: #000000; border-radius: 9999px; transition: all 150ms ease; }\n.gt-ghost:hover { background: #D0BEFF; border-color: #000000; }"
    }
  ]
};
