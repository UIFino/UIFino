import type { CatalogScrapedData } from "@/core/design-md";

export const nextjsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nextjs.org/",
      desktopImg: "/catalog/nextjs/pages/home-desktop.webp",
      mobileImg: "/catalog/nextjs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅白顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，浅灰白底（#FAFAFA）承托左侧 NEXT.js 字标与 Showcase / Docs / Blog / Templates / Enterprise 五项频道，右侧排列 ⌘K 搜索框、Deploy 与 Learn 按钮。",
          noteEn: "64px #FAFAFA global header aligning the NEXT.js wordmark and 5 route links on the left with a Cmd+K search trigger, Deploy, and Learn buttons on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.01 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "镂空字标首屏与命令行入口",
          nameEn: "Outlined Wordmark Hero & CLI",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "背景印刻巨幅浅灰线框 NEXT 水印，居中叠加 64px Geist 紧密负字距主标题、黑白双态主次按钮与 npx create-next-app@latest 等宽命令条。",
          noteEn: "Oversized hairline NEXT watermark behind a centered 64px tightly tracked Geist headline, black/white button pair, and Geist Mono CLI install command.",
          bounds: {
            desktop: { topPct: 1.01, heightPct: 13.99 },
            mobile: { topPct: 0.61, heightPct: 6.89 }
          }
        },
        {
          index: "03",
          nameZh: "工程架构特性便当矩阵",
          nameEn: "Engineering Feature Bento Grid",
          layoutZh: "三列矩阵卡",
          layoutEn: "3-Col Bento",
          noteZh: "以 1px #E6E6E6 建筑细线划分纯白卡片网格展示服务端渲染、缓存、路由与 TypeScript 支持，右下角以高饱和钴蓝（#0057FF）高亮 Next.js 16 主推卡片。",
          noteEn: "1px #E6E6E6 hairline white bento grid showcasing core framework capabilities, anchored by a high-contrast #0057FF cobalt Next.js 16 highlight tile.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 22.5 },
            mobile: { topPct: 7.5, heightPct: 29.5 }
          }
        },
        {
          index: "04",
          nameZh: "底层工具链三列技术柱",
          nameEn: "Foundation Tooling 3-Col Strip",
          layoutZh: "三列工具卡",
          layoutEn: "3-Col Tooling",
          noteZh: "以极简三列白卡并排呈现 React、Turbopack 与 SWC 底层引擎图标及精炼说明，留白克制清晰。",
          noteEn: "Clean 3-column architectural grid detailing React, Turbopack, and SWC foundational tooling with crisp monochrome icons.",
          bounds: {
            desktop: { topPct: 37.5, heightPct: 12.0 },
            mobile: { topPct: 37.0, heightPct: 12.0 }
          }
        },
        {
          index: "05",
          nameZh: "标杆案例展墙与团队证言",
          nameEn: "Production Showcase & Quotes",
          layoutZh: "展墙加引言",
          layoutEn: "Showcase + Quotes",
          noteZh: "上段并排展示 The Washington Post、Sonos、Audible、Notion、Nike 等真实生产站点截屏，下段三列引用一线工程团队评价。",
          noteEn: "Real customer production screenshots (Washington Post, Sonos, Audible, Notion, Nike) paired with a 3-column engineering testimonial strip.",
          bounds: {
            desktop: { topPct: 49.5, heightPct: 22.5 },
            mobile: { topPct: 49.0, heightPct: 23.0 }
          }
        },
        {
          index: "06",
          nameZh: "启动模板卡与部署转化条",
          nameEn: "Starter Templates & Deploy CTA",
          layoutZh: "双栏加横幅",
          layoutEn: "Templates + CTA",
          noteZh: "提供开箱即用的电商、AI 与 SaaS 模板预览卡片，底部承接 Ready to deploy? 一键 Vercel 部署转化横幅。",
          noteEn: "Curated starter template preview cards flowing into the Ready to deploy? conversion band.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 19.14 },
            mobile: { topPct: 72.0, heightPct: 15.16 }
          }
        },
        {
          index: "07",
          nameZh: "五栏浅灰建筑网格页脚",
          nameEn: "5-Column Architectural Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "顶部细线分隔左侧 Vercel 标志与 Resources / More / About Vercel / Legal / Subscribe 五列紧凑链接及明暗主题切换器。",
          noteEn: "Hairline-separated 5-column sitemap with Vercel mark, newsletter subscription input, and theme toggle.",
          bounds: {
            desktop: { topPct: 91.14, heightPct: 8.86 },
            mobile: { topPct: 87.16, heightPct: 12.84 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://nextjs.org/docs",
      desktopImg: "/catalog/nextjs/pages/docs-desktop.webp",
      mobileImg: "/catalog/nextjs/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅白顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，跨营销与文档路由保持一致的顶部导航与 ⌘K 全局文档检索入口。",
          noteEn: "64px global navigation bar retaining unified Cmd+K docs search and Vercel deploy actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.98 },
            mobile: { topPct: 0, heightPct: 1.29 }
          }
        },
        {
          index: "02",
          nameZh: "三栏文档侧边目录与主正文",
          nameEn: "3-Column Docs Sidebar & Prose",
          layoutZh: "三栏文档流",
          layoutEn: "3-Col Docs",
          noteZh: "桌面端呈现左侧路由树 + 中央宽裕留白正文 + 右侧页内锚点目录，清晰解释 App Router 与 Pages Router；移动端折叠为顶栏菜单抽屉。",
          noteEn: "Desktop 3-column documentation workspace (left route tree, centered Geist prose, right On This Page TOC); collapses to a mobile menu drawer.",
          bounds: {
            desktop: { topPct: 1.98, heightPct: 53.02 },
            mobile: { topPct: 1.29, heightPct: 51.71 }
          }
        },
        {
          index: "03",
          nameZh: "先修知识与双列进阶导航卡",
          nameEn: "Prerequisites & Next Step Cards",
          layoutZh: "双列引导卡",
          layoutEn: "Guide Cards",
          noteZh: "列出前置技能、无障碍与社区入口，底部以 1px 细框双列卡片引导进入 Getting Started 与 Installation 章节。",
          noteEn: "Prerequisites, accessibility, and community links leading into hairline 2-column Next Steps navigation cards.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 27.67 },
            mobile: { topPct: 53.0, heightPct: 19.91 }
          }
        },
        {
          index: "04",
          nameZh: "五栏浅灰建筑网格页脚",
          nameEn: "5-Column Architectural Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "底部与首页一致的五列站点地图与订阅表单。",
          noteEn: "Consistent 5-column architectural sitemap and newsletter footer.",
          bounds: {
            desktop: { topPct: 82.67, heightPct: 17.33 },
            mobile: { topPct: 72.91, heightPct: 27.09 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nextjs-sec-01",
      index: "01",
      nameZh: "极简浅白顶部导航栏",
      nameEn: "Minimal Light Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/nextjs/sections/01-header.webp",
      noteZh: "实测高 64px、#FAFAFA 浅灰底，左侧 NEXT.js 品牌标与五项导航，右侧 32px 高度 ⌘K 检索框配纯黑 Learn 主按钮。",
      noteEn: "Measured 64px #FAFAFA bar pairing the NEXT.js logotype and 5 links with a 32px Cmd+K search button and black Learn CTA."
    },
    {
      id: "nextjs-sec-02",
      index: "02",
      nameZh: "镂空字标首屏与黑白双按钮",
      nameEn: "Outlined Watermark Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/nextjs/sections/02-div.webp",
      noteZh: "以巨幅浅灰描边 NEXT 字标为建筑背景，前景居中呈现 64px Geist 紧凑主标题与黑白反差操作按钮组。",
      noteEn: "Giant subtle outline NEXT graphic framing the centered 64px Geist headline, concise value copy, and high-contrast button pair."
    },
    {
      id: "nextjs-sec-03",
      index: "03",
      nameZh: "五栏浅灰建筑站点地图页脚",
      nameEn: "5-Column Architectural Footer",
      selector: "<footer>",
      bbox: "1440 × 560px (y: 5761px)",
      img: "/catalog/nextjs/sections/03-footer.webp",
      noteZh: "1px #E6E6E6 浅灰顶线收束全页，五栏链接配右侧邮件订阅输入框与左下角 Vercel 三角标。",
      noteEn: "1px #E6E6E6 top divider framing 5 muted link columns, newsletter subscription box, and the Vercel triangle mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局建筑浅灰底",
      roleEn: "Architectural Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "78%"
    },
    {
      roleZh: "纯白卡片与按钮面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "12%"
    },
    {
      roleZh: "1px 精密结构细线",
      roleEn: "Structural Hairline",
      cssVar: "--brand-border",
      hex: "#E6E6E6",
      share: "3.5%"
    },
    {
      roleZh: "主标题纯炭黑字",
      roleEn: "Primary Carbon Ink",
      cssVar: "--brand-ink",
      hex: "#171717",
      share: "3%"
    },
    {
      roleZh: "正文说明中性灰",
      roleEn: "Secondary Neutral Copy",
      cssVar: "--brand-muted",
      hex: "#4D4D4D",
      share: "1.5%"
    },
    {
      roleZh: "主推版本电钴蓝",
      roleEn: "Electric Cobalt Accent",
      cssVar: "--brand-accent",
      hex: "#0057FF",
      share: "2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "64px",
      weight: "450",
      lineHeight: "64px (1.00)",
      tracking: "-3.84px (-0.06em)",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 64px; font-weight: 450; line-height: 1; letter-spacing: -0.06em; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "56px",
      weight: "450",
      lineHeight: "56px (1.00)",
      tracking: "-3.36px (-0.06em)",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 56px; font-weight: 450; line-height: 1; letter-spacing: -0.06em; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "-0.01em",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #4D4D4D;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.05em",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: 0.05em; color: #4D4D4D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部 ⌘K 检索触发框",
      targetEn: "Navbar Search Trigger",
      radius: "6px",
      border: "1px solid #EBEBEB",
      shadow: "0 0 0 1px #EBEBEB",
      extra: "height: 32px · padding: 0 8px",
      cssSnippet:
        "height: 32px; padding: 0 8px; border-radius: 6px; background: #FFFFFF; color: #171717; box-shadow: 0 0 0 1px #EBEBEB; font-size: 13px;"
    },
    {
      targetZh: "黑白反差首屏主操作按钮",
      targetEn: "High-Contrast Primary CTA",
      radius: "8px",
      border: "1px solid #171717",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 8px; background: #171717; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "建筑细线特性卡片",
      targetEn: "Architectural Hairline Card",
      radius: "12px",
      border: "1px solid #E6E6E6",
      shadow: "none",
      extra: "background: #FFFFFF · 1px structural grid",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E6E6E6; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑实心主按钮（Get Started / Learn）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".next-btn-primary { background: #171717; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.next-btn-primary:hover { background: #333333; }"
    },
    {
      targetZh: "纯白次级描边按钮（Deploy / Search）",
      targetEn: "White Outlined Action",
      restBg: "#FFFFFF",
      restBorder: "#E6E6E6",
      restColor: "#171717",
      hoverBg: "#F2F2F2",
      hoverBorder: "#CCCCCC",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".next-btn-secondary { background: #FFFFFF; color: #171717; border: 1px solid #E6E6E6; border-radius: 6px; transition: background-color 150ms ease, border-color 150ms ease; }\n.next-btn-secondary:hover { background: #F2F2F2; border-color: #CCCCCC; }"
    }
  ]
};
