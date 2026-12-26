import type { CatalogScrapedData } from "@/core/design-md";

export const outlineScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1172px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.getoutline.com/",
      desktopImg: "/catalog/outline/pages/home-desktop.webp",
      mobileImg: "/catalog/outline/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色顶部导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 75px，纯白透明底色呈现左侧立体书本标志、简洁导航与登录/注册操作。",
          noteEn: "75px clean top bar pairing the isometric book emblem with concise links and login actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "居中首屏与实时文档预览",
          nameEn: "Hero, Wiki Preview & Benefits",
          layoutZh: "居中叠排",
          layoutEn: "Centered Stack",
          noteZh: "64px HK Grotesk 标题、客户数据徽章、实时知识库窗口、编辑体验、搜索、Slack 集成与特性矩阵。",
          noteEn: "64px HK Grotesk hero above a live wiki mockup, stats, editing, search, Slack sync, and feature grid.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 92.41 },
            mobile: { topPct: 0.86, heightPct: 91.68 }
          }
        },
        {
          index: "03",
          nameZh: "四列极简站点地图页脚",
          nameEn: "Minimal 4-Column Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "浅灰细线分隔产品、社区、公司与法律条款四列导航。",
          noteEn: "Clean hairline-separated footer uniting Product, Community, Company, and Compare columns.",
          bounds: {
            desktop: { topPct: 93.64, heightPct: 6.36 },
            mobile: { topPct: 92.54, heightPct: 7.46 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.getoutline.com/pricing",
      desktopImg: "/catalog/outline/pages/pricing-desktop.webp",
      mobileImg: "/catalog/outline/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色顶部导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "全站统一的 75px 顶部导航栏。",
          noteEn: "Consistent 75px top navigation bar across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.45 },
            mobile: { topPct: 0, heightPct: 1.72 }
          }
        },
        {
          index: "02",
          nameZh: "定价页标题区",
          nameEn: "Pricing Masthead",
          layoutZh: "居中标题",
          layoutEn: "Page Masthead",
          noteZh: "简洁大标题与 Cloud / On-Premises 模式切换提示。",
          noteEn: "Clean page masthead introducing Cloud and On-Premises deployment options.",
          bounds: {
            desktop: { topPct: 2.45, heightPct: 5.24 },
            mobile: { topPct: 1.72, heightPct: 3.71 }
          }
        },
        {
          index: "03",
          nameZh: "套餐对比矩阵与问答",
          nameEn: "Plan Matrix & Pricing FAQ",
          layoutZh: "表格对比",
          layoutEn: "Tier Matrix",
          noteZh: "展示 Seed、Business 与 Enterprise 档位及完整功能对照表与常见问题。",
          noteEn: "Clean comparison table covering Seed, Business, and Enterprise tiers plus FAQs.",
          bounds: {
            desktop: { topPct: 7.69, heightPct: 79.66 },
            mobile: { topPct: 5.43, heightPct: 79.67 }
          }
        },
        {
          index: "04",
          nameZh: "四列极简站点地图页脚",
          nameEn: "Minimal 4-Column Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "与首页保持一致的简洁四列页脚。",
          noteEn: "Consistent hairline-separated four-column footer.",
          bounds: {
            desktop: { topPct: 87.35, heightPct: 12.65 },
            mobile: { topPct: 85.1, heightPct: 14.9 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.getoutline.com/changelog",
      desktopImg: "/catalog/outline/pages/changelog-desktop.webp",
      mobileImg: "/catalog/outline/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色顶部导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与主站一致的 75px 导航条。",
          noteEn: "Consistent 75px global top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.47 },
            mobile: { topPct: 0, heightPct: 1.31 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志标题区",
          nameEn: "Changelog Masthead",
          layoutZh: "居中标题",
          layoutEn: "Page Masthead",
          noteZh: "清晰年份索引与订阅入口引导。",
          noteEn: "Minimal masthead paired with quick release-year navigation.",
          bounds: {
            desktop: { topPct: 1.47, heightPct: 4.73 },
            mobile: { topPct: 1.31, heightPct: 4.7 }
          }
        },
        {
          index: "03",
          nameZh: "最新迭代时间线流",
          nameEn: "Recent Release Entries",
          layoutZh: "双栏日志",
          layoutEn: "Timeline Feed",
          noteZh: "按时间倒序呈现搜索升级、Gitea/Forgejo 集成、图表改进与个人文档特性。",
          noteEn: "Chronological entries detailing upgraded search, Git integrations, diagrams, and personal docs.",
          bounds: {
            desktop: { topPct: 6.2, heightPct: 86.21 },
            mobile: { topPct: 6.01, heightPct: 82.63 }
          }
        },
        {
          index: "04",
          nameZh: "四列极简站点地图页脚",
          nameEn: "Minimal 4-Column Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "统一风格的简洁底部链接栏。",
          noteEn: "Unified minimal four-column sitemap footer.",
          bounds: {
            desktop: { topPct: 92.41, heightPct: 7.59 },
            mobile: { topPct: 88.64, heightPct: 11.36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "outline-sec-01",
      index: "01",
      nameZh: "极简白色顶部导航栏",
      nameEn: "Minimal Top Navbar",
      selector: "<header>",
      bbox: "1440 × 75px (y: 0px)",
      img: "/catalog/outline/sections/01-header.webp",
      noteZh: "75px 极净留白导航栏，左置 Outline 立体书本图标与字标，右置清晰行动按钮。",
      noteEn: "75px airy navbar pairing the isometric book emblem with uncluttered text links and action buttons."
    },
    {
      id: "outline-sec-02",
      index: "02",
      nameZh: "知识库首屏与界面窗口",
      nameEn: "Hero & Wiki App Preview",
      selector: "<div>",
      bbox: "1440 × 840px (y: 75px)",
      img: "/catalog/outline/sections/02-div.webp",
      noteZh: "64px HK Grotesk 醒目大字直击痛点，紧接干净阴影框定的真实 Wiki 工作台界面。",
      noteEn: "64px HK Grotesk headline sitting directly above a crisp live workspace UI window."
    },
    {
      id: "outline-sec-03",
      index: "03",
      nameZh: "协同编辑与实时文档体验",
      nameEn: "Intuitive Editing Showcase",
      selector: "<section>",
      bbox: "1440 × 900px (y: 1800px)",
      img: "/catalog/outline/sections/03-editing.webp",
      noteZh: "左右交错图文演示 Markdown 快捷键、斜杠菜单与多人实时协同光圈。",
      noteEn: "Alternating editorial band highlighting Markdown ergonomics, slash commands, and multiplayer editing."
    },
    {
      id: "outline-sec-04",
      index: "04",
      nameZh: "高速全局检索与权限管控",
      nameEn: "Instant Search & Permissions",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2850px)",
      img: "/catalog/outline/sections/04-search.webp",
      noteZh: "以浅云灰底衬托快捷搜索弹框与集合级访问控制界面。",
      noteEn: "Cool mist backdrop framing the instant command-search modal and granular collection permissions."
    },
    {
      id: "outline-sec-05",
      index: "05",
      nameZh: "Slack 集成与公开分享",
      nameEn: "Slack Sync & Public Sharing",
      selector: "<section>",
      bbox: "1440 × 900px (y: 3950px)",
      img: "/catalog/outline/sections/05-slack.webp",
      noteZh: "展现 Slack 一键归档联动、公开文档分享链接与图标特性网格。",
      noteEn: "Showcases deep Slack integration, public sharing links, and clean monochrome feature icons."
    },
    {
      id: "outline-sec-06",
      index: "06",
      nameZh: "四列极简站点地图页脚",
      nameEn: "Minimal 4-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 388px (y: 5713px)",
      img: "/catalog/outline/sections/06-footer.webp",
      noteZh: "浅灰顶线收束全页，四栏规整排版保持开源产品克制优雅的尾韵。",
      noteEn: "Fine hairline rule introducing a restrained four-column footer matching Outline's calm aesthetic."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯净白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "69.4%"
    },
    {
      roleZh: "冷雾蓝灰辅助底面",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F4F7FA",
      share: "26.6%"
    },
    {
      roleZh: "浅蓝灰强调区块底",
      roleEn: "Pale Slate Wash",
      cssVar: "--brand-elevated",
      hex: "#E2EAF2",
      share: "3.1%"
    },
    {
      roleZh: "标志性电光钴蓝主色",
      roleEn: "Outline Cobalt Accent",
      cssVar: "--brand-accent",
      hex: "#3141F5",
      share: "1%"
    },
    {
      roleZh: "深炭黑主标题文字",
      roleEn: "Crisp Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#121212",
      share: "80 hits"
    },
    {
      roleZh: "冷静石板灰正文",
      roleEn: "Slate Secondary Copy",
      cssVar: "--brand-muted",
      hex: "#5E6573",
      share: "30 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "HK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "600",
      lineHeight: "73.6px (1.15)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; color: #121212;"
    },
    {
      level: "H2 Section",
      detectedFamily: "HK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "34.56px",
      weight: "600",
      lineHeight: "41.47px (1.20)",
      tracking: "0.008em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 34.56px; font-weight: 600; line-height: 1.2; color: #121212;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #5E6573;"
    },
    {
      level: "UI Meta & Code",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "极简顶部导航栏",
      targetEn: "Global Top Navbar",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 75px",
      cssSnippet: "height: 75px; background: #FFFFFF; display: flex; align-items: center;"
    },
    {
      targetZh: "钴蓝实心主按钮",
      targetEn: "Cobalt Primary CTA",
      radius: "4px",
      border: "1px solid #3141F5",
      shadow: "none",
      extra: "height: 42px · padding: 0 16px",
      cssSnippet:
        "height: 42px; padding: 0 16px; border-radius: 4px; background: #3141F5; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "知识库预览窗口",
      targetEn: "Wiki App Frame",
      radius: "8px",
      border: "1px solid #EAEAEA",
      shadow: "0 12px 32px rgba(18, 18, 18, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #EAEAEA; border-radius: 8px; box-shadow: 0 12px 32px rgba(18, 18, 18, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作按钮（Get Started）",
      targetEn: "Primary Cobalt Button",
      restBg: "#3141F5",
      restBorder: "#3141F5",
      restColor: "#FFFFFF",
      hoverBg: "#2433D6",
      hoverBorder: "#2433D6",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".outline-btn { background: #3141F5; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.outline-btn:hover { background: #2433D6; }"
    },
    {
      targetZh: "导航文本链接",
      targetEn: "Header Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#5E6573",
      hoverBg: "#F4F7FA",
      hoverBorder: "transparent",
      hoverColor: "#121212",
      transition: "150ms ease",
      cssSnippet:
        ".outline-link { color: #5E6573; border-radius: 4px; transition: color 150ms ease, background-color 150ms ease; }\n.outline-link:hover { color: #121212; background: #F4F7FA; }"
    }
  ]
};
