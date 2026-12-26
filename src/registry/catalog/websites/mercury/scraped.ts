import type { CatalogScrapedData } from "@/core/design-md";

export const mercuryScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mercury.com/",
      desktopImg: "/catalog/mercury/pages/home-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段式顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 72px，顶部透明悬浮导航条排列 Mercury 涡旋标识、六项导航与钴蓝 Open account 胶囊。",
          noteEn: "Measured 72px transparent top navigation bar with brand mark, primary links, and cobalt pill CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.68
            },
            mobile: {
              topPct: 0,
              heightPct: 0.47
            }
          }
        },
        {
          index: "02",
          nameZh: "核心首屏与视觉焦点",
          nameEn: "Primary Hero & Visual Anchor",
          layoutZh: "山谷首屏胶囊",
          layoutEn: "Cinematic Hero",
          noteZh: "全幅山谷晨雾桌面实景衬托居中排版与玻璃态单行邮箱胶囊转化条。",
          noteEn: "Misty mountain desk photography anchoring centered display copy and glass email-plus-CTA pill bar.",
          bounds: {
            desktop: {
              topPct: 0.68,
              heightPct: 26.32
            },
            mobile: {
              topPct: 0.47,
              heightPct: 24.53
            }
          }
        },
        {
          index: "03",
          nameZh: "核心能力展示与交互卡片",
          nameEn: "Core Capabilities & Interactive Cards",
          layoutZh: "暗卡功能矩阵",
          layoutEn: "Feature Grid",
          noteZh: "通过深靛灰暗底卡片与财务实景面板有序展开公司卡、自动入账与发票付款工作流。",
          noteEn: "Presents virtual cards, automated bill pay, and banking UI frames on cool indigo-charcoal cards.",
          bounds: {
            desktop: {
              topPct: 27,
              heightPct: 33
            },
            mobile: {
              topPct: 25,
              heightPct: 32
            }
          }
        },
        {
          index: "04",
          nameZh: "深度架构、生态集成与客户验证",
          nameEn: "Architecture, Ecosystem & Social Proof",
          layoutZh: "客户背书模块",
          layoutEn: "Customer Proof",
          noteZh: "结合 Supabase 等创始人证言与企业司库收益率图表强化金融可信度。",
          noteEn: "Combines founder quotes, logo proof strip, and automated treasury yield controls.",
          bounds: {
            desktop: {
              topPct: 60,
              heightPct: 33.33
            },
            mobile: {
              topPct: 57,
              heightPct: 32
            }
          }
        },
        {
          index: "05",
          nameZh: "底部转化收口与多列目录页脚",
          nameEn: "Closing CTA & Multi-Column Footer",
          layoutZh: "多列暗色页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "深色多列站点地图涵盖企业银行业务、资金工具、开发者 API 与 FDIC 合规注解。",
          noteEn: "Dark multi-column sitemap footer covering banking, treasury, developer APIs, and compliance.",
          bounds: {
            desktop: {
              topPct: 93.33,
              heightPct: 6.67
            },
            mobile: {
              topPct: 89,
              heightPct: 11
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://mercury.com/pricing",
      desktopImg: "/catalog/mercury/pages/pricing-desktop.webp",
      mobileImg: "/catalog/mercury/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用三段顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.4
            },
            mobile: {
              topPct: 0,
              heightPct: 1.0
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "套餐对比矩阵",
          layoutEn: "Plan Matrix",
          noteZh: "并置 Mercury / Plus / Pro 三档权益，配折叠细线目录清晰列示银行与司库费率。",
          noteEn: "Compares Mercury, Plus, and Pro tiers alongside an expandable 1px hairline feature comparison.",
          bounds: {
            desktop: {
              topPct: 1.4,
              heightPct: 84.8
            },
            mobile: {
              topPct: 1.0,
              heightPct: 77.76
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列统一页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一深色多列页脚架构与合规免责说明。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 86.2,
              heightPct: 13.8
            },
            mobile: {
              topPct: 78.76,
              heightPct: 21.24
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/releases",
      url: "https://mercury.com/releases",
      desktopImg: "/catalog/mercury/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用三段顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.8
            },
            mobile: {
              topPct: 0,
              heightPct: 0.76
            }
          }
        },
        {
          index: "02",
          nameZh: "更新日志主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "季度发布流",
          layoutEn: "Release Feed",
          noteZh: "按季度归档 Bill Pay、Personal Banking 与财税自动化更新条目。",
          noteEn: "Chronological release stream highlighting Bill Pay, cards, and accounting upgrades.",
          bounds: {
            desktop: {
              topPct: 0.8,
              heightPct: 91.35
            },
            mobile: {
              topPct: 0.76,
              heightPct: 85.24
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列统一页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 92.15,
              heightPct: 7.85
            },
            mobile: {
              topPct: 86,
              heightPct: 14
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/personal-banking",
      url: "https://mercury.com/personal-banking",
      desktopImg: "/catalog/mercury/pages/docs-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用三段顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.59
            },
            mobile: {
              topPct: 0,
              heightPct: 0.51
            }
          }
        },
        {
          index: "02",
          nameZh: "产品特性主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "个人银行流",
          layoutEn: "Product Showcase",
          noteZh: "从高息储蓄、多账户归集到隐私风控完整展示个人金融产品体验。",
          noteEn: "Interactive walkthrough of personal checking, savings yield, and security workflows.",
          bounds: {
            desktop: {
              topPct: 0.59,
              heightPct: 93.64
            },
            mobile: {
              topPct: 0.51,
              heightPct: 91.49
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列统一页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 94.23,
              heightPct: 5.77
            },
            mobile: {
              topPct: 92,
              heightPct: 8
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mercury-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/mercury/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 72px，透明悬浮底配涡旋徽标、导航链接及钴蓝 Open account 胶囊按钮。",
      noteEn: "Measured 72px translucent top bar organizing the emblem mark, navigation links, and cobalt CTA."
    },
    {
      id: "mercury-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 72px)",
      img: "/catalog/mercury/sections/02-hero.webp",
      nameZh: "电影山谷首屏与邮箱胶囊转化条",
      nameEn: "Valley Hero & Glass Email Pill",
      noteZh: "山谷自然办公实景视觉焦点搭配单行玻璃胶囊邮箱输入与 #5266EB 主按钮。",
      noteEn: "Natural mountain-desk visual anchor paired with a clean single-row glass email pill and cobalt CTA."
    },
    {
      id: "mercury-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 393px (y: 1850px)",
      img: "/catalog/mercury/sections/03-section.webp",
      nameZh: "创业者信任宣言与品牌徽标跑马灯",
      nameEn: "Founder Trust Copy & Logo Strip",
      noteZh: "在 #171721 深靛灰底板上以高对比居中标题引领 Supabase、Linear、Lovable 等标志队列。",
      noteEn: "Centered editorial trust statement above monochrome partner wordmarks on #171721 charcoal."
    },
    {
      id: "mercury-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2300px)",
      img: "/catalog/mercury/sections/04-section.webp",
      nameZh: "IO 虚拟卡与 AI 账单自动支付双卡区",
      nameEn: "IO Virtual Cards & Bill Pay Bento",
      noteZh: "暖砂表面圆角框内悬浮精修产品特写，清晰演示发卡与 AI 自动对账。",
      noteEn: "Clean two-column product feature cards framing the IO credit card and AI bill-pay flows."
    },
    {
      id: "mercury-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 120px)",
      img: "/catalog/mercury/sections/05-pricing-tiers.webp",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing Tiers & Plan Comparison",
      noteZh: "透明展示 Mercury ($0)、Plus ($29.90) 与 Pro ($299) 三档套餐及年付开关，无底部浮窗遮挡。",
      noteEn: "Cleanly presents Mercury, Plus, and Pro plan cards with annual toggle above hairline feature rows."
    },
    {
      id: "mercury-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 709px (y: 9920px)",
      img: "/catalog/mercury/sections/06-footer.webp",
      nameZh: "八组双排深色站点地图页脚",
      nameEn: "8-Group Obsidian Sitemap Footer",
      noteZh: "结构化两排八组垂直链接阵列收束整页动线，保证极高可读性与金融品牌秩序感。",
      noteEn: "Structured two-row 8-column dark sitemap organizing product, finance-ops, and legal directories."
    }
  ],
  measuredColors: [
    {
      roleZh: "黑曜靛深色主画布",
      roleEn: "Obsidian Indigo Canvas",
      cssVar: "--brand-canvas",
      hex: "#171721",
      share: "93.5%"
    },
    {
      roleZh: "深靛灰一级卡片面",
      roleEn: "Deep Indigo Surface",
      cssVar: "--brand-surface",
      hex: "#1E1E2A",
      share: "5.6%"
    },
    {
      roleZh: "浮层面板次级深灰",
      roleEn: "Elevated Panel Surface",
      cssVar: "--brand-elevated",
      hex: "#272735",
      share: "0.3%"
    },
    {
      roleZh: "雾灰蓝细边框与次级钮",
      roleEn: "Muted Slate Border",
      cssVar: "--brand-border",
      hex: "#AFB2CE",
      share: "0.2%"
    },
    {
      roleZh: "象牙白主文本墨色",
      roleEn: "Alabaster Ink",
      cssVar: "--brand-ink",
      hex: "#EDEDF3",
      share: "0.2%"
    },
    {
      roleZh: "钴蓝胶囊主行动色",
      roleEn: "Cobalt Pill Primary",
      cssVar: "--brand-accent",
      hex: "#5266EB",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "arcadiaDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "49.3px",
      weight: "480",
      lineHeight: "54.3px (1.10)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 49px; font-weight: 500; line-height: 1.1; color: #EDEDF3;"
    },
    {
      level: "H2 Section",
      detectedFamily: "arcadiaDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "42px",
      weight: "480",
      lineHeight: "48.3px (1.15)",
      tracking: "0.42px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 42px; font-weight: 500; line-height: 1.15; letter-spacing: 0.42px; color: #EDEDF3;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "arcadia",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #EDEDF3;"
    },
    {
      level: "Body Copy",
      detectedFamily: "arcadia",
      freeAlternative: "Inter",
      size: "18px",
      weight: "480",
      lineHeight: "24.3px (1.35)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.35; color: #C3C3CC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝全圆角主开户按钮（Open account）",
      targetEn: "Cobalt Pill Primary CTA",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 146px · height: 40px · bg: #5266EB",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 32px; background: #5266EB; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "半透明雾面次级胶囊钮（Contact sales）",
      targetEn: "Frosted Pill Secondary CTA",
      radius: "40px",
      border: "1px solid rgba(175,178,206,0.35)",
      shadow: "none",
      extra: "width: 147px · height: 40px · backdrop blur",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 40px; background: rgba(175,178,206,0.22); color: #EDEDF3; border: 1px solid rgba(175,178,206,0.35);"
    },
    {
      targetZh: "72px 黑曜靛全局顶栏",
      targetEn: "72px Obsidian Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · bg: #171721",
      cssSnippet: "height: 72px; background: #171721; color: #EDEDF3;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主按钮（Open account）",
      targetEn: "Cobalt Primary CTA",
      restBg: "#5266EB",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#4355D6",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".mercury-cta { background: #5266EB; color: #FFFFFF; border-radius: 32px; transition: background-color 300ms cubic-bezier(0,0,0.2,1); }\n.mercury-cta:hover { background: #4355D6; }"
    },
    {
      targetZh: "磨砂次级按钮（Contact sales）",
      targetEn: "Frosted Secondary CTA",
      restBg: "rgba(175,178,206,0.22)",
      restBorder: "rgba(175,178,206,0.35)",
      restColor: "#EDEDF3",
      hoverBg: "rgba(175,178,206,0.34)",
      hoverBorder: "#AFB2CE",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".mercury-ghost { background: rgba(175,178,206,0.22); color: #EDEDF3; border: 1px solid rgba(175,178,206,0.35); border-radius: 40px; }\n.mercury-ghost:hover { background: rgba(175,178,206,0.34); }"
    }
  ]
};
