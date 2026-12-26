import type { CatalogScrapedData } from "@/core/design-md";

export const solidjsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1216px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.solidjs.com/",
      desktopImg: "/catalog/solidjs/pages/home-desktop.jpg",
      mobileImg: "/catalog/solidjs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "白底清爽框架导航栏",
          nameEn: "Clean Framework Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "64px 纯白无边框顶栏左侧呈经典蓝色 Solid 堆叠图标与版本角标，右侧整齐排列 Learn、Blog、Community 及社媒入口。",
          noteEn: "64px borderless white header uniting the blue Solid stacked-cube mark, navigation links, and GitHub/Discord icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.61 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "皇家蓝 3D 层叠主首屏",
          nameEn: "Royal Blue Reactive Hero",
          layoutZh: "蓝底左文右图",
          layoutEn: "Blue Split Hero",
          noteZh: "全幅深海至皇家蓝（#0A4593）渐变配立体堆叠图层插画，左侧呈现 72px Geist 紧字距白字主标与 npm 安装指令条。",
          noteEn: "Vibrant #0A4593 blue gradient framing stacked 3D reactivity layers beside 72px tight-tracked Geist typography and quick install snippet.",
          bounds: {
            desktop: { topPct: 0.61, heightPct: 7.7 },
            mobile: { topPct: 0.43, heightPct: 6.71 }
          }
        },
        {
          index: "03",
          nameZh: "核心特性章节标题区",
          nameEn: "Why Solid 2.0 Heading",
          layoutZh: "居中标题带",
          layoutEn: "Section Intro",
          noteZh: "纯白大留白居中呈现 60px Why Solid 2.0? 引导标题，拉开异步响应式新特性讲解序幕。",
          noteEn: "Crisp white intro centering the 60px Why Solid 2.0? statement introducing signals and built-in async primitives.",
          bounds: {
            desktop: { topPct: 8.31, heightPct: 2.76 },
            mobile: { topPct: 7.14, heightPct: 1.69 }
          }
        },
        {
          index: "04",
          nameZh: "细粒度响应式原理图解",
          nameEn: "Fine-Grained Reactivity",
          layoutZh: "左文右对比图",
          layoutEn: "Split Diagram",
          noteZh: "左栏简述无虚拟 DOM 优势，右栏以极简双树结构对比 Virtual DOM 与 Solid 精准节点更新路径。",
          noteEn: "Balances concise prose left with clean side-by-side node-graph diagrams contrasting Virtual DOM vs Solid direct updates.",
          bounds: {
            desktop: { topPct: 11.07, heightPct: 3.57 },
            mobile: { topPct: 8.83, heightPct: 3.46 }
          }
        },
        {
          index: "05",
          nameZh: "异步状态图谱演示区",
          nameEn: "Built-In Async Graph",
          layoutZh: "左右代码演示",
          layoutEn: "Code Split",
          noteZh: "以浅雾灰（#F5F7FA）代码框清晰展示信号、加载态与并发事务原生融合语法。",
          noteEn: "Clean #F5F7FA code cards illustrating native async signals, transitions, and pending states.",
          bounds: {
            desktop: { topPct: 14.64, heightPct: 2.98 },
            mobile: { topPct: 12.29, heightPct: 3.61 }
          }
        },
        {
          index: "06",
          nameZh: "防撕裂与乐观更新详解",
          nameEn: "Consistent & Optimistic UI",
          layoutZh: "左文右图块",
          layoutEn: "Feature Split",
          noteZh: "以轻边框卡片阐述原子化视图一致性，消除半更新状态闪烁。",
          noteEn: "Hairline-framed walkthrough covering atomic updates that eliminate torn or half-rendered UI.",
          bounds: {
            desktop: { topPct: 17.62, heightPct: 3.38 },
            mobile: { topPct: 15.9, heightPct: 3.66 }
          }
        },
        {
          index: "07",
          nameZh: "生态库、赞助与维护者墙",
          nameEn: "Ecosystem & Maintainers",
          layoutZh: "多区卡片长卷",
          layoutEn: "Ecosystem Grid",
          noteZh: "串联 SolidStart、Router 等官方工具卡、基准测试、开源赞助商与核心维护者头像墙。",
          noteEn: "Unites official libraries, benchmarks, sponsor logos, latest blog highlights, and core maintainer portraits.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 72.6 },
            mobile: { topPct: 19.56, heightPct: 73.84 }
          }
        },
        {
          index: "08",
          nameZh: "巨型蓝色水印品牌页脚",
          nameEn: "Giant Solid Wordmark Footer",
          layoutZh: "蓝底水印脚",
          layoutEn: "Blue Footer",
          noteZh: "全幅深海蓝（#0A4593）底板叠置超巨型半透明 solid 英文水印与精炼开源版权信息。",
          noteEn: "Full-bleed #0A4593 closing footer anchoring navigation columns above a monumental translucent solid wordmark.",
          bounds: {
            desktop: { topPct: 93.6, heightPct: 6.4 },
            mobile: { topPct: 93.4, heightPct: 6.6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "solidjs-sec-01",
      index: "01",
      nameZh: "纯白无框顶栏与导航",
      nameEn: "Clean Borderless Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/solidjs/sections/01-header.webp",
      noteZh: "64px 清爽白底顶栏配合品牌立方体徽标与克制外链图标。",
      noteEn: "64px airy white navigation bar anchored by the classic stacked-blue Solid emblem."
    },
    {
      id: "solidjs-sec-02",
      index: "02",
      nameZh: "皇家蓝立体响应层首屏",
      nameEn: "Royal Blue Stacked Hero",
      selector: "<section>",
      bbox: "1440 × 814px (y: 64px)",
      img: "/catalog/solidjs/sections/02-section.webp",
      noteZh: "72px Geist 粗标搭配 #0A4593 梯度蓝景与右侧三维层叠响应式模型。",
      noteEn: "High-impact #0A4593 hero uniting 72px Geist typography with isometric blue reactivity layers."
    },
    {
      id: "solidjs-sec-03",
      index: "03",
      nameZh: "Why Solid 2.0 章节标题",
      nameEn: "Why Solid 2.0 Section Intro",
      selector: "<section>",
      bbox: "1440 × 188px (y: 982px)",
      img: "/catalog/solidjs/sections/03-why.webp",
      noteZh: "纯白留白托起紧凑清晰的 60px 大标题与单句副标。",
      noteEn: "Generous white breathing room framing the 60px Why Solid 2.0? architectural title."
    },
    {
      id: "solidjs-sec-04",
      index: "04",
      nameZh: "细粒度响应式双树对比图",
      nameEn: "Reactivity Graph Comparison",
      selector: "<article>",
      bbox: "1440 × 377px (y: 1170px)",
      img: "/catalog/solidjs/sections/04-reactivity.webp",
      noteZh: "极简蓝灰节点示意图直白拆解 Virtual DOM 与精确信号更新差异。",
      noteEn: "Clean side-by-side node trees comparing Virtual DOM diffing against Solid's direct signal updates."
    },
    {
      id: "solidjs-sec-05",
      index: "05",
      nameZh: "原生异步图谱代码卡片",
      nameEn: "Native Async Graph Code",
      selector: "<article>",
      bbox: "1440 × 315px (y: 1547px)",
      img: "/catalog/solidjs/sections/05-async.webp",
      noteZh: "Geist Mono 清晰呈现内置加载态、错误与草稿状态推导。",
      noteEn: "Geist Mono snippet showcasing built-in async loading, error, and transition handling."
    },
    {
      id: "solidjs-sec-06",
      index: "06",
      nameZh: "巨型蓝色水印品牌页脚",
      nameEn: "Monumental Solid Footer",
      selector: "<footer>",
      bbox: "1440 × 670px (y: 9900px)",
      img: "/catalog/solidjs/sections/06-footer.webp",
      noteZh: "高辨识度满幅深海蓝底部水印与简洁多栏开源目录。",
      noteEn: "Full-bleed deep-blue footer uniting documentation links with an oversized solid wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "47.5%"
    },
    {
      roleZh: "冷雾灰代码与辅助面",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F5F7FA",
      share: "37.0%"
    },
    {
      roleZh: "柔灰卡片衬托底色",
      roleEn: "Soft Neutral Tint",
      cssVar: "--brand-tint",
      hex: "#F5F5F5",
      share: "15.0%"
    },
    {
      roleZh: "深海墨主标题文字色",
      roleEn: "Deep Navy Ink",
      cssVar: "--brand-ink",
      hex: "#03152C",
      share: "0.5%"
    },
    {
      roleZh: "皇家蓝核心品牌主色",
      roleEn: "Solid Royal Blue",
      cssVar: "--brand-accent",
      hex: "#0A4593",
      share: "0.5%"
    },
    {
      roleZh: "亮明黄点睛微强调色",
      roleEn: "Signal Yellow Spark",
      cssVar: "--brand-yellow",
      hex: "#FFD400",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist Variable",
      freeAlternative: "Geist",
      size: "72px",
      weight: "650",
      lineHeight: "77.76px (1.08)",
      tracking: "-2.88px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist Variable",
      freeAlternative: "Geist",
      size: "60px",
      weight: "650",
      lineHeight: "64.8px (1.08)",
      tracking: "-2.4px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.08; letter-spacing: -0.04em; color: #03152C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28.8px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.6; color: #4A5568;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono Variable",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22.4px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.6; color: #1C2735;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝圆角主行动钮",
      targetEn: "Royal Blue Primary CTA",
      radius: "16px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px · bg #0A4593",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 16px; background: #0A4593; color: #FFFFFF; transition: all 120ms;"
    },
    {
      targetZh: "冷雾灰发丝边代码与原理卡",
      targetEn: "Hairline Diagram Card",
      radius: "12px",
      border: "1px solid #DFE4EC",
      shadow: "none",
      extra: "bg #FFFFFF / #F5F7FA · clean spacing",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #DFE4EC; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "纯白无框极简顶栏",
      targetEn: "Borderless White Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg #FFFFFF",
      cssSnippet:
        "height: 64px; background: #FFFFFF; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝文档主按钮",
      targetEn: "Royal Blue Docs Button",
      restBg: "#0A4593",
      restBorder: "#0A4593",
      restColor: "#FFFFFF",
      hoverBg: "#073470",
      hoverBorder: "#073470",
      hoverColor: "#FFFFFF",
      transition: "120ms ease",
      cssSnippet:
        ".solid-cta { background: #0A4593; color: #FFFFFF; border-radius: 16px; transition: background-color 120ms ease; }\n.solid-cta:hover { background: #073470; }"
    },
    {
      targetZh: "原理对比细线卡片",
      targetEn: "Diagram Feature Tile",
      restBg: "#FFFFFF",
      restBorder: "#DFE4EC",
      restColor: "#03152C",
      hoverBg: "#F5F7FA",
      hoverBorder: "#446B9E",
      hoverColor: "#0A4593",
      transition: "150ms ease",
      cssSnippet:
        ".solid-card { background: #FFFFFF; border: 1px solid #DFE4EC; border-radius: 12px; transition: all 150ms ease; }\n.solid-card:hover { background: #F5F7FA; border-color: #446B9E; }"
    }
  ]
};
