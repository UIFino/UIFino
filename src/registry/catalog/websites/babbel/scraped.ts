import type { CatalogScrapedData } from "@/core/design-md";

export const babbelScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1136px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.babbel.com/",
      desktopImg: "/catalog/babbel/pages/home-desktop.webp",
      mobileImg: "/catalog/babbel/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "烈焰橘标纯白顶栏",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px（桌面与移动一致），米白画布（#F6F4EF）左置烈焰橘 Babbel 字标，右配全胶囊注册主按钮。",
          noteEn: "64px #F6F4EF header pairing the flame-orange Babbel wordmark left with compact locale controls and a pill sign-up CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.81 }
          }
        },
        {
          index: "02",
          nameZh: "暖纸衬线选语言主首屏",
          nameEn: "Language Selector Hero",
          layoutZh: "双栏主首屏",
          layoutEn: "Split Hero",
          noteZh: "40px Feature Text 优雅衬线提问配合圆角国旗语言胶囊选择器与活泼手持学习插画摄影。",
          noteEn: "40px editorial serif prompt paired with compact language-picker pills and playful warm-toned photography.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 10.01 },
            mobile: { topPct: 0.81, heightPct: 8.36 }
          }
        },
        {
          index: "03",
          nameZh: "三步法交替图文教学流",
          nameEn: "Editorial Method Showcase",
          layoutZh: "图文交替带",
          layoutEn: "Alternating Rows",
          noteZh: "在米白纸面上以清晰左右分栏展开对话口语、碎片节奏与多维练习三大方法论模块。",
          noteEn: "Balanced alternating splits over #F6F4EF paper illustrating speaking confidence, flexible pacing, and varied tools.",
          bounds: {
            desktop: { topPct: 11.11, heightPct: 28.88 },
            mobile: { topPct: 9.17, heightPct: 23.22 }
          }
        },
        {
          index: "04",
          nameZh: "阳光黄方法论与口碑区",
          nameEn: "Yellow Method & Reviews",
          layoutZh: "黄底聚焦带",
          layoutEn: "Yellow Band",
          noteZh: "大胆铺展 #FFD966 阳光黄高明度区块，承接教学科学数据与多列真实学员星评。",
          noteEn: "Sunny #FFD966 accent bands anchoring the proven learning method and crisp multi-column learner reviews.",
          bounds: {
            desktop: { topPct: 39.99, heightPct: 25.0 },
            mobile: { topPct: 32.39, heightPct: 33.61 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题烈焰橘尾屏与页脚",
          nameEn: "FAQ, Orange CTA & Footer",
          layoutZh: "橙带加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "折叠常见问题下方以饱满 #FE4D01 烈焰橘转化横幅收尾，底端落于整洁多栏语言目录页脚。",
          noteEn: "Hairline FAQ list meeting a vivid #FE4D01 closing CTA banner above a clean multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 64.99, heightPct: 35.01 },
            mobile: { topPct: 66.0, heightPct: 34.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bb-sec-01",
      index: "01",
      nameZh: "暖米纸底单行品牌顶栏",
      nameEn: "Flame-Orange Top Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/babbel/sections/01-header.webp",
      noteZh: "64px 轻盈顶栏以高饱和橙色标志与全胶囊主按钮瞬间建立记忆点。",
      noteEn: "64px calm top bar pairing the flame-orange wordmark with a full-pill registration button."
    },
    {
      id: "bb-sec-02",
      index: "02",
      nameZh: "选语言衬线主标首屏",
      nameEn: "Serif Language Picker Hero",
      selector: "<section>",
      bbox: "1440 × 582px (y: 64px)",
      img: "/catalog/babbel/sections/02-header.webp",
      noteZh: "温润人文衬线标题搭配热气球与移动端学习拼贴视觉。",
      noteEn: "Approachable serif headline balanced by warm collage imagery and direct language chips."
    },
    {
      id: "bb-sec-03",
      index: "03",
      nameZh: "居中核心价值导语带",
      nameEn: "Centered Value Banner",
      selector: "<section>",
      bbox: "1440 × 184px (y: 646px)",
      img: "/catalog/babbel/sections/03-section.webp",
      noteZh: "简短留白节奏从首屏选择器平滑切入下方教学特色。",
      noteEn: "Crisp centered section break transitioning smoothly from language selection to product depth."
    },
    {
      id: "bb-sec-04",
      index: "04",
      nameZh: "自信口语实景教学分栏",
      nameEn: "Speaking Confidence Row",
      selector: "<article>",
      bbox: "1440 × 498px (y: 830px)",
      img: "/catalog/babbel/sections/04-article.webp",
      noteZh: "左图右文结合深墨描边药丸按钮，清爽不喧哗。",
      noteEn: "Editorial image-left split pairing real conversation UI with a crisp ink pill CTA."
    },
    {
      id: "bb-sec-05",
      index: "05",
      nameZh: "自主学习节奏图文块",
      nameEn: "Self-Paced Learning Row",
      selector: "<article>",
      bbox: "1440 × 498px (y: 1328px)",
      img: "/catalog/babbel/sections/05-article.webp",
      noteZh: "反向右图左文打破单调网格，强化温暖生活化语境。",
      noteEn: "Mirrored prose-left layout reinforcing relaxed everyday learning rhythm."
    },
    {
      id: "bb-sec-06",
      index: "06",
      nameZh: "多元工具练习双栏展示",
      nameEn: "Varied Study Tools Row",
      selector: "<article>",
      bbox: "1440 × 498px (y: 1826px)",
      img: "/catalog/babbel/sections/06-article.webp",
      noteZh: "统一 1136px 舒适版心收束图文比例。",
      noteEn: "Consistent 1136px column rhythm framing podcasts, flashcards, and guided lessons."
    },
    {
      id: "bb-sec-07",
      index: "07",
      nameZh: "烈焰橘尾屏与目录页脚",
      nameEn: "Orange CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4972px)",
      img: "/catalog/babbel/sections/07-footer.webp",
      noteZh: "高辨识 #FE4D01 横幅转化带紧接整洁多栏语种目录页脚。",
      noteEn: "Energetic #FE4D01 conversion banner grounded above a thorough multi-column language footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米燕麦主画布",
      roleEn: "Warm Oat Canvas",
      cssVar: "--bb-canvas",
      hex: "#F6F4EF",
      share: "76.7%"
    },
    {
      roleZh: "阳光亮黄强调块",
      roleEn: "Sunshine Yellow Band",
      cssVar: "--bb-yellow",
      hex: "#FFD966",
      share: "11.4%"
    },
    {
      roleZh: "纯净白内容表面",
      roleEn: "Pure Card Surface",
      cssVar: "--bb-surface",
      hex: "#FFFFFF",
      share: "6.6%"
    },
    {
      roleZh: "烈焰橙红品牌色",
      roleEn: "Flame Orange Accent",
      cssVar: "--bb-orange",
      hex: "#FE4D01",
      share: "5.0%"
    },
    {
      roleZh: "深炭黑正文字墨",
      roleEn: "Deep Ink Primary",
      cssVar: "--bb-ink",
      hex: "#151515",
      share: "0.5%"
    },
    {
      roleZh: "暖砂灰细边框线",
      roleEn: "Warm Sand Border",
      cssVar: "--bb-border",
      hex: "#D7D4CF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Feature Text LC",
      freeAlternative: "Newsreader",
      size: "40px",
      weight: "400",
      lineHeight: "44px (1.10)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 40px; font-weight: 500; line-height: 1.1; color: #151515;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Feature Text LC",
      freeAlternative: "Newsreader",
      size: "40px",
      weight: "400",
      lineHeight: "44px (1.10)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 40px; font-weight: 500; line-height: 1.1; color: #151515;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Feature Text LC",
      freeAlternative: "Newsreader",
      size: "32px",
      weight: "400",
      lineHeight: "40px (1.25)",
      tracking: "0em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 32px; font-weight: 500; line-height: 1.25; color: #151515;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Graphik Babbel LCG",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4E4C46;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "烈焰橘全胶囊注册按钮",
      targetEn: "Flame-Orange Pill CTA",
      radius: "999px",
      border: "1px solid #C93B00",
      shadow: "none",
      extra: "height: 36px · bg: #C93B00 · ink: #FFFFFF",
      cssSnippet: "background: #C93B00; color: #FFFFFF; border: 1px solid #C93B00; border-radius: 999px; height: 36px; padding: 0 16px; font-weight: 600;"
    },
    {
      targetZh: "深墨描边语言胶囊 chip",
      targetEn: "Language Selector Pill",
      radius: "999px",
      border: "1px solid #151515",
      shadow: "none",
      extra: "bg: #FFFFFF · warm sand hover",
      cssSnippet: "background: #FFFFFF; border: 1px solid #151515; border-radius: 999px; padding: 8px 16px;"
    },
    {
      targetZh: "阳光黄方法论色块面",
      targetEn: "Sunshine Yellow Callout",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #FFD966 · ink: #151515",
      cssSnippet: "background: #FFD966; color: #151515; border-radius: 16px; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "烈焰橘全胶囊主按钮（Sign up）",
      targetEn: "Flame-Orange Sign-Up Pill",
      restBg: "#C93B00",
      restBorder: "#C93B00",
      restColor: "#FFFFFF",
      hoverBg: "#A32F00",
      hoverBorder: "#A32F00",
      hoverColor: "#FFFFFF",
      transition: "120ms ease-out",
      cssSnippet: ".bb-cta { background: #C93B00; color: #FFFFFF; border-radius: 999px; transition: background 120ms ease-out; }\n.bb-cta:hover { background: #A32F00; }"
    },
    {
      targetZh: "语言切换胶囊按钮",
      targetEn: "Language Picker Chip",
      restBg: "#FFFFFF",
      restBorder: "#D7D4CF",
      restColor: "#151515",
      hoverBg: "#FFD966",
      hoverBorder: "#151515",
      hoverColor: "#151515",
      transition: "120ms ease-out",
      cssSnippet: ".bb-chip { background: #FFFFFF; border: 1px solid #D7D4CF; border-radius: 999px; transition: all 120ms ease-out; }\n.bb-chip:hover { background: #FFD966; border-color: #151515; }"
    }
  ]
};
