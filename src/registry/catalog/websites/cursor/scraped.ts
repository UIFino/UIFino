import type { CatalogScrapedData } from "@/core/design-md";

export const cursorScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cursor.com/",
      desktopImg: "/catalog/cursor/pages/home-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖石米白极简通栏顶栏",
          nameEn: "Warm-Stone Minimal Top Navbar",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Minimal Nav",
          noteZh: "实测高度 56px，#F7F7F4 纸感底色左置立方体 CURSOR 徽标，居中五项轻量导航，右侧配描边 Contact sales 与深炭黑 Download 胶囊。",
          noteEn: "56px #F7F7F4 top bar pairing the geometric CURSOR mark, 5 clean links, outlined Contact sales, and #26251E Download pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "品牌升级横幅与双窗口智能体桌面舞台",
          nameEn: "Announcement Lead & Dual-Window Agent Hero",
          layoutZh: "左文双窗舞台",
          layoutEn: "Lead + Agent Stage",
          noteZh: "先居中呈现品牌公告，再左置 26px 克制标题与 macOS 下载胶囊，下方在暖砂色画框内叠放 Cursor Desktop 多任务窗与 CLI 终端面板。",
          noteEn: "Follows a centered announcement with left-aligned copy and a warm-sand frame housing Cursor Desktop and Cursor CLI windows.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 20.38 },
            mobile: { topPct: 0.6, heightPct: 18.4 }
          }
        },
        {
          index: "03",
          nameZh: "标杆企业墙与四段错位智能体工作流演示",
          nameEn: "Enterprise Logos & 4-Row Agentic Showcases",
          layoutZh: "标墙左右交替",
          layoutEn: "Logos + Split Rows",
          noteZh: "八宫格暖砂卡陈列 Stripe、NVIDIA、Figma、Linear 等客户，随后以左右交替大画框拆解本地编码、云端并行 Agent 与全工具链协同。",
          noteEn: "8-tile warm-sand logo strip (Stripe, NVIDIA, Figma) above alternating split rows for Mission Control, Cloud Agents, and CLI/PRs.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 44.0 },
            mobile: { topPct: 19.0, heightPct: 44.5 }
          }
        },
        {
          index: "04",
          nameZh: "领袖口碑六宫格、前沿模型矩阵与研究速递",
          nameEn: "Founder Quotes, Frontier Bento & Research",
          layoutZh: "语录加三列卡",
          layoutEn: "Quotes + 3-Col",
          noteZh: "两行三列引用 Garry Tan、Jensen Huang、Andrej Karpathy 等真实评价，衔接多模型切换器、更新日志四连卡与研究精选。",
          noteEn: "6-card founder testimonial grid (Jensen Huang, Andrej Karpathy) above model-picker bento cards, changelog tiles, and research notes.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 26.0 },
            mobile: { topPct: 63.5, heightPct: 26.5 }
          }
        },
        {
          index: "05",
          nameZh: "巨字下载号召与暖砂五列目录页脚",
          nameEn: "Oversized Download CTA & Warm-Sand Footer",
          layoutZh: "巨字加五列脚",
          layoutEn: "Big CTA + 5-Col",
          noteZh: "居中 72px Try Cursor now. 配深炭胶囊按钮，底部在 #F2F1ED 暖砂底面规整排布五列产品与合规链接及 SOC 2 认证章。",
          noteEn: "72px Try Cursor now. callout above a #F2F1ED 5-column footer with SOC 2 certification and language switcher.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://cursor.com/pricing",
      desktopImg: "/catalog/cursor/pages/pricing-desktop.webp",
      mobileImg: "/catalog/cursor/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "统一极简通栏顶栏",
          nameEn: "Minimal Global Header",
          layoutZh: "左标中链右钮",
          layoutEn: "Minimal Top Nav",
          noteZh: "实测高度 64px，保持跨页一致的克制无边框顶栏与右侧双胶囊入口。",
          noteEn: "64px borderless header keeping navigation links and right-aligned action pills crisp.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.31 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "五档纵向梯度价格卡与 36 项对照明细表",
          nameEn: "5-Tier Pricing Columns & Feature Table",
          layoutZh: "五列加对照表",
          layoutEn: "5-Col + Table",
          noteZh: "横向并排 $0 / $8 / $30 / $100 / $200 五档圆角白卡（高亮 Most popular 蓝标），下方衔接清爽细线能力对照矩阵、企业定制卡与折叠 FAQ。",
          noteEn: "5 side-by-side plan columns ($0 to $200) above a clean hairline comparison table, Enterprise SSO/SCIM bento, and FAQ.",
          bounds: {
            desktop: { topPct: 1.31, heightPct: 86.69 },
            mobile: { topPct: 0.8, heightPct: 89.2 }
          }
        },
        {
          index: "03",
          nameZh: "交互输入框收口与五列页脚",
          nameEn: "Interactive Prompt Card & 5-Column Footer",
          layoutZh: "输入加五列脚",
          layoutEn: "Prompt + Footer",
          noteZh: "底部嵌入可直接体验的对话框卡片，衔接五列开发者与企业站点地图。",
          noteEn: "Closes with an interactive prompt composer card above a 5-column developer and enterprise sitemap.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://cursor.com/changelog",
      desktopImg: "/catalog/cursor/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部通知条与极简导航栏",
          nameEn: "Announcement Bar & Minimal Header",
          layoutZh: "黑条极简顶栏",
          layoutEn: "Banner + Navbar",
          noteZh: "实测总高 84px，深色窄通知条配 #F7F7F4 暖石顶栏。",
          noteEn: "84px combined announcement strip and #F7F7F4 global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "左日期轴右正文的单栏纪实发版流",
          nameEn: "Date-Gutter Editorial Release Feed",
          layoutZh: "左轴右发版流",
          layoutEn: "Date Rail + Feed",
          noteZh: "左侧窄栏固定发版日期，右侧阅读栏以出版级留白依次呈现 Voice Chat、Build Live Apps、Agent SDK 与 Origin Marketplace 实机演示。",
          noteEn: "Left date gutter paired with a calm editorial column detailing Voice Chat, Live Apps, Agent SDK, and Origin Marketplace.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 92.17 },
            mobile: { topPct: 0.78, heightPct: 90.72 }
          }
        },
        {
          index: "03",
          nameZh: "分页按钮与暖砂五列页脚",
          nameEn: "Pagination Pill & Warm-Sand Footer",
          layoutZh: "翻页加五列脚",
          layoutEn: "Pager + 5-Col",
          noteZh: "以暖砂色 Older posts 通栏按钮优雅过渡至底部五列目录与主题切换器。",
          noteEn: "Full-width warm-sand Older posts bar above the 5-column sitemap and theme toggle.",
          bounds: {
            desktop: { topPct: 93.0, heightPct: 7.0 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://cursor.com/docs",
      desktopImg: "/catalog/cursor/pages/docs-desktop.webp",
      mobileImg: "/catalog/cursor/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "含快捷键搜索框的文档专用顶栏",
          nameEn: "Docs Navbar with Ctrl+K Search",
          layoutZh: "导航加搜索框",
          layoutEn: "Nav + Ctrl+K Bar",
          noteZh: "实测高度 64px，集成 API / Grok Build 下拉切换、深浅色按钮与 Ctrl+K 胶囊搜索框。",
          noteEn: "64px docs top bar integrating product switchers, theme toggle, and Ctrl+K pill search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.77 },
            mobile: { topPct: 0, heightPct: 2.0 }
          }
        },
        {
          index: "02",
          nameZh: "三栏技术文档台与双列快速入门卡",
          nameEn: "3-Column Docs Workbench & Quickstart Cards",
          layoutZh: "三栏技术文档",
          layoutEn: "3-Col Docs Stage",
          noteZh: "左侧清晰分组 Agent / Customize / Reference 目录树，中央展示 Agents Window 实机界面与双列无阴影暖灰导航卡（配 Copy for LLM），右侧悬浮本页锚点。",
          noteEn: "Left tree nav, center Agents Window preview with Copy for LLM and 2-column warm-gray cards, plus right TOC.",
          bounds: {
            desktop: { topPct: 2.77, heightPct: 92.23 },
            mobile: { topPct: 2.0, heightPct: 91.5 }
          }
        },
        {
          index: "03",
          nameZh: "终端 CLI 提示卡与更新时间底栏",
          nameEn: "CLI Callout & Timestamp Footer",
          layoutZh: "提示加时间线",
          layoutEn: "Callout + Meta",
          noteZh: "底部以圆角信息卡提示终端 CLI 命令与 ACP 协议入口，单细线标注最近更新日期。",
          noteEn: "Rounded Terminal UI callout card above a hairline Last updated metadata row.",
          bounds: {
            desktop: { topPct: 95.0, heightPct: 5.0 },
            mobile: { topPct: 93.5, heightPct: 6.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cursor-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/cursor/sections/01-header.webp",
      nameZh: "56px 暖石米白无边框极简顶栏",
      nameEn: "56px Borderless Warm-Stone Header",
      noteZh: "实测 56px 高度直接融于 #F7F7F4 画布，零分割线干扰，右侧以描边与深炭实心双胶囊形成克制视觉锚点。",
      noteEn: "56px header blending seamlessly into #F7F7F4 with zero bottom rule and crisp dual-pill right actions."
    },
    {
      id: "cursor-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/cursor/sections/02-hero.webp",
      nameZh: "静谧留白品牌公告首屏",
      nameEn: "Quiet Editorial Announcement Lead",
      noteZh: "大面积暖米白呼吸留白托起居中三行精炼文案与黑白双胶囊按钮，彻底摒弃 AI 工具常见的霓虹渐变光晕。",
      noteEn: "Generous #F7F7F4 negative space framing centered announcement copy and dual pill buttons with zero neon glow."
    },
    {
      id: "cursor-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/cursor/sections/03-section.webp",
      nameZh: "Cursor Desktop 与 CLI 双窗实景产品舞台",
      nameEn: "Cursor Desktop & CLI Dual-Window Stage",
      noteZh: "左对齐 26px 沉稳标题与下载主钮，下方在 #EAE8E3 暖灰画框内高保真叠放多智能体桌面端与 Berkeley Mono 命令行窗口。",
      noteEn: "26px left-aligned headline above a #EAE8E3 frame layering the multi-agent Desktop IDE and Berkeley Mono CLI window."
    },
    {
      id: "cursor-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1810px)",
      img: "/catalog/cursor/sections/04-section.webp",
      nameZh: "标杆企业徽标带与 Mission Control 分栏演示",
      nameEn: "Enterprise Logo Strip & Mission Control Row",
      noteZh: "八枚低饱和暖砂卡片完整陈列 Stripe、Datadog、Linear、NVIDIA、Figma、Ramp、Decagon、Adobe，下方衔接左文右窗多智能体调度界面。",
      noteEn: "8 warm-sand logo tiles (Stripe, Datadog, Linear, NVIDIA, Figma, Ramp, Decagon, Adobe) above the Mission Control split showcase."
    },
    {
      id: "cursor-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 64px)",
      img: "/catalog/cursor/sections/05-pricing-tiers.webp",
      nameZh: "五档清晰订阅卡片矩阵",
      nameEn: "5-Column Transparent Plan Matrix",
      noteZh: "五列等宽圆角卡片统一对齐价格字号、胶囊操作钮与权益勾选项，仅用一枚蓝色胶囊克制标注推荐档位。",
      noteEn: "Five equal-width rounded cards aligning price numerals, pill CTAs, and checklists with a single blue Most popular badge."
    },
    {
      id: "cursor-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 560px (y: 8507px)",
      img: "/catalog/cursor/sections/06-footer.webp",
      nameZh: "72px 收尾标题与暖砂五列合规页脚",
      nameEn: "72px Closing CTA & Warm-Sand Sitemap Footer",
      noteZh: "Try Cursor now. 巨型无衬线收口衔接 #F2F1ED 五列站点目录、SOC 2 认证说明与胶囊语言切换器。",
      noteEn: "72px Try Cursor now. headline above a #F2F1ED 5-column sitemap with SOC 2 Type II badge and locale pill."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖石米白主画布",
      roleEn: "Warm Stone Canvas",
      cssVar: "--brand-canvas",
      hex: "#F7F7F4",
      share: "53.2%"
    },
    {
      roleZh: "浅砂卡片容器底",
      roleEn: "Soft Sand Card Surface",
      cssVar: "--brand-surface",
      hex: "#F2F1ED",
      share: "38.9%"
    },
    {
      roleZh: "暖灰分隔与景深边",
      roleEn: "Warm Taupe Border",
      cssVar: "--brand-border",
      hex: "#D9D5CF",
      share: "2.0%"
    },
    {
      roleZh: "深炭褐正文与主钮",
      roleEn: "Deep Espresso Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#26251E",
      share: "2.6%"
    },
    {
      roleZh: "亮白内窗内容底",
      roleEn: "Crisp Window Interior",
      cssVar: "--brand-panel",
      hex: "#FCFCFC",
      share: "1.3%"
    },
    {
      roleZh: "焦橙色链接强调",
      roleEn: "Burnt Orange Link Accent",
      cssVar: "--brand-accent",
      hex: "#F54E00",
      share: "1.0%"
    },
    {
      roleZh: "松林绿状态细框",
      roleEn: "Forest Green Status Accent",
      cssVar: "--brand-status",
      hex: "#34785C",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "26px",
      weight: "400",
      lineHeight: "32.5px (1.25)",
      tracking: "-0.325px (-0.012em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.25; letter-spacing: -0.012em; color: #26251E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "72px",
      weight: "400",
      lineHeight: "79.2px (1.10)",
      tracking: "-2.16px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #26251E;"
    },
    {
      level: "Body Copy",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0.08px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #6B685E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "berkeleyMono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18.6px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.43; color: #26251E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭胶囊主按钮（Download for macOS）",
      targetEn: "Espresso Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #26251E",
      shadow: "none",
      extra: "bg: #26251E · ink: #F7F7F4",
      cssSnippet: "padding: 10px 18px; border-radius: 9999px; background: #26251E; color: #F7F7F4; border: 1px solid #26251E;"
    },
    {
      targetZh: "暖砂客户徽标与特性卡",
      targetEn: "Warm Sand Bento & Logo Card",
      radius: "10px",
      border: "1px solid rgba(38,37,30,0.06)",
      shadow: "none",
      extra: "bg: #F2F1ED · max-width: 1300px",
      cssSnippet: "border-radius: 10px; background: #F2F1ED; border: 1px solid rgba(38,37,30,0.06);"
    },
    {
      targetZh: "极简 56px 通栏顶栏",
      targetEn: "56px Minimal Top Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · bg: #F7F7F4",
      cssSnippet: "height: 56px; background: #F7F7F4; max-width: 1300px; margin: 0 auto;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭下载主胶囊",
      targetEn: "Primary Download Pill",
      restBg: "#26251E",
      restBorder: "#26251E",
      restColor: "#F7F7F4",
      hoverBg: "#3D3B32",
      hoverBorder: "#3D3B32",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cursor-cta { background: #26251E; color: #F7F7F4; border-radius: 9999px; transition: background-color 150ms ease; }\n.cursor-cta:hover { background: #3D3B32; }"
    },
    {
      targetZh: "次级浅砂按钮（Request a demo）",
      targetEn: "Secondary Sand Pill",
      restBg: "#EBEAE5",
      restBorder: "#D9D5CF",
      restColor: "#26251E",
      hoverBg: "#E2E0D9",
      hoverBorder: "#C6C2BA",
      hoverColor: "#141414",
      transition: "150ms ease",
      cssSnippet: ".cursor-sec { background: #EBEAE5; color: #26251E; border-radius: 9999px; transition: background-color 150ms ease; }\n.cursor-sec:hover { background: #E2E0D9; }"
    },
    {
      targetZh: "顶栏导航菜单链接",
      targetEn: "Header Navigation Link",
      restBg: "#F7F7F4",
      restBorder: "#F7F7F4",
      restColor: "#6B685E",
      hoverBg: "#F2F1ED",
      hoverBorder: "#F2F1ED",
      hoverColor: "#26251E",
      transition: "150ms ease",
      cssSnippet: ".cursor-nav { color: #6B685E; transition: color 150ms ease; }\n.cursor-nav:hover { color: #26251E; }"
    }
  ]
};
