import type { CatalogScrapedData } from "@/core/design-md";

export const effectTsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1180px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://effect.website/",
      desktopImg: "/catalog/effect-ts/pages/home-desktop.jpg",
      mobileImg: "/catalog/effect-ts/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑单色极简导航栏",
          nameEn: "Minimal Dark Navbar",
          layoutZh: "单行暗顶栏",
          layoutEn: "Simple Bar",
          noteZh: "64px 纯黑（#09090B）顶栏左置 Effect 堆叠立体标志，右侧排列 Docs、Blog、搜索框（Ctrl+K）与 GitHub。",
          noteEn: "64px monochrome #09090B navbar pairing the stacked-plane Effect wordmark left with Docs, Ctrl+K search, and GitHub right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "建筑感锐角暗夜首屏",
          nameEn: "Architectural Zero-Radius Hero",
          layoutZh: "居中暗首屏",
          layoutEn: "Dark Hero",
          noteZh: "在 85.5% 极深曜石黑（#09090B）画布上以 54.4px Inter 粗标与 0px 锐利细线按钮直陈 AI 时代可靠 TypeScript 定位。",
          noteEn: "Minimal #09090B canvas centering 54.4px bold Inter display type and crisp 0px-radius actions tailored for reliable TypeScript.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 6.61 },
            mobile: { topPct: 0.52, heightPct: 5.93 }
          }
        },
        {
          index: "03",
          nameZh: "核心概念交互演示框",
          nameEn: "Interactive Concept Preview",
          layoutZh: "单栏代码框",
          layoutEn: "Code Showcase",
          noteZh: "1px #3F3F47 锌灰锐角框架呈现结构化并发与类型安全错误处理实时代码。",
          noteEn: "Sharp 1px #3F3F47 framed preview demonstrating structured concurrency and typed error channels.",
          bounds: {
            desktop: { topPct: 7.36, heightPct: 7.52 },
            mobile: { topPct: 6.45, heightPct: 6.46 }
          }
        },
        {
          index: "04",
          nameZh: "生产级团队案例见证墙",
          nameEn: "Production Systems Proof",
          layoutZh: "案例卡片阵",
          layoutEn: "Case Studies",
          noteZh: "展示 OpenCode、Vercel 等真实工程团队采用 Effect 构建高可靠系统的肖像卡片与引述。",
          noteEn: "Real engineering testimonials and logos highlighting teams running Effect in production systems.",
          bounds: {
            desktop: { topPct: 14.88, heightPct: 17.88 },
            mobile: { topPct: 12.91, heightPct: 14.77 }
          }
        },
        {
          index: "05",
          nameZh: "核心工程能力总览带",
          nameEn: "Built-In Solutions Intro",
          layoutZh: "网格导语带",
          layoutEn: "Section Intro",
          noteZh: "紧凑清晰的标题与双栏细线切换条引入五大内建原语。",
          noteEn: "Sharp typographic transition introducing Effect's core runtime primitives.",
          bounds: {
            desktop: { topPct: 32.76, heightPct: 5.45 },
            mobile: { topPct: 27.68, heightPct: 4.1 }
          }
        },
        {
          index: "06",
          nameZh: "类型化错误特性模块",
          nameEn: "Typed Errors Feature Row",
          layoutZh: "细线双栏卡",
          layoutEn: "2-Col Feature",
          noteZh: "直角黑灰双栏清晰拆解编译期错误推导收益。",
          noteEn: "Zero-radius dark panel breaking down compile-time error tracking.",
          bounds: {
            desktop: { topPct: 38.21, heightPct: 3.17 },
            mobile: { topPct: 31.78, heightPct: 2.19 }
          }
        },
        {
          index: "07",
          nameZh: "调度与依赖注入模块",
          nameEn: "Scheduling & DI Feature",
          layoutZh: "细线双栏卡",
          layoutEn: "2-Col Feature",
          noteZh: "演示优雅重试策略、资源回收与可测试依赖层。",
          noteEn: "Covers composable scheduling, resource safety, and testable dependency injection.",
          bounds: {
            desktop: { topPct: 41.38, heightPct: 4.12 },
            mobile: { topPct: 33.97, heightPct: 2.18 }
          }
        },
        {
          index: "08",
          nameZh: "三元类型与生态多栏页脚",
          nameEn: "Type Signature & Footer",
          layoutZh: "长卷加暗脚",
          layoutEn: "Code + Footer",
          noteZh: "收拢 Effect<A, E, R> 核心解析、社区好评、行动号召与极简单色多栏页脚。",
          noteEn: "Unites the Effect<A, E, R> breakdown, developer quotes, closing CTA, and stark monochrome sitemap footer.",
          bounds: {
            desktop: { topPct: 45.5, heightPct: 54.5 },
            mobile: { topPct: 36.15, heightPct: 63.85 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://effect.website/docs/",
      desktopImg: "/catalog/effect-ts/pages/docs-desktop.webp",
      mobileImg: "/catalog/effect-ts/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档页暗黑顶栏",
          nameEn: "Docs Dark Top Navbar",
          layoutZh: "单行暗顶栏",
          layoutEn: "Simple Bar",
          noteZh: "64px #09090B 固定顶栏保障文档长文随时触发全局检索。",
          noteEn: "64px fixed #09090B header supporting instant command-palette docs search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.62 },
            mobile: { topPct: 0, heightPct: 1.06 }
          }
        },
        {
          index: "02",
          nameZh: "三栏式暗夜技术文档",
          nameEn: "Three-Col Dark Docs",
          layoutZh: "左导中正文",
          layoutEn: "Docs Shell",
          noteZh: "左侧分级导航树搭配高对比 #FAFAFA 正文与 JetBrains Mono 代码块。",
          noteEn: "Structured sidebar tree flanking sharp #FAFAFA prose and JetBrains Mono syntax blocks.",
          bounds: {
            desktop: { topPct: 1.62, heightPct: 83.99 },
            mobile: { topPct: 1.06, heightPct: 83.45 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑多栏资源页脚",
          nameEn: "Dark Resources Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "规整收纳学习路径、社区与开源协议链接。",
          noteEn: "Clean closing footer organizing guides, community links, and MIT licensing.",
          bounds: {
            desktop: { topPct: 85.61, heightPct: 14.39 },
            mobile: { topPct: 84.51, heightPct: 15.49 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "effect-ts-sec-01",
      index: "01",
      nameZh: "极简曜石暗黑顶栏",
      nameEn: "Monochrome Dark Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/effect-ts/sections/01-header.webp",
      noteZh: "零多余色彩的 64px 纯黑工具栏配锐利文字链接与 Ctrl+K 搜索。",
      noteEn: "Ultra-clean 64px obsidian bar balancing the Effect mark with monochrome navigation."
    },
    {
      id: "effect-ts-sec-02",
      index: "02",
      nameZh: "零圆角建筑感大标首屏",
      nameEn: "Zero-Radius Architectural Hero",
      selector: "<div>",
      bbox: "1440 × 563px (y: 64px)",
      img: "/catalog/effect-ts/sections/02-div.webp",
      noteZh: "高反差纯白主标与锐角深灰操作框打造极客建筑秩序。",
      noteEn: "Stark #FAFAFA display typography framed inside crisp zero-radius zinc borders."
    },
    {
      id: "effect-ts-sec-03",
      index: "03",
      nameZh: "深灰细线代码示例视窗",
      nameEn: "Hairline Code Preview Panel",
      selector: "<section>",
      bbox: "1440 × 640px (y: 627px)",
      img: "/catalog/effect-ts/sections/03-section.webp",
      noteZh: "极薄 #3F3F47 描边包裹真实并发控制代码与类型提示。",
      noteEn: "Whisper-thin #3F3F47 frame spotlighting typed TypeScript execution flows."
    },
    {
      id: "effect-ts-sec-04",
      index: "04",
      nameZh: "真实生产系统案例见证墙",
      nameEn: "Production Systems Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1267px)",
      img: "/catalog/effect-ts/sections/04-section.webp",
      noteZh: "暗夜人像与工程引述建立硬核生产级信服力。",
      noteEn: "Real-world team portraits and case quotes validating reliability at scale."
    },
    {
      id: "effect-ts-sec-05",
      index: "05",
      nameZh: "内建工程原语总览带",
      nameEn: "Built-In Primitives Overview",
      selector: "<section>",
      bbox: "1440 × 464px (y: 2790px)",
      img: "/catalog/effect-ts/sections/05-section.webp",
      noteZh: "紧凑标题搭配锐角标签矩阵直击工程痛点。",
      noteEn: "Crisp monochrome header organizing core runtime capabilities without visual clutter."
    },
    {
      id: "effect-ts-sec-06",
      index: "06",
      nameZh: "类型化错误特性拆解卡",
      nameEn: "Typed Errors Detail Row",
      selector: "<article>",
      bbox: "1440 × 270px (y: 3254px)",
      img: "/catalog/effect-ts/sections/06-article.webp",
      noteZh: "270px 高密度黑底分栏清爽呈现错误通道核心概念。",
      noteEn: "Dense 270px dark grid clearly separating typed error semantics and examples."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜石纯黑全局主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#09090B",
      share: "85.5%"
    },
    {
      roleZh: "深锌灰控件与卡片底",
      roleEn: "Dark Zinc Surface",
      cssVar: "--brand-surface",
      hex: "#18181B",
      share: "7.4%"
    },
    {
      roleZh: "炭锌灰悬停elevate面",
      roleEn: "Elevated Zinc Surface",
      cssVar: "--brand-elevated",
      hex: "#27272A",
      share: "6.6%"
    },
    {
      roleZh: "锐利锌灰发丝边框线",
      roleEn: "Structural Zinc Border",
      cssVar: "--brand-border",
      hex: "#3F3F47",
      share: "0.5%"
    },
    {
      roleZh: "纯净亮白主阅读墨色",
      roleEn: "Crisp White Ink",
      cssVar: "--brand-ink",
      hex: "#FAFAFA",
      share: "0.5%"
    },
    {
      roleZh: "冷锌灰副文与代码注",
      roleEn: "Muted Zinc Gray",
      cssVar: "--brand-muted",
      hex: "#9F9FA9",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "54.4px",
      weight: "700",
      lineHeight: "62.56px (1.15)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 54.4px; font-weight: 700; line-height: 1.15; color: #FAFAFA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "39.06px",
      weight: "600",
      lineHeight: "44.91px (1.15)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 39.06px; font-weight: 600; line-height: 1.15; color: #FAFAFA;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "27.5px (1.38)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.38; color: #9F9FA9;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "12px (1.00)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; color: #9F9FA9;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角建筑感切换按钮",
      targetEn: "Zero-Radius Tab Button",
      radius: "0px",
      border: "1px solid #3F3F47",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px · bg #18181B",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 0px; background: #18181B; color: #FAFAFA; border: 1px solid #3F3F47;"
    },
    {
      targetZh: "极细线直角文档与代码卡",
      targetEn: "Sharp Hairline Code Frame",
      radius: "0px",
      border: "1px solid #3F3F47",
      shadow: "none",
      extra: "bg #09090B / #18181B · zero shadow",
      cssSnippet:
        "background: #09090B; border: 1px solid #3F3F47; border-radius: 0px; box-shadow: none;"
    },
    {
      targetZh: "极简纯黑固定顶栏",
      targetEn: "Stark Obsidian Navbar",
      radius: "0px",
      border: "1px solid #27272A",
      shadow: "none",
      extra: "height: 64px · bg #09090B",
      cssSnippet:
        "height: 64px; background: #09090B; border-bottom: 1px solid #27272A;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "锐角反白主行动按钮",
      targetEn: "Stark Monochrome CTA",
      restBg: "#FAFAFA",
      restBorder: "#FAFAFA",
      restColor: "#09090B",
      hoverBg: "#D4D4D8",
      hoverBorder: "#D4D4D8",
      hoverColor: "#09090B",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".fx-cta { background: #FAFAFA; color: #09090B; border-radius: 0px; transition: background-color 150ms ease; }\n.fx-cta:hover { background: #D4D4D8; }"
    },
    {
      targetZh: "深锌灰原语切换标签",
      targetEn: "Primitive Switch Tab",
      restBg: "#18181B",
      restBorder: "#3F3F47",
      restColor: "#9F9FA9",
      hoverBg: "#27272A",
      hoverBorder: "#FAFAFA",
      hoverColor: "#FAFAFA",
      transition: "150ms ease",
      cssSnippet:
        ".fx-tab { background: #18181B; border: 1px solid #3F3F47; color: #9F9FA9; border-radius: 0px; transition: all 150ms ease; }\n.fx-tab:hover { background: #27272A; border-color: #FAFAFA; color: #FAFAFA; }"
    }
  ]
};
