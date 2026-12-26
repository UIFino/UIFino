import type { CatalogScrapedData } from "@/core/design-md";

export const exercismScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://exercism.org/",
      desktopImg: "/catalog/exercism/pages/home-desktop.webp",
      mobileImg: "/catalog/exercism/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫白双层功能导航栏",
          nameEn: "Violet-White Top Navbar",
          layoutZh: "双层导航栏",
          layoutEn: "2-Tier Header",
          noteZh: "高度 107px（移动 65px），顶层深靛紫通知带配白底微笑徽标、Learn / Tracks 图标导航及紫框登录按钮。",
          noteEn: "107px desktop (65px mobile) bar combining a #130B43 promo strip with crisp white navigation, icon links, and outlined auth buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.72 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "友好插画首屏与语言轨道",
          nameEn: "Hero & 89-Language Tracks",
          layoutZh: "插画加网格",
          layoutEn: "Hero + Track Wall",
          noteZh: "48px Poppins 粗体深靛蓝标题配暖色手绘协作人物插画，下方展开 89 门编程语言六边形彩色图标矩阵。",
          noteEn: "Bold 48px Poppins deep-indigo headline and warm mentoring illustrations above a colorful icon grid of 89 programming language tracks.",
          bounds: {
            desktop: { topPct: 1.72, heightPct: 26.28 },
            mobile: { topPct: 0.55, heightPct: 20.45 }
          }
        },
        {
          index: "03",
          nameZh: "真实代码编辑与导师点评",
          nameEn: "Editor & Human Mentoring UI",
          layoutZh: "工作台演示",
          layoutEn: "Workbench UI",
          noteZh: "浅雾灰蓝（#FBFCFE）画布清晰嵌入在线代码答题卡、自动化测试用例与真人开源导师批注互动面板。",
          noteEn: "Crisp #FBFCFE band showcasing real browser code exercises, automated test runs, and thoughtful volunteer mentor feedback threads.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 26.0 },
            mobile: { topPct: 21.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "免费公益宣言与社群统计",
          nameEn: "Free Forever & Community Proof",
          layoutZh: "三栏加背书",
          layoutEn: "Pillars + Proof",
          noteZh: "三栏图标解读 100% 免费非营利承诺、在线/本地双模式练习与全球数百万开发者互助数据。",
          noteEn: "Three-pillar mission overview highlighting 100% free access, CLI/web practice flexibility, and vibrant volunteer mentorship stats.",
          bounds: {
            desktop: { topPct: 54.0, heightPct: 19.69 },
            mobile: { topPct: 43.0, heightPct: 13.2 }
          }
        },
        {
          index: "05",
          nameZh: "深靛紫全语言索引页脚",
          nameEn: "Deep-Indigo Track Index Footer",
          layoutZh: "紫底全索引",
          layoutEn: "Indigo Footer",
          noteZh: "整块 #130B43 皇家深紫页脚顶部承接注册转化横幅，底部完整铺排 80+ 编程语言直达链接矩阵与版权条。",
          noteEn: "Full-width #130B43 royal-indigo footer featuring a closing signup CTA over an exhaustive matrix of 80+ language track links.",
          bounds: {
            desktop: { topPct: 73.69, heightPct: 26.31 },
            mobile: { topPct: 56.2, heightPct: 43.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "exercism-sec-01",
      index: "01",
      nameZh: "双层紫白微笑品牌顶栏",
      nameEn: "2-Tier Brand Header",
      selector: "<header>",
      bbox: "1440 × 107px (y: 0px)",
      img: "/catalog/exercism/sections/01-header.webp",
      noteZh: "顶部深靛紫提示带无缝承接纯白主导航与标志性微笑黑猫轮廓刊标。",
      noteEn: "Compact #130B43 announcement bar paired with a clean white navigation row and smiling mascot emblem."
    },
    {
      id: "exercism-sec-02",
      index: "02",
      nameZh: "编程精通首屏与插画语言墙",
      nameEn: "Hero & Language Track Icons",
      selector: "<section>",
      bbox: "1440 × 840px (y: 107px)",
      img: "/catalog/exercism/sections/02-header.webp",
      noteZh: "左置亲和 Poppins 粗标与紫底注册钮，右配明快手绘师徒插画，下方紧接彩色六边形语言轨道墙。",
      noteEn: "Friendly 48px Poppins headline, indigo CTA, and warm mentoring art leading straight into the colorful language track grid."
    },
    {
      id: "exercism-sec-03",
      index: "03",
      nameZh: "深靛紫全语言矩阵页脚",
      nameEn: "Royal-Indigo Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4591px)",
      img: "/catalog/exercism/sections/03-footer.webp",
      noteZh: "高反差深紫底面整齐列出所有开源编程语言轨道与社区链接，极具辨识度。",
      noteEn: "High-contrast #130B43 footer indexing every open-source programming track alongside community resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白纸内容底",
      roleEn: "Pure White Canvas",
      cssVar: "--ex-white",
      hex: "#FFFFFF",
      share: "35.5%"
    },
    {
      roleZh: "极淡蓝雾背景底",
      roleEn: "Soft Ice-Mist Canvas",
      cssVar: "--ex-mist",
      hex: "#FBFCFE",
      share: "31.2%"
    },
    {
      roleZh: "深皇家靛紫页脚",
      roleEn: "Royal Indigo Anchor",
      cssVar: "--ex-indigo",
      hex: "#130B43",
      share: "21.8%"
    },
    {
      roleZh: "浅薰衣草过渡底",
      roleEn: "Pale Lavender Surface",
      cssVar: "--ex-lavender",
      hex: "#FAFAFF",
      share: "6.8%"
    },
    {
      roleZh: "品牌亮紫强调色",
      roleEn: "Vibrant Violet Accent",
      cssVar: "--ex-violet",
      hex: "#604FCD",
      share: "1.5%"
    },
    {
      roleZh: "深紫灰正文墨色",
      roleEn: "Deep Plum Body Ink",
      cssVar: "--ex-ink",
      hex: "#3F3A5A",
      share: "2.4%"
    },
    {
      roleZh: "细边冷静灰蓝线",
      roleEn: "Cool Divider Border",
      cssVar: "--ex-border",
      hex: "#D5D8E4",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "60px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.25; color: #130B43;"
    },
    {
      level: "H2 Track Grid",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "39px",
      weight: "700",
      lineHeight: "48.75px (1.25)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 39px; font-weight: 700; line-height: 1.25; color: #130B43;"
    },
    {
      level: "H3 Exercise Title",
      detectedFamily: "Poppins",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "600",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 600; line-height: 1.5; color: #130B43;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Poppins",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "22.4px (1.60)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.6; color: #3F3A5A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮紫圆角行动主按钮",
      targetEn: "Violet Primary CTA Button",
      radius: "6px",
      border: "1px solid #604FCD",
      shadow: "none",
      extra: "bg: #604FCD · ink: #FFFFFF",
      cssSnippet: "background: #604FCD; color: #FFFFFF; border: 1px solid #604FCD; border-radius: 6px; padding: 10px 20px; font-weight: 600;"
    },
    {
      targetZh: "编程语言轨道图标卡片",
      targetEn: "Language Track Tile Card",
      radius: "8px",
      border: "1px solid #D5D8E4",
      shadow: "0 2px 6px rgba(19, 11, 67, 0.04)",
      extra: "bg: #FFFFFF · 1200px container",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D5D8E4; border-radius: 8px; padding: 16px;"
    },
    {
      targetZh: "导师批注与在线编辑器框",
      targetEn: "Mentor Thread & Editor Card",
      radius: "8px",
      border: "1px solid #D5D8E4",
      shadow: "0 8px 24px rgba(19, 11, 67, 0.06)",
      extra: "clean flat elevation · purple highlight",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D5D8E4; border-radius: 8px; box-shadow: 0 8px 24px rgba(19,11,67,0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮紫核心转化按钮（Sign up for free）",
      targetEn: "Primary Violet Signup CTA",
      restBg: "#604FCD",
      restBorder: "#604FCD",
      restColor: "#FFFFFF",
      hoverBg: "#4B3AA8",
      hoverBorder: "#4B3AA8",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ex-cta { background: #604FCD; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.ex-cta:hover { background: #4B3AA8; }"
    },
    {
      targetZh: "语言轨道选择卡片",
      targetEn: "Language Track Selector Card",
      restBg: "#FFFFFF",
      restBorder: "#D5D8E4",
      restColor: "#130B43",
      hoverBg: "#F2F0FC",
      hoverBorder: "#604FCD",
      hoverColor: "#130B43",
      transition: "160ms ease",
      cssSnippet: ".ex-track { background: #FFFFFF; border: 1px solid #D5D8E4; transition: all 160ms ease; }\n.ex-track:hover { background: #F2F0FC; border-color: #604FCD; }"
    }
  ]
};
