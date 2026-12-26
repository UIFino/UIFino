import type { CatalogScrapedData } from "@/core/design-md";

export const notionScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.notion.com/",
      desktopImg: "/catalog/notion/pages/home-desktop.webp",
      mobileImg: "/catalog/notion/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "居中方块标对称顶栏",
          nameEn: "Centered-Mark Symmetric Navbar",
          layoutZh: "中标对称栏",
          layoutEn: "Symmetric Header",
          noteZh: "实测高度 64px，中央悬浮经典立体方块 N 标志，左右对称分布产品菜单与 Try Notion 暖石胶囊。",
          noteEn: "64px height centering the iconic cube N mark flanked symmetrically by product menus and Try Notion pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 1.42 }
          }
        },
        {
          index: "02",
          nameZh: "80px 居中大标题与油画编辑窗",
          nameEn: "80px Display Hero & Painterly Stage",
          layoutZh: "居中标加画窗",
          layoutEn: "Hero + Art Frame",
          noteZh: "80px Die Grotesk 500 居中主标题配黑白双全胶囊行动钮，下方在油画底景上托起真实斜杠命令编辑窗。",
          noteEn: "80px Die Grotesk 500 title above monochrome pill CTAs and a painterly backdrop framing a live workspace.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 24.66 },
            mobile: { topPct: 1.42, heightPct: 20.58 }
          }
        },
        {
          index: "03",
          nameZh: "多工具生态环绕与全量知识中枢",
          nameEn: "Agent Context Orbit & Company OS",
          layoutZh: "环绕卡加中枢",
          layoutEn: "Orbit + OS Grid",
          noteZh: "围绕 Acme HQ 展示 Slack、Jira、Zendesk、Linear 图标环绕流转，下方展开 Company OS 分域数据面板。",
          noteEn: "Surrounds Acme HQ with Slack, Jira, and Box icons before expanding into the multi-team Company OS hub.",
          bounds: {
            desktop: { topPct: 26, heightPct: 36 },
            mobile: { topPct: 22, heightPct: 39 }
          }
        },
        {
          index: "04",
          nameZh: "标杆团队真实工作台卡片横廊",
          nameEn: "Customer Team Workspace Gallery",
          layoutZh: "五卡工作台廊",
          layoutEn: "5-Card Carousel",
          noteZh: "并排陈列 OpenAI、A24、Figma、Ramp、Cursor 彩色艺术顶衬与真实团队工作区侧栏。",
          noteEn: "Showcases OpenAI, A24, Figma, Ramp, and Cursor live team sidebars topped with textured art headers.",
          bounds: {
            desktop: { topPct: 62, heightPct: 21 },
            mobile: { topPct: 61, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "极简双胶囊收尾与四列页脚",
          nameEn: "Closing Dual-Pill CTA & Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "居中大标题 Join the new way of working 配主次双胶囊，底部落入带麦克卢汉引言的四列白底页脚。",
          noteEn: "Centered closing headline with dual pills flowing into a 4-column white footer with Marshall McLuhan quote.",
          bounds: {
            desktop: { topPct: 83, heightPct: 17 },
            mobile: { topPct: 79, heightPct: 21 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.notion.com/pricing",
      desktopImg: "/catalog/notion/pages/pricing-desktop.webp",
      mobileImg: "/catalog/notion/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全站统一对称顶栏",
          nameEn: "Symmetric Global Navbar",
          layoutZh: "中标对称栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 64px，跨页面保持一致的居中方块 N 标与极简胶囊入口。",
          noteEn: "64px height preserving the centered N mark and clean monochrome chrome.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 1.04 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐卡片与 Notion AI 增配",
          nameEn: "4-Tier Plan Cards & AI Add-On",
          layoutZh: "四等列套餐卡",
          layoutEn: "4-Column Tiers",
          noteZh: "Free、Plus、Business、Enterprise 四列白卡以 1px #E6E6E3 细边分隔，Business 档突出纯黑主按钮。",
          noteEn: "Free, Plus, Business, and Enterprise cards framed by 1px #E6E6E3 hairlines with solid black Business CTA.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 24.15 },
            mobile: { topPct: 1.04, heightPct: 33.96 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对账表与常见问题",
          nameEn: "Feature Comparison & FAQs",
          layoutZh: "细线对账矩阵",
          layoutEn: "Comparison + FAQ",
          noteZh: "逐行对比协作、自动化、AI 代理与安全审计能力，下方附折叠式计费问答。",
          noteEn: "Granular comparison matrix across collaboration, AI agents, and security followed by billing FAQs.",
          bounds: {
            desktop: { topPct: 25, heightPct: 64 },
            mobile: { topPct: 35, heightPct: 50 }
          }
        },
        {
          index: "04",
          nameZh: "四列白底站点地图页脚",
          nameEn: "4-Column White Sitemap Footer",
          layoutZh: "四列目录页脚",
          layoutEn: "4-Column Footer",
          noteZh: "延续首页极净白底四列导航、语言选择器与版权收口。",
          noteEn: "Clean 4-column directory footer with language selector and legal links.",
          bounds: {
            desktop: { topPct: 89, heightPct: 11 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/releases",
      url: "https://www.notion.com/releases",
      desktopImg: "/catalog/notion/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/notion/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站统一对称顶栏",
          nameEn: "Symmetric Global Navbar",
          layoutZh: "中标对称栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 64px，在长篇图文发布流顶部维持清爽导航锚点。",
          noteEn: "64px height anchoring the top of the What's New editorial feed.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.46 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "手绘插画头图与版本发布流",
          nameEn: "Illustrated What's New Stream",
          layoutZh: "左日期右图文",
          layoutEn: "Date Rail + Feed",
          noteZh: "结合 Notion 标志性黑白简笔人物插画与高保真功能界面卡片，按日期倒序详述历次大版本演进。",
          noteEn: "Combines signature black-and-white line illustrations with crisp UI captures across dated release entries.",
          bounds: {
            desktop: { topPct: 0.46, heightPct: 94.54 },
            mobile: { topPct: 0.48, heightPct: 91.52 }
          }
        },
        {
          index: "03",
          nameZh: "分页入口与四列白底页脚",
          nameEn: "Archive Pagination & Footer",
          layoutZh: "分页加页脚",
          layoutEn: "Pager + Footer",
          noteZh: "历史版本翻页入口平顺过渡至四列全站目录页脚。",
          noteEn: "Release archive navigation transitioning cleanly into the 4-column global footer.",
          bounds: {
            desktop: { topPct: 95, heightPct: 5 },
            mobile: { topPct: 92, heightPct: 8 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://www.notion.com/customers",
      desktopImg: "/catalog/notion/pages/docs-desktop.webp",
      mobileImg: "/catalog/notion/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全站统一对称顶栏",
          nameEn: "Symmetric Global Navbar",
          layoutZh: "中标对称栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 64px，衔接 Customer stories 行业筛选舞台。",
          noteEn: "64px height leading into the Customer Stories showcase.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.67 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "标杆企业专题与分类案例卡墙",
          nameEn: "Featured Case Study & Story Grid",
          layoutZh: "置顶卡加三列",
          layoutEn: "Hero + 3-Col Grid",
          noteZh: "顶部突出焦点客户深度访谈卡，下方按团队规模与职能以三列暖石卡片陈列全球客户实践。",
          noteEn: "Hero customer spotlight followed by a filterable 3-column warm-stone case study grid.",
          bounds: {
            desktop: { topPct: 1.67, heightPct: 83.33 },
            mobile: { topPct: 0.94, heightPct: 84.06 }
          }
        },
        {
          index: "03",
          nameZh: "转化横幅与四列白底页脚",
          nameEn: "Closing CTA & 4-Column Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "收尾免费试用引导衔接统一四列目录页脚。",
          noteEn: "Closing free-signup prompt paired with the 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "notion-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/notion/sections/01-header.webp",
      nameZh: "居中方块标对称顶栏",
      nameEn: "Centered-Mark Symmetric Header",
      noteZh: "实测高度 64px，将立体方块 N 置于几何中心，右侧 Try Notion 采用暖石 #F6F5F4 全胶囊。",
      noteEn: "Measured 64px symmetric header centering the cube N mark with a warm-stone #F6F5F4 Try Notion pill."
    },
    {
      id: "notion-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/notion/sections/02-hero.webp",
      nameZh: "80px 居中大标题与油画文档窗",
      nameEn: "80px Display Hero & Workspace Stage",
      noteZh: "80px 500 字重居中大字配纯黑/暖石双胶囊按钮，下方以绿橙油画画布衬托真实文档窗口。",
      noteEn: "80px 500-weight centered headline above monochrome pill CTAs and painterly workspace window."
    },
    {
      id: "notion-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1220px)",
      img: "/catalog/notion/sections/03-section.webp",
      nameZh: "多应用知识环绕与代理上下文",
      nameEn: "Multi-App Agent Context Stage",
      noteZh: "以 Acme HQ 项目页为中心，环绕 Gmail、Jira、Box 等工具图标与拟人对话气泡展示知识联通。",
      noteEn: "Frames an Acme HQ project table orbited by Gmail, Jira, and Box icons with agent chat callouts."
    },
    {
      id: "notion-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2960px)",
      img: "/catalog/notion/sections/04-section.webp",
      nameZh: "OpenAI / Figma 标杆团队工作台横廊",
      nameEn: "OpenAI & Figma Team Workspace Carousel",
      noteZh: "五张竖幅艺术顶衬卡片并排展示 OpenAI、A24、Figma、Ramp、Cursor 在 Notion 内的真实目录结构。",
      noteEn: "Five art-header vertical cards revealing how OpenAI, A24, Figma, Ramp, and Cursor structure Notion."
    },
    {
      id: "notion-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/notion/sections/05-pricing-tiers.webp",
      nameZh: "四档极简细框套餐对比矩阵",
      nameEn: "4-Tier Hairline Pricing Matrix",
      noteZh: "纯白底上以 1px #E6E6E3 细边并列四档方案，仅主推档位使用高反差纯黑胶囊按钮。",
      noteEn: "Four clean white plan cards bordered in 1px #E6E6E3, reserving solid #000000 fill for the featured tier."
    },
    {
      id: "notion-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 520px (y: 4256px)",
      img: "/catalog/notion/sections/06-footer.webp",
      nameZh: "带哲思引言的四列极净页脚",
      nameEn: "Quote-Anchored 4-Column White Footer",
      noteZh: "左侧陈列 Notion 徽标与麦克卢汉工具格言，右侧规整排布四列灰字目录与语言胶囊。",
      noteEn: "Pairs the Notion lockup and Marshall McLuhan epigraph on the left with 4 airy directory columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯粹纸白主画布",
      roleEn: "Pure Paper White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "92.4%"
    },
    {
      roleZh: "暖石次级按钮与卡",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F6F5F4",
      share: "5.5%"
    },
    {
      roleZh: "柔砂浅灰分层底",
      roleEn: "Soft Sand Elevated",
      cssVar: "--brand-elevated",
      hex: "#F5F4F2",
      share: "1.4%"
    },
    {
      roleZh: "纯墨黑主字与主钮",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.5%"
    },
    {
      roleZh: "暖灰 1px 细分割线",
      roleEn: "Warm Hairline Border",
      cssVar: "--brand-border",
      hex: "#E6E6E3",
      share: "0.1%"
    },
    {
      roleZh: "暖灰次级正文色",
      roleEn: "Warm Muted Gray Ink",
      cssVar: "--brand-muted",
      hex: "#6F6E69",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "80px (1.00)",
      tracking: "-2.4px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1.0; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "56px",
      weight: "500",
      lineHeight: "60px (1.07)",
      tracking: "-1.6px (-0.028em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.07; letter-spacing: -0.028em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #6F6E69;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #6F6E69;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主钮（Get Notion free）",
      targetEn: "Solid Black Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 44px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "暖石次级胶囊（Request a demo）",
      targetEn: "Warm Stone Secondary Pill",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · bg: #F6F5F4 · ink: #000000",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #F6F5F4; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "油画首屏实景窗口容器",
      targetEn: "Hero Workspace Frame",
      radius: "16px",
      border: "1px solid #E6E6E3",
      shadow: "0 12px 40px rgba(0,0,0,0.08)",
      extra: "max-width: 1200px",
      cssSnippet: "border-radius: 16px; border: 1px solid #E6E6E3; box-shadow: 0 12px 40px rgba(0,0,0,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主胶囊（Get Notion free）",
      targetEn: "Primary Black Pill",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".notion-cta { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.notion-cta:hover { background: #262626; }"
    },
    {
      targetZh: "暖石次级胶囊（Request a demo）",
      targetEn: "Secondary Stone Pill",
      restBg: "#F6F5F4",
      restBorder: "#F6F5F4",
      restColor: "#000000",
      hoverBg: "#EAE9E6",
      hoverBorder: "#EAE9E6",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".notion-sec { background: #F6F5F4; color: #000000; border-radius: 9999px; transition: background-color 150ms ease; }\n.notion-sec:hover { background: #EAE9E6; }"
    }
  ]
};
