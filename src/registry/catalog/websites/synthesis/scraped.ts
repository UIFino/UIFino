import type { CatalogScrapedData } from "@/core/design-md";

export const synthesisScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1150px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.synthesis.com/",
      desktopImg: "/catalog/synthesis/pages/home-desktop.jpg",
      mobileImg: "/catalog/synthesis/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "星夜通栏顶栏",
          nameEn: "Deep-Space Top Navbar",
          layoutZh: "单行极简栏",
          layoutEn: "Minimal Top Bar",
          noteZh: "高度 63px，深蓝太空画布上左右排布 SYNTHESIS 双三角徽标与极简 Log in 入口，零冗余导航项干扰转化。",
          noteEn: "63px minimal header placing the twin-triangle SYNTHESIS wordmark left and a clean Log in link right over deep navy.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.48 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "太空舱导师首屏与平板实景",
          nameEn: "Tutor Hero & iPad Stage",
          layoutZh: "左文右机模",
          layoutEn: "Split Hero + iPad",
          noteZh: "深邃星夜蓝（#010D29 / #0A1097）配 58px Work Sans 粗体大标、琥珀金（#FFD000）主按钮与右侧 iPad 互动算术演示窗，下接个性化数学伴学面板。",
          noteEn: "Deep-space navy (#010D29 / #0A1097) hero pairing 58px Work Sans 700 typography and a #FFD000 amber CTA with an iPad math lesson stage.",
          bounds: {
            desktop: { topPct: 0.48, heightPct: 12.52 },
            mobile: { topPct: 0.63, heightPct: 10.87 }
          }
        },
        {
          index: "03",
          nameZh: "家长证言与三段式互动课例",
          nameEn: "Testimonials & Lesson Demos",
          layoutZh: "双言加三排",
          layoutEn: "Quotes + 3 Demos",
          noteZh: "居中大字宣言下方以半透明星雾紫描边卡片展示家长证言，随后连续展开三组真人学习视频与微交互算术演示卡。",
          noteEn: "Centered editorial thesis above glass-bordered parent testimonials followed by three alternating interactive lesson video showcases.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 24.2 },
            mobile: { topPct: 11.5, heightPct: 21.5 }
          }
        },
        {
          index: "04",
          nameZh: "数学根基四象限与对比矩阵",
          nameEn: "Foundations & Comparison Grid",
          layoutZh: "四图加双表",
          layoutEn: "4 Icons + Compare",
          noteZh: "以深海靛蓝底板呈现四大几何数学能力徽标，下接 The only digitally-native math tool 对照表，凸显自适应教学优势。",
          noteEn: "Deep indigo section pairing four geometric math mastery badges with a side-by-side digitally-native curriculum comparison table.",
          bounds: {
            desktop: { topPct: 37.2, heightPct: 19.8 },
            mobile: { topPct: 33.0, heightPct: 18.0 }
          }
        },
        {
          index: "05",
          nameZh: "双档订阅定价与 SpaceX 溯源",
          nameEn: "Pricing Tiers & SpaceX Story",
          layoutZh: "双卡加叙事",
          layoutEn: "2-Tier + Origin",
          noteZh: "靛紫高光卡片并排对比 Monthly（$29）与 Annual（$119）方案，衔接实录课程视频与 SpaceX 校园起源火箭摄影横幅。",
          noteEn: "Side-by-side violet-indigo Monthly ($29) and Annual ($119) pricing cards leading into real lesson previews and SpaceX school heritage.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 21.5 },
            mobile: { topPct: 51.0, heightPct: 23.5 }
          }
        },
        {
          index: "06",
          nameZh: "纯白问答手风琴与暗红页脚",
          nameEn: "White FAQ & Burgundy Footer",
          layoutZh: "白问答黑脚",
          layoutEn: "FAQ + Dark Footer",
          noteZh: "以高反差纯白卡片承载 Common Questions 折叠问答，尾部切入暗褐紫红（#2A0E00）太空使命收口与三栏品牌页脚。",
          noteEn: "Crisp white Common Questions accordion contrasting against deep navy, closing with a warm dark-burgundy (#2A0E00) mission card and 3-column footer.",
          bounds: {
            desktop: { topPct: 78.5, heightPct: 21.5 },
            mobile: { topPct: 74.5, heightPct: 25.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "synthesis-sec-01",
      index: "01",
      nameZh: "星夜首屏与 iPad 算术演示",
      nameEn: "Deep-Space Hero & iPad Stage",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/synthesis/sections/01-article.webp",
      noteZh: "63px 顶栏衔接皇家蓝渐变星夜舞台，左置 58px Work Sans 粗标与琥珀黄免费试用按钮，右置高饱和 iPad 真机互动课界面。",
      noteEn: "63px top bar above a royal-navy cosmic stage pairing 58px Work Sans 700 hero copy and #FFD000 CTA with a live iPad math interface."
    },
    {
      id: "synthesis-sec-02",
      index: "02",
      nameZh: "数学革新宣言与家长评价双卡",
      nameEn: "Math Revolution & Quote Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1705px)",
      img: "/catalog/synthesis/sections/02-article.webp",
      noteZh: "深海军蓝画布（#010D29）中以居中 50px 大标定调，下方双栏 20% 透明细白框承载真实家长五星反馈。",
      noteEn: "Deep navy (#010D29) band featuring centered 50px Work Sans heading above two 20%-white bordered testimonial cards."
    },
    {
      id: "synthesis-sec-03",
      index: "03",
      nameZh: "四大核心思维能力图标矩阵",
      nameEn: "4-Pillar Math Foundations Grid",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4907px)",
      img: "/catalog/synthesis/sections/03-article.webp",
      noteZh: "深蓝轨道底纹配合青蓝线框圆环算术符号，清晰可视化从基础运算到高阶博弈的认知进阶。",
      noteEn: "Cosmic orbital backdrop highlighting four cyan-outlined circular math badges framing the foundational mastery curriculum."
    },
    {
      id: "synthesis-sec-04",
      index: "04",
      nameZh: "数字原生教学对比面板",
      nameEn: "Digitally-Native Comparison",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6206px)",
      img: "/catalog/synthesis/sections/04-article.webp",
      noteZh: "以蓝紫荧光对照卡拆解 Synthesis Tutor 与传统纸笔补习的交互差异，强化主动推演心智。",
      noteEn: "Illuminated indigo comparison grid contrasting interactive AI tutoring mechanics against passive worksheet learning."
    },
    {
      id: "synthesis-sec-05",
      index: "05",
      nameZh: "月付与年付靛紫双档定价卡",
      nameEn: "Monthly & Annual Pricing Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 7891px)",
      img: "/catalog/synthesis/sections/05-article.webp",
      noteZh: "深蓝表面与高亮靛紫（#6259DF）年付推荐卡形成清晰转化焦点，36px Work Sans 600 紧字距呈现价格阶梯。",
      noteEn: "Dual pricing cards contrasting muted navy Monthly ($29) with highlighted #6259DF indigo Annual ($119) tier in 36px Work Sans."
    },
    {
      id: "synthesis-sec-06",
      index: "06",
      nameZh: "纯白折叠常见问题面板",
      nameEn: "High-Contrast White FAQ Panel",
      selector: "<article>",
      bbox: "1440 × 840px (y: 10348px)",
      img: "/catalog/synthesis/sections/06-article.webp",
      noteZh: "在深色星夜长卷末尾引入高亮度纯白（#FFFFFF）圆角折叠列表，让密集条款阅读毫无视觉疲劳。",
      noteEn: "High-contrast #FFFFFF rounded FAQ card breaking up the dark cosmic scroll for effortless parent policy scanning."
    }
  ],
  measuredColors: [
    {
      roleZh: "星夜深空主底",
      roleEn: "Deep Space Navy Canvas",
      cssVar: "--syn-canvas",
      hex: "#010D29",
      share: "39.6%"
    },
    {
      roleZh: "皇家钴蓝舞台底",
      roleEn: "Royal Indigo Hero Surface",
      cssVar: "--syn-royal",
      hex: "#0A1097",
      share: "22.6%"
    },
    {
      roleZh: "深海午夜卡片底",
      roleEn: "Midnight Panel Surface",
      cssVar: "--syn-surface",
      hex: "#001E64",
      share: "15.6%"
    },
    {
      roleZh: "尾屏暖褐暗红底",
      roleEn: "Warm Mars Burgundy Band",
      cssVar: "--syn-mars",
      hex: "#2A0E00",
      share: "12.2%"
    },
    {
      roleZh: "高反差问答纯白",
      roleEn: "FAQ Pure White Card",
      cssVar: "--syn-white",
      hex: "#FFFFFF",
      share: "4.2%"
    },
    {
      roleZh: "推荐定价电光靛紫",
      roleEn: "Featured Indigo Highlight",
      cssVar: "--syn-indigo",
      hex: "#6259DF",
      share: "1.2%"
    },
    {
      roleZh: "太空舱琥珀金主色",
      roleEn: "Signal Amber Gold CTA",
      cssVar: "--syn-amber",
      hex: "#FFD000",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "58px",
      weight: "700",
      lineHeight: "63.8px (1.10)",
      tracking: "0.8px (0.014em)",
      cssSnippet: "font-family: \"Work Sans\", system-ui, sans-serif; font-size: 58px; font-weight: 700; line-height: 1.1; letter-spacing: 0.014em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "50px",
      weight: "700",
      lineHeight: "55px (1.10)",
      tracking: "0em",
      cssSnippet: "font-family: \"Work Sans\", system-ui, sans-serif; font-size: 50px; font-weight: 700; line-height: 1.1; color: #FFFFFF;"
    },
    {
      level: "H3 Pricing & Card",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "36px",
      weight: "600",
      lineHeight: "41.4px (1.15)",
      tracking: "-1.08px (-0.03em)",
      cssSnippet: "font-family: \"Work Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.15; letter-spacing: -0.03em; color: #FFFFFF;"
    },
    {
      level: "Eyebrow Kicker",
      detectedFamily: "Work Sans",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "700",
      lineHeight: "19.5px (1.50)",
      tracking: "1.82px (0.14em)",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #B2A9FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀金行动主按钮（Try it for free）",
      targetEn: "Amber Gold Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "0 6px 24px rgba(255, 208, 0, 0.28)",
      extra: "bg: #FFD000 · ink: #010D29 · 700 weight",
      cssSnippet: "background: #FFD000; color: #010D29; border-radius: 8px; padding: 14px 28px; font-weight: 700; box-shadow: 0 6px 24px rgba(255, 208, 0, 0.28);"
    },
    {
      targetZh: "半透明星雾内容卡片",
      targetEn: "Translucent Cosmic Feature Card",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      shadow: "0 16px 40px rgba(1, 13, 41, 0.45)",
      extra: "1150px container · #001E64 surface",
      cssSnippet: "max-width: 1150px; background: #001E64; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 16px;"
    },
    {
      targetZh: "高反差问答与平板演示框",
      targetEn: "White FAQ & iPad Frame",
      radius: "16px",
      border: "1px solid rgba(150, 169, 226, 0.35)",
      shadow: "0 20px 48px rgba(0, 0, 0, 0.35)",
      extra: "bg: #FFFFFF · crisp readable typography",
      cssSnippet: "background: #FFFFFF; color: #020718; border-radius: 16px; border: 1px solid rgba(150, 169, 226, 0.35);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金免费试用主按钮（Try it for free）",
      targetEn: "Amber Gold Free Trial CTA",
      restBg: "#FFD000",
      restBorder: "#FFD000",
      restColor: "#010D29",
      hoverBg: "#FFE047",
      hoverBorder: "#FFE047",
      hoverColor: "#010D29",
      transition: "200ms ease",
      cssSnippet: ".syn-cta { background: #FFD000; color: #010D29; border-radius: 8px; transition: background-color 200ms ease, transform 200ms ease; }\n.syn-cta:hover { background: #FFE047; transform: translateY(-1px); }"
    },
    {
      targetZh: "靛紫定价卡片操作按钮（Select Annual）",
      targetEn: "Indigo Pricing Tier Action",
      restBg: "#6259DF",
      restBorder: "#96A9E2",
      restColor: "#FFFFFF",
      hoverBg: "#746CEB",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".syn-tier-btn { background: #6259DF; color: #FFFFFF; border: 1px solid #96A9E2; border-radius: 8px; transition: all 200ms ease; }\n.syn-tier-btn:hover { background: #746CEB; border-color: #FFFFFF; }"
    }
  ]
};
