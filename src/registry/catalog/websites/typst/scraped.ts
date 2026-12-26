import type { CatalogScrapedData } from "@/core/design-md";

export const typstScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品主页",
      titleEn: "Platform Home",
      path: "/",
      url: "https://typst.app/",
      desktopImg: "/catalog/typst/pages/home-desktop.webp",
      mobileImg: "/catalog/typst/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "青蓝字标与社媒开发顶栏",
          nameEn: "Teal Wordmark & Dev Topbar",
          layoutZh: "字标配社交栏",
          layoutEn: "Wordmark + Dev Bar",
          noteZh: "81px 纯白顶栏，左侧青蓝衬线体 `typst` 标志，右侧并排五个开源社区小图标、文档价格入口与青绿注册钮。",
          noteEn: "81px #FDFDFD header pairing the teal `typst` mark with 5 community icons, `Pricing · Docs · Universe`, and teal `Sign up`.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "渐变大标与源码转论文流",
          nameEn: "Cyan Hero & 3-Step Pipeline",
          layoutZh: "手绘带配三步",
          layoutEn: "Hero + 3-Step Flow",
          noteZh: "64px 青蓝渐变标题与手绘文具腰带下方，经六所大学徽标展开「标记源码 → 选模板 → 导出 PDF」粉箭三步图解。",
          noteEn: "64px cyan-teal headline and hand-drawn stationery band above university logos and a 3-step `Markup → Template → PDF` flow.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 22.36 },
            mobile: { topPct: 0.59, heightPct: 28.91 }
          }
        },
        {
          index: "03",
          nameZh: "五大语法沙盒与全屏工作台",
          nameEn: "5-Tab Sandbox & Web Studio",
          layoutZh: "语法签配双栏",
          layoutEn: "5 Tabs + Split IDE",
          noteZh: "五枚直角标签实时切换公式脚本源码与排版结果，下接 #00AFC6 青蓝通栏托起左代码右双栏论文在线编辑器。",
          noteEn: "5-tab interactive `Markup/Styling/Scripting` sandbox followed by a #00AFC6 cyan band showcasing the live split-pane Web IDE.",
          bounds: {
            desktop: { topPct: 23.0, heightPct: 45.5 },
            mobile: { topPct: 29.5, heightPct: 49.0 }
          }
        },
        {
          index: "04",
          nameZh: "星际生态三档定价与页脚",
          nameEn: "Universe, 3 Plans & Footer",
          layoutZh: "深空带配三档",
          layoutEn: "Universe + 3 Plans",
          noteZh: "深空星云模板生态横幅下方，并列免费、专业与私有化三列价格卡、Zerodha 客户证言、青蓝召唤带与柏林页脚。",
          noteEn: "Deep-space `Typst Universe` banner, 3-tier pricing cards, Zerodha case study (`2000-page PDF in 1 min`), and Berlin footer.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 31.5 },
            mobile: { topPct: 78.5, heightPct: 21.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "方案定价",
      titleEn: "Pricing Plans",
      path: "/pricing/",
      url: "https://typst.app/pricing/",
      desktopImg: "/catalog/typst/pages/pricing-desktop.webp",
      mobileImg: "/catalog/typst/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底定价页全局顶栏",
          nameEn: "Paper-White Pricing Header",
          layoutZh: "纯白极简顶栏",
          layoutEn: "Paper-White Header",
          noteZh: "81px #FDFDFD 顶栏无底线干扰，自然聚焦居中青蓝混排主标题。",
          noteEn: "81px borderless #FDFDFD header leading directly into the `Do more with your time` headline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.49 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "灰青黑三色三档方案对比",
          nameEn: "3-Color Tier Cards & Proof",
          layoutZh: "三色三档卡片",
          layoutEn: "3-Color Plan Trio",
          noteZh: "年付切换器下方以浅灰免费版、青蓝渐变专业版、深墨私有化版三色区分层级，紧接高校博士与企业背书。",
          noteEn: "Billing toggle above light-gray `Free`, teal `Pro`, and dark-slate `On-Premises` cards plus academic/Zerodha proof.",
          bounds: {
            desktop: { topPct: 1.49, heightPct: 33.51 },
            mobile: { topPct: 0.87, heightPct: 37.63 }
          }
        },
        {
          index: "03",
          nameZh: "五张彩虹渐变专业功能横卡",
          nameEn: "5 Chromatic Pro Feature Cards",
          layoutZh: "五叠彩渐变卡",
          layoutEn: "5 Stacked Pro Rows",
          noteZh: "纵向叠放蓝、绿、红、紫、青五张横幅卡片，左文右实景演示演讲模式、Git 同步、Zotero 文献与行内批注。",
          noteEn: "5 full-width color-coded cards illustrating Slides, Git/GitLab sync, Zotero citations, inline comments, and private packages.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 35.27 },
            mobile: { topPct: 38.5, heightPct: 36.5 }
          }
        },
        {
          index: "04",
          nameZh: "三大开源安全承诺与页脚",
          nameEn: "3 Trust Pledges & Footer",
          layoutZh: "三承诺配页脚",
          layoutEn: "3 Pledges + Footer",
          noteZh: "粗线条图标逐条阐明开源编译器、十四天无理由退款与德国数据中心合规，底部配手绘插画与双列页脚。",
          noteEn: "Open-source compiler, 14-day refund, and German data-residency callouts above a playful end-cap sketch and 2-col footer.",
          bounds: {
            desktop: { topPct: 70.27, heightPct: 29.73 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    },
    {
      id: "universe",
      titleZh: "模板生态",
      titleEn: "Typst Universe",
      path: "/universe/",
      url: "https://typst.app/universe/",
      desktopImg: "/catalog/typst/pages/universe-desktop.webp",
      mobileImg: "/catalog/typst/pages/universe-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "生态副标与全局操作顶栏",
          nameEn: "Universe Co-Branded Header",
          layoutZh: "副标联合顶栏",
          layoutEn: "Universe Topbar",
          noteZh: "81px 顶栏在品牌标右侧增设灰字 `Universe` 子站铭牌。",
          noteEn: "81px header pairing `typst Universe` on the left with community icons and `Sign up` on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.4 },
            mobile: { topPct: 0, heightPct: 1.95 }
          }
        },
        {
          index: "02",
          nameZh: "左侧目录轨与搜索精选区",
          nameEn: "Left Rail, Hero & 3-Col Lists",
          layoutZh: "左轨配三列榜",
          layoutEn: "Left Rail + 3-Col",
          noteZh: "左栏固定六项轻导航，右栏置淡紫科研绘图主推横幅、千款宏包搜索框及三列必备工具包清单。",
          noteEn: "200px left sidebar beside the `lilaq` plotting banner, `1,795 packages` search input, and 3-column curated lists.",
          bounds: {
            desktop: { topPct: 2.4, heightPct: 27.6 },
            mobile: { topPct: 1.95, heightPct: 31.05 }
          }
        },
        {
          index: "03",
          nameZh: "四行真实论文简历模板墙",
          nameEn: "4-Row Paper & CV Gallery",
          layoutZh: "四排书影画廊",
          layoutEn: "4-Row Doc Previews",
          noteZh: "按求职简历、学术演示、期刊论文与趣味小游戏四行五列展示真实排版缩略图。",
          noteEn: "4 themed 5-card rows showcasing rendered resumes, slide decks, journal templates (`arXiv`, `MDPI`), and Typst games.",
          bounds: {
            desktop: { topPct: 30.0, heightPct: 50.0 },
            mobile: { topPct: 33.0, heightPct: 52.0 }
          }
        },
        {
          index: "04",
          nameZh: "十八枚青蓝分类胶囊与底",
          nameEn: "18 Category Pills & Footer",
          layoutZh: "胶囊云配页脚",
          layoutEn: "18 Pills + Footer",
          noteZh: "双排高饱和青蓝圆角分类胶囊（可视化、学位论文、海报等）下方收束于柏林极简页脚。",
          noteEn: "Two rows of #00AFC6 category pills (`Visualization`, `Thesis`, `Poster`, `CV`) above the 2-column Berlin footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "参考文档",
      titleEn: "Documentation",
      path: "/docs/",
      url: "https://typst.app/docs/",
      desktopImg: "/catalog/typst/pages/docs-desktop.webp",
      mobileImg: "/catalog/typst/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档中心铭牌清爽顶栏",
          nameEn: "Documentation Masthead",
          layoutZh: "文档铭牌顶栏",
          layoutEn: "Docs Masthead Bar",
          noteZh: "81px 顶栏左侧清晰标注 `typst Documentation`，与正文区保持充足呼吸留白。",
          noteEn: "81px header pairing `typst Documentation` with global navigation links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.86 },
            mobile: { topPct: 0, heightPct: 2.79 }
          }
        },
        {
          index: "02",
          nameZh: "快捷键搜索左树与导读文",
          nameEn: "Search Tree & Overview Prose",
          layoutZh: "左目录右正文",
          layoutEn: "Sidebar + Prose",
          noteZh: "左列置 `Search (S)` 框、八级核心目录与打印版下载钮，右列以舒适 680px 行宽阐述语法架构与命令行用法。",
          noteEn: "Left nav tree (`Search (S)` + `Print version`) beside a 680px editorial overview with blue underlined links and inline `typst help` code.",
          bounds: {
            desktop: { topPct: 4.86, heightPct: 50.14 },
            mobile: { topPct: 2.79, heightPct: 58.21 }
          }
        },
        {
          index: "03",
          nameZh: "双列入门与参考手册入口卡",
          nameEn: "Dual Tutorial & Reference Cards",
          layoutZh: "双列线框导航",
          layoutEn: "2-Col Action Cards",
          noteZh: "两枚 1px 细灰框大卡片居中陈列圆形播放与信息图标，分别引导新手教程与全量语法手册。",
          noteEn: "2-column 1px-bordered cards with circular line icons directing readers to `Tutorial` and `Reference`.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 16.95 },
            mobile: { topPct: 61.0, heightPct: 19.0 }
          }
        },
        {
          index: "04",
          nameZh: "极简双列开源社区白底脚",
          nameEn: "Minimalist Berlin Colophon",
          layoutZh: "双列白底页脚",
          layoutEn: "2-Col White Footer",
          noteZh: "大面积纯净留白托底，左中两列排印法律与社区链接，右下角轻落 `Made in Berlin`。",
          noteEn: "Generous white margin grounding 2 link columns and a quiet `Made in Berlin` signature.",
          bounds: {
            desktop: { topPct: 71.95, heightPct: 28.05 },
            mobile: { topPct: 80.0, heightPct: 20.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "typst-sec-01",
      index: "01",
      nameZh: "青蓝衬线徽标与开源社媒顶栏",
      nameEn: "Teal Serif Mark & Open-Source Bar",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/typst/sections/01-header.webp",
      noteZh: "81px #FDFDFD 书纸白顶栏，左置知性青蓝 `typst` 字标，右置 GitHub/Discord 等单线图标与 #127885 注册钮。",
      noteEn: "81px #FDFDFD header pairing the teal `typst` logotype with monochrome community icons and a #127885 `Sign up` CTA."
    },
    {
      id: "typst-sec-02",
      index: "02",
      nameZh: "青蓝渐变主标与手绘学术文具带",
      nameEn: "Gradient Headline & Sketch Carousel",
      selector: "<section>",
      bbox: "1440 × 920px (y: 81px)",
      img: "/catalog/typst/sections/02-section.webp",
      noteZh: "64px 800 字重主标题局部着青蓝渐变，配双枚 8px 圆角按钮与手绘放大镜、活页夹、学士帽插画渐变底带。",
      noteEn: "64px `HK Grotesk` 800 title, dual 8px buttons (`2px solid #19181F`), and hand-drawn academic stationery over a soft cyan wash."
    },
    {
      id: "typst-sec-03",
      index: "03",
      nameZh: "科学图表矩阵公式四类排版样本",
      nameEn: "4-Up Math, Matrix & Chart Specimens",
      selector: "<section>",
      bbox: "1440 × 920px (y: 2930px)",
      img: "/catalog/typst/sections/03-section.webp",
      noteZh: "四张 #EFF0F3 浅灰托框横向陈列甘特流程图、多层矩阵偏微分公式、函数散点图与财务报表真实渲染件。",
      noteEn: "4-card specimen row displaying native Typst flowcharts, matrix equations, statistical plots, and automated tables."
    },
    {
      id: "typst-sec-04",
      index: "04",
      nameZh: "青蓝满幅左源码右双栏论文工作台",
      nameEn: "Cyan Full-Bleed Live Split-Pane IDE",
      selector: "<section>",
      bbox: "1440 × 920px (y: 6100px)",
      img: "/catalog/typst/sections/04-section.webp",
      noteZh: "#00AFC6 鲜明青蓝横幅内嵌浏览器工作台，左栏高亮编辑标记源码，右栏毫秒级实时同步双栏冰川学论文。",
      noteEn: "#00AFC6 cyan stage framing the browser IDE: syntax-colored `Cascadia Mono` source beside a 2-column glaciology paper."
    },
    {
      id: "typst-sec-05",
      index: "05",
      nameZh: "深空星云宏包生态与三档定价卡",
      nameEn: "Deep-Space Universe & 3-Tier Plans",
      selector: "<section>",
      bbox: "1440 × 920px (y: 9040px)",
      img: "/catalog/typst/sections/05-section.webp",
      noteZh: "行星环徽标深空横幅展示 1750+ 社区宏包分类，下方顺接灰、青、黑三列清晰方案对比卡。",
      noteEn: "Starfield `Typst Universe` banner with icon pills above the 3-column Free, Pro, and On-Premises plan matrix."
    },
    {
      id: "typst-sec-06",
      index: "06",
      nameZh: "极简书纸白双列导航柏林页脚",
      nameEn: "Paper-White 2-Column Berlin Footer",
      selector: "<footer>",
      bbox: "1440 × 467px (y: 12296px)",
      img: "/catalog/typst/sections/06-footer.webp",
      noteZh: "不设繁琐框线，在 #FDFDFD 纯白底上分两列排布产品法律与社交入口，右下落款 `Made in Berlin`。",
      noteEn: "Clean borderless #FDFDFD footer organizing product and open-source links beside a `Made in Berlin` imprint."
    }
  ],
  measuredColors: [
    {
      roleZh: "学术论文书纸白全局主画布",
      roleEn: "Academic Paper White Canvas",
      cssVar: "--typst-canvas",
      hex: "#FDFDFD",
      share: "82.6%"
    },
    {
      roleZh: "工作台横幅高饱和科技青蓝",
      roleEn: "Signature Compiler Cyan-Teal",
      cssVar: "--typst-cyan",
      hex: "#00AFC6",
      share: "6.4%"
    },
    {
      roleZh: "排版样本托盘冷调浅钢灰",
      roleEn: "Specimen Tray Cool Slate",
      cssVar: "--typst-tray",
      hex: "#E4E5EA",
      share: "5.8%"
    },
    {
      roleZh: "代码沙盒与卡片次级浅灰底",
      roleEn: "Sandbox Elevated Mist Gray",
      cssVar: "--typst-elevated",
      hex: "#EFF0F3",
      share: "3.4%"
    },
    {
      roleZh: "主标题与按钮描边浓墨深灰",
      roleEn: "Deep Typesetter Ink & Border",
      cssVar: "--typst-ink",
      hex: "#19181F",
      share: "1.2%"
    },
    {
      roleZh: "顶栏注册钮与深层交互青绿",
      roleEn: "Accessible Action Deep Teal",
      cssVar: "--typst-teal-dark",
      hex: "#127885",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "Hero H1",
      detectedFamily: "HK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "800",
      lineHeight: "73.6px (1.15)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", "Inter", sans-serif; font-size: 64px; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; color: #19181F;'
    },
    {
      level: "Lead Subtitle",
      detectedFamily: "HK Grotesk",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "34px (1.42)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.42; color: #565565;'
    },
    {
      level: "Markup Source",
      detectedFamily: "Cascadia Mono",
      freeAlternative: "JetBrains Mono",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "JetBrains Mono", "Cascadia Mono", monospace; font-size: 18px; font-weight: 400; line-height: 1.5; color: #19181F;'
    },
    {
      level: "Section Kicker",
      detectedFamily: "HK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "900",
      lineHeight: "30px (1.25)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 24px; font-weight: 800; line-height: 1.25; color: #565565;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浓墨双像素描边次主按钮（Sign up）",
      targetEn: "2px Ink-Bordered Ghost Button",
      radius: "8px",
      border: "2px solid #19181F",
      shadow: "none",
      extra: "width: 107px–165px · height: 47px",
      cssSnippet:
        "height: 47px; padding: 0 22px; border-radius: 8px; background: rgba(253, 253, 253, 0.4); border: 2px solid #19181F; color: #19181F; font-weight: 700;"
    },
    {
      targetZh: "青蓝渐变微投影主行动钮（Try it yourself!）",
      targetEn: "Cyan-Blue Gradient Primary CTA",
      radius: "8px",
      border: "2px solid transparent",
      shadow: "rgba(89, 85, 101, 0.2) 0px 4px 12px 0px",
      extra: "width: 165px · height: 47px",
      cssSnippet:
        "height: 47px; padding: 0 22px; border-radius: 8px; background: linear-gradient(135deg, #007AFF, #00AFC6); color: #FDFDFD; font-weight: 700; box-shadow: 0 4px 12px rgba(89, 85, 101, 0.2);"
    },
    {
      targetZh: "直角零圆角编译器语法切换签（Markup / Styling）",
      targetEn: "0px Sharp Compiler Tab Strip",
      radius: "0px",
      border: "1px solid #D7D9E0",
      shadow: "none",
      extra: "width: 217px · height: 31px",
      cssSnippet:
        "height: 31px; padding: 0 14px; border-radius: 0px; background: #FDFDFD; border-top: 1px solid #D7D9E0; color: #19181F;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "青蓝渐变主行动按钮（Try it yourself!）",
      targetEn: "Cyan Gradient Primary CTA",
      restBg: "#0095D9",
      restBorder: "transparent",
      restColor: "#FDFDFD",
      hoverBg: "#00AFC6",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-position 150ms ease, box-shadow 150ms ease",
      cssSnippet:
        ".typst-cta { background: linear-gradient(135deg, #007AFF, #00AFC6); color: #FDFDFD; border-radius: 8px; transition: all 150ms ease; }\n.typst-cta:hover { filter: brightness(1.06); box-shadow: 0 6px 16px rgba(0, 175, 198, 0.28); }"
    },
    {
      targetZh: "双像素浓墨描边按钮（Sign up）",
      targetEn: "2px Ink-Bordered Button",
      restBg: "#FDFDFD",
      restBorder: "#19181F",
      restColor: "#19181F",
      hoverBg: "#19181F",
      hoverBorder: "#19181F",
      hoverColor: "#FDFDFD",
      transition: "background-color 150ms ease, color 150ms ease",
      cssSnippet:
        ".typst-outline-btn { background: #FDFDFD; border: 2px solid #19181F; color: #19181F; border-radius: 8px; transition: all 150ms ease; }\n.typst-outline-btn:hover { background: #19181F; color: #FDFDFD; }"
    },
    {
      targetZh: "文档中心细框入口卡片（Tutorial / Reference）",
      targetEn: "Documentation Portal Card",
      restBg: "#FFFFFF",
      restBorder: "#D7D9E0",
      restColor: "#19181F",
      hoverBg: "#EFF0F3",
      hoverBorder: "#0E7484",
      hoverColor: "#0E7484",
      transition: "border-color 160ms ease, background-color 160ms ease",
      cssSnippet:
        ".typst-doc-card { background: #FFFFFF; border: 1px solid #D7D9E0; border-radius: 8px; transition: all 160ms ease; }\n.typst-doc-card:hover { background: #EFF0F3; border-color: #0E7484; }"
    }
  ]
};
