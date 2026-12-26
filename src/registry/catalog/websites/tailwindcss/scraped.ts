import type { CatalogScrapedData } from "@/core/design-md";

export const tailwindcssScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://tailwindcss.com/",
      desktopImg: "/catalog/tailwindcss/pages/home-desktop.webp",
      mobileImg: "/catalog/tailwindcss/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏细实线工程顶栏",
          nameEn: "Hairline Utility Navbar",
          layoutZh: "通栏细线顶栏",
          layoutEn: "Hairline Topbar",
          noteZh: "高度 57px，底部贯通 1px 5% 透明度结构线，左置天青双浪标与 v4.3 版本胶囊，右置 Ctrl+K 搜索与天青虚线角标 Plus 入口。",
          noteEn: "57px height with full-bleed 1px 5%-dark bottom rule, sky-400 wave logo + v4.3 pill left, Ctrl+K search and crosshair-framed Plus badge right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.55 },
            mobile: { topPct: 0, heightPct: 0.36 }
          }
        },
        {
          index: "02",
          nameZh: "标尺大字与同屏演练台",
          nameEn: "Ruler Hero & Live Stage",
          layoutZh: "左码右卡首屏",
          layoutEn: "Code + Live Card",
          noteZh: "上方标注 12px 等宽类名小字，96px 400 字重主标题下接纯黑胶囊主按钮，下方左摆 #0F172A 暗色编辑器、右放实时渲染专辑卡片。",
          noteEn: "12px monospace utility ruler above a 96px 400-weight headline, solid black pill CTA, and side-by-side #0F172A HTML editor + rendered card.",
          bounds: {
            desktop: { topPct: 0.55, heightPct: 11.25 },
            mobile: { topPct: 0.36, heightPct: 8.61 }
          }
        },
        {
          index: "03",
          nameZh: "四列单像素赞助商徽墙",
          nameEn: "4-Col Sponsor Grid",
          layoutZh: "四列细格徽墙",
          layoutEn: "4-Col Logo Grid",
          noteZh: "天青眉标配 40px 标题，下方在通栏 1px 细网格与斜纹边轨之间整齐陈列 4 列纯黑单色合作伙伴标志。",
          noteEn: "Sky-blue eyebrow + 40px heading above a 4-column monochrome partner grid divided by crisp 1px hairlines.",
          bounds: {
            desktop: { topPct: 11.8, heightPct: 18.12 },
            mobile: { topPct: 8.97, heightPct: 11.12 }
          }
        },
        {
          index: "04",
          nameZh: "现代特性与广色域便当",
          nameEn: "Modern CSS & P3 Bento",
          layoutZh: "错落双栏便当",
          layoutEn: "Mixed Bento Grid",
          noteZh: "等轴测线性小插画引导响应式断点标尺、暗黑模式对比滑块、CSS 变量代码窗、OKLCH/P3 全彩矩阵与缓动曲线卡片。",
          noteEn: "Isometric line icons introducing interactive-style responsive rulers, dark-mode split, CSS variables, P3 gamut swatches, and easing curves.",
          bounds: {
            desktop: { topPct: 29.92, heightPct: 42.22 },
            mobile: { topPct: 20.09, heightPct: 59.39 }
          }
        },
        {
          index: "05",
          nameZh: "极速编译作品墙与页脚",
          nameEn: "Compiler, Wall & Footer",
          layoutZh: "编译器配页脚",
          layoutEn: "IDE + 3-Col",
          noteZh: "双窗深色终端展示 12ms 按需编译产物，下接四列缤纷真站截图拼贴墙与三栏细线分割页脚。",
          noteEn: "Dual-pane dark IDE showcasing 12ms CSS output, followed by a 4-column real-site collage and 3-column hairline footer.",
          bounds: {
            desktop: { topPct: 72.14, heightPct: 27.86 },
            mobile: { topPct: 79.48, heightPct: 20.52 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://tailwindcss.com/docs",
      desktopImg: "/catalog/tailwindcss/pages/docs-desktop.webp",
      mobileImg: "/catalog/tailwindcss/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏细实线工程顶栏",
          nameEn: "Hairline Utility Navbar",
          layoutZh: "通栏细线顶栏",
          layoutEn: "Hairline Topbar",
          noteZh: "57px 顶栏（移动端附带二级面包屑导航条），无缝衔接左侧目录栏竖线。",
          noteEn: "57px hairline topbar (paired with breadcrumb strip on mobile) aligned directly with the sidebar border.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.24 },
            mobile: { topPct: 0, heightPct: 2.41 }
          }
        },
        {
          index: "02",
          nameZh: "斜纹隔带与五构建页签",
          nameEn: "Sidebar & Build Tabs",
          layoutZh: "左栏配五页签",
          layoutEn: "Sidebar + 5-Tab",
          noteZh: "左侧目录树与正文之间隔一条窄幅 45° 斜线工程装饰带，主区展示安装导语及 Using Vite / PostCSS / CLI 五页签。",
          noteEn: "Narrow 45-degree hatched divider rail between left nav tree and main prose, introducing 5 build-tool tabs.",
          bounds: {
            desktop: { topPct: 2.24, heightPct: 16.26 },
            mobile: { topPct: 2.41, heightPct: 13.39 }
          }
        },
        {
          index: "03",
          nameZh: "方括号编号步骤与页脚",
          nameEn: "Bracketed Steps & Footer",
          layoutZh: "编号步骤双栏",
          layoutEn: "Step Rail + Code",
          noteZh: "01～06 步采用四角微准星方框编号，左栏写精炼操作说明、右栏对位深色圆角终端代码块，底部接三列网格页脚。",
          noteEn: "Steps 01–06 marked with corner-bracketed monospace badges, pairing left instructions with right dark terminal blocks above a 3-col footer.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 81.5 },
            mobile: { topPct: 15.8, heightPct: 84.2 }
          }
        }
      ]
    },
    {
      id: "showcase",
      titleZh: "案例展厅",
      titleEn: "Showcase",
      path: "/showcase",
      url: "https://tailwindcss.com/showcase",
      desktopImg: "/catalog/tailwindcss/pages/showcase-desktop.webp",
      mobileImg: "/catalog/tailwindcss/pages/showcase-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏细实线工程顶栏",
          nameEn: "Hairline Utility Navbar",
          layoutZh: "通栏细线顶栏",
          layoutEn: "Hairline Topbar",
          noteZh: "57px 标准细线工程顶栏。",
          noteEn: "57px full-bleed hairline utility header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.91 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "展厅左对齐大字导言",
          nameEn: "Showcase Display Intro",
          layoutZh: "左对齐大标题",
          layoutEn: "Left Display Hero",
          noteZh: "粉色眉标配大号紧字距标题与幽默的 NASA 案例注脚。",
          noteEn: "Pink uppercase eyebrow above a tight-tracked display headline and concise lead paragraph.",
          bounds: {
            desktop: { topPct: 0.91, heightPct: 5.29 },
            mobile: { topPct: 0.43, heightPct: 2.47 }
          }
        },
        {
          index: "03",
          nameZh: "四列真站画廊与页脚",
          nameEn: "4-Col Showcase & Footer",
          layoutZh: "四列缩略画廊",
          layoutEn: "4-Col Gallery",
          noteZh: "1px 细网格包裹四列 16:10 标杆官网实景缩略图（Vercel、Supabase、Clerk、Zed 等），下方接三列页脚。",
          noteEn: "Hairline-framed 4-column gallery of 16:10 production site screenshots followed by the 3-column footer.",
          bounds: {
            desktop: { topPct: 6.2, heightPct: 93.8 },
            mobile: { topPct: 2.9, heightPct: 97.1 }
          }
        }
      ]
    },
    {
      id: "blog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://tailwindcss.com/blog",
      desktopImg: "/catalog/tailwindcss/pages/blog-desktop.webp",
      mobileImg: "/catalog/tailwindcss/pages/blog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏细实线工程顶栏",
          nameEn: "Hairline Utility Navbar",
          layoutZh: "通栏细线顶栏",
          layoutEn: "Hairline Topbar",
          noteZh: "57px 标准细线顶栏。",
          noteEn: "57px standard hairline navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.4 },
            mobile: { topPct: 0, heightPct: 0.44 }
          }
        },
        {
          index: "02",
          nameZh: "订阅胶囊与线框键盘图",
          nameEn: "Subscribe & Wireframe",
          layoutZh: "左订阅右线框",
          layoutEn: "Form + Wireframe",
          noteZh: "左侧 Latest Updates 大标题与胶囊邮箱订阅框，右侧斜置精致单像素等轴测机械键盘线框画。",
          noteEn: "Left Latest Updates title + pill subscribe input paired with an isometric 1px wireframe keyboard illustration right.",
          bounds: {
            desktop: { topPct: 0.4, heightPct: 3 },
            mobile: { topPct: 0.44, heightPct: 2.76 }
          }
        },
        {
          index: "03",
          nameZh: "左日期轨与版本时间流",
          nameEn: "Date Rail & Post Stream",
          layoutZh: "左窄日期双栏",
          layoutEn: "Date Rail + Feed",
          noteZh: "左侧等宽大写日期列与右侧文章摘要列之间由纵向 1px 细线分割，每篇通过通栏横线清晰切块。",
          noteEn: "Vertical 1px rule separating left uppercase monospace dates from right release summaries and sky-blue Read more links.",
          bounds: {
            desktop: { topPct: 3.4, heightPct: 96.6 },
            mobile: { topPct: 3.2, heightPct: 96.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tailwind-sec-01",
      index: "01",
      nameZh: "准星角标与细线工程顶栏",
      nameEn: "Crosshair & Hairline Header",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/tailwindcss/sections/01-header.webp",
      noteZh: "天青双浪标配 v4.3 胶囊，右侧 Plus 标签四角精雕天青色十字虚线准星。",
      noteEn: "57px hairline header featuring sky-400 mark, v4.3 badge, Ctrl+K pill, and crosshair-cornered Plus link."
    },
    {
      id: "tailwind-sec-02",
      index: "02",
      nameZh: "类名标尺大字与同屏对照",
      nameEn: "Utility Ruler & Live Editor",
      selector: "<section>",
      bbox: "1440 × 840px (y: 57px)",
      img: "/catalog/tailwindcss/sections/02-hero.webp",
      noteZh: "96px 400 字重主标题上方直接标出 `text-8xl tracking-tighter` 等宽类名，下方同屏并置暗色 HTML 与成品卡片。",
      noteEn: "96px 400-weight headline annotated with live Tailwind class names above a dark HTML pane and rendered card."
    },
    {
      id: "tailwind-sec-03",
      index: "03",
      nameZh: "斜纹边槽与四列赞助矩阵",
      nameEn: "Hatched Gutter & 4-Col Logos",
      selector: "<section>",
      bbox: "1440 × 800px (y: 1161px)",
      img: "/catalog/tailwindcss/sections/03-sponsors.webp",
      noteZh: "左右 45° 斜线阴影工程边槽内嵌通栏 1px 细网格，整齐排布四列高反差纯黑品牌标志。",
      noteEn: "45-degree diagonal hatched margin rails flanking a crisp 1px-divided 4-column monochrome logo matrix."
    },
    {
      id: "tailwind-sec-04",
      index: "04",
      nameZh: "等轴测图标与响应式标尺",
      nameEn: "Isometric Icon & Breakpoints",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3035px)",
      img: "/catalog/tailwindcss/sections/04-bento.webp",
      noteZh: "粉色眉标下嵌带点阵底纹的 Mobile / sm / md / lg 断点刻度尺与实时房源卡片。",
      noteEn: "Dot-grid responsive breakpoint ruler (`Mobile / sm / md / lg`) framing a rich Beach House listing card."
    },
    {
      id: "tailwind-sec-05",
      index: "05",
      nameZh: "双栏暗色极速编译器面板",
      nameEn: "Dual-Pane Dark Compiler IDE",
      selector: "<section>",
      bbox: "1440 × 820px (y: 7403px)",
      img: "/catalog/tailwindcss/sections/05-compiler.webp",
      noteZh: "深石板黑（#0F172A）三窗格工作台同时呈现 HTML 源码、`Done in 12ms` 终端耗时与精简 CSS 产物。",
      noteEn: "3-pane #0F172A dark workbench displaying source HTML, `Done in 12ms` CLI output, and compiled `@layer utilities` CSS."
    },
    {
      id: "tailwind-sec-06",
      index: "06",
      nameZh: "斜纹夹持三栏极简页脚",
      nameEn: "Hatched-Rail 3-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 284px (y: 9890px)",
      img: "/catalog/tailwindcss/sections/06-footer.webp",
      noteZh: "三列等宽纵向 1px 细线分割目录，两侧延续标志性的 45° 斜线工程边轨。",
      noteEn: "3 equal sitemap columns separated by vertical 1px hairlines and framed by 45-degree hatched gutters."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净主画布白",
      roleEn: "Primary White Canvas",
      cssVar: "--tw-canvas",
      hex: "#FFFFFF",
      share: "82%"
    },
    {
      roleZh: "便当内衬浅冷灰",
      roleEn: "Subtle Slate Surface",
      cssVar: "--tw-surface",
      hex: "#F8FAFC",
      share: "8%"
    },
    {
      roleZh: "代码演示深石板",
      roleEn: "Dark Code Workbench",
      cssVar: "--tw-code-bg",
      hex: "#0F172A",
      share: "6%"
    },
    {
      roleZh: "1px 网格与斜纹线",
      roleEn: "1px Grid & Hatch Rule",
      cssVar: "--tw-grid-line",
      hex: "#E2E8F0",
      share: "2%"
    },
    {
      roleZh: "主标题与主按钮黑",
      roleEn: "Gray-950 Ink & Pill",
      cssVar: "--tw-ink",
      hex: "#030712",
      share: "1%"
    },
    {
      roleZh: "正文说明冷岩灰",
      roleEn: "Gray-600 Body Copy",
      cssVar: "--tw-muted",
      hex: "#4B5563",
      share: "0.5%"
    },
    {
      roleZh: "品牌天青高亮色",
      roleEn: "Sky-500 Token Accent",
      cssVar: "--tw-accent",
      hex: "#0EA5E9",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "96px",
      weight: "400",
      lineHeight: "96px (1.00)",
      tracking: "-4.8px (-0.05em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 96px; font-weight: 400; line-height: 1; letter-spacing: -0.05em; color: #030712;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "40px (1.00)",
      tracking: "-2px (-0.05em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1; letter-spacing: -0.05em; color: #030712;'
    },
    {
      level: "Body Lead",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.56; color: #4B5563;'
    },
    {
      level: "Code & Utility Spec",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "24px (1.85)",
      tracking: "0em",
      cssSnippet:
        'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; line-height: 24px; font-variant-numeric: tabular-nums;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑主胶囊按钮（Get started）",
      targetEn: "Solid Gray-950 Pill CTA",
      radius: "9999px",
      border: "1px solid #030712",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 9999px; background: #030712; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "通栏 1px 工程网格与斜纹边轨",
      targetEn: "1px Blueprint Grid & Hatched Gutter",
      radius: "0px",
      border: "1px solid rgba(3, 7, 18, 0.06)",
      shadow: "none",
      extra: "repeating-linear-gradient(-45deg)",
      cssSnippet:
        "border-inline: 1px solid rgba(3, 7, 18, 0.06); background-image: repeating-linear-gradient(315deg, rgba(3,7,18,0.05) 0, rgba(3,7,18,0.05) 1px, transparent 0, transparent 50%); background-size: 10px 10px;"
    },
    {
      targetZh: "深石板代码演示窗（#0F172A）",
      targetEn: "Dark Slate Code Editor Frame",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "0 20px 40px -15px rgba(3, 7, 18, 0.25)",
      extra: "background: #0F172A",
      cssSnippet:
        "background: #0F172A; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 12px; color: #E2E8F0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑实心胶囊按钮（Get started）",
      targetEn: "Solid Gray-950 Pill CTA",
      restBg: "#030712",
      restBorder: "#030712",
      restColor: "#FFFFFF",
      hoverBg: "#1F2937",
      hoverBorder: "#1F2937",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".tw-pill-cta { background: #030712; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.tw-pill-cta:hover { background: #1F2937; }"
    },
    {
      targetZh: "快捷键快速搜索胶囊（Quick search Ctrl K）",
      targetEn: "Quick Search Input Pill",
      restBg: "#FFFFFF",
      restBorder: "#E2E8F0",
      restColor: "#6B7280",
      hoverBg: "#F8FAFC",
      hoverBorder: "#CBD5E1",
      hoverColor: "#030712",
      transition: "border-color 150ms ease, color 150ms ease",
      cssSnippet:
        ".tw-search-pill { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 9999px; color: #6B7280; transition: all 150ms ease; }\n.tw-search-pill:hover { border-color: #CBD5E1; color: #030712; }"
    },
    {
      targetZh: "天青准星角标按钮（Plus）",
      targetEn: "Crosshair Plus Badge",
      restBg: "#F0F9FF",
      restBorder: "#7DD3FC",
      restColor: "#0369A1",
      hoverBg: "#E0F2FE",
      hoverBorder: "#38BDF8",
      hoverColor: "#0284C7",
      transition: "background-color 150ms ease, border-color 150ms ease",
      cssSnippet:
        ".tw-plus-badge { background: #F0F9FF; border: 1px dashed #7DD3FC; color: #0369A1; transition: all 150ms ease; }\n.tw-plus-badge:hover { background: #E0F2FE; border-color: #38BDF8; }"
    }
  ]
};
