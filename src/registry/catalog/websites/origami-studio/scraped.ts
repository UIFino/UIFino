import type { CatalogScrapedData } from "@/core/design-md";

export const origamiStudioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1136px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://origami.design/",
      desktopImg: "/catalog/origami-studio/pages/home-desktop.jpg",
      mobileImg: "/catalog/origami-studio/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "固定极简苹果风顶栏",
          nameEn: "Fixed Minimal Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Fixed Navbar",
          noteZh: "高度 88px，左置蓝色折纸鸟标与品牌名，居中五项导航，右侧并排 #008EF4 蓝钮与深黑 GitHub 入口。",
          noteEn: "88px fixed bar pairing the blue origami mark, 5 links, a #008EF4 Download button, and a dark GitHub CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.97 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "居中开源宣言与黑盒舞台",
          nameEn: "Open-Source Hero & Stage",
          layoutZh: "居中大舞台",
          layoutEn: "Hero + Stage",
          noteZh: "78px 粗体 SF UI Display 主标题配 #ECECEC 浅灰首屏底，居中嵌入高反差纯黑原型演示框与十年导语。",
          noteEn: "78px bold SF UI Display headline on #ECECEC neutral canvas framing a pitch-black prototype stage and intro.",
          bounds: {
            desktop: { topPct: 0.97, heightPct: 14.53 },
            mobile: { topPct: 0.8, heightPct: 11.2 }
          }
        },
        {
          index: "03",
          nameZh: "画布排版与动态布局演示",
          nameEn: "Canvas & Dynamic Layouts",
          layoutZh: "双栏图文区",
          layoutEn: "2-Col Feature",
          noteZh: "转入纯白 #FFFFFF 画布，以 54px 黑灰双色标题展示自由画布、动态布局与可视化组件编辑界面。",
          noteEn: "Crisp #FFFFFF canvas using two-tone black/gray 54px headings to explain freeform Canvas and dynamic layouts.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 20 },
            mobile: { topPct: 12, heightPct: 19.5 }
          }
        },
        {
          index: "04",
          nameZh: "深炭黑原生硬件接口矩阵",
          nameEn: "Dark Hardware API Bento",
          layoutZh: "暗色双列卡",
          layoutEn: "Dark 2-Col Grid",
          noteZh: "切入 #1F2225 深炭黑幕布，以 #343739 卡片阵列展示相册、音频电平、触感反馈与陀螺仪原生补丁。",
          noteEn: "Full-bleed #1F2225 dark section with #343739 cards detailing Photo Library, Audio Metering, Haptics, and GPS APIs.",
          bounds: {
            desktop: { topPct: 35.5, heightPct: 28.5 },
            mobile: { topPct: 31.5, heightPct: 30.5 }
          }
        },
        {
          index: "05",
          nameZh: "设计导入、实时分享与性能指标",
          nameEn: "Import, Live Share & Speed",
          layoutZh: "三段图文带",
          layoutEn: "Cards + Stats",
          noteZh: "回到纯白配 #ECECEC 浅灰圆角卡片，呈现 Figma/Sketch 一键导入、Origami Live 协同与 4.5x 提速指标。",
          noteEn: "Alternating #ECECEC cards covering Figma/Sketch import, Origami Live sharing, and 4.5x/2x/2.1x speed metrics.",
          bounds: {
            desktop: { topPct: 64, heightPct: 28 },
            mobile: { topPct: 62, heightPct: 28 }
          }
        },
        {
          index: "06",
          nameZh: "深色下载召唤与三栏页脚",
          nameEn: "Dark Download CTA & Footer",
          layoutZh: "双钮加三列",
          layoutEn: "CTA + 3-Col",
          noteZh: "底部回归 #1F2225 深灰画布，置蓝底下载与白框教程双钮，下方整齐对齐三组社区与资源链接。",
          noteEn: "Closing #1F2225 footer band featuring Download and Watch Tutorial actions above a clean 3-column directory.",
          bounds: {
            desktop: { topPct: 92, heightPct: 8 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/documentation",
      url: "https://origami.design/documentation",
      desktopImg: "/catalog/origami-studio/pages/docs-desktop.jpg",
      mobileImg: "/catalog/origami-studio/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "固定极简苹果风顶栏",
          nameEn: "Fixed Minimal Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Fixed Navbar",
          noteZh: "高度 88px，文档路由高亮 Documentation 蓝字态并保持下载与 GitHub 快捷入口。",
          noteEn: "88px global navigation highlighting active Documentation route in #008EF4 blue.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 2.4 }
          }
        },
        {
          index: "02",
          nameZh: "左侧全量目录树与入门正文",
          nameEn: "Sidebar Tree & Intro Guide",
          layoutZh: "左树右正文",
          layoutEn: "Sidebar + Docs",
          noteZh: "左侧纵向完整展开 Basics / Patches / Layers 索引树，右侧以 900px 舒展阅读栏图解六大工作区面板。",
          noteEn: "Left full patch/layer directory paired with a spacious documentation reading column illustrating the 6 studio panes.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 91.54 },
            mobile: { topPct: 2.4, heightPct: 66.6 }
          }
        },
        {
          index: "03",
          nameZh: "深色下载召唤与三栏页脚",
          nameEn: "Dark Download CTA & Footer",
          layoutZh: "双钮加三列",
          layoutEn: "CTA + 3-Col",
          noteZh: "与首页一致的 #1F2225 深炭黑双按钮转化区与三栏官方资源导航。",
          noteEn: "Consistent #1F2225 download CTA and 3-column Origami Studio footer.",
          bounds: {
            desktop: { topPct: 92.5, heightPct: 7.5 },
            mobile: { topPct: 69, heightPct: 31 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "origami-sec-01",
      index: "01",
      nameZh: "固定极简顶栏",
      nameEn: "Fixed Global Header",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/origami-studio/sections/01-header.webp",
      noteZh: "88px 清爽导航栏，左侧蓝白折纸鸟标配五项直达菜单，右侧置 #008EF4 8px 圆角下载按钮与 GitHub 暗钮。",
      noteEn: "88px clean navbar with the origami emblem, 5 links, an 8px-radius #008EF4 Download button, and a dark GitHub button."
    },
    {
      id: "origami-sec-02",
      index: "02",
      nameZh: "开源首屏与黑盒演示台",
      nameEn: "Hero & Dark Prototype Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 88px)",
      img: "/catalog/origami-studio/sections/02-hero.webp",
      noteZh: "78px 粗体 SF UI Display 居中大标题，下方嵌套纯黑视频演示窗形成克制的苹果软件官网气质。",
      noteEn: "Centered 78px bold SF UI Display title above a framed pitch-black showcase stage on soft #ECECEC."
    },
    {
      id: "origami-sec-03",
      index: "03",
      nameZh: "画布排版双色导语区",
      nameEn: "Canvas Editorial Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1450px)",
      img: "/catalog/origami-studio/sections/03-canvas-layout.webp",
      noteZh: "纯白底板上以首句深黑、续句 #999999 中灰的 54px 双色排印引出画布与动态布局交互面板。",
      noteEn: "54px two-tone black-and-gray editorial lead on #FFFFFF introducing freeform Canvas and layout controls."
    },
    {
      id: "origami-sec-04",
      index: "04",
      nameZh: "深炭黑原生硬件接口卡组",
      nameEn: "Dark Hardware API Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3260px)",
      img: "/catalog/origami-studio/sections/04-hardware-apis.webp",
      noteZh: "#1F2225 暗灰画布与 #343739 卡片层级承托相册与音频波形实拍图，精准模拟 macOS 暗色创作界面。",
      noteEn: "#1F2225 charcoal backdrop with #343739 cards presenting native iOS/macOS sensor patches and live UI captures."
    },
    {
      id: "origami-sec-05",
      index: "05",
      nameZh: "导入与录制双栏卡片带",
      nameEn: "Import & Share Split Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5810px)",
      img: "/catalog/origami-studio/sections/05-import-share.webp",
      noteZh: "#ECECEC 柔灰圆角双栏大卡并排展示 Figma/Sketch 图层导入与高帧率原型录制能力。",
      noteEn: "Paired #ECECEC rounded cards showcasing direct Figma/Sketch import alongside crisp prototype recording."
    },
    {
      id: "origami-sec-06",
      index: "06",
      nameZh: "深炭黑下载页脚区",
      nameEn: "Dark Download CTA Footer",
      selector: "<footer>",
      bbox: "1440 × 730px (y: 8350px)",
      img: "/catalog/origami-studio/sections/06-footer.webp",
      noteZh: "上方并排主色下载与描边教程双钮，下方以清晰留白和细分割线排布三栏官方链接。",
      noteEn: "Primary blue Download and outline Watch Tutorial buttons anchored above a tidy 3-column sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "正文纯白画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "29%"
    },
    {
      roleZh: "深炭黑硬件区与页脚",
      roleEn: "Charcoal Band Canvas",
      cssVar: "--brand-charcoal",
      hex: "#1F2225",
      share: "28%"
    },
    {
      roleZh: "首屏与特性卡片柔灰",
      roleEn: "Apple Neutral Gray",
      cssVar: "--brand-surface",
      hex: "#ECECEC",
      share: "26%"
    },
    {
      roleZh: "暗色硬件卡片表面",
      roleEn: "Dark Card Surface",
      cssVar: "--brand-dark-card",
      hex: "#343739",
      share: "12%"
    },
    {
      roleZh: "标题深墨黑",
      roleEn: "Primary Graphite Ink",
      cssVar: "--brand-ink",
      hex: "#1B2127",
      share: "3%"
    },
    {
      roleZh: "品牌亮蓝操作焦点",
      roleEn: "Origami Blue Accent",
      cssVar: "--brand-accent",
      hex: "#008EF4",
      share: "1%"
    },
    {
      roleZh: "双色导语中性灰",
      roleEn: "Editorial Muted Gray",
      cssVar: "--brand-muted",
      hex: "#889198",
      share: "1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF UI Display",
      freeAlternative: "Inter",
      size: "78px",
      weight: "700",
      lineHeight: "81px (1.04)",
      tracking: "-1.56px (-0.02em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 78px; font-weight: 700; line-height: 1.04; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "SF UI Display",
      freeAlternative: "Inter",
      size: "54px",
      weight: "700",
      lineHeight: "62px (1.15)",
      tracking: "-0.8px (-0.015em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 54px; font-weight: 700; line-height: 1.15; letter-spacing: -0.015em; color: #1B2127;'
    },
    {
      level: "H3 Feature",
      detectedFamily: "SF UI Display",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "41.4px (1.15)",
      tracking: "-0.36px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.15; color: #1B2127;'
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; color: #5A626A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主下载蓝色按钮（Download）",
      targetEn: "Primary Blue Download Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "padding: 14px 22px · font-size: 16px · weight: 600",
      cssSnippet: "padding: 14px 22px; border-radius: 8px; background: #008EF4; color: #FFFFFF; font-size: 16px; font-weight: 600; letter-spacing: 0.025em;"
    },
    {
      targetZh: "硬件接口与特性圆角卡片",
      targetEn: "Hardware & Feature Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "light: #ECECEC · dark: #343739",
      cssSnippet: "border-radius: 16px; background: #ECECEC; overflow: hidden;"
    },
    {
      targetZh: "固定顶栏与内容容器",
      targetEn: "Fixed Header & 1136px Container",
      radius: "0px",
      border: "1px solid #D9DDE1",
      shadow: "none",
      extra: "header: 88px · container: 1136px",
      cssSnippet: "height: 88px; max-width: 1136px; margin: 0 auto; border-bottom: 1px solid #D9DDE1;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主蓝底行动按钮（Download）",
      targetEn: "Primary Blue CTA Button",
      restBg: "#008EF4",
      restBorder: "#008EF4",
      restColor: "#FFFFFF",
      hoverBg: "#007EDA",
      hoverBorder: "#007EDA",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".origami-btn-primary { background: #008EF4; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.origami-btn-primary:hover { background: #007EDA; }"
    },
    {
      targetZh: "描边次级按钮（Watch Tutorial）",
      targetEn: "Outline Secondary Button",
      restBg: "#1F2225",
      restBorder: "#008EF4",
      restColor: "#008EF4",
      hoverBg: "#2A2E32",
      hoverBorder: "#3AA8FF",
      hoverColor: "#3AA8FF",
      transition: "150ms ease",
      cssSnippet: ".origami-btn-outline { background: transparent; border: 1px solid #008EF4; color: #008EF4; border-radius: 6px; transition: opacity 150ms ease; }\n.origami-btn-outline:hover { opacity: 0.8; }"
    },
    {
      targetZh: "文档侧栏与顶部导航链接",
      targetEn: "Docs & Header Nav Link",
      restBg: "#FFFFFF",
      restBorder: "#D9DDE1",
      restColor: "#1B2127",
      hoverBg: "#ECECEC",
      hoverBorder: "#D9DDE1",
      hoverColor: "#0072CE",
      transition: "180ms ease",
      cssSnippet: ".origami-nav-link { color: #1B2127; transition: color 180ms ease; }\n.origami-nav-link:hover { color: #0072CE; }"
    }
  ]
};
