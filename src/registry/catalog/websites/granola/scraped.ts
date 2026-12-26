import type { CatalogScrapedData } from "@/core/design-md";

export const granolaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.granola.ai/",
      desktopImg: "/catalog/granola/pages/home-desktop.jpg",
      mobileImg: "/catalog/granola/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纸白极简吸顶导航栏",
          nameEn: "Clean Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 64px（移动端 56px），左侧柔和圆角 granola 标志，右侧胶囊下载主按钮。",
          noteEn: "64px desktop / 56px mobile transparent-to-white header with the granola mark and pill download CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "社论衬线会议记事首屏",
          nameEn: "Editorial AI Notepad Hero",
          layoutZh: "左文右窗口",
          layoutEn: "Split Hero",
          noteZh: "86px 紧字距人文衬线大标题配合暖米白底色与真实桌面笔记界面演示。",
          noteEn: "86px tight serif headline over crisp white space paired with an authentic live notepad preview.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 11.58 },
            mobile: { topPct: 0.46, heightPct: 12.54 }
          }
        },
        {
          index: "03",
          nameZh: "实干者证言与特性流",
          nameEn: "For the Doers Feature Flow",
          layoutZh: "交替图文流",
          layoutEn: "Alternating Flow",
          noteZh: "温暖米纸（#F7F7F2）与纯净白底穿插展示实时转写、笔记增强与议程筹备。",
          noteEn: "Alternates #F7F7F2 warm paper and #FFFFFF bands showcasing live transcription and note enhancement.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 24.5 },
            mobile: { topPct: 13.0, heightPct: 26.5 }
          }
        },
        {
          index: "04",
          nameZh: "橄榄青绿色记忆主舞台",
          nameEn: "Olive-Lime Memory Showcase",
          layoutZh: "饱和色块带",
          layoutEn: "Olive Feature Band",
          noteZh: "全幅 #B2C248 橄榄黄绿横幅紧接深炭灰（#292929）引语带，创造鲜明编辑节奏。",
          noteEn: "Full-bleed #B2C248 olive-lime highlight paired with a deep #292929 charcoal quote section.",
          bounds: {
            desktop: { topPct: 36.5, heightPct: 11.5 },
            mobile: { topPct: 39.5, heightPct: 11.5 }
          }
        },
        {
          index: "05",
          nameZh: "多端协同与应用生态",
          nameEn: "Cross-Platform & Workflow",
          layoutZh: "卡片加图标",
          layoutEn: "Apps + Cards",
          noteZh: "展示 Zoom、Meet、Teams、Slack 与 Notion 跨应用无缝协同场景。",
          noteEn: "Clean ecosystem cards covering Zoom, Meet, Teams, Slack, and Notion meeting integrations.",
          bounds: {
            desktop: { topPct: 48.0, heightPct: 38.0 },
            mobile: { topPct: 51.0, heightPct: 36.0 }
          }
        },
        {
          index: "06",
          nameZh: "免费试用与超大字标页脚",
          nameEn: "Closing Banner & Wordmark",
          layoutZh: "横幅加字标",
          layoutEn: "CTA + Wordmark",
          noteZh: "以柔和渐变下载横幅过渡至底部规整链接目录与巨幅黑色 granola 标志。",
          noteEn: "Soft conversion banner closing into a tidy directory and giant black granola wordmark.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.granola.ai/pricing",
      desktopImg: "/catalog/granola/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/granola/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纸白极简吸顶导航栏",
          nameEn: "Clean Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "延续首页的 64px / 56px 透明白底导航体验。",
          noteEn: "Consistent minimal top header shared across the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "自然摄影首屏与套餐矩阵",
          nameEn: "Pricing Hero & Tier Matrix",
          layoutZh: "卡片加对比",
          layoutEn: "Tiers + Matrix",
          noteZh: "顶部森林质感背景托起四档定价方案与精细细线对比表。",
          noteEn: "Atmospheric pricing header leading directly into tier cards and a ruled feature matrix.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 50.35 },
            mobile: { topPct: 0.46, heightPct: 56.54 }
          }
        },
        {
          index: "03",
          nameZh: "计费问答与用户口碑墙",
          nameEn: "FAQ Accordion & Quotes",
          layoutZh: "问答加评价",
          layoutEn: "FAQ + Reviews",
          noteZh: "细线分割的 FAQ 手风琴与真实社群评价卡片建立订阅信任。",
          noteEn: "Hairline-ruled billing FAQ paired with authentic founder and operator praise cards.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 33.21 },
            mobile: { topPct: 57.0, heightPct: 29.54 }
          }
        },
        {
          index: "04",
          nameZh: "橄榄色转化区与巨幅字标",
          nameEn: "Calm CTA & Footer Mark",
          layoutZh: "收尾加字标",
          layoutEn: "CTA + Footer",
          noteZh: "温和的衬线行动语配巨幅黑色 granola 标识收束全页。",
          noteEn: "Warm editorial closing prompt anchored by the oversized black granola wordmark.",
          bounds: {
            desktop: { topPct: 84.21, heightPct: 15.79 },
            mobile: { topPct: 86.54, heightPct: 13.46 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "granola-sec-01",
      index: "01",
      nameZh: "纸白轻量吸顶顶栏",
      nameEn: "Minimal Paper Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/granola/sections/01-header.webp",
      noteZh: "64px 高度轻量无边框顶栏，配圆角胶囊下载按钮与清晰的菜单间距。",
      noteEn: "64px borderless header anchoring the brand mark and pill Download button."
    },
    {
      id: "granola-sec-02",
      index: "02",
      nameZh: "人文衬线笔记本首屏",
      nameEn: "Editorial Notepad Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/granola/sections/02-hero.webp",
      noteZh: "86px 优雅衬线大字与真实笔记软件界面并置，传递温润克制质感。",
      noteEn: "86px editorial serif headline paired directly with the real desktop notepad UI."
    },
    {
      id: "granola-sec-03",
      index: "03",
      nameZh: "实干者特性与实时笔记",
      nameEn: "Doers Feature Highlights",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2110px)",
      img: "/catalog/granola/sections/03-features.webp",
      noteZh: "暖米纸底色承接真实会议纪要对比，零冗余装饰。",
      noteEn: "Warm paper canvas presenting side-by-side raw and AI-enhanced notes."
    },
    {
      id: "granola-sec-04",
      index: "04",
      nameZh: "橄榄黄绿记忆主舞台",
      nameEn: "Olive-Lime Memory Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5503px)",
      img: "/catalog/granola/sections/04-memory.webp",
      noteZh: "高辨识度 #B2C248 橄榄绿大色块与深炭灰引语区强反差过渡。",
      noteEn: "Signature #B2C248 olive-lime section cutting sharply into deep #292929 charcoal."
    },
    {
      id: "granola-sec-05",
      index: "05",
      nameZh: "跨平台生态协同区",
      nameEn: "Cross-Platform Ecosystem",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7237px)",
      img: "/catalog/granola/sections/05-apps.webp",
      noteZh: "清晰呈现视频会议平台与笔记工具的双向协同体验。",
      noteEn: "Clean layout detailing seamless sync across conferencing and knowledge tools."
    },
    {
      id: "granola-sec-06",
      index: "06",
      nameZh: "巨幅字标暖白页脚",
      nameEn: "Oversized Wordmark Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 13978px)",
      img: "/catalog/granola/sections/06-footer.webp",
      noteZh: "顶部转化横幅与底部巨幅纯黑 granola 字标收束整站美学。",
      noteEn: "Conversion banner flowing cleanly into the giant black granola footer wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净纸白主画布底色",
      roleEn: "Pure Paper Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "57.6%"
    },
    {
      roleZh: "深炭黑引语与强反差",
      roleEn: "Warm Charcoal Contrast",
      cssVar: "--brand-charcoal",
      hex: "#292929",
      share: "18.2%"
    },
    {
      roleZh: "温润米白纸张卡片底",
      roleEn: "Warm Cream Paper Card",
      cssVar: "--brand-surface",
      hex: "#F7F7F2",
      share: "11.7%"
    },
    {
      roleZh: "标志性橄榄黄绿主块",
      roleEn: "Signature Olive Lime Band",
      cssVar: "--brand-olive",
      hex: "#B2C248",
      share: "11.7%"
    },
    {
      roleZh: "深橄榄苔绿按钮强调",
      roleEn: "Deep Olive Moss Accent",
      cssVar: "--brand-accent",
      hex: "#5B6F00",
      share: "0.5%"
    },
    {
      roleZh: "温暖麦金色局部高亮",
      roleEn: "Warm Gold Highlight",
      cssVar: "--brand-gold",
      hex: "#E0C976",
      share: "0.5%"
    },
    {
      roleZh: "浓墨黑主标题正文色",
      roleEn: "Deep Ink Primary Text",
      cssVar: "--brand-ink",
      hex: "#0E0F0C",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "quadrant",
      freeAlternative: "Newsreader",
      size: "86px",
      weight: "400",
      lineHeight: "80px (0.93)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 86px; font-weight: 400; line-height: 0.93; letter-spacing: -0.02em; color: #292929;"
    },
    {
      level: "H2 Section",
      detectedFamily: "quadrant",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1; color: #0E0F0C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "melange",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #292929;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; color: #72726E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角橄榄胶囊主钮",
      targetEn: "Full-Pill Download CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 9999px; background: #5B6F00; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖米纸张笔记预览卡",
      targetEn: "Warm Paper Notepad Card",
      radius: "16px",
      border: "1px solid #D5D5D2",
      shadow: "none",
      extra: "background: #F7F7F2",
      cssSnippet: "background: #F7F7F2; border: 1px solid #D5D5D2; border-radius: 16px;"
    },
    {
      targetZh: "橄榄青绿特色横幅块",
      targetEn: "Olive-Lime Feature Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #B2C248",
      cssSnippet: "background: #B2C248; color: #0E0F0C;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "橄榄苔绿胶囊下载钮",
      targetEn: "Olive Moss Pill CTA",
      restBg: "#5B6F00",
      restBorder: "#5B6F00",
      restColor: "#FFFFFF",
      hoverBg: "#475700",
      hoverBorder: "#475700",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".granola-cta { background: #5B6F00; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.granola-cta:hover { background: #475700; }"
    },
    {
      targetZh: "暖米纸描边次级胶囊",
      targetEn: "Warm Paper Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#D5D5D2",
      restColor: "#292929",
      hoverBg: "#F7F7F2",
      hoverBorder: "#292929",
      hoverColor: "#0E0F0C",
      transition: "200ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".granola-ghost { background: #FFFFFF; border: 1px solid #D5D5D2; color: #292929; border-radius: 9999px; transition: all 200ms ease; }\n.granola-ghost:hover { background: #F7F7F2; border-color: #292929; }"
    }
  ]
};
