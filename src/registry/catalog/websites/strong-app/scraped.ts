import type { CatalogScrapedData } from "@/core/design-md";

export const strongAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "940px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.strong.app/",
      desktopImg: "/catalog/strong-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/strong-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭透明顶栏",
          nameEn: "Dark Slate Topbar",
          layoutZh: "单行两端式",
          layoutEn: "Split Header",
          noteZh: "实测高约 68px，深板岩底色（#1F2629）上左置 Strong 蓝哑铃标志，右置简洁帮助与下载链接。",
          noteEn: "Measured ~68px header set on deep slate (#1F2629) pairing the Strong dumbbell logo on the left with compact utility links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.73 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "深灰健身房沉浸首屏",
          nameEn: "Dark Gym Photo Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "低明度暗调健身摄影上居中排布粗白「Think less. Lift more.」主标与 App Store / Google Play 徽章。",
          noteEn: "Centered bold white headline 'Think less. Lift more.' and dual store badges over a moody gym backdrop.",
          bounds: {
            desktop: { topPct: 0.73, heightPct: 8.67 },
            mobile: { topPct: 0.54, heightPct: 7.46 }
          }
        },
        {
          index: "03",
          nameZh: "白底笔记与数据交替区",
          nameEn: "Notebook & Stats Split",
          layoutZh: "交替双栏",
          layoutEn: "Z-Pattern Split",
          noteZh: "纯净白画布对称展示训练日志 iPhone 与统计柱状图界面，精准诠释「极简训练笔记本」定位。",
          noteEn: "Crisp white canvas alternating iOS workout-sheet and chart-analytics mockups to highlight the reinvented training notebook.",
          bounds: {
            desktop: { topPct: 9.4, heightPct: 20.1 },
            mobile: { topPct: 8, heightPct: 16.5 }
          }
        },
        {
          index: "04",
          nameZh: "明黄数据里程碑横带",
          nameEn: "Yellow Metrics Banner",
          layoutZh: "居中三列数",
          layoutEn: "3-Col Metrics",
          noteZh: "高识别明黄（#FCCB26）通栏呈现评分、训练总量与全球用户里程碑，形成强劲视觉停顿。",
          noteEn: "High-impact yellow (#FCCB26) full-bleed band showcasing store ratings, logged workouts, and global adoption figures.",
          bounds: {
            desktop: { topPct: 29.5, heightPct: 10.5 },
            mobile: { topPct: 24.5, heightPct: 11.5 }
          }
        },
        {
          index: "05",
          nameZh: "多端设备与多元证言",
          nameEn: "Devices & Testimonials",
          layoutZh: "图文接三列",
          layoutEn: "Devices + Grid",
          noteZh: "覆盖 Apple Watch、iPhone 与多人群健身摄影故事墙，展现跨场景兼容性与真实口碑。",
          noteEn: "Multi-device Apple Watch/iPhone lineup leading into a diverse athlete portrait grid and testimonials.",
          bounds: {
            desktop: { topPct: 40, heightPct: 30 },
            mobile: { topPct: 36, heightPct: 28 }
          }
        },
        {
          index: "06",
          nameZh: "明黄媒体评测徽标墙",
          nameEn: "Yellow Press Quotes",
          layoutZh: "双列媒体墙",
          layoutEn: "2-Col Press",
          noteZh: "再次复用标志性明黄（#FCCB26）画布对称陈列 The Verge、Lifehacker、CNET 等六家媒体证言。",
          noteEn: "Recurring signature yellow (#FCCB26) band presenting quotes from The Verge, Lifehacker, Guardian, and CNET.",
          bounds: {
            desktop: { topPct: 70, heightPct: 16.5 },
            mobile: { topPct: 64, heightPct: 23 }
          }
        },
        {
          index: "07",
          nameZh: "下载收口与深炭页脚",
          nameEn: "Download CTA & Footer",
          layoutZh: "转化接暗脚",
          layoutEn: "CTA + Dark Foot",
          noteZh: "简洁白底下载转化后衔接深板岩灰（#202A35）多列页脚与 Strong 品牌徽标收尾。",
          noteEn: "Minimal white closing download prompt finishing on a deep slate (#202A35) multi-column footer.",
          bounds: {
            desktop: { topPct: 86.5, heightPct: 13.5 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "深板岩沉浸健身首屏",
      nameEn: "Dark Slate Gym Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/strong-app/sections/01-hero.webp",
      noteZh: "暗调板岩蓝灰（#1F2629）摄影上居中呈现 56px 粗白主标与克制双平台商店下载徽章。",
      noteEn: "Moody dark-slate (#1F2629) gym backdrop centering the 56px bold white headline above dual app store badges."
    },
    {
      id: "notebook",
      index: "02",
      nameZh: "训练日志双栏演示",
      nameEn: "Workout Notebook Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 880px)",
      img: "/catalog/strong-app/sections/02-notebook.webp",
      noteZh: "纯白底色左右对称呈现清晰中文/英文动作组数表格，突出无干扰记录效率。",
      noteEn: "Balanced white-canvas split spotlighting the distraction-free set-and-rep iPhone logging sheet."
    },
    {
      id: "numbers",
      index: "03",
      nameZh: "明黄数据里程碑横带",
      nameEn: "Yellow Strength Numbers",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2760px)",
      img: "/catalog/strong-app/sections/03-numbers.webp",
      noteZh: "高饱和力量明黄（#FCCB26）通栏配深黑（#161616）数字指标，制造极具辨识度的视觉节奏停顿。",
      noteEn: "Bold gym-yellow (#FCCB26) band paired with crisp #161616 rating and workout-volume figures for rhythmic pacing."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "深炭多列收口页脚",
      nameEn: "Dark Slate Footer",
      selector: "<footer>",
      bbox: "1440 × 613px (y: 8720px)",
      img: "/catalog/strong-app/sections/04-footer.webp",
      noteZh: "呼应首屏的深板岩（#202A35）底色承载简洁三列导航与下载入口，首尾视觉闭环严谨。",
      noteEn: "Deep slate (#202A35) footer mirroring the hero backdrop to close the page with structured utility links."
    }
  ],
  measuredColors: [
    { roleZh: "纯净正文底色", roleEn: "Primary White Canvas", cssVar: "--canvas", hex: "#FFFFFF", share: "33.8%" },
    { roleZh: "浅灰次级带", roleEn: "Light Neutral Band", cssVar: "--surface", hex: "#F3F3F3", share: "29.7%" },
    { roleZh: "标志明黄横带", roleEn: "Signature Gym Yellow", cssVar: "--highlight", hex: "#FCCB26", share: "21.2%" },
    { roleZh: "深板岩页脚底", roleEn: "Slate Navy Surface", cssVar: "--slate", hex: "#202A35", share: "10.3%" },
    { roleZh: "首屏暗炭底色", roleEn: "Dark Hero Backdrop", cssVar: "--hero", hex: "#1F2629", share: "5.0%" },
    { roleZh: "电光蓝品牌点缀", roleEn: "Electric Blue Accent", cssVar: "--accent", hex: "#35A7FF", share: "0.5%" },
    { roleZh: "极黑主文字", roleEn: "Near-Black Ink", cssVar: "--ink", hex: "#161616", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "600",
      lineHeight: "67.2px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 56px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Statement",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "28px",
      weight: "600",
      lineHeight: "36.4px (1.30)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 28px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; color: #161616;'
    },
    {
      level: "H3 Metric Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "30px (1.25)",
      tracking: "0",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 700; line-height: 1.25; color: #161616;'
    },
    {
      level: "Log Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0.04em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 600; line-height: 1.33; color: #8A8A8A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "紧凑居中内容栏（940px）",
      targetEn: "Compact Content Container",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "max-width: 940px · centered editorial grid",
      cssSnippet: "max-width: 940px; margin: 0 auto; padding: 0 24px;"
    },
    {
      targetZh: "明黄数据里程碑通栏",
      targetEn: "Yellow Metrics Feature Band",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "bg: #FCCB26 · ink: #161616 · full-bleed",
      cssSnippet: "width: 100%; background: #FCCB26; color: #161616; padding: 72px 24px;"
    },
    {
      targetZh: "双平台应用商店下载徽章",
      targetEn: "Store Download Badge",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.25)",
      shadow: "none",
      extra: "height: 44px · bg: #0A0B0D",
      cssSnippet: "height: 44px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.25); background: #0A0B0D;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭顶栏与页脚链接",
      targetEn: "Dark Slate Utility Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#CCCCCC",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#35A7FF",
      transition: "160ms ease",
      cssSnippet: ".strong-link { color: #CCCCCC; transition: color 160ms ease; }\n.strong-link:hover { color: #35A7FF; }"
    },
    {
      targetZh: "明黄数据区操作锚点",
      targetEn: "Yellow Band Action Link",
      restBg: "#161616",
      restBorder: "#161616",
      restColor: "#FCCB26",
      hoverBg: "#202A35",
      hoverBorder: "#202A35",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".strong-yellow-btn { background: #161616; color: #FCCB26; border-radius: 8px; transition: all 180ms ease; }\n.strong-yellow-btn:hover { background: #202A35; color: #FFFFFF; }"
    }
  ]
};
