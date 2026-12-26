import type { CatalogScrapedData } from "@/core/design-md";

export const frontScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://front.com/",
      desktopImg: "/catalog/front/pages/home-desktop.jpg",
      mobileImg: "/catalog/front/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深梅紫透明顶部导航栏",
          nameEn: "Deep Plum Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px（桌面）/ 96px（移动），融于 #300C41 深梅紫首屏，承载 Front 标识、菜单与行动按钮。",
          noteEn: "80px desktop / 96px mobile header sitting transparently over deep plum #300C41.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.69 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "多人协同首屏、AI 能力与页脚",
          nameEn: "Hero, AI Agents & Sitemap",
          layoutZh: "紫白交替",
          layoutEn: "Plum + White",
          noteZh: "以深梅紫英雄视频领衔，紫白交替展开共享收件箱、AI 代理自动化、客户案例与完整多列页脚。",
          noteEn: "Alternates rich plum showcase bands with crisp white proof grids, integrations, and full footer.",
          bounds: {
            desktop: { topPct: 0.69, heightPct: 99.31 },
            mobile: { topPct: 0.73, heightPct: 99.27 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/whats-new",
      url: "https://front.com/whats-new",
      desktopImg: "/catalog/front/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/front/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "新特性发布时间线流",
          nameEn: "Release Timeline Feed",
          layoutZh: "卡片时间线",
          layoutEn: "Update Feed",
          noteZh: "浅紫描边卡片配实机界面截屏，清晰记录 AI 与协同工作流重要迭代。",
          noteEn: "Lavender-rimmed update cards with UI previews cataloging recent product launches.",
          bounds: {
            desktop: { topPct: 0, heightPct: 87.51 },
            mobile: { topPct: 0, heightPct: 79.26 }
          }
        },
        {
          index: "02",
          nameZh: "深梅紫全站站点地图页脚",
          nameEn: "Deep Plum Sitemap Footer",
          layoutZh: "暗紫页脚",
          layoutEn: "Plum Footer",
          noteZh: "全幅深梅紫收尾区整合多列产品链接与品牌标识。",
          noteEn: "Full-bleed deep-plum sitemap footer matching the homepage.",
          bounds: {
            desktop: { topPct: 87.51, heightPct: 12.49 },
            mobile: { topPct: 79.26, heightPct: 20.74 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product",
      url: "https://front.com/product",
      desktopImg: "/catalog/front/pages/features-desktop.jpg",
      mobileImg: "/catalog/front/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一的 80px（桌面）/ 96px（移动）顶栏导航。",
          noteEn: "Consistent 80px desktop / 96px mobile navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "产品能力矩阵与页脚",
          nameEn: "Product Capabilities & Footer",
          layoutZh: "紫白分段",
          layoutEn: "Feature Tour",
          noteZh: "系统讲解共享收件箱、AI 质检、跨部门路由、SLA 仪表盘与完整页脚。",
          noteEn: "Details shared inbox workflows, AI QA, cross-team routing, analytics, and sitemap footer.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 99.33 },
            mobile: { topPct: 0.69, heightPct: 99.31 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "front-sec-01",
      index: "01",
      nameZh: "深梅紫顶部导航栏",
      nameEn: "Deep Plum Navbar",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/front/sections/01-header.webp",
      noteZh: "透明顶栏与 #300C41 深梅紫背景无缝衔接，搭配荧光黄绿焦点按钮。",
      noteEn: "Seamless 80px header over #300C41 pairing crisp white nav links with lime-accent CTAs."
    },
    {
      id: "front-sec-02",
      index: "02",
      nameZh: "皇家梅紫首屏英雄区",
      nameEn: "Plum Hero & Video Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/front/sections/02-hero.webp",
      noteZh: "43px Suisse Intl 紧凑标题搭配 #DEE948 按钮与居中产品视频窗口。",
      noteEn: "43px refined headline paired with #DEE948 accent button and framed video showcase."
    },
    {
      id: "front-sec-03",
      index: "03",
      nameZh: "跨团队客户协作演示",
      nameEn: "Cross-Team Inbox Demo",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2600px)",
      img: "/catalog/front/sections/03-teams.webp",
      noteZh: "深梅紫与洁净白卡片穿插，直观呈现多部门协同回复客户工单。",
      noteEn: "Contrasting white inbox UI panels over rich plum demonstrating multiplayer ticket resolution."
    },
    {
      id: "front-sec-04",
      index: "04",
      nameZh: "AI 代理自动化工作流",
      nameEn: "AI Agents Automation",
      selector: "<section>",
      bbox: "1440 × 900px (y: 4800px)",
      img: "/catalog/front/sections/04-ai.webp",
      noteZh: "突出自动化规则、智能草稿建议与人工审阅无缝切换。",
      noteEn: "Highlights AI drafting, automated routing rules, and human-in-the-loop quality checks."
    },
    {
      id: "front-sec-05",
      index: "05",
      nameZh: "集成生态与客户证言",
      nameEn: "Integrations & Case Studies",
      selector: "<section>",
      bbox: "1440 × 900px (y: 8000px)",
      img: "/catalog/front/sections/05-integrations.webp",
      noteZh: "整洁生态应用图标墙与真实客服团队成效引用卡。",
      noteEn: "Structured integration logo grid alongside measurable customer support case studies."
    },
    {
      id: "front-sec-06",
      index: "06",
      nameZh: "深梅紫全宽站点地图页脚",
      nameEn: "Deep Plum Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 1364px (y: 10200px)",
      img: "/catalog/front/sections/06-footer.webp",
      noteZh: "饱满的 #300C41 紫底完整承接多栏导航与合规认证标识。",
      noteEn: "Rich #300C41 footer unifying multi-column links, compliance seals, and brand wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局深梅紫画布主色",
      roleEn: "Deep Plum Canvas",
      cssVar: "--brand-canvas",
      hex: "#300C41",
      share: "36.1%"
    },
    {
      roleZh: "纯净白内容交替面",
      roleEn: "Pure White Band",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "42.5%"
    },
    {
      roleZh: "皇家紫渐变过渡面",
      roleEn: "Royal Violet Surface",
      cssVar: "--brand-elevated",
      hex: "#5B1F76",
      share: "5.5%"
    },
    {
      roleZh: "荧光柠黄主强调色",
      roleEn: "Electric Lime Accent",
      cssVar: "--brand-accent",
      hex: "#DEE948",
      share: "0.5%"
    },
    {
      roleZh: "霜紫柔和标题文字",
      roleEn: "Lavender White Ink",
      cssVar: "--brand-ink",
      hex: "#F8F1FE",
      share: "hero"
    },
    {
      roleZh: "深炭黑浅底正文",
      roleEn: "Charcoal Light-Band Ink",
      cssVar: "--brand-muted",
      hex: "#1C1E20",
      share: "356 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Plus Jakarta Sans",
      size: "43px",
      weight: "500",
      lineHeight: "52px (1.21)",
      tracking: "-0.75px (-0.017em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 43px; font-weight: 500; line-height: 52px; letter-spacing: -0.017em; color: #F8F1FE;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Plus Jakarta Sans",
      size: "30px",
      weight: "500",
      lineHeight: "36px (1.20)",
      tracking: "-0.45px (-0.015em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 30px; font-weight: 500; line-height: 36px; letter-spacing: -0.015em; color: #0D1D39;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 20px; color: #1C1E20;"
    },
    {
      level: "UI Meta & Tag",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.02em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光黄绿主行动按钮",
      targetEn: "Electric Lime CTA",
      radius: "8px",
      border: "1px solid #DEE948",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 8px; background: #DEE948; color: #1C1E20; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "紫白交替界面预览窗",
      targetEn: "Inbox Preview Frame",
      radius: "12px",
      border: "1px solid #E2DCF6",
      shadow: "0 12px 32px rgba(48, 12, 65, 0.16)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2DCF6; border-radius: 12px; box-shadow: 0 12px 32px rgba(48, 12, 65, 0.16);"
    },
    {
      targetZh: "顶部导航栏",
      targetEn: "Global Top Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 80px",
      cssSnippet:
        "height: 80px; background: #300C41; display: flex; align-items: center;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光黄绿主按钮",
      targetEn: "Lime Primary Button",
      restBg: "#DEE948",
      restBorder: "#DEE948",
      restColor: "#1C1E20",
      hoverBg: "#CFD93A",
      hoverBorder: "#CFD93A",
      hoverColor: "#1C1E20",
      transition: "150ms ease",
      cssSnippet:
        ".front-btn { background: #DEE948; color: #1C1E20; border-radius: 8px; transition: background-color 150ms ease; }\n.front-btn:hover { background: #CFD93A; }"
    },
    {
      targetZh: "深梅紫区块导航链接",
      targetEn: "Plum Nav Link Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#F8F1FE",
      hoverBg: "rgba(255, 255, 255, 0.08)",
      hoverBorder: "transparent",
      hoverColor: "#DEE948",
      transition: "150ms ease",
      cssSnippet:
        ".front-nav-link { color: #F8F1FE; border-radius: 6px; transition: color 150ms ease, background-color 150ms ease; }\n.front-nav-link:hover { color: #DEE948; background: rgba(255, 255, 255, 0.08); }"
    }
  ]
};
