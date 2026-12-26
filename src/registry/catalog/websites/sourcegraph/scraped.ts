import type { CatalogScrapedData } from "@/core/design-md";

export const sourcegraphScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://sourcegraph.com/",
      desktopImg: "/catalog/sourcegraph/pages/home-desktop.webp",
      mobileImg: "/catalog/sourcegraph/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗红公告条与极黑导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Navbar",
          noteZh: "含顶部暗红年度报告公告条与极黑导航栏（合计约 123px），左侧朱红星标 Sourcegraph 徽标，右侧实心 #F34E3F 预约演示按钮。",
          noteEn: "Combined crimson announcement strip and obsidian navbar (~123px total) framing the vermilion Sourcegraph mark, 4 nav links, and #F34E3F Schedule a demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.27 },
            mobile: { topPct: 0, heightPct: 1.72 }
          }
        },
        {
          index: "02",
          nameZh: "透视网格首屏与浮层白卡",
          nameEn: "Grid Hero & Floating Light Card",
          layoutZh: "居中叠卡",
          layoutEn: "Hero + Card",
          noteZh: "纯黑透视网格背景托举 64px Poly Sans 居中标题与双态按钮，底部嵌入纯白交互演示卡片制造黑白高反差。",
          noteEn: "Obsidian perspective-grid background behind a centered 64px Poly Sans headline and button pair, anchored by an inset crisp light UI showcase card.",
          bounds: {
            desktop: { topPct: 2.27, heightPct: 17.18 },
            mobile: { topPct: 1.72, heightPct: 8.5 }
          }
        },
        {
          index: "03",
          nameZh: "问题阐述区与半色调过渡带",
          nameEn: "Problem Statement & Halftone",
          layoutZh: "居中叙事带",
          layoutEn: "Centered Band",
          noteZh: "延续极黑底板阐述大型代码库协作痛点，底部通过黑白像素半色调抖动带自然切换至浅灰白产品区块。",
          noteEn: "Dark editorial problem statement transitioning seamlessly into the light capability section via a pixel halftone gradient divider.",
          bounds: {
            desktop: { topPct: 19.45, heightPct: 12.27 },
            mobile: { topPct: 10.22, heightPct: 10.8 }
          }
        },
        {
          index: "04",
          nameZh: "浅灰白核心能力与数据看板",
          nameEn: "Light Capabilities & Metrics",
          layoutZh: "双栏浅底区",
          layoutEn: "Light Split",
          noteZh: "切换至 #EDEDED / #FFFFFF 高对比亮面，呈现代码检索、AI 上下文增强与批量变更三大模块及实测指标图。",
          noteEn: "Contrasting #EDEDED / #FFFFFF surface showcasing code search, agent context, and batch changes paired with live enterprise UI previews.",
          bounds: {
            desktop: { topPct: 31.72, heightPct: 28.56 },
            mobile: { topPct: 21.02, heightPct: 29.28 }
          }
        },
        {
          index: "05",
          nameZh: "大型工程指标与客户背书区",
          nameEn: "Big Code Metrics & Logos",
          layoutZh: "三指标加墙",
          layoutEn: "Stats + Logos",
          noteZh: "重返纯黑底板，以 38% / 30% / 2x 巨幅等宽统计数字与单色企业标志墙凸显大规模工程吞吐能力。",
          noteEn: "Returns to #020202 obsidian highlighting 38%, 30%, and 2x productivity metrics above a monochrome enterprise logo wall.",
          bounds: {
            desktop: { topPct: 60.28, heightPct: 20.49 },
            mobile: { topPct: 50.3, heightPct: 25.58 }
          }
        },
        {
          index: "06",
          nameZh: "终极转化卡与五栏深黑页脚",
          nameEn: "Closing CTA & 5-Col Footer",
          layoutZh: "白卡加五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "纯白收尾卡片承载 Take control of your codebase 行动号召，底部以极黑五栏目录和朱红徽标收束全站。",
          noteEn: "Crisp white closing conversion card positioned over the obsidian 5-column sitemap footer and brand mark.",
          bounds: {
            desktop: { topPct: 80.77, heightPct: 19.23 },
            mobile: { topPct: 75.88, heightPct: 24.12 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://sourcegraph.com/pricing",
      desktopImg: "/catalog/sourcegraph/pages/pricing-desktop.webp",
      mobileImg: "/catalog/sourcegraph/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗红公告条与极黑导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Navbar",
          noteZh: "合计约 117px 顶部公告条与全球导航栏，跨营销频道保持一致。",
          noteEn: "Combined ~117px announcement bar and global dark navigation consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.2 },
            mobile: { topPct: 0, heightPct: 2.2 }
          }
        },
        {
          index: "02",
          nameZh: "定价页标题与客户徽标条",
          nameEn: "Pricing Hero & Logo Strip",
          layoutZh: "居中标题带",
          layoutEn: "Hero + Logos",
          noteZh: "简洁居中大号 Pricing 标题配单色企业徽标横带。",
          noteEn: "Focused dark Pricing masthead grounded by monochrome enterprise customer logos.",
          bounds: {
            desktop: { topPct: 3.2, heightPct: 11.76 },
            mobile: { topPct: 2.2, heightPct: 6.77 }
          }
        },
        {
          index: "03",
          nameZh: "企业方案明细与问答列表",
          nameEn: "Enterprise Plan & FAQ Grid",
          layoutZh: "双栏明细表",
          layoutEn: "Plan + Matrix",
          noteZh: "左侧呈现企业版报价与安全部署优势，右侧展开细线分组特性对比与常见问题。",
          noteEn: "2-column Enterprise plan summary and grouped hairline capability matrix leading into FAQs.",
          bounds: {
            desktop: { topPct: 14.96, heightPct: 71.31 },
            mobile: { topPct: 8.97, heightPct: 72.74 }
          }
        },
        {
          index: "04",
          nameZh: "五栏深黑站点地图页脚",
          nameEn: "5-Column Dark Sitemap Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "与首页统一的五列极黑链接网格与社交图标。",
          noteEn: "Standard 5-column dark sitemap footer with social links.",
          bounds: {
            desktop: { topPct: 86.27, heightPct: 13.73 },
            mobile: { topPct: 81.71, heightPct: 18.29 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://sourcegraph.com/changelog",
      desktopImg: "/catalog/sourcegraph/pages/changelog-desktop.webp",
      mobileImg: "/catalog/sourcegraph/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极黑全局顶部导航栏",
          nameEn: "Global Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 74px 高度极黑顶栏，与营销页保持统一视觉识别。",
          noteEn: "~74px obsidian top navigation anchoring the release stream.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.8 },
            mobile: { topPct: 0, heightPct: 2.8 }
          }
        },
        {
          index: "02",
          nameZh: "近期更新摘要时间线",
          nameEn: "Recent Release Entries",
          layoutZh: "左日右文流",
          layoutEn: "Date Rail Feed",
          noteZh: "细线分隔的 12 月更新摘要行，清晰呈现日期与迭代标题。",
          noteEn: "Hairline-separated chronological entries listing recent December product releases.",
          bounds: {
            desktop: { topPct: 2.8, heightPct: 19.06 },
            mobile: { topPct: 2.8, heightPct: 27.04 }
          }
        },
        {
          index: "03",
          nameZh: "Rich Diffs 图文发布卡片",
          nameEn: "Featured Rich Diffs Card",
          layoutZh: "详情演示卡",
          layoutEn: "Feature Card",
          noteZh: "深炭黑面板内嵌代码命令块、语法高亮片段与部署说明。",
          noteEn: "Charcoal release card featuring inline installation commands and syntax-highlighted previews.",
          bounds: {
            desktop: { topPct: 21.86, heightPct: 30.14 },
            mobile: { topPct: 29.84, heightPct: 31.16 }
          }
        },
        {
          index: "04",
          nameZh: "历史版本归档与跳转列表",
          nameEn: "Archived Updates Index",
          layoutZh: "单列归档表",
          layoutEn: "Archive List",
          noteZh: "紧凑排列的 VIEW ALL CHANGES 行式链接，克制利落。",
          noteEn: "Compact hairline list of historical View All Changes archive rows.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 48.0 },
            mobile: { topPct: 61.0, heightPct: 39.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://sourcegraph.com/docs",
      desktopImg: "/catalog/sourcegraph/pages/docs-desktop.webp",
      mobileImg: "/catalog/sourcegraph/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅色文档顶部导航栏",
          nameEn: "Light Docs Header Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px（桌面）/ 64px（移动），切换至清爽浅底文档阅读模式并附带搜索栏。",
          noteEn: "76px desktop / 64px mobile light documentation header featuring integrated search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.76 },
            mobile: { topPct: 0, heightPct: 2.97 }
          }
        },
        {
          index: "02",
          nameZh: "文档中心标题与导语",
          nameEn: "Docs Title & Intro",
          layoutZh: "单栏左对齐",
          layoutEn: "Left Masthead",
          noteZh: "左对齐 Documentation 主标题配精简副标题引导快速接入。",
          noteEn: "Left-aligned Documentation heading and concise onboarding copy.",
          bounds: {
            desktop: { topPct: 5.76, heightPct: 8.87 },
            mobile: { topPct: 2.97, heightPct: 7.23 }
          }
        },
        {
          index: "03",
          nameZh: "双列文档入口卡片网格",
          nameEn: "Docs Topic Card Grid",
          layoutZh: "双列目录卡",
          layoutEn: "2-Col Cards",
          noteZh: "浅灰细框卡片按 Deep Search、Code Search、Batch Changes、MCP Set Up 等核心主题分区排布。",
          noteEn: "Hairline-bordered topic cards organizing Deep Search, Code Search, Batch Changes, and MCP setup guides.",
          bounds: {
            desktop: { topPct: 14.63, heightPct: 85.37 },
            mobile: { topPct: 10.2, heightPct: 89.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sourcegraph-sec-01",
      index: "01",
      nameZh: "暗红通告首屏与浮层白卡",
      nameEn: "Obsidian Grid Hero & Card",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/sourcegraph/sections/01-div.webp",
      noteZh: "暗红年度报告通告条承接极黑导航栏与透视网格背景，前景 64px Poly Sans 标题配朱红按钮与高对比白卡。",
      noteEn: "Crimson announcement strip above the obsidian navbar and perspective grid, framing the 64px Poly Sans headline and contrasting white card."
    },
    {
      id: "sourcegraph-sec-02",
      index: "02",
      nameZh: "大型代码库痛点陈述带",
      nameEn: "Problem Statement Band",
      selector: "<section>",
      bbox: "1440 × 536px (y: 1056px)",
      img: "/catalog/sourcegraph/sections/02-section.webp",
      noteZh: "大面积留白聚焦 More code. More agents. Less understanding. 核心叙事句，建立强烈技术节奏。",
      noteEn: "Generous obsidian negative space isolating the concise three-beat engineering thesis."
    },
    {
      id: "sourcegraph-sec-03",
      index: "03",
      nameZh: "浅底三大核心能力展示区",
      nameEn: "Light Core Capabilities Split",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1722px)",
      img: "/catalog/sourcegraph/sections/04-div.webp",
      noteZh: "黑白反转至 #EDEDED 亮面，清晰呈现检索、上下文与规模化重构三大产品支柱。",
      noteEn: "High-contrast #EDEDED inversion showcasing fast search, agent context, and large-scale code changes."
    },
    {
      id: "sourcegraph-sec-04",
      index: "04",
      nameZh: "Big Code 关键性能指标带",
      nameEn: "Big Code Metrics Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3272px)",
      img: "/catalog/sourcegraph/sections/06-section.webp",
      noteZh: "回归纯黑底板突出 38% / 30% / 2x 巨幅量化数据，底部承接企业级客户标志墙。",
      noteEn: "Dark obsidian band pairing oversized 38%, 30%, and 2x productivity metrics with monochrome customer logos."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局极黑画布底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#020202",
      share: "46%"
    },
    {
      roleZh: "反转浅灰内容底",
      roleEn: "Inverted Light Band",
      cssVar: "--brand-surface-light",
      hex: "#EDEDED",
      share: "22%"
    },
    {
      roleZh: "深炭黑面板表面",
      roleEn: "Charcoal Surface",
      cssVar: "--brand-surface",
      hex: "#090808",
      share: "14%"
    },
    {
      roleZh: "纯白卡片与文档底",
      roleEn: "Pure White Card",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "10%"
    },
    {
      roleZh: "1px 暗灰结构线",
      roleEn: "Dark Hairline Border",
      cssVar: "--brand-border",
      hex: "#202020",
      share: "3%"
    },
    {
      roleZh: "主标题高亮白字",
      roleEn: "Primary Light Ink",
      cssVar: "--brand-ink",
      hex: "#EFECEC",
      share: "2.5%"
    },
    {
      roleZh: "次级说明中性灰",
      roleEn: "Secondary Muted Gray",
      cssVar: "--brand-muted",
      hex: "#A9A9A9",
      share: "1.5%"
    },
    {
      roleZh: "品牌朱红行动强调",
      roleEn: "Brand Vermilion Accent",
      cssVar: "--brand-accent",
      hex: "#F34E3F",
      share: "1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poly Sans",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "500",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.984px (-0.031em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.1; letter-spacing: -0.031em; color: #EDEDED;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Poly Sans",
      freeAlternative: "Space Grotesk",
      size: "42px",
      weight: "500",
      lineHeight: "48px (1.14)",
      tracking: "-1.29px (-0.031em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 42px; font-weight: 500; line-height: 1.14; letter-spacing: -0.031em; color: #EDEDED;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A9A9A9;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0.04em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.5; letter-spacing: 0.04em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深灰描边主操作按钮（Get a demo）",
      targetEn: "Dark Outlined Demo Button",
      radius: "6px",
      border: "1px solid #525252",
      shadow: "none",
      extra: "height: 34px · padding: 0 14px",
      cssSnippet:
        "height: 34px; padding: 0 14px; border-radius: 6px; background: #222222; color: #DEDEDE; border: 1px solid #525252; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "顶栏朱红实心主按钮",
      targetEn: "Vermilion Primary CTA",
      radius: "6px",
      border: "1px solid #F34E3F",
      shadow: "none",
      extra: "height: 34px · padding: 0 14px",
      cssSnippet:
        "height: 34px; padding: 0 14px; border-radius: 6px; background: #F34E3F; color: #090808; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "代码搜索与文档细线卡片",
      targetEn: "Hairline Capability Card",
      radius: "8px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "background: #0E0E0E",
      cssSnippet:
        "background: #0E0E0E; border: 1px solid #202020; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红实心预约按钮（Schedule a demo）",
      targetEn: "Vermilion Demo Button",
      restBg: "#F34E3F",
      restBorder: "#F34E3F",
      restColor: "#090808",
      hoverBg: "#FF6759",
      hoverBorder: "#FF6759",
      hoverColor: "#090808",
      transition: "150ms ease",
      cssSnippet:
        ".sg-btn-primary { background: #F34E3F; color: #090808; border-radius: 6px; transition: background-color 150ms ease; }\n.sg-btn-primary:hover { background: #FF6759; }"
    },
    {
      targetZh: "深灰描边次按钮（Get a demo）",
      targetEn: "Obsidian Outlined Button",
      restBg: "#222222",
      restBorder: "#525252",
      restColor: "#DEDEDE",
      hoverBg: "#2E2E2E",
      hoverBorder: "#737373",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".sg-btn-secondary { background: #222222; color: #DEDEDE; border: 1px solid #525252; border-radius: 6px; transition: background-color 150ms ease, border-color 150ms ease; }\n.sg-btn-secondary:hover { background: #2E2E2E; border-color: #737373; }"
    }
  ]
};
