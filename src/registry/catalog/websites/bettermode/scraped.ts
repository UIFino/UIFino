import type { CatalogScrapedData } from "@/core/design-md";

export const bettermodeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1051px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bettermode.com/",
      desktopImg: "/catalog/bettermode/pages/home-desktop.jpg",
      mobileImg: "/catalog/bettermode/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简轻量顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，暖米白透明底上排布翠绿开关徽标、等宽感精简导航与青柠绿胶囊按钮。",
          noteEn: "72px warm-ivory bar hosting the emerald toggle emblem, compact links, and lime pill demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.54 },
            mobile: { topPct: 0, heightPct: 0.34 }
          }
        },
        {
          index: "02",
          nameZh: "暖米底超大字首屏舞台",
          nameEn: "Warm-Ivory Bold Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "82px 紧凑海军蓝粗体主标题搭配青柠绿（#BEF750）胶囊按钮，直连社区产品画布。",
          noteEn: "82px tight navy display headline paired with a #BEF750 acid-lime pill CTA over a clean workspace stage.",
          bounds: {
            desktop: { topPct: 0.54, heightPct: 6.9 },
            mobile: { topPct: 0.34, heightPct: 4.73 }
          }
        },
        {
          index: "03",
          nameZh: "AI 问答与八大营销场景",
          nameEn: "AI Discovery & Use Cases",
          layoutZh: "卡片矩阵",
          layoutEn: "Card Matrix",
          noteZh: "浅米灰细线卡片配合淡紫（#E4D9FC）与浅蓝衬底模块，拆解社区增长与 AI 检索协同。",
          noteEn: "Warm #E2DACC bordered cards accented by lilac (#E4D9FC) and ice-blue panels detailing AI-ready communities.",
          bounds: {
            desktop: { topPct: 7.44, heightPct: 27.09 },
            mobile: { topPct: 5.07, heightPct: 17.35 }
          }
        },
        {
          index: "04",
          nameZh: "客户实践与开发生态展示",
          nameEn: "Customer Stories & Ecosystem",
          layoutZh: "双栏加网格",
          layoutEn: "Split + Grid",
          noteZh: "交替穿插深海军蓝（#182342）代码演示块、品牌实拍案例与问答折叠条。",
          noteEn: "Alternates deep-navy (#182342) API demos with verified customer stories and clean FAQ rows.",
          bounds: {
            desktop: { topPct: 34.53, heightPct: 51.47 },
            mobile: { topPct: 22.42, heightPct: 62.58 }
          }
        },
        {
          index: "05",
          nameZh: "深海军蓝转换带与页脚",
          nameEn: "Navy CTA Banner & Footer",
          layoutZh: "暗色加水印",
          layoutEn: "CTA + Wordmark",
          noteZh: "高对比深海军蓝收尾转化区配青柠绿行动按钮与巨幅 Bettermode 底部字标。",
          noteEn: "High-contrast navy closing band with lime pill button above a giant Bettermode footer wordmark.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bettermode-sec-01",
      index: "01",
      nameZh: "极简暖米顶部导航",
      nameEn: "Minimal Cream Navbar",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/bettermode/sections/01-header.webp",
      noteZh: "72px 暖米色单行导航栏，配品牌开关标志、核心入口与高对比行动按钮。",
      noteEn: "72px warm ivory header combining the Bettermode toggle mark with focused links and a crisp CTA."
    },
    {
      id: "bettermode-sec-02",
      index: "02",
      nameZh: "粗体大字首屏舞台",
      nameEn: "Bold Display Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/bettermode/sections/02-div.webp",
      noteZh: "暖米纸感画布上以大号深蓝无衬线标题搭配酸柠绿胶囊按钮与社区界面预览。",
      noteEn: "Warm ivory stage combining bold navy display copy, lime pill CTAs, and live community UI."
    },
    {
      id: "bettermode-sec-03",
      index: "03",
      nameZh: "市场变革过渡标题",
      nameEn: "Market Shift Statement",
      selector: "<section>",
      bbox: "1440 × 299px (y: 1000px)",
      img: "/catalog/bettermode/sections/03-section.webp",
      noteZh: "精炼居中引言承上启下，阐述搜索与 AI 回答时代品牌社区的战略价值。",
      noteEn: "Concise editorial divider framing why owned brand communities matter in the AI-answer era."
    },
    {
      id: "bettermode-sec-04",
      index: "04",
      nameZh: "AI 问答可见性卡",
      nameEn: "AI Answer Visibility",
      selector: "<article>",
      bbox: "1440 × 638px (y: 1299px)",
      img: "/catalog/bettermode/sections/04-article.webp",
      noteZh: "双栏圆角卡片呈现结构化知识沉淀如何提升大模型检索引用表现。",
      noteEn: "Split rounded feature card showing how structured community threads improve AI citation visibility."
    },
    {
      id: "bettermode-sec-05",
      index: "05",
      nameZh: "八大社区增长场景",
      nameEn: "Eight Marketing Jobs",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1937px)",
      img: "/catalog/bettermode/sections/05-section.webp",
      noteZh: "规整卡片网格归纳产品反馈、客户支持、案例沉淀等八类社区运营场景。",
      noteEn: "Structured grid cataloging eight community workflows across support, product feedback, and advocacy."
    },
    {
      id: "bettermode-sec-06",
      index: "06",
      nameZh: "深蓝 AI 工具协同带",
      nameEn: "Navy AI Tool Bridge",
      selector: "<section>",
      bbox: "1440 × 835px (y: 2864px)",
      img: "/catalog/bettermode/sections/06-section.webp",
      noteZh: "深藏青色大色块反转节奏，展示与工作流工具及 AI 助手的数据联动能力。",
      noteEn: "Deep navy tonal chapter illustrating automated sync with enterprise tools and AI assistants."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米纸感主画布底色",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBF9F5",
      share: "55.8%"
    },
    {
      roleZh: "纯白核心卡片表面色",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "19.6%"
    },
    {
      roleZh: "暖沙浅灰分区过渡底",
      roleEn: "Warm Sand Tint Bg",
      cssVar: "--brand-elevated",
      hex: "#F4F1EA",
      share: "7.3%"
    },
    {
      roleZh: "深海军蓝主字与暗色块",
      roleEn: "Deep Navy Ink & Band",
      cssVar: "--brand-ink",
      hex: "#182342",
      share: "5.7%"
    },
    {
      roleZh: "淡薰衣草强调卡片底",
      roleEn: "Soft Lilac Card Accent",
      cssVar: "--brand-lilac",
      hex: "#E4D9FC",
      share: "1.3%"
    },
    {
      roleZh: "酸青柠绿胶囊主按钮",
      roleEn: "Acid Lime Pill CTA",
      cssVar: "--brand-lime",
      hex: "#BEF750",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tt Interphases Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "82.79px",
      weight: "700",
      lineHeight: "91.07px (1.10)",
      tracking: "-2.48px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 82px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: #182342;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Tt Interphases Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "700",
      lineHeight: "61.6px (1.10)",
      tracking: "-1.68px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 56px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: #182342;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Tt Interphases Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "700",
      lineHeight: "28.8px (1.20)",
      tracking: "-0.29px (-0.012em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 24px; font-weight: 700; line-height: 1.2; color: #182342;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Roboto Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "15.6px (1.30)",
      tracking: "0.84px (0.07em)",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.07em; color: #525A70;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "酸青柠绿演示胶囊按钮",
      targetEn: "Acid-Lime Demo Pill",
      radius: "999px",
      border: "1px solid #BEF750",
      shadow: "none",
      extra: "height: 50px · padding: 0 24px",
      cssSnippet: "height: 50px; padding: 0 24px; border-radius: 999px; background: #BEF750; color: #182342; font-weight: 600;"
    },
    {
      targetZh: "暖米细框功能卡片",
      targetEn: "Sand-Bordered Feature Card",
      radius: "16px",
      border: "1px solid #E2DACC",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2DACC; border-radius: 16px; padding: 28px;"
    },
    {
      targetZh: "无框透明顶栏导航",
      targetEn: "Borderless Cream Topbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 72px · background: transparent",
      cssSnippet: "height: 72px; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "酸青柠绿主行动按钮",
      targetEn: "Lime Primary Pill CTA",
      restBg: "#BEF750",
      restBorder: "#BEF750",
      restColor: "#182342",
      hoverBg: "#AEEC3A",
      hoverBorder: "#AEEC3A",
      hoverColor: "#182342",
      transition: "160ms ease",
      cssSnippet: ".bm-cta { background: #BEF750; color: #182342; border-radius: 999px; transition: background-color 160ms ease; }\n.bm-cta:hover { background: #AEEC3A; }"
    },
    {
      targetZh: "深海军蓝次级操作按钮",
      targetEn: "Navy Secondary Action",
      restBg: "#182342",
      restBorder: "#182342",
      restColor: "#FFFFFF",
      hoverBg: "#243461",
      hoverBorder: "#243461",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".bm-navy { background: #182342; color: #FFFFFF; border-radius: 999px; transition: background-color 160ms ease; }\n.bm-navy:hover { background: #243461; }"
    }
  ]
};
