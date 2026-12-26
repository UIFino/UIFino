import type { CatalogScrapedData } from "@/core/design-md";

export const groqScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://groq.com/",
      desktopImg: "/catalog/groq/pages/home-desktop.webp",
      mobileImg: "/catalog/groq/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮导航栏",
          nameEn: "Transparent Top Navbar",
          layoutZh: "通栏顶栏",
          layoutEn: "Full-Width Bar",
          noteZh: "高度 80px，无底边全透明叠加在烈焰橙主视觉之上，左置白标 Groq，右排等宽大写导航与线框注册钮。",
          noteEn: "80px height transparent header floating over the vermilion hero with white mark and uppercase mono nav.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.36 },
            mobile: { topPct: 0, heightPct: 2.18 }
          }
        },
        {
          index: "02",
          nameZh: "烈焰橙满屏主视觉",
          nameEn: "Vermilion Hero Stage",
          layoutZh: "全幅色块屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "整块高饱和 #E93B01 烈焰橙铺满首屏，120px 紧收字距 esBuild 主标题配斜切光影与左下方双细框行动钮。",
          noteEn: "Full-bleed #E93B01 vermilion hero with 120px tightly tracked esBuild headline and outlined mono CTAs.",
          bounds: {
            desktop: { topPct: 2.36, heightPct: 22.64 },
            mobile: { topPct: 2.18, heightPct: 17.42 }
          }
        },
        {
          index: "03",
          nameZh: "四维优势等宽分栏",
          nameEn: "4-Pillar Feature Strip",
          layoutZh: "四列点阵格",
          layoutEn: "4-Col Dot Strip",
          noteZh: "画布骤然转入 #F3F3EE 暖沙纸色，以 1–4 枚橙色圆点矩阵与 50px 标题横向展开 Fast / Secure / Reliable / Flexible。",
          noteEn: "Shifts cleanly to #F3F3EE warm sand with 1-to-4 orange dot markers above Fast, Secure, Reliable, and Flexible.",
          bounds: {
            desktop: { topPct: 25, heightPct: 9.17 },
            mobile: { topPct: 19.6, heightPct: 28.74 }
          }
        },
        {
          index: "04",
          nameZh: "大字滚动宣言长廊",
          nameEn: "Editorial Manifesto Flow",
          layoutZh: "单栏居中流",
          layoutEn: "Single Manifesto",
          noteZh: "大面积 #F3F3EE 暖白留白承托逐行陈述的推理宣言，以浅砂灰（#CECEBF）与深炭墨渐变突出 LPU 推理定位。",
          noteEn: "Generous #F3F3EE whitespace framing a scroll-lit manifesto explaining LPU inference scale across data centers.",
          bounds: {
            desktop: { topPct: 34.17, heightPct: 50.96 },
            mobile: { topPct: 48.34, heightPct: 38.92 }
          }
        },
        {
          index: "05",
          nameZh: "巨型口号与极简页脚",
          nameEn: "Monumental Slogan Footer",
          layoutZh: "巨字通栏底",
          layoutEn: "Giant Type Footer",
          noteZh: "以标志性烈焰橙徽标引出满宽超大号全大写标语“FAST, SECURE, RELIABLE AI INFRASTRUCTURE”，底行收拢单行精简外链。",
          noteEn: "Orange Groq mark above monumental full-width uppercase brand statement and single-row legal/nav links.",
          bounds: {
            desktop: { topPct: 85.13, heightPct: 14.87 },
            mobile: { topPct: 87.26, heightPct: 12.74 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "groq-sec-01",
      index: "01",
      nameZh: "烈焰橙满屏首屏与顶栏",
      nameEn: "Vermilion Hero & Navbar",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/groq/sections/01-section.webp",
      noteZh: "#E93B01 满幅橙红底板配几何斜切暗纹、119.7px 超紧负字距标题（-5.39px）与等宽大写描边按钮。",
      noteEn: "Full-bleed #E93B01 vermilion canvas with diagonal geometric facets, 119.7px display type, and outlined mono CTAs."
    },
    {
      id: "groq-sec-02",
      index: "02",
      nameZh: "暖沙纸面大字宣言流",
      nameEn: "Warm Sand Manifesto Stream",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1158px)",
      img: "/catalog/groq/sections/02-section.webp",
      noteZh: "#F3F3EE 暖沙纸面配 #CECEBF 低对比渐进宣言段落，零装饰卡片干扰，纯粹靠字阶与留白构建速度叙事。",
      noteEn: "Pure typographic manifesto on #F3F3EE sand paper using #CECEBF muted lead lines and sharp orange focus cues."
    },
    {
      id: "groq-sec-03",
      index: "03",
      nameZh: "巨型全大写标语页脚",
      nameEn: "Monumental Type Footer",
      selector: "<footer>",
      bbox: "1440 × 504px (y: 2885px)",
      img: "/catalog/groq/sections/03-footer.webp",
      noteZh: "实测 504px 高页脚，满宽两端对齐全大写工业粗体标语成为页面最强记忆锚点，底部收敛单行微字导航。",
      noteEn: "504px tall architectural footer led by edge-to-edge uppercase industrial display lettering and compact links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖沙纸面主画布",
      roleEn: "Warm Sand Canvas",
      cssVar: "--brand-canvas",
      hex: "#F3F3EE",
      share: "87.2%"
    },
    {
      roleZh: "标志烈焰橙主色",
      roleEn: "Signature Vermilion Orange",
      cssVar: "--brand-accent",
      hex: "#E93B01",
      share: "12.8%"
    },
    {
      roleZh: "深烘炭墨主文字",
      roleEn: "Espresso Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#302B28",
      share: "2.5%"
    },
    {
      roleZh: "暖褐次级正文",
      roleEn: "Muted Stone Copy",
      cssVar: "--brand-muted",
      hex: "#69695D",
      share: "1.2%"
    },
    {
      roleZh: "浅砂渐进文字与细线",
      roleEn: "Sand Hairline & Dim Text",
      cssVar: "--brand-border",
      hex: "#CECEBF",
      share: "1.0%"
    },
    {
      roleZh: "橙底高反差纯白字",
      roleEn: "Hero Inverse White",
      cssVar: "--brand-inverse",
      hex: "#FFFFFF",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "esBuild",
      freeAlternative: "Space Grotesk",
      size: "119.7px",
      weight: "500",
      lineHeight: "95.76px (0.80)",
      tracking: "-5.3865px (-0.045em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 120px; font-weight: 500; line-height: 0.8; letter-spacing: -0.045em; color: #F3F3EE;"
    },
    {
      level: "H2 Pillar Title",
      detectedFamily: "esBuild",
      freeAlternative: "Space Grotesk",
      size: "50.5px",
      weight: "500",
      lineHeight: "48px (0.95)",
      tracking: "-1.515px (-0.03em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 50px; font-weight: 500; line-height: 0.95; letter-spacing: -0.03em; color: #302B28;"
    },
    {
      level: "Body & Manifesto",
      detectedFamily: "esBuild",
      freeAlternative: "Space Grotesk",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #69695D;"
    },
    {
      level: "Nav & CTA Mono",
      detectedFamily: "esBuild",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "500",
      lineHeight: "14px (1.27)",
      tracking: "0.08em",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "透明悬浮导航栏",
      targetEn: "Transparent Floating Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 80px · background: transparent",
      cssSnippet:
        "height: 80px; background: transparent; border-bottom: none; padding: 0 32px; display: flex; align-items: center;"
    },
    {
      targetZh: "等宽大写线框行动钮",
      targetEn: "Outlined Mono Action Button",
      radius: "4px",
      border: "1px solid rgba(243, 243, 238, 0.45)",
      shadow: "none",
      extra: "height: 36px · padding: 0 18px · uppercase",
      cssSnippet:
        "height: 36px; padding: 0 18px; border-radius: 4px; border: 1px solid rgba(243, 243, 238, 0.45); background: transparent; color: #F3F3EE; text-transform: uppercase;"
    },
    {
      targetZh: "四列特性横线分隔区",
      targetEn: "4-Column Hairline Feature Grid",
      radius: "0px",
      border: "1px solid #CECEBF",
      shadow: "none",
      extra: "gap: 24px · orange dot indicators (8px)",
      cssSnippet:
        "border-top: 1px solid #CECEBF; padding: 24px 0 32px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏描边行动按钮（START BUILDING）",
      targetEn: "Hero Outlined Mono CTA",
      restBg: "#E93B01",
      restBorder: "#F3F3EE",
      restColor: "#F3F3EE",
      hoverBg: "#F3F3EE",
      hoverBorder: "#F3F3EE",
      hoverColor: "#E93B01",
      transition: "background-color 180ms ease, color 180ms ease",
      cssSnippet:
        ".groq-hero-btn { background: transparent; border: 1px solid #F3F3EE; color: #F3F3EE; border-radius: 4px; transition: all 180ms ease; }\n.groq-hero-btn:hover { background: #F3F3EE; color: #E93B01; }"
    },
    {
      targetZh: "浅底橙框注册按钮（FOOTER CTA）",
      targetEn: "Sand Surface Orange-Border CTA",
      restBg: "#F3F3EE",
      restBorder: "#D63600",
      restColor: "#302B28",
      hoverBg: "#D63600",
      hoverBorder: "#D63600",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, color 180ms ease",
      cssSnippet:
        ".groq-sand-cta { background: #F3F3EE; border: 1px solid #D63600; color: #302B28; border-radius: 4px; transition: all 180ms ease; }\n.groq-sand-cta:hover { background: #D63600; color: #FFFFFF; }"
    }
  ]
};
