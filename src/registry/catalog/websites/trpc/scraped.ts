import type { CatalogScrapedData } from "@/core/design-md";

export const trpcScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://trpc.io/",
      desktopImg: "/catalog/trpc/pages/home-desktop.webp",
      mobileImg: "/catalog/trpc/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃轻量开发导航",
          nameEn: "Frosted Dev Navbar",
          layoutZh: "单行玻璃栏",
          layoutEn: "Glass Header",
          noteZh: "57px 高半透明白底（blur 8px）加 1px #E4E4E7 下边框，左置等轴立方体蓝标与 v11 角标，右侧排列 Docs、搜索与 GitHub。",
          noteEn: "57px translucent white header (blur 8px) with 1px #E4E4E7 bottom rule anchoring the isometric blue cube mark, v11 badge, docs links, and search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "端到端类型安全双栏首屏",
          nameEn: "Typesafe API Split Hero",
          layoutZh: "左文右代码",
          layoutEn: "Copy + Code",
          noteZh: "纯白底左侧呈粗体 Move Fast and Break Nothing 主标与钢蓝（#398CCB）Quickstart 按钮，右侧展示实时 TypeScript 服务端/客户端类型推导示例。",
          noteEn: "Pure-white split hero pairing bold headline and steel-blue (#398CCB) Quickstart button left with live server/client TypeScript inference code right.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 16.03 },
            mobile: { topPct: 0.9, heightPct: 16.79 }
          }
        },
        {
          index: "03",
          nameZh: "采用团队单色徽标横条",
          nameEn: "Used By Logos Strip",
          layoutZh: "单行徽标条",
          layoutEn: "Logo Strip",
          noteZh: "175px 紧凑灰字标题与一排低调单色开源及商业团队标识建立信任。",
          noteEn: "175px restrained horizontal logo row confirming broad TypeScript ecosystem adoption.",
          bounds: {
            desktop: { topPct: 17.38, heightPct: 4.16 },
            mobile: { topPct: 17.69, heightPct: 2.75 }
          }
        },
        {
          index: "04",
          nameZh: "三步工作流与代码演练",
          nameEn: "How It Works Code Steps",
          layoutZh: "步骤代码流",
          layoutEn: "3-Step Code",
          noteZh: "按 Define procedures、Create server、Consume client 三步编号竖向展开细线代码框。",
          noteEn: "Numbered vertical walkthrough detailing procedure definitions, router mounting, and autocompleted client calls.",
          bounds: {
            desktop: { topPct: 21.54, heightPct: 32.53 },
            mobile: { topPct: 20.44, heightPct: 37.76 }
          }
        },
        {
          index: "05",
          nameZh: "核心特性简洁双栏网格",
          nameEn: "Features Grid Showcase",
          layoutZh: "三列特性格",
          layoutEn: "3-Col Features",
          noteZh: "无多余卡片重影的清爽栅格陈列零代码生成、框架无关、轻量体积与端到端类型保障。",
          noteEn: "Clean hairline feature grid summarizing zero codegen, runtime flexibility, minimal bundle size, and full type inference.",
          bounds: {
            desktop: { topPct: 54.07, heightPct: 11.78 },
            mobile: { topPct: 58.2, heightPct: 18.28 }
          }
        },
        {
          index: "06",
          nameZh: "开源赞助商徽标簇阵",
          nameEn: "Sponsors Avatar Cluster",
          layoutZh: "矩阵赞助墙",
          layoutEn: "Sponsor Cluster",
          noteZh: "呈现合作伙伴横卡与圆形彩色社区赞助商气泡矩阵，增添工程站温度。",
          noteEn: "Pairs institutional partner cards with a playful circular cluster of community sponsor avatars.",
          bounds: {
            desktop: { topPct: 65.85, heightPct: 31.89 },
            mobile: { topPct: 76.48, heightPct: 21.02 }
          }
        },
        {
          index: "07",
          nameZh: "极简单行版权页脚",
          nameEn: "Minimal Line Footer",
          layoutZh: "极简白底脚",
          layoutEn: "Slim Footer",
          noteZh: "95px（移动 159px）清爽收尾保留开源协议与社区外链。",
          noteEn: "95px desktop (159px mobile) understated footer unifying license and community links.",
          bounds: {
            desktop: { topPct: 97.74, heightPct: 2.26 },
            mobile: { topPct: 97.5, heightPct: 2.5 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://trpc.io/docs",
      desktopImg: "/catalog/trpc/pages/docs-desktop.webp",
      mobileImg: "/catalog/trpc/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档页毛玻璃顶栏",
          nameEn: "Docs Frosted Navbar",
          layoutZh: "单行玻璃栏",
          layoutEn: "Glass Header",
          noteZh: "桌面 57px（移动含面包屑 93px）固定导航保障长文档随时检索。",
          noteEn: "57px desktop (93px mobile with breadcrumb row) translucent navigation enabling instant docs search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.93 },
            mobile: { topPct: 0, heightPct: 2.2 }
          }
        },
        {
          index: "02",
          nameZh: "三栏式开发文档正文",
          nameEn: "Three-Col Docs Reader",
          layoutZh: "左导中正文",
          layoutEn: "Docs Shell",
          noteZh: "经典侧边目录、居中 Markdown 正文代码块与右侧锚点大纲构成高密度阅读体验。",
          noteEn: "Classic developer documentation shell balancing left sidebar tree, central prose/code, and right on-page TOC.",
          bounds: {
            desktop: { topPct: 1.93, heightPct: 88.81 },
            mobile: { topPct: 2.2, heightPct: 87.59 }
          }
        },
        {
          index: "03",
          nameZh: "上下篇翻页导航条",
          nameEn: "Prev/Next Page Pager",
          layoutZh: "双卡翻页条",
          layoutEn: "Page Pager",
          noteZh: "细灰框翻页卡平滑引导阅读下一章快速入门指南。",
          noteEn: "Hairline previous/next navigation cards moving readers smoothly through quickstart guides.",
          bounds: {
            desktop: { topPct: 90.74, heightPct: 6.05 },
            mobile: { topPct: 89.79, heightPct: 6.45 }
          }
        },
        {
          index: "04",
          nameZh: "轻量版权底部行",
          nameEn: "Compact Docs Footer",
          layoutZh: "单行白底脚",
          layoutEn: "Slim Footer",
          noteZh: "干净收束文档路由版权与编辑外链。",
          noteEn: "Minimal closing bar anchoring copyright and repository links.",
          bounds: {
            desktop: { topPct: 96.79, heightPct: 3.21 },
            mobile: { topPct: 96.24, heightPct: 3.76 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "trpc-sec-01",
      index: "01",
      nameZh: "毛玻璃轻量顶栏与版本标",
      nameEn: "Frosted Header & v11 Badge",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/trpc/sections/01-header.webp",
      noteZh: "57px 超克制工具顶栏整合品牌立方体徽标、v11 标识与快捷键搜索框。",
      noteEn: "Compact 57px frosted header uniting the isometric cube mark, v11 badge, and search trigger."
    },
    {
      id: "trpc-sec-02",
      index: "02",
      nameZh: "双栏类型安全代码首屏",
      nameEn: "Typesafe API Code Split Hero",
      selector: "<section>",
      bbox: "1440 × 675px (y: 57px)",
      img: "/catalog/trpc/sections/02-section.webp",
      noteZh: "主标紧凑锐利搭配钢蓝按钮与可直接理解的 TypeScript 实时推导代码。",
      noteEn: "Tight bold copy and #398CCB Quickstart CTA paired directly with a live TypeScript example."
    },
    {
      id: "trpc-sec-03",
      index: "03",
      nameZh: "生态采用团队徽标横条",
      nameEn: "Ecosystem Trust Logo Strip",
      selector: "<section>",
      bbox: "1440 × 175px (y: 732px)",
      img: "/catalog/trpc/sections/03-section.webp",
      noteZh: "清爽单色徽标阵列以极低视觉噪声背书生产可靠性。",
      noteEn: "Low-noise monochrome logo strip confirming production TypeScript adoption."
    },
    {
      id: "trpc-sec-04",
      index: "04",
      nameZh: "三步接入代码演练模块",
      nameEn: "Three-Step Code Walkthrough",
      selector: "<section>",
      bbox: "1440 × 840px (y: 907px)",
      img: "/catalog/trpc/sections/04-section.webp",
      noteZh: "编号步骤与 1px #E4E4E7 代码容器整齐对齐，零冗余装饰。",
      noteEn: "Numbered integration steps framed by crisp 1px #E4E4E7 code cards."
    },
    {
      id: "trpc-sec-05",
      index: "05",
      nameZh: "开源核心特性三列栅格",
      nameEn: "Core Features Three-Col Grid",
      selector: "<section>",
      bbox: "1440 × 496px (y: 2277px)",
      img: "/catalog/trpc/sections/05-section.webp",
      noteZh: "高信息密度但留白有序的特性网格快速扫读无负担。",
      noteEn: "Scannable grid detailing developer experience benefits without heavy boxes."
    },
    {
      id: "trpc-sec-06",
      index: "06",
      nameZh: "开源赞助商气泡矩阵",
      nameEn: "Sponsors Circular Cluster",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2773px)",
      img: "/catalog/trpc/sections/06-section.webp",
      noteZh: "大比例留白之上以彩色圆形头像集群为纯白工程站注入社区活力。",
      noteEn: "Colorful community sponsor bubbles injecting warmth into an otherwise monochrome technical canvas."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "99.0%"
    },
    {
      roleZh: "柔和浅灰代码背景",
      roleEn: "Soft Zinc Surface",
      cssVar: "--brand-surface",
      hex: "#F4F4F5",
      share: "0.5%"
    },
    {
      roleZh: "钢蓝核心行动主色",
      roleEn: "tRPC Steel Blue",
      cssVar: "--brand-accent",
      hex: "#398CCB",
      share: "0.5%"
    },
    {
      roleZh: "深锌黑主标题文字",
      roleEn: "Zinc Primary Ink",
      cssVar: "--brand-ink",
      hex: "#18181B",
      share: "0.5%"
    },
    {
      roleZh: "中性锌灰说明文字",
      roleEn: "Zinc Muted Text",
      cssVar: "--brand-muted",
      hex: "#52525B",
      share: "0.5%"
    },
    {
      roleZh: "发丝级细边框灰线",
      roleEn: "Hairline Zinc Border",
      cssVar: "--brand-border",
      hex: "#E4E4E7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "48px",
      weight: "800",
      lineHeight: "52px (1.08)",
      tracking: "-0.4px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 800; line-height: 1.08; letter-spacing: -0.025em; color: #18181B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "20px",
      weight: "700",
      lineHeight: "28px (1.40)",
      tracking: "-0.5px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 700; line-height: 1.4; letter-spacing: -0.025em; color: #18181B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "11px",
      weight: "500",
      lineHeight: "16.5px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 11px; font-weight: 500; line-height: 1.5; color: #52525B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钢蓝快速入门主按钮",
      targetEn: "Steel Blue Quickstart CTA",
      radius: "10px",
      border: "1px solid transparent",
      shadow: "0 10px 15px -3px rgba(57, 140, 203, 0.25)",
      extra: "height: 36px · padding: 0 14px · bg #398CCB",
      cssSnippet:
        "height: 36px; padding: 0 14px; border-radius: 10px; background: #256EA8; color: #FFFFFF; box-shadow: 0 10px 15px -3px rgba(57, 140, 203, 0.25);"
    },
    {
      targetZh: "发丝描边代码演示卡",
      targetEn: "Hairline Code Container",
      radius: "10px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "bg #FAFAFA / #FFFFFF · clean syntax highlighting",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E4E4E7; border-radius: 10px; overflow: hidden;"
    },
    {
      targetZh: "毛玻璃固定开发顶栏",
      targetEn: "Frosted Fixed Navbar",
      radius: "0px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "height: 57px · backdrop-filter: blur(8px)",
      cssSnippet:
        "height: 57px; background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(8px); border-bottom: 1px solid #E4E4E7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钢蓝主行动按钮",
      targetEn: "Steel Blue Primary Button",
      restBg: "#256EA8",
      restBorder: "#256EA8",
      restColor: "#FFFFFF",
      hoverBg: "#1D5887",
      hoverBorder: "#1D5887",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".trpc-cta { background: #256EA8; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.trpc-cta:hover { background: #1D5887; }"
    },
    {
      targetZh: "文档页翻页导航卡",
      targetEn: "Docs Pager Link Card",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E7",
      restColor: "#18181B",
      hoverBg: "#F4F4F5",
      hoverBorder: "#256EA8",
      hoverColor: "#256EA8",
      transition: "150ms ease",
      cssSnippet:
        ".trpc-pager { background: #FFFFFF; border: 1px solid #E4E4E7; border-radius: 8px; transition: all 150ms ease; }\n.trpc-pager:hover { background: #F4F4F5; border-color: #256EA8; color: #256EA8; }"
    }
  ]
};
