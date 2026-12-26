import type { CatalogScrapedData } from "@/core/design-md";

export const bunScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1216px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bun.sh/",
      desktopImg: "/catalog/bun/pages/home-desktop.jpg",
      mobileImg: "/catalog/bun/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与顶栏导航",
          nameEn: "Announcement & Topbar",
          layoutZh: "双层直角栏",
          layoutEn: "Banner + Bar",
          noteZh: "上方黑色公告带搭配下方 65px 纯白直角导航栏，含粗黑 Bun 标志、文档入口、斜杠搜索框与直角 Install 按钮。",
          noteEn: "Slim dark announcement bar above a 65px sharp-cornered white header with bold Bun wordmark, slash search, and square Install CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.94 },
            mobile: { topPct: 0, heightPct: 0.96 }
          }
        },
        {
          index: "02",
          nameZh: "撞色同心环首屏",
          nameEn: "Hero & Pink Rings",
          layoutZh: "左文右图区",
          layoutEn: "Hero + Rings",
          noteZh: "76px Archivo 超粗标题与终端安装命令条，右侧搭配高饱和洋红同心圆环波纹视觉。",
          noteEn: "Heavy 76px Archivo display headline and copyable CLI bar set against bold magenta concentric ring artwork.",
          bounds: {
            desktop: { topPct: 0.94, heightPct: 7.49 },
            mobile: { topPct: 0.96, heightPct: 10.38 }
          }
        },
        {
          index: "03",
          nameZh: "八合一工具彩虹块矩阵",
          nameEn: "Eight Tools Color Blocks",
          layoutZh: "叠层撞色带",
          layoutEn: "Stacked Blocks",
          noteZh: "以粉、青、黄、蓝、紫、绿、橙等高饱和直角色块依次拆解 bun run、bun compile、bun install、bun test 等内置工具。",
          noteEn: "High-saturation flat color blocks (pink, cyan, yellow, blue, violet, green, orange) detailing every tool inside the single binary.",
          bounds: {
            desktop: { topPct: 8.43, heightPct: 37.57 },
            mobile: { topPct: 11.34, heightPct: 34.66 }
          }
        },
        {
          index: "04",
          nameZh: "内置 API 暗色代码区",
          nameEn: "Built-in APIs Dark Band",
          layoutZh: "暗底展示区",
          layoutEn: "Dark Code Band",
          noteZh: "突然切换至 #0D0A0C 深炭黑画布，呈现零依赖 HTTP、SQLite、S3 与 WebSocket 实战代码。",
          noteEn: "Shifts sharply to a #0D0A0C obsidian band showcasing zero-dependency HTTP, SQLite, S3, and WebSocket code tabs.",
          bounds: {
            desktop: { topPct: 46, heightPct: 14 },
            mobile: { topPct: 46, heightPct: 14 }
          }
        },
        {
          index: "05",
          nameZh: "兼容性与生态证言",
          nameEn: "Compat & Ecosystem Quotes",
          layoutZh: "图文网格带",
          layoutEn: "Quotes + Bento",
          noteZh: "回到纯白纸面展示 Express/Next.js 兼容卡片、基准测试与社区开发者视频/引言。",
          noteEn: "Returns to stark white for Node.js/Express compatibility cards, benchmark highlights, and developer quotes.",
          bounds: {
            desktop: { topPct: 60, heightPct: 21 },
            mobile: { topPct: 60, heightPct: 22 }
          }
        },
        {
          index: "06",
          nameZh: "安装终端与粉底页脚",
          nameEn: "CLI Banner & Pink Footer",
          layoutZh: "撞色收束尾",
          layoutEn: "CTA + Footer",
          noteZh: "暗底 TypeScript 演示条衔接巨幅洋红包子吉祥物行动横幅与规整直角页脚。",
          noteEn: "Dark TypeScript callout preceding a bold magenta mascot CTA strip and crisp square-edged footer.",
          bounds: {
            desktop: { topPct: 81, heightPct: 19 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://bun.sh/docs",
      desktopImg: "/catalog/bun/pages/docs-desktop.webp",
      mobileImg: "/catalog/bun/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "65px 纯白顶栏配 1px #E2E2E2 底线，左侧粗体 Bun 标志、右侧斜杠检索。",
          noteEn: "65px crisp white header edged with 1px #E2E2E2 framing the Bun logo and slash search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.56 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "三栏技术文档主体",
          nameEn: "Three-Column Docs",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "左树目录、中白底高对比指南正文与右页内目录构成高效阅读骨架。",
          noteEn: "Balanced sidebar tree, crisp white prose and code blocks, and right on-page outline.",
          bounds: {
            desktop: { topPct: 1.56, heightPct: 93.77 },
            mobile: { topPct: 1.0, heightPct: 95.23 }
          }
        },
        {
          index: "03",
          nameZh: "简洁文档页脚",
          nameEn: "Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "收束社区链接、GitHub 反馈与许可协议。",
          noteEn: "Compact footer grouping community links, repository actions, and license notes.",
          bounds: {
            desktop: { topPct: 95.33, heightPct: 4.67 },
            mobile: { topPct: 96.23, heightPct: 3.77 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bun-sec-01",
      index: "01",
      nameZh: "公告条与直角白底顶栏",
      nameEn: "Announcement & Sharp Header",
      selector: "<header>",
      bbox: "1440 × 103px (y: 0px)",
      img: "/catalog/bun/sections/01-header.webp",
      noteZh: "黑底公告条搭配纯白 0px 圆角顶栏与黑色 Install 块状按钮。",
      noteEn: "Dark announcement ribbon paired with a razor-sharp 0px white navbar and solid black Install button."
    },
    {
      id: "bun-sec-02",
      index: "02",
      nameZh: "洋红波纹首屏主视觉",
      nameEn: "Hero & Magenta Rings",
      selector: "<section>",
      bbox: "1440 × 733px (y: 103px)",
      img: "/catalog/bun/sections/02-section.webp",
      noteZh: "76px Archivo 900 极粗无衬线主标配洋红同心圆几何波纹，极具识别度。",
      noteEn: "Ultra-bold 76px Archivo 900 headline anchored by high-voltage magenta concentric ring art."
    },
    {
      id: "bun-sec-03",
      index: "03",
      nameZh: "生态工具兼容性横条",
      nameEn: "Ecosystem Logos Strip",
      selector: "<div>",
      bbox: "1440 × 86px (y: 836px)",
      img: "/catalog/bun/sections/03-div.webp",
      noteZh: "低饱和单色等高排布兼容生态与企业标识。",
      noteEn: "Monochrome horizontal strip showcasing compatible frameworks and runtime adopters."
    },
    {
      id: "bun-sec-04",
      index: "04",
      nameZh: "八合一工具总览标题带",
      nameEn: "Eight Tools Intro Band",
      selector: "<section>",
      bbox: "1440 × 283px (y: 922px)",
      img: "/catalog/bun/sections/04-section.webp",
      noteZh: "极简黑白双行标题引出“Eight tools, one binary”模块化彩虹工具矩阵。",
      noteEn: "Stark monochrome transition introducing the 'Eight tools, one binary' color-blocked matrix."
    },
    {
      id: "bun-sec-05",
      index: "05",
      nameZh: "bun run 亮粉功能模块",
      nameEn: "bun run Pink Block",
      selector: "<article>",
      bbox: "1440 × 479px (y: 1205px)",
      img: "/catalog/bun/sections/05-article.webp",
      noteZh: "直角撞色块配右侧简洁对比数据与基准耗时指标。",
      noteEn: "Sharp-edged magenta card paired with clean benchmark bars and command examples."
    },
    {
      id: "bun-sec-06",
      index: "06",
      nameZh: "bun compile 青蓝功能模块",
      nameEn: "bun compile Cyan Block",
      selector: "<article>",
      bbox: "1440 × 440px (y: 1684px)",
      img: "/catalog/bun/sections/06-article.webp",
      noteZh: "青蓝撞色面直观区分独立可执行文件编译能力与跑分数据。",
      noteEn: "Vibrant cyan block highlighting single-binary compilation alongside runtime specs."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白高对比主画布",
      roleEn: "Crisp White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "31%"
    },
    {
      roleZh: "深炭黑代码展示段",
      roleEn: "Obsidian Code Band",
      cssVar: "--bg-dark",
      hex: "#0D0A0C",
      share: "21.6%"
    },
    {
      roleZh: "纯黑重型块面背景",
      roleEn: "Matte Black Surface",
      cssVar: "--bg-surface-dark",
      hex: "#0E0E0E",
      share: "19.4%"
    },
    {
      roleZh: "浅灰卡片与分割带",
      roleEn: "Light Gray Surface",
      cssVar: "--bg-surface",
      hex: "#F6F6F6",
      share: "18.2%"
    },
    {
      roleZh: "亮青工具模块色块",
      roleEn: "Cyan Feature Block",
      cssVar: "--accent-cyan",
      hex: "#6FC3FF",
      share: "1.1%"
    },
    {
      roleZh: "紫藤工具模块色块",
      roleEn: "Lavender Feature Block",
      cssVar: "--accent-violet",
      hex: "#B79CFF",
      share: "1.1%"
    },
    {
      roleZh: "暖橙工具模块色块",
      roleEn: "Amber Feature Block",
      cssVar: "--accent-orange",
      hex: "#FF9F5A",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "76.3px",
      weight: "900",
      lineHeight: "71.7px",
      tracking: "-1.14px",
      cssSnippet: "font-family: \"Archivo\", sans-serif; font-size: 76px; font-weight: 900; line-height: 0.94; letter-spacing: -1.14px;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "57.6px",
      weight: "900",
      lineHeight: "49.5px",
      tracking: "-0.58px",
      cssSnippet: "font-family: \"Archivo\", sans-serif; font-size: 57.6px; font-weight: 900; line-height: 0.86; letter-spacing: -0.58px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "17.9px",
      weight: "500",
      lineHeight: "26.9px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 500; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Martian Mono",
      freeAlternative: "JetBrains Mono",
      size: "10.5px",
      weight: "400",
      lineHeight: "10.5px",
      tracking: "-0.1px",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 10.5px; font-weight: 400; line-height: 1;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白直角顶部导航栏",
      targetEn: "Sharp White Header",
      radius: "0px",
      border: "1px solid #E2E2E2",
      shadow: "none",
      cssSnippet: "height: 65px; background: #FFFFFF; border-bottom: 1px solid #E2E2E2; border-radius: 0px;"
    },
    {
      targetZh: "纯黑直角安装主按钮",
      targetEn: "Square Black Install CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 0px; background: #0A0A0A; color: #FFFFFF;"
    },
    {
      targetZh: "撞色模块直角容器",
      targetEn: "Color-Blocked Module Card",
      radius: "0px",
      border: "1px solid #E2E2E2",
      shadow: "none",
      cssSnippet: "border-radius: 0px; border: 1px solid #E2E2E2; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "直角黑底安装按钮",
      targetEn: "Primary Install Button",
      restBg: "#0A0A0A",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "background-color 120ms ease",
      cssSnippet: ".install-btn { background: #0A0A0A; color: #FFFFFF; } .install-btn:hover { background: #262626; }"
    },
    {
      targetZh: "顶栏文字导航链接",
      targetEn: "Navbar Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#525252",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#0A0A0A",
      transition: "color 120ms ease",
      cssSnippet: "header a { color: #525252; } header a:hover { color: #0A0A0A; }"
    }
  ]
};
