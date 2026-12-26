import type { CatalogScrapedData } from "@/core/design-md";

export const spanIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.span.io/",
      desktopImg: "/catalog/span-io/pages/home-desktop.jpg",
      mobileImg: "/catalog/span-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅灰主导航栏",
          nameEn: "Minimal Light Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，顶部极简白灰栏承载 SPAN 字标、精简产品与安装频道以及右置核心操作入口。",
          noteEn: "68px architectural top bar uniting the SPAN wordmark, compact navigation, and utility trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "满幅配电箱暗调首屏",
          nameEn: "Dark Architectural Hero Stage",
          layoutZh: "左文满幅图",
          layoutEn: "Full-Bleed Hero",
          noteZh: "Harness your power 大号反白主标叠于高端住宅与配电箱实拍幕墙，塑造能源硬件权威感。",
          noteEn: "Bold white display headline overlaid on moody residential photography spotlighting the SPAN Panel.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 7.53 },
            mobile: { topPct: 0.62, heightPct: 7.04 }
          }
        },
        {
          index: "03",
          nameZh: "产品定义与全系面板家族",
          nameEn: "What Is SPAN & Panel Family",
          layoutZh: "左文加横排",
          layoutEn: "Intro + Lineup",
          noteZh: "纯白画布以 68px 标题界定产品定位，紧接四款金属配电箱立面抠图矩阵横向整齐陈列。",
          noteEn: "Clean white overview leading directly into a balanced studio lineup of the SPAN Panel hardware family.",
          bounds: {
            desktop: { topPct: 8.23, heightPct: 12.48 },
            mobile: { topPct: 7.66, heightPct: 6.33 }
          }
        },
        {
          index: "04",
          nameZh: "能源场景与 App 远程控电",
          nameEn: "Use Cases & Mobile App Control",
          layoutZh: "三卡加双栏",
          layoutEn: "Cards + App Split",
          noteZh: "上方展示充电、储能、备电住宅卡片，下方左右分栏呈现回路级能耗控制手机界面。",
          noteEn: "Residential lifestyle tiles followed by a crisp split showcase of circuit-level mobile app control.",
          bounds: {
            desktop: { topPct: 20.71, heightPct: 20.88 },
            mobile: { topPct: 13.99, heightPct: 28.65 }
          }
        },
        {
          index: "05",
          nameZh: "暗幕证言与新旧面板对比",
          nameEn: "Dark Quote & Panel Comparison",
          layoutZh: "暗幕加对照",
          layoutEn: "Quote + Compare",
          noteZh: "深炭黑业主金句横幅后，直观并置传统百年配电箱与现代 SPAN 面板结构对比。",
          noteEn: "Dark homeowner quote band transitioning into an Old Panel vs. SPAN Panel architectural comparison.",
          bounds: {
            desktop: { topPct: 41.59, heightPct: 24.1 },
            mobile: { topPct: 42.64, heightPct: 22.19 }
          }
        },
        {
          index: "06",
          nameZh: "安装师招募与业主故事",
          nameEn: "Installer CTA & Owner Stories",
          layoutZh: "实拍加拼图",
          layoutEn: "Stories + CTA",
          noteZh: "全国业主实景照片墙、授权安装师招募横幅与核心硬件延伸阅读卡片均衡排布。",
          noteEn: "Nationwide owner photography collage, installer recruitment callout, and dual hardware feature tiles.",
          bounds: {
            desktop: { topPct: 65.69, heightPct: 24.81 },
            mobile: { topPct: 64.83, heightPct: 25.17 }
          }
        },
        {
          index: "07",
          nameZh: "深炭黑多列品牌页脚",
          nameEn: "Charcoal Multi-Column Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "整块 #0E0F0C 底板收束 SPAN 字标、多组导航目录及版权与能源合规声明。",
          noteEn: "Solid #0E0F0C architectural footer aligning the SPAN wordmark, directory columns, and legal notices.",
          bounds: {
            desktop: { topPct: 90.5, heightPct: 9.5 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "span-io-sec-01",
      index: "01",
      nameZh: "建筑感首屏与核心标题",
      nameEn: "Architectural Hero Stage",
      selector: "<div>",
      bbox: "1440 × 804px (y: 0px)",
      img: "/catalog/span-io/sections/01-div.webp",
      noteZh: "804px 首屏以极净住宅实拍承载 Harness your power 巨型白字标题。",
      noteEn: "804px dark residential hero highlighting the crisp Harness your power display statement."
    },
    {
      id: "span-io-sec-02",
      index: "02",
      nameZh: "What is SPAN 定位说明栏",
      nameEn: "What Is SPAN Intro Band",
      selector: "<div>",
      bbox: "1440 × 408px (y: 804px)",
      img: "/catalog/span-io/sections/02-div.webp",
      noteZh: "纯白底板左置 68px 粗体问句，右置简洁副标与 2px 描边圆角按钮。",
      noteEn: "Crisp white intro pairing a 68px headline with concise positioning copy and a bordered pill CTA."
    },
    {
      id: "span-io-sec-03",
      index: "03",
      nameZh: "SPAN 全系智能配电箱家族",
      nameEn: "SPAN Panel Product Family",
      selector: "<div>",
      bbox: "1440 × 810px (y: 1212px)",
      img: "/catalog/span-io/sections/03-div.webp",
      noteZh: "四款暗灰金属机身立面抠图等距排列，工业精度一目了然。",
      noteEn: "Balanced studio lineup of the matte-dark SPAN electrical panel hardware family."
    },
    {
      id: "span-io-sec-04",
      index: "04",
      nameZh: "三场景家庭能源应用卡片",
      nameEn: "Residential Use-Case Cards",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2022px)",
      img: "/catalog/span-io/sections/04-div.webp",
      noteZh: "三列现代住宅实景摄影直述全屋电气化、备用电源与快充协同场景。",
      noteEn: "Three-column architectural home photography showcasing solar, backup, and EV charging."
    },
    {
      id: "span-io-sec-05",
      index: "05",
      nameZh: "回路级 App 远程控电分栏",
      nameEn: "Mobile App Control Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3044px)",
      img: "/catalog/span-io/sections/05-section.webp",
      noteZh: "左侧清晰列举功能清单，右侧暗色手机实机界面演示实时回路调控。",
      noteEn: "Split software-meets-hardware showcase highlighting real-time circuit control via mobile app."
    },
    {
      id: "span-io-sec-06",
      index: "06",
      nameZh: "深炭黑用户金句幕墙",
      nameEn: "Dark Editorial Quote Band",
      selector: "<section>",
      bbox: "1440 × 488px (y: 4061px)",
      img: "/catalog/span-io/sections/06-section.webp",
      noteZh: "488px 炭黑过渡带居中反白业主原话，有力断开前后白色内容。",
      noteEn: "488px moody charcoal band giving strong vertical pacing between white hardware sections."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "72.7%"
    },
    {
      roleZh: "深炭黑幕墙与页脚",
      roleEn: "Charcoal Band & Footer",
      cssVar: "--brand-charcoal",
      hex: "#0E0F0C",
      share: "24.5%"
    },
    {
      roleZh: "雾灰辅助底面",
      roleEn: "Studio Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5F5",
      share: "2.4%"
    },
    {
      roleZh: "极浅白按钮填充",
      roleEn: "Soft Elevated Tint",
      cssVar: "--brand-elevated",
      hex: "#FAFAFA",
      share: "0.5%"
    },
    {
      roleZh: "深墨黑主标题字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#1F1F1F",
      share: "0.9%"
    },
    {
      roleZh: "信号橙电路状态点",
      roleEn: "Signal Orange Cue",
      cssVar: "--brand-orange",
      hex: "#F94F00",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "68px",
      weight: "600",
      lineHeight: "68px (1.00)",
      tracking: "-1.36px (-0.02em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 68px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; color: #1F1F1F;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Graphik",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "40px (1.11)",
      tracking: "-0.5px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.11; color: #1F1F1F;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Graphik",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; color: #5A5B5B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "2px 描边圆角胶囊按钮（Explore SPAN Panel）",
      targetEn: "2px Bordered Pill CTA",
      radius: "24px",
      border: "2px solid #1F1F1F",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 24px; background: #FAFAFA; color: #1F1F1F; border: 2px solid #1F1F1F; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "住宅场景圆角摄影卡",
      targetEn: "Residential Scenario Card",
      radius: "12px",
      border: "1px solid #DCDCDC",
      shadow: "none",
      extra: "background: #F5F5F5 · overflow: hidden",
      cssSnippet: "background: #F5F5F5; border: 1px solid #DCDCDC; border-radius: 12px; overflow: hidden;"
    },
    {
      targetZh: "顶部极简建筑感导航栏",
      targetEn: "Minimal Light Top Bar",
      radius: "0px",
      border: "1px solid #EBEBEB",
      shadow: "none",
      extra: "height: 68px · background: #FFFFFF",
      cssSnippet: "height: 68px; background: #FFFFFF; border-bottom: 1px solid #EBEBEB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "2px 粗描边单色按钮",
      targetEn: "Monochrome Outlined Pill CTA",
      restBg: "#FAFAFA",
      restBorder: "#1F1F1F",
      restColor: "#1F1F1F",
      hoverBg: "#1F1F1F",
      hoverBorder: "#1F1F1F",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".span-btn { background: #FAFAFA; color: #1F1F1F; border: 2px solid #1F1F1F; border-radius: 24px; transition: all 250ms ease; }\n.span-btn:hover { background: #1F1F1F; color: #FFFFFF; }"
    },
    {
      targetZh: "暗幕反白行动按钮",
      targetEn: "Inverse White Hero CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0E0F0C",
      hoverBg: "#F94F00",
      hoverBorder: "#F94F00",
      hoverColor: "#0E0F0C",
      transition: "250ms ease",
      cssSnippet: ".span-btn-dark { background: #FFFFFF; color: #0E0F0C; border-radius: 24px; transition: all 250ms ease; }\n.span-btn-dark:hover { background: #F94F00; color: #0E0F0C; }"
    }
  ]
};
