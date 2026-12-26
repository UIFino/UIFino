import type { CatalogScrapedData } from "@/core/design-md";

export const speakAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.speak.com/",
      desktopImg: "/catalog/speak-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/speak-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底克莱因蓝顶栏",
          nameEn: "Clean Klein-Blue Brand Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，纯白画布左侧置克莱因蓝（#1C49FF）粗体 SPEAK 刊标，右侧排布极简功能导航与多语种切换下拉菜单。",
          noteEn: "80px crisp white header placing the bold Klein-blue (#1C49FF) SPEAK wordmark left with compact links and language switcher right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.74 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "双栏口语首屏与蓝底宣言",
          nameEn: "Split Hero, Awards & Blue Band",
          layoutZh: "左文右屏蓝带",
          layoutEn: "Hero + Blue CTA",
          noteZh: "左侧 56px Axiforma 深蓝（#12205A）紧字距标语配椭圆蓝色主按钮，右侧展示实景口语视频卡，下接三枚奖项桂冠与满幅 #1C49FF 克莱因蓝宣言横带。",
          noteEn: "56px Axiforma 600 deep-navy (#12205A) headline and pill CTA beside a live speaking preview, followed by award laurels and a full-bleed #1C49FF cobalt band.",
          bounds: {
            desktop: { topPct: 0.74, heightPct: 11.5 },
            mobile: { topPct: 0.58, heightPct: 11.72 }
          }
        },
        {
          index: "03",
          nameZh: "三步流利口语交互卡片组",
          nameEn: "3-Step Spoken Fluency Cards",
          layoutZh: "三行双栏卡",
          layoutEn: "3-Row Split Cards",
          noteZh: "以浅灰白（#F8F8F8）大圆角卡片三步拆解真实对话训练流程：左置 40px 标题说明，右置手机实时发音纠错与情境对话界面。",
          noteEn: "Three #F8F8F8 rounded horizontal feature cards pairing 40px Axiforma steps with mobile speech feedback and roleplay UI mockups.",
          bounds: {
            desktop: { topPct: 12.24, heightPct: 20.88 },
            mobile: { topPct: 12.3, heightPct: 20.96 }
          }
        },
        {
          index: "04",
          nameZh: "开口量数据对比与学习金句",
          nameEn: "Speaking Chart & Pull Quote",
          layoutZh: "双图加金句",
          layoutEn: "Charts + Quote",
          noteZh: "双栏对比卡片展示蓝色开口时长柱状图与真人口语练习画面，下方以大留白纯白画布居中放大单条用户深度评价。",
          noteEn: "Side-by-side speaking-volume bar chart and conversational tutor card transitioning into an airy centered pull-quote testimonial.",
          bounds: {
            desktop: { topPct: 33.12, heightPct: 15.33 },
            mobile: { topPct: 33.26, heightPct: 13.09 }
          }
        },
        {
          index: "05",
          nameZh: "专家教研团队与千万口碑墙",
          nameEn: "Educators & 15M+ Reviews Wall",
          layoutZh: "三肖像加评价",
          layoutEn: "3-Col Team + Stars",
          noteZh: "三列展示语言教研专家真人肖像卡，衔接 4.8 评分、15M+ 下载大字数字背书与横向星级用户好评卡片矩阵。",
          noteEn: "3-column language expert portrait cards leading into bold 4.8 rating and 15M+ user proof metrics over a horizontal star-review strip.",
          bounds: {
            desktop: { topPct: 48.45, heightPct: 22.55 },
            mobile: { topPct: 46.35, heightPct: 25.15 }
          }
        },
        {
          index: "06",
          nameZh: "问答手风琴与克莱因蓝页脚",
          nameEn: "FAQ Accordion & Cobalt Footer",
          layoutZh: "问答加蓝脚",
          layoutEn: "FAQ + Blue Footer",
          noteZh: "浅灰背景中展开高密度细线折叠常见问题列表与末尾蓝钮转化块，最后以整块 #1C49FF 克莱因蓝反白巨字 SPEAK 页脚收尾。",
          noteEn: "Clean hairline FAQ accordion and closing conversion banner anchored by a signature #1C49FF electric-blue footer with oversized white SPEAK logo.",
          bounds: {
            desktop: { topPct: 71.0, heightPct: 29.0 },
            mobile: { topPct: 71.5, heightPct: 28.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "speak-sec-01",
      index: "01",
      nameZh: "白底深蓝首屏与真人对话机模",
      nameEn: "White-Navy Hero & Speech Stage",
      selector: "<section>",
      bbox: "1440 × 821px (y: 0px)",
      img: "/catalog/speak-app/sections/01-section.webp",
      noteZh: "极净纯白底面突出 56px 深海蓝（#12205A）粗体主标与克莱因蓝椭圆按钮，右侧直接嵌入真实英语口语跟读视频界面。",
      noteEn: "Pure white canvas framing 56px #12205A display copy and a Klein-blue pill CTA alongside an embedded live speaking tutor screen."
    },
    {
      id: "speak-sec-02",
      index: "02",
      nameZh: "三枚应用奖项桂冠背书条",
      nameEn: "3-Laurel App Award Strip",
      selector: "<section>",
      bbox: "1440 × 160px (y: 821px)",
      img: "/catalog/speak-app/sections/02-section.webp",
      noteZh: "三枚低饱和中性灰奖项桂冠横向居中排开，以极轻视觉权重承接首屏信任背书而不抢主视觉。",
      noteEn: "Three restrained monochrome award laurels aligned horizontally across 160px of calm whitespace for instant credibility."
    },
    {
      id: "speak-sec-03",
      index: "03",
      nameZh: "满幅克莱因蓝品牌口号带",
      nameEn: "Full-Bleed Klein Blue Banner",
      selector: "<section>",
      bbox: "1440 × 342px (y: 981px)",
      img: "/catalog/speak-app/sections/03-section.webp",
      noteZh: "整块高饱和克莱因蓝（#1C49FF）强力打断白底节奏，居中 56px 纯白大字直击开口练口语的核心主张。",
      noteEn: "Saturated #1C49FF cobalt band breaking the white flow with centered 56px white Axiforma messaging on active speaking."
    },
    {
      id: "speak-sec-04",
      index: "04",
      nameZh: "三步流利法圆角卡片首幕",
      nameEn: "3-Step Fluency Feature Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1323px)",
      img: "/catalog/speak-app/sections/04-section.webp",
      noteZh: "#F8F8F8 浅雾灰大圆角容器内左文右图排布，清晰展示 AI 语音识别波纹与实时语法修正卡片。",
      noteEn: "Soft #F8F8F8 rounded card pairing concise step copy with an iPhone conversational feedback and grammar correction screen."
    },
    {
      id: "speak-sec-05",
      index: "05",
      nameZh: "开口频次柱状图与对话演练",
      nameEn: "Speaking Metrics & Roleplay",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3579px)",
      img: "/catalog/speak-app/sections/05-section.webp",
      noteZh: "左卡以简洁克莱因蓝柱状图对比开口频次优势，右卡展示真人情境陪练界面，科学论证学习效率。",
      noteEn: "Two-column proof module pairing a crisp cobalt bar chart of speaking output with a live conversational practice card."
    },
    {
      id: "speak-sec-06",
      index: "06",
      nameZh: "大留白居中用户心声引语带",
      nameEn: "Centered Editorial Pull Quote",
      selector: "<section>",
      bbox: "1440 × 492px (y: 4743px)",
      img: "/catalog/speak-app/sections/06-section.webp",
      noteZh: "纯白大留白中央置深海蓝（#12205A）引语段落与极细色彩点缀，在长图阅读中段制造呼吸节奏。",
      noteEn: "Spacious pure-white interlude highlighting a centered #12205A learner quote to give the tall feature narrative breathing room."
    }
  ],
  measuredColors: [
    {
      roleZh: "极净纯白主底",
      roleEn: "Pure White Canvas",
      cssVar: "--speak-canvas",
      hex: "#FFFFFF",
      share: "67.3%"
    },
    {
      roleZh: "浅雾灰卡片底",
      roleEn: "Soft Mist Card Surface",
      cssVar: "--speak-surface",
      hex: "#F8F8F8",
      share: "13.1%"
    },
    {
      roleZh: "问答区柔和灰底",
      roleEn: "Neutral Light Panel",
      cssVar: "--speak-panel",
      hex: "#F5F5F5",
      share: "12.4%"
    },
    {
      roleZh: "品牌电光克莱因蓝",
      roleEn: "Signature Klein Blue",
      cssVar: "--speak-cobalt",
      hex: "#1C49FF",
      share: "2.7%"
    },
    {
      roleZh: "辅助蓝紫渐变高光",
      roleEn: "Electric Royal Accent",
      cssVar: "--speak-royal",
      hex: "#3748F7",
      share: "1.8%"
    },
    {
      roleZh: "深海军蓝主标题墨",
      roleEn: "Deep Navy Display Ink",
      cssVar: "--speak-navy",
      hex: "#12205A",
      share: "2.0%"
    },
    {
      roleZh: "柔和蓝灰次级说明",
      roleEn: "Slate Blue Muted Copy",
      cssVar: "--speak-muted",
      hex: "#8990AD",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Axiforma",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "600",
      lineHeight: "61.6px (1.10)",
      tracking: "-2.24px (-0.04em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; color: #12205A;"
    },
    {
      level: "H2 Banner Display",
      detectedFamily: "Axiforma",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "600",
      lineHeight: "67.2px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Step & Feature",
      detectedFamily: "Axiforma",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "40px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.0; letter-spacing: -0.02em; color: #12205A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Axiforma",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5A6282;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "克莱因蓝胶囊主按钮（Start speaking）",
      targetEn: "Klein-Blue Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "bg: #1C49FF · ink: #FFFFFF · full pill",
      cssSnippet: "background: #1C49FF; color: #FFFFFF; border-radius: 9999px; padding: 14px 28px; font-weight: 600;"
    },
    {
      targetZh: "浅雾灰功能演练卡片容器",
      targetEn: "Soft Mist Feature Card",
      radius: "20px",
      border: "1px solid rgba(0, 0, 0, 0.05)",
      shadow: "none",
      extra: "1376px max container · bg: #F8F8F8",
      cssSnippet: "max-width: 1376px; background: #F8F8F8; border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 20px;"
    },
    {
      targetZh: "细线折叠问答条目行",
      targetEn: "Hairline FAQ Accordion Row",
      radius: "0px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      shadow: "none",
      extra: "clean divider · 16px vertical rhythm",
      cssSnippet: "border-bottom: 1px solid rgba(0, 0, 0, 0.1); padding: 20px 0; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "克莱因蓝胶囊主按钮（Try Speak free）",
      targetEn: "Klein-Blue Pill CTA Button",
      restBg: "#1C49FF",
      restBorder: "#1C49FF",
      restColor: "#FFFFFF",
      hoverBg: "#1438CC",
      hoverBorder: "#1438CC",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".speak-cta { background: #1C49FF; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.speak-cta:hover { background: #1438CC; }"
    },
    {
      targetZh: "折叠常见问题触发行（FAQ Toggle）",
      targetEn: "FAQ Accordion Row Trigger",
      restBg: "#F5F5F5",
      restBorder: "#E2E4EC",
      restColor: "#12205A",
      hoverBg: "#FFFFFF",
      hoverBorder: "#1C49FF",
      hoverColor: "#1C49FF",
      transition: "180ms ease",
      cssSnippet: ".speak-faq { color: #12205A; border-bottom: 1px solid #E2E4EC; transition: color 180ms ease, border-color 180ms ease; }\n.speak-faq:hover { color: #1C49FF; border-bottom-color: #1C49FF; }"
    }
  ]
};
