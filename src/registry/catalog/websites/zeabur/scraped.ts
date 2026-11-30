import type { CatalogScrapedData } from "@/core/design-md";

export const zeaburScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1290px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zeabur.com/",
      desktopImg: "/catalog/zeabur/pages/home-desktop.jpg",
      mobileImg: "/catalog/zeabur/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫黑竖线网格首屏与 AI 代理部署框",
          nameEn: "Dark Grid Hero & AI DevOps Prompt Bar",
          layoutZh: "通告条 + 导航 + 64px 居中主屏",
          layoutEn: "Banner + Nav + 64px Hero",
          noteZh: "#18181B 深锌黑画布配极淡垂直结构线、64px Geist Sans 500 标题、带 #5A24A8 内凹底边的高饱和电光紫（#7D36EC）4px 主按钮与底部 Ask Zeabur Agent 指令栏。",
          noteEn: "Deep #18181B zinc canvas with subtle vertical gridlines, 64px Geist Sans headline, bevel-bottomed #7D36EC violet 4px buttons, and bottom AI DevOps prompt input.",
          bounds: {
            desktop: { topPct: 0, heightPct: 48.23 },
            mobile: { topPct: 0, heightPct: 46.67 }
          }
        },
        {
          index: "02",
          nameZh: "零圆角深灰能力卡片矩阵",
          nameEn: "Zero-Radius Dark Infrastructure Cards",
          layoutZh: "多列 0px 细框模块",
          layoutEn: "Multi-Col 0px Bordered Cards",
          noteZh: "#1A1A1A 深炭卡片配 1px #322D3C 紫灰细描边，拆解服务器租用、一键部署服务与邮件基础设施能力。",
          noteEn: "Flat #1A1A1A cards outlined in 1px #322D3C muted-violet hairlines covering server provisioning, service deploys, and email routing.",
          bounds: {
            desktop: { topPct: 48.23, heightPct: 43.59 },
            mobile: { topPct: 46.67, heightPct: 41.62 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑多栏开发者页脚",
          nameEn: "Dark Developer Sitemap Footer",
          layoutZh: "品牌标 + 多栏链接",
          layoutEn: "Logo + Multi-Column Links",
          noteZh: "收束全页深锌黑画布，呈现文档、状态页、社群与合规条款入口。",
          noteEn: "Dark multi-column footer linking docs, status, community, and legal pages.",
          bounds: {
            desktop: { topPct: 91.82, heightPct: 8.18 },
            mobile: { topPct: 88.29, heightPct: 11.71 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://zeabur.com/pricing",
      desktopImg: "/catalog/zeabur/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/zeabur/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "弹性规模计费首屏",
          nameEn: "Start Simple, Scale Pricing Hero",
          layoutZh: "居中标题 + 周期切换",
          layoutEn: "Centered Hero + Toggle",
          noteZh: "突出随业务平滑成长的轻量开发者友好计费模型。",
          noteEn: "Highlights simple developer-friendly pricing that scales linearly.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.74 },
            mobile: { topPct: 0, heightPct: 5.69 }
          }
        },
        {
          index: "02",
          nameZh: "亚太与全球云商区域套餐卡",
          nameEn: "Regional Cloud Provider Tiers",
          layoutZh: "多列紫框套餐卡片",
          layoutEn: "Multi-Col Violet-Bordered Cards",
          noteZh: "并排呈现共享集群与 AWS / DigitalOcean 亚太专属节点月费档位。",
          noteEn: "Displays shared clusters alongside dedicated AWS and DigitalOcean regional server plans.",
          bounds: {
            desktop: { topPct: 8.74, heightPct: 21.49 },
            mobile: { topPct: 5.69, heightPct: 35.96 }
          }
        },
        {
          index: "03",
          nameZh: "全量方案功能对比矩阵",
          nameEn: "Compare Plans Feature Matrix",
          layoutZh: "细线多列对账表",
          layoutEn: "Hairline Comparison Table",
          noteZh: "按算力额度、构建并发、自定义域名与团队权限分组对照。",
          noteEn: "Detailed feature matrix covering compute quotas, concurrency, custom domains, and team access.",
          bounds: {
            desktop: { topPct: 30.23, heightPct: 45.73 },
            mobile: { topPct: 41.65, heightPct: 33.84 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题解答与暗黑页脚",
          nameEn: "FAQ Accordion & Footer",
          layoutZh: "折叠问答 + 多栏页脚",
          layoutEn: "FAQ + Multi-Col Footer",
          noteZh: "解答用量计费与开源自托管常见疑问，底部接标准暗黑页脚。",
          noteEn: "Billing and quota FAQs closing into the standard dark sitemap footer.",
          bounds: {
            desktop: { topPct: 75.96, heightPct: 24.04 },
            mobile: { topPct: 75.49, heightPct: 24.51 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://zeabur.com/docs",
      desktopImg: "/catalog/zeabur/pages/docs-desktop.jpg",
      mobileImg: "/catalog/zeabur/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档门户吸顶导航栏",
          nameEn: "Docs Sticky Navbar",
          layoutZh: "左标搜索右链接",
          layoutEn: "Logo + Search + Links",
          noteZh: "实测高 64px，提供快速全文搜索与多语言切换入口。",
          noteEn: "Measured 64px documentation top bar with instant search and locale switcher.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.66 },
            mobile: { topPct: 0, heightPct: 3.46 }
          }
        },
        {
          index: "02",
          nameZh: "三栏文档指南正文区",
          nameEn: "3-Column Introduction & Guides",
          layoutZh: "左目录中正文右大纲",
          layoutEn: "Sidebar + Prose + TOC",
          noteZh: "清爽阅读密度配深灰提示框与服务部署快速入门卡片。",
          noteEn: "Readable prose layout with dark callouts and quickstart deployment cards.",
          bounds: {
            desktop: { topPct: 4.66, heightPct: 86.68 },
            mobile: { topPct: 3.46, heightPct: 90.06 }
          }
        },
        {
          index: "03",
          nameZh: "精简文档底部版权条",
          nameEn: "Compact Docs Footer",
          layoutZh: "单行版权与社区链接",
          layoutEn: "Compact Footer Strip",
          noteZh: "轻量化收束文档内容页。",
          noteEn: "Lightweight closing strip for documentation pages.",
          bounds: {
            desktop: { topPct: 91.34, heightPct: 8.66 },
            mobile: { topPct: 93.52, heightPct: 6.48 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://zeabur.com/login",
      desktopImg: "/catalog/zeabur/pages/login-desktop.jpg",
      mobileImg: "/catalog/zeabur/pages/login-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑居中账号鉴权视图",
          nameEn: "Centered Dark Auth View",
          layoutZh: "全屏居中单卡",
          layoutEn: "Full-Viewport Auth Card",
          noteZh: "纯暗黑画布居中排布 GitHub、邮箱与 SSO 一键登录入口。",
          noteEn: "Centered dark sign-in view offering GitHub, email, and SSO authentication.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zeabur-sec-01",
      index: "01",
      nameZh: "暗黑竖线网格首屏与 AI 代理入口",
      nameEn: "Dark Grid Hero & Agent Prompt Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/zeabur/sections/01-div.jpg",
      noteZh: "#18181B 深锌黑底配细竖格线、电光紫 #7D36EC 带内凹底边按钮与 64px Geist Sans 主标题。",
      noteEn: "#18181B zinc canvas with vertical gridlines, bevel-edged #7D36EC violet CTA, and 64px Geist Sans display headline."
    },
    {
      id: "zeabur-sec-02",
      index: "02",
      nameZh: "零圆角服务器与服务部署卡片区",
      nameEn: "Zero-Radius Server & Service Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2596px)",
      img: "/catalog/zeabur/sections/02-article.jpg",
      noteZh: "#1A1A1A 零圆角卡片配 1px #322D3C 紫灰细框，展示自动化运维与托管服务能力。",
      noteEn: "Zero-radius #1A1A1A cards with 1px #322D3C muted-violet hairlines showcasing server rental and managed deploys."
    },
    {
      id: "zeabur-sec-03",
      index: "03",
      nameZh: "深锌黑多栏站点页脚",
      nameEn: "Zinc-Obsidian Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 440px (y: 4942px)",
      img: "/catalog/zeabur/sections/03-footer.jpg",
      noteZh: "440px 高深色多栏导航页脚，结构清晰克制。",
      noteEn: "440px multi-column dark footer closing the page cleanly."
    }
  ],
  measuredColors: [
    { roleZh: "深锌黑曜石主画布", roleEn: "Zinc Obsidian Canvas", cssVar: "--brand-canvas", hex: "#18181B", share: "82.7%" },
    { roleZh: "零圆角深炭卡片面", roleEn: "Flat Charcoal Surface", cssVar: "--brand-surface", hex: "#1A1A1A", share: "10.4%" },
    { roleZh: "抬升次级容器底", roleEn: "Elevated Dark Surface", cssVar: "--brand-elevated", hex: "#212125", share: "3.2%" },
    { roleZh: "暗紫灰结构描边", roleEn: "Muted Violet Border", cssVar: "--brand-border", hex: "#322D3C", share: "1.4%" },
    { roleZh: "纯白高对比主字", roleEn: "Primary White Ink", cssVar: "--brand-ink", hex: "#FFFFFF", share: "1.1%" },
    { roleZh: "中性灰辅助正文", roleEn: "Muted Gray Copy", cssVar: "--brand-muted", hex: "#A0A0A0", share: "0.7%" },
    { roleZh: "电光紫核心强调色", roleEn: "Electric Violet Accent", cssVar: "--brand-accent", hex: "#7D36EC", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "64px",
      weight: "500",
      lineHeight: "80px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "36px",
      weight: "500",
      lineHeight: "40px (1.11)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.11; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "24px",
      weight: "500",
      lineHeight: "30px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "14px",
      weight: "400",
      lineHeight: "22.75px (1.63)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.63; color: #A0A0A0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫立体底边主按钮（Login / Read announcement）",
      targetEn: "Bevel-Bottomed Electric Violet CTA",
      radius: "4px",
      border: "none",
      shadow: "inset 0 -3px 0 0 #5A24A8",
      extra: "height: 40px · padding: 7px 14px · background: #7D36EC",
      cssSnippet: "height: 40px; padding: 7px 14px; border-radius: 4px; background: #7D36EC; color: #FFFFFF; box-shadow: inset 0 -3px 0 0 #5A24A8;"
    },
    {
      targetZh: "零圆角紫灰细框能力卡片",
      targetEn: "Zero-Radius Muted-Violet Card",
      radius: "0px",
      border: "1px solid #322D3C",
      shadow: "none",
      extra: "background: #1A1A1A",
      cssSnippet: "background: #1A1A1A; border: 1px solid #322D3C; border-radius: 0;"
    },
    {
      targetZh: "底部 AI DevOps 指令输入框",
      targetEn: "AI DevOps Prompt Input Bar",
      radius: "4px",
      border: "1px solid #322D3C",
      shadow: "none",
      extra: "background: #141218 · #7D36EC submit key",
      cssSnippet: "background: #141218; border: 1px solid #322D3C; border-radius: 4px; padding: 10px 14px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主行动按钮（Login）",
      targetEn: "Electric Violet Primary CTA",
      restBg: "#7D36EC",
      restBorder: "#5A24A8",
      restColor: "#FFFFFF",
      hoverBg: "#8E4DF2",
      hoverBorder: "#6D28D9",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".zb-cta { background: #7D36EC; color: #FFFFFF; border-radius: 4px; box-shadow: inset 0 -3px 0 0 #5A24A8; transition: background-color 150ms ease; }\n.zb-cta:hover { background: #8E4DF2; }"
    },
    {
      targetZh: "公告微框跳转条",
      targetEn: "Announcement Link Card",
      restBg: "#18181B",
      restBorder: "#322D3C",
      restColor: "#FFFFFF",
      hoverBg: "#1F1D26",
      hoverBorder: "#7D36EC",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".zb-notice { background: #18181B; border: 1px solid #322D3C; transition: border-color 150ms ease; }\n.zb-notice:hover { background: #1F1D26; border-color: #7D36EC; }"
    },
    {
      targetZh: "零圆角特性卡片",
      targetEn: "Zero-Radius Feature Card",
      restBg: "#1A1A1A",
      restBorder: "#322D3C",
      restColor: "#FFFFFF",
      hoverBg: "#212125",
      hoverBorder: "#5A24A8",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".zb-card { background: #1A1A1A; border: 1px solid #322D3C; transition: all 160ms ease; }\n.zb-card:hover { background: #212125; border-color: #5A24A8; }"
    }
  ]
};
