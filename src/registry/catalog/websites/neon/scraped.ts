import type { CatalogScrapedData } from "@/core/design-md";

export const neonScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://neon.com/",
      desktopImg: "/catalog/neon/pages/home-desktop.jpg",
      mobileImg: "/catalog/neon/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑通栏顶栏",
          nameEn: "Pure-Black Top Navbar",
          layoutZh: "纯黑双胶囊",
          layoutEn: "Pill Header",
          noteZh: "高度 64px，纯黑底板配翡翠绿 NEON 几何标、5 项导航、Discord/GitHub 23.4k 星标与描边/纯白双胶囊按钮。",
          noteEn: "64px pure-black bar pairing the #34D59A NEON mark, 5 nav triggers, community counters, and outlined/white pill CTAs.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.58
            },
            mobile: {
              topPct: 0,
              heightPct: 0.58
            }
          }
        },
        {
          index: "02",
          nameZh: "荧光光柱首屏与全栈能力矩阵",
          nameEn: "Emerald Light-Bar Hero & Platform Grid",
          layoutZh: "像素光幕首屏",
          layoutEn: "Light-Bar Hero",
          noteZh: "垂直像素光柱幕布配 56px Inter 紧凑标题与纯白 Get started 胶囊，下方用超大 01 编号展开全栈核心模块。",
          noteEn: "Vertical emerald-spectrum light curtain framing a 56px Inter headline and white pill CTA above 01 Postgres modules.",
          bounds: {
            desktop: {
              topPct: 0.58,
              heightPct: 14.51
            },
            mobile: {
              topPct: 0.58,
              heightPct: 13.64
            }
          }
        },
        {
          index: "03",
          nameZh: "编码代理分支与规模阶梯章节",
          nameEn: "Agent Branching & Scale Tiers (02–03)",
          layoutZh: "编号分栏终端",
          layoutEn: "Indexed Chapters",
          noteZh: "以暗灰巨型序号 02/03 引导，结合竖向泳道图与分支认证终端展现从初创到企业级的演进。",
          noteEn: "Oversized dark numerals (02/03) anchor database branching swimlanes and terminal workflows.",
          bounds: {
            desktop: {
              topPct: 15.09,
              heightPct: 40.53
            },
            mobile: {
              topPct: 14.22,
              heightPct: 35.78
            }
          }
        },
        {
          index: "04",
          nameZh: "薄荷浅底 Lakebase 架构白皮书区",
          nameEn: "Mint-Paper Lakebase Architecture Band",
          layoutZh: "薄荷反色架构",
          layoutEn: "Mint Spec Band",
          noteZh: "全页最醒目的明暗反转带（#E4F1EB 淡薄荷纸底 + 纯黑墨字 + 绿荧光笔划词），展现 Lakebase 计算与存储分离图。",
          noteEn: "Signature light-inversion chapter (#E4F1EB mint paper) housing the Lakebase compute/storage schematic.",
          bounds: {
            desktop: {
              topPct: 55.62,
              heightPct: 24.48
            },
            mobile: {
              topPct: 50,
              heightPct: 24
            }
          }
        },
        {
          index: "05",
          nameZh: "按量计费阶梯与底部转化横幅",
          nameEn: "Usage-Based Economics & Final CTA",
          layoutZh: "按量计费收口",
          layoutEn: "Usage & CTA",
          noteZh: "回归纯黑画布阐述按活跃 CU 计费与自动缩容至零，末尾以简洁双按钮收口。",
          noteEn: "Returns to #000000 to illustrate scale-to-zero CU economics before closing with a dual CTA banner.",
          bounds: {
            desktop: {
              topPct: 80.1,
              heightPct: 16
            },
            mobile: {
              topPct: 74,
              heightPct: 18
            }
          }
        },
        {
          index: "06",
          nameZh: "Databricks 归属声明与四列合规页脚",
          nameEn: "Databricks Attribution & 4-Col Footer",
          layoutZh: "四列合规页脚",
          layoutEn: "4-Col Footer",
          noteZh: "左上标注 Databricks 生态归属，右侧四列涵盖 Company、Resources、Community 与合规列表，左下附绿点运行状态。",
          noteEn: "Left Databricks attribution beside 4 directory columns and a bottom operational status strip.",
          bounds: {
            desktop: {
              topPct: 96.1,
              heightPct: 3.9
            },
            mobile: {
              topPct: 92,
              heightPct: 8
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
      url: "https://neon.com/pricing",
      desktopImg: "/catalog/neon/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/neon/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏",
          nameEn: "Top Navbar",
          layoutZh: "纯黑双胶囊",
          layoutEn: "Pill Header",
          noteZh: "高度 64px，保持与首页一致的纯黑顶栏与白色主胶囊入口。",
          noteEn: "64px pure-black header shared across landing and pricing routes.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.74
            },
            mobile: {
              topPct: 0,
              heightPct: 0.63
            }
          }
        },
        {
          index: "02",
          nameZh: "三档按量套餐与负载下拉估算卡",
          nameEn: "3-Tier Usage Cards & Load Estimator",
          layoutZh: "三列细线定价",
          layoutEn: "3-Col Spec Grid",
          noteZh: "Free / Launch / Scale 三列零圆角 1px 细线并置，中列标以 #34D59A 翠绿眉标与纯白主胶囊，内置交互式负载月费估算器。",
          noteEn: "Sharp 1px hairline 3-column grid for Free, Launch, and Scale with inline workload estimators.",
          bounds: {
            desktop: {
              topPct: 0.74,
              heightPct: 46.68
            },
            mobile: {
              topPct: 0.63,
              heightPct: 49.37
            }
          }
        },
        {
          index: "03",
          nameZh: "全档默认内置能力与计费问答",
          nameEn: "Included Defaults & Billing FAQ",
          layoutZh: "特性与问答",
          layoutEn: "Specs + FAQ",
          noteZh: "列出所有方案自带的 Lakebase Postgres、分支与对象存储配额，衔接折叠 FAQ 与定价 AI 助手横幅。",
          noteEn: "Summarizes features included on every plan followed by an accordion FAQ.",
          bounds: {
            desktop: {
              topPct: 47.42,
              heightPct: 47.6
            },
            mobile: {
              topPct: 50,
              heightPct: 42
            }
          }
        },
        {
          index: "04",
          nameZh: "四列合规页脚",
          nameEn: "4-Column Compliance Footer",
          layoutZh: "四列合规页脚",
          layoutEn: "4-Col Footer",
          noteZh: "统一纯黑四列目录与底部法务状态条。",
          noteEn: "Standard pure-black 4-column sitemap and operational status bar.",
          bounds: {
            desktop: {
              topPct: 95.02,
              heightPct: 4.98
            },
            mobile: {
              topPct: 92,
              heightPct: 8
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://neon.com/docs",
      desktopImg: "/catalog/neon/pages/docs-desktop.webp",
      mobileImg: "/catalog/neon/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档通栏顶栏",
          nameEn: "Docs Top Navbar",
          layoutZh: "文档搜索顶栏",
          layoutEn: "Docs Header",
          noteZh: "高度 64px，集成文档频道导航、快捷键搜索与控制台直达按钮。",
          noteEn: "64px documentation header integrating search trigger and console entry.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.96
            },
            mobile: {
              topPct: 0,
              heightPct: 1.12
            }
          }
        },
        {
          index: "02",
          nameZh: "侧栏目录与框架快速上手卡片",
          nameEn: "Sidebar Tree & Quickstart Cards",
          layoutZh: "树目录指南格",
          layoutEn: "Sidebar + Guides",
          noteZh: "文档中心主动从官网纯黑营销底切换为纯粹白底浅色阅读皮肤（Dark Marketing -> Light Docs），左侧多级文档树配高对比框架接入卡与 MCP 入口。",
          noteEn: "Intentionally switches from Neon's pure-black marketing skin to a crisp pure-white reading theme pairing a left sidebar tree with framework quickstart cards.",
          bounds: {
            desktop: {
              topPct: 1.96,
              heightPct: 84.87
            },
            mobile: {
              topPct: 1.12,
              heightPct: 86.88
            }
          }
        },
        {
          index: "03",
          nameZh: "四列合规页脚",
          nameEn: "4-Column Compliance Footer",
          layoutZh: "四列合规页脚",
          layoutEn: "4-Col Footer",
          noteZh: "延续官网标准四列目录与状态底栏。",
          noteEn: "Consistent 4-column footer and status line.",
          bounds: {
            desktop: {
              topPct: 86.83,
              heightPct: 13.17
            },
            mobile: {
              topPct: 88,
              heightPct: 12
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/docs/changelog",
      url: "https://neon.com/docs/changelog",
      desktopImg: "/catalog/neon/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/neon/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档通栏顶栏",
          nameEn: "Docs Top Navbar",
          layoutZh: "文档搜索顶栏",
          layoutEn: "Docs Header",
          noteZh: "高度 64px，与文档中心共用顶部导航。",
          noteEn: "64px header shared with the Neon Docs hub.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.7
            },
            mobile: {
              topPct: 0,
              heightPct: 0.54
            }
          }
        },
        {
          index: "02",
          nameZh: "按日期纵排的平台演进与 Postgres 更新流",
          nameEn: "Chronological Release & Postgres Stream",
          layoutZh: "日期发布日志",
          layoutEn: "Release Stream",
          noteZh: "延续 /docs 纯白浅色文档皮肤以便长文代码阅读，按发布时间倒序展示 AI Gateway 与 Postgres 19 升级动态。",
          noteEn: "Shares the crisp white /docs reading theme for long-form code readability, presenting reverse-chronological AI Gateway and Postgres 19 updates.",
          bounds: {
            desktop: {
              topPct: 0.7,
              heightPct: 94.6
            },
            mobile: {
              topPct: 0.54,
              heightPct: 91.46
            }
          }
        },
        {
          index: "03",
          nameZh: "四列合规页脚",
          nameEn: "4-Column Compliance Footer",
          layoutZh: "四列合规页脚",
          layoutEn: "4-Col Footer",
          noteZh: "与全站一致的四列合规目录页脚。",
          noteEn: "Consistent 4-column compliance footer.",
          bounds: {
            desktop: {
              topPct: 95.3,
              heightPct: 4.7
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
      id: "neon-sec-01",
      index: "01",
      nameZh: "纯黑顶栏与双胶囊行动组",
      nameEn: "Pure-Black Header & Dual Pill CTAs",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/neon/sections/01-header.webp",
      noteZh: "实测高度 64px，#000000 底板配 #34D59A 翡翠绿几何 N 标、Discord/GitHub 数值以及全圆角描边 Log in / 纯白 Sign up 胶囊。",
      noteEn: "Measured 64px #000000 navbar pairing the #34D59A geometric mark, community stars, outlined Log in, and white Sign up pill."
    },
    {
      id: "neon-sec-02",
      index: "02",
      nameZh: "竖向像素光幕与 Lakebase 首屏",
      nameEn: "Vertical Pixel-Light Hero & Dual Pills",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/neon/sections/02-hero.webp",
      noteZh: "翠绿与暖白竖向像素光柱自顶垂落，衬托左对齐 56px Inter 负字距大标题（-0.04em）与 44px 高黑白双胶囊按钮。",
      noteEn: "Emerald-and-white vertical pixel light curtain above a tight 56px Inter headline and black/white pill CTAs."
    },
    {
      id: "neon-sec-03",
      index: "03",
      nameZh: "巨型编号 02 与编码代理分支泳道",
      nameEn: "Oversized Index 02 & Agent Branching",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1735px)",
      img: "/catalog/neon/sections/03-section.webp",
      noteZh: "左侧巨型低对比 02 章节编号配 3 项折叠特性说明，右侧以极细竖向轨道与暗卡演绎数据库即时分支。",
      noteEn: "Oversized low-contrast 02 chapter numeral beside 3 feature disclosures and vertical hairline branching tracks."
    },
    {
      id: "neon-sec-04",
      index: "04",
      nameZh: "薄荷纸反色 Lakebase 架构解析带",
      nameEn: "Mint-Paper Inverted Lakebase Schematic",
      selector: "<section>",
      bbox: "1440 × 820px (y: 6140px)",
      img: "/catalog/neon/sections/04-section.webp",
      noteZh: "全宽切换至 #E4F1EB 淡薄荷纸底板，纯黑宣言中用绿色荧光底标注关键词，下方展开交互式计算存储分离架构图。",
      noteEn: "Full-bleed #E4F1EB mint-paper inversion with green-highlighted manifesto keywords above an interactive compute/storage diagram."
    },
    {
      id: "neon-sec-05",
      index: "05",
      nameZh: "零圆角细线三档按量定价矩阵",
      nameEn: "Sharp Hairline 3-Tier Usage Pricing",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 420px)",
      img: "/catalog/neon/sections/05-pricing-tiers.webp",
      noteZh: "纯黑底板上以 1px 暗灰直线分隔 Free / Launch / Scale 三列，内置下拉负载估算器与绿点规格清单。",
      noteEn: "Pure-black 1px hairline 3-column pricing table with inline workload spend selectors and emerald-bulleted specs."
    },
    {
      id: "neon-sec-06",
      index: "06",
      nameZh: "Databricks 生态归属与合规页脚",
      nameEn: "Databricks Attribution & Compliance Footer",
      selector: "<footer>",
      bbox: "1440 × 430px (y: 10609px)",
      img: "/catalog/neon/sections/06-footer.webp",
      noteZh: "四列高密度目录突出 ISO 27001 / SOC 2 / HIPAA 合规资质，底部细线下方独立呈现绿点系统运行状态。",
      noteEn: "4-column footer foregrounding ISO/SOC2/HIPAA compliance links above a hairline-separated green operational status strip."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主画布",
      roleEn: "Pure Black Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "67.5%"
    },
    {
      roleZh: "反色章节薄荷纸底",
      roleEn: "Inverted Mint Paper",
      cssVar: "--brand-mint-paper",
      hex: "#E4F1EB",
      share: "15.2%"
    },
    {
      roleZh: "暗炭卡片表面",
      roleEn: "Charcoal Card Surface",
      cssVar: "--brand-surface",
      hex: "#18191B",
      share: "10.9%"
    },
    {
      roleZh: "内嵌控制台次底",
      roleEn: "Embedded Console Surface",
      cssVar: "--brand-elevated",
      hex: "#151617",
      share: "4.8%"
    },
    {
      roleZh: "翡翠绿品牌焦点色",
      roleEn: "Neon Emerald Accent",
      cssVar: "--brand-accent",
      hex: "#34D59A",
      share: "0.5%"
    },
    {
      roleZh: "纯白主标题与胶囊",
      roleEn: "Pure White Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "次级正文冷灰墨色",
      roleEn: "Muted Cool Gray Ink",
      cssVar: "--brand-muted",
      hex: "#94979E",
      share: "0.3%"
    },
    {
      roleZh: "描边胶囊与细线框",
      roleEn: "Hairline Pill Border",
      cssVar: "--brand-border",
      hex: "#61646B",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "400",
      lineHeight: "63px (1.13)",
      tracking: "-2.24px (-0.04em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.125; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "400",
      lineHeight: "49.5px (1.13)",
      tracking: "-1.76px (-0.04em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 44px; font-weight: 400; line-height: 1.125; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "22.5px (1.25)",
      tracking: "-0.36px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.25; letter-spacing: -0.02em; color: #94979E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; letter-spacing: 0.06em; text-transform: uppercase; color: #94979E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏纯白主胶囊按钮（Get started）",
      targetEn: "Primary White Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 28px · bg: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 28px; border-radius: 9999px; background: #FFFFFF; color: #1A1A1A; border: none;"
    },
    {
      targetZh: "首屏描边次胶囊按钮（Read the docs）",
      targetEn: "Secondary Hairline Pill CTA",
      radius: "9999px",
      border: "1px solid #61646B",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px · bg: transparent",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 9999px; background: transparent; color: #FFFFFF; border: 1px solid #61646B;"
    },
    {
      targetZh: "纯黑通栏顶栏与定价细线格",
      targetEn: "Pure-Black Header & Pricing Grid",
      radius: "0px",
      border: "1px solid #303236",
      shadow: "none",
      extra: "header: 64px · container: 1280px",
      cssSnippet: "height: 64px; background: #000000; border-bottom: 1px solid #18191B;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏主胶囊按钮（Get started）",
      targetEn: "Primary White Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#1A1A1A",
      restColor: "#1A1A1A",
      hoverBg: "#C9CBCF",
      hoverBorder: "#1A1A1A",
      hoverColor: "#1A1A1A",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".neon-btn-primary { background: #FFFFFF; color: #1A1A1A; border-radius: 9999px; transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.neon-btn-primary:hover { background: #C9CBCF; }"
    },
    {
      targetZh: "描边次按钮（Read the docs / Log in）",
      targetEn: "Outlined Secondary Pill Button",
      restBg: "#000000",
      restBorder: "#61646B",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".neon-btn-outline { background: transparent; color: #FFFFFF; border: 1px solid #61646B; border-radius: 9999px; transition: border-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.neon-btn-outline:hover { border-color: #FFFFFF; }"
    },
    {
      targetZh: "顶栏注册胶囊（Sign up）",
      targetEn: "Header Sign Up Pill",
      restBg: "#FFFFFF",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#C9CBCF",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".neon-nav-cta { height: 36px; padding: 0 18px; background: #FFFFFF; color: #000000; border-radius: 9999px; transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.neon-nav-cta:hover { background: #C9CBCF; }"
    }
  ]
};
