import type { CatalogScrapedData } from "@/core/design-md";

export const supabaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://supabase.com/",
      desktopImg: "/catalog/supabase/pages/home-desktop.jpg",
      mobileImg: "/catalog/supabase/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白吸顶主导航栏",
          nameEn: "Crisp Light Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，左侧翠绿闪电标与 6 项主导航，右侧呈现 GitHub Star 计数、白底 Sign in 与 #0E7E4E 翡翠绿主行动按钮。",
          noteEn: "64px height with emerald bolt mark and 6 links left; GitHub star badge, white Sign in, and #0E7E4E primary CTA right.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.88
            },
            mobile: {
              topPct: 0,
              heightPct: 3.21
            }
          }
        },
        {
          index: "02",
          nameZh: "双栏首屏宣言与绿白行动钮",
          nameEn: "Split Hero Manifesto & Dual CTAs",
          layoutZh: "左主标题右导语",
          layoutEn: "2-Col Editorial Hero",
          noteZh: "左侧 46px Manrope 双色主标题（黑字接翡翠绿 Scale to millions）配双圆角行动钮，右侧 16px 中性灰导语概括全栈 Postgres 能力。",
          noteEn: "Left 46px Manrope split-tone headline (black + emerald green) with 8px-radius CTAs; right 16px neutral gray platform summary.",
          bounds: {
            desktop: {
              topPct: 1.88,
              heightPct: 4.99
            },
            mobile: {
              topPct: 3.21,
              heightPct: 4.99
            }
          }
        },
        {
          index: "03",
          nameZh: "六大核心能力便当格与客户墙",
          nameEn: "6-Card Core Capability Bento & Logos",
          layoutZh: "3 列便当卡 + 标志带",
          layoutEn: "3-Col Bento + Logos",
          noteZh: "纯白圆角细框卡片按 Postgres、Auth、Edge Functions、Storage、Realtime、Vector 分排，内置线框插图与等宽命令行标签。",
          noteEn: "Crisp 1px-bordered white cards for Postgres, Auth, Edge Functions, Storage, Realtime, and Vector featuring monochrome line art and CLI snippets.",
          bounds: {
            desktop: {
              topPct: 6.87,
              heightPct: 15.33
            },
            mobile: {
              topPct: 8.2,
              heightPct: 13.61
            }
          }
        },
        {
          index: "04",
          nameZh: "控制台实景与多框架代码切换",
          nameEn: "Dashboard Preview & Framework Tabs",
          layoutZh: "全宽控制台 + 代码卡",
          layoutEn: "Studio Preview + SDK",
          noteZh: "先展示在线表格编辑、SQL 与表关系可视化控制台，再以可切换框架标签配合 Source Code Pro 13px 代码块降低接入门槛。",
          noteEn: "Interactive Studio preview followed by framework selector tabs paired with 13px Source Code Pro quickstart code snippets.",
          bounds: {
            desktop: {
              topPct: 22.2,
              heightPct: 19.6
            },
            mobile: {
              topPct: 21.81,
              heightPct: 11.02
            }
          }
        },
        {
          index: "05",
          nameZh: "生产级模板矩阵与手风琴客户案例",
          nameEn: "Starter Templates & Accordion Stories",
          layoutZh: "3 列模板 + 手风琴条",
          layoutEn: "Templates + Accordion",
          noteZh: "上方陈列开源启动模板，下方以展开式彩色大卡与竖条手风琴并列呈现 Lovable 等行业头部团队案例。",
          noteEn: "Production starter cards transitioning into an expandable accordion showcase of customer stories like Lovable.",
          bounds: {
            desktop: {
              topPct: 41.8,
              heightPct: 21.49
            },
            mobile: {
              topPct: 32.83,
              heightPct: 28.46
            }
          }
        },
        {
          index: "06",
          nameZh: "开发者社区、开源背书与收尾转化",
          nameEn: "Community Wall, Open Source & CTA",
          layoutZh: "评价瀑布 + 居中转化",
          layoutEn: "Social Wall + CTA",
          noteZh: "高密度社区口碑卡片衔接开源理念陈述，末尾回归简洁双按钮转化区引导创建首个数据库项目。",
          noteEn: "Developer community testimonials and open-source pledge leading into a clean dual-CTA closing banner.",
          bounds: {
            desktop: {
              topPct: 63.29,
              heightPct: 20.84
            },
            mobile: {
              topPct: 61.29,
              heightPct: 19.21
            }
          }
        },
        {
          index: "07",
          nameZh: "六列站点地图与邮件订阅页脚",
          nameEn: "6-Column Sitemap & Newsletter Footer",
          layoutZh: "左订阅 + 6 列目录",
          layoutEn: "Form + 6-Col Sitemap",
          noteZh: "左侧集中品牌标、社媒图标与翡翠绿邮件订阅框，右侧六列覆盖 Product、Solutions、Resources、Developers、Community 与 Company。",
          noteEn: "Left brand mark, social row, and emerald newsletter signup beside 6 structured directory columns.",
          bounds: {
            desktop: {
              topPct: 84.13,
              heightPct: 15.87
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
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
      url: "https://supabase.com/pricing",
      desktopImg: "/catalog/supabase/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/supabase/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，保持与首页一致的浅白顶栏、GitHub Star 标与翡翠绿主按钮。",
          noteEn: "Consistent 64px light navigation bar with GitHub star count and #0E7E4E primary action.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.56
            },
            mobile: {
              topPct: 0,
              heightPct: 3.21
            }
          }
        },
        {
          index: "02",
          nameZh: "定价宣言与四档套餐等宽卡片",
          nameEn: "Pricing Header & 4-Tier Plan Cards",
          layoutZh: "4 等列卡片网格",
          layoutEn: "4-Column Tier Grid",
          noteZh: "Free（$0）、Pro（$25，附 Most Popular 浅绿徽标）、Team（$599）与 Enterprise（Custom）四列并排，价格数字使用等宽字体醒目呈现。",
          noteEn: "4-column pricing matrix (Free $0, Pro $25 Most Popular, Team $599, Enterprise Custom) featuring tabular monospace prices and a single emerald Pro CTA.",
          bounds: {
            desktop: {
              topPct: 2.56,
              heightPct: 11.47
            },
            mobile: {
              topPct: 3.21,
              heightPct: 23.37
            }
          }
        },
        {
          index: "03",
          nameZh: "算力阶梯、磁盘配置与插件增配",
          nameEn: "Compute, Disk & Project Add-ons",
          layoutZh: "分级配额 + 卡片表",
          layoutEn: "Compute & Add-on Cards",
          noteZh: "拆解实例算力按小时计费模型、高 IOPS 磁盘参数与自定义域名/SOC2 增配模块，数据清晰可查。",
          noteEn: "Detailed breakdown of hourly compute instances, high-IOPS disk specs, and fine-grained project add-ons.",
          bounds: {
            desktop: {
              topPct: 14.03,
              heightPct: 22.58
            },
            mobile: {
              topPct: 26.58,
              heightPct: 25.86
            }
          }
        },
        {
          index: "04",
          nameZh: "全量功能分域对账矩阵表",
          nameEn: "Full Feature Comparison Matrix",
          layoutZh: "吸顶表头多域细表",
          layoutEn: "Sticky-Header Matrix",
          noteZh: "按 Database、Auth、Storage、Realtime、Edge Functions 与安全合规逐项对比四档额度与超量单价。",
          noteEn: "Exhaustive cross-tier matrix covering Database, Auth, Storage, Realtime, Edge Functions, and Security.",
          bounds: {
            desktop: {
              topPct: 36.61,
              heightPct: 43.39
            },
            mobile: {
              topPct: 52.44,
              heightPct: 28.06
            }
          }
        },
        {
          index: "05",
          nameZh: "常见问题手风琴与六列页脚",
          nameEn: "Pricing FAQ & 6-Column Footer",
          layoutZh: "折叠问答 + 页脚",
          layoutEn: "Accordion FAQ + Footer",
          noteZh: "折叠式计费 FAQ 解答暂停策略与算力抵扣，随后衔接全站标准转化横幅与六列页脚。",
          noteEn: "Collapsible billing FAQ followed by the standard closing CTA and 6-column footer.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "博客动态",
      titleEn: "Blog & Releases",
      path: "/blog",
      url: "https://supabase.com/blog",
      desktopImg: "/catalog/supabase/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/supabase/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，保持跨频道完全一致的纯白导航栏与主按钮视觉锚点。",
          noteEn: "Uniform 64px global navigation bar anchoring the release blog route.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.56
            },
            mobile: {
              topPct: 0,
              heightPct: 3.21
            }
          }
        },
        {
          index: "02",
          nameZh: "头条新品发布精选横幅",
          nameEn: "Featured Product Launch Banner",
          layoutZh: "左大图右摘要",
          layoutEn: "2-Col Featured Post",
          noteZh: "16:9 精选封面与大号 Manrope 标题左右分栏，顶部附分类标签与发布日期。",
          noteEn: "Two-column featured launch hero pairing a 16:9 visual card with Manrope headline, tag, and date metadata.",
          bounds: {
            desktop: {
              topPct: 2.56,
              heightPct: 9.82
            },
            mobile: {
              topPct: 3.21,
              heightPct: 8.84
            }
          }
        },
        {
          index: "03",
          nameZh: "三列工程博客与版本更新流",
          nameEn: "3-Column Engineering & Release Feed",
          layoutZh: "3 列图文卡片墙",
          layoutEn: "3-Col Editorial Grid",
          noteZh: "按发布时间倒序展示 Launch Week 新特性、Postgres 内核实战与架构深潜卡片，统一圆角封面配紧凑标题。",
          noteEn: "Chronological 3-column grid of Launch Week announcements, Postgres deep dives, and engineering updates.",
          bounds: {
            desktop: {
              topPct: 12.38,
              heightPct: 67.62
            },
            mobile: {
              topPct: 12.05,
              heightPct: 68.45
            }
          }
        },
        {
          index: "04",
          nameZh: "六列站点地图页脚",
          nameEn: "6-Column Sitemap Footer",
          layoutZh: "左订阅 + 6 列目录",
          layoutEn: "Form + 6-Col Footer",
          noteZh: "统一收口至含邮件订阅框与六大业务域的浅白标准页脚。",
          noteEn: "Standard light-mode directory footer with newsletter subscription and 6 navigation columns.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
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
      url: "https://supabase.com/docs",
      desktopImg: "/catalog/supabase/pages/docs-desktop.jpg",
      mobileImg: "/catalog/supabase/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏与快捷搜索条",
          nameEn: "Docs Topbar & Search Chrome",
          layoutZh: "频道切换 + 搜索",
          layoutEn: "Docs Header Bar",
          noteZh: "高度 64px，左侧集成 Docs 频道导航，右侧提供全局快捷键检索与控制台入口。",
          noteEn: "64px documentation header integrating sub-channel tabs, instant search trigger, and Dashboard CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.56
            },
            mobile: {
              topPct: 0,
              heightPct: 3.21
            }
          }
        },
        {
          index: "02",
          nameZh: "左侧目录树与产品模块导航卡",
          nameEn: "Sidebar Tree & Product Module Cards",
          layoutZh: "左树 + 主区网格",
          layoutEn: "Sidebar + Card Grid",
          noteZh: "左侧固定树形目录，主区按 Getting Started、Products、Client Libraries 与 Guides 排布清爽细框入口卡片。",
          noteEn: "Persistent left tree navigation paired with clean hairline entry cards for Quickstarts, Products, SDKs, and Guides.",
          bounds: {
            desktop: {
              topPct: 2.56,
              heightPct: 77.44
            },
            mobile: {
              topPct: 3.21,
              heightPct: 77.29
            }
          }
        },
        {
          index: "03",
          nameZh: "紧凑型文档底部版权条",
          nameEn: "Compact Docs Footer Strip",
          layoutZh: "单行版权与链接",
          layoutEn: "Compact Utility Bar",
          noteZh: "文档站采用精简单行底部栏，保留版权、隐私条款与主题开关，不干扰正文阅读流。",
          noteEn: "Minimal utility footer preserving legal links and theme controls without marketing bloat.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "supabase-sec-01",
      index: "01",
      nameZh: "纯白吸顶主导航栏",
      nameEn: "Crisp Light Top Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/supabase/sections/01-header.jpg",
      noteZh: "实测高度 64px，浅白底配极细底线，右侧将 GitHub 115.5K 星标、白底描边 Sign in 与 #0E7E4E 翡翠绿主钮紧凑成组。",
      noteEn: "Measured 64px light header pairing brand bolt, 6 nav items, GitHub star count, outlined Sign in, and #0E7E4E primary CTA."
    },
    {
      id: "supabase-sec-02",
      index: "02",
      nameZh: "双栏首屏与便当格上沿",
      nameEn: "Split Hero & Bento Fold",
      selector: "<section>",
      bbox: "1440 × 836px (y: 64px)",
      img: "/catalog/supabase/sections/02-hero.jpg",
      noteZh: "46px Manrope 双色主标题与右侧简介形成不对称张力，首屏下半区直接露出 3 列 Postgres / Auth / Edge Functions 卡片。",
      noteEn: "46px split-color Manrope display headline above the fold with immediate preview of the 3-column core capability bento."
    },
    {
      id: "supabase-sec-03",
      index: "03",
      nameZh: "核心产品线框便当格",
      nameEn: "Core Capability Wireframe Bento",
      selector: "<section>",
      bbox: "1440 × 820px (y: 451px)",
      img: "/catalog/supabase/sections/03-section.jpg",
      noteZh: "纯白 1px 细框大圆角卡片，以极淡线框几何图与等宽命令行（$ supabase functions deploy）替代厚重位图截图。",
      noteEn: "Crisp 1px hairline white cards pairing subtle wireframe diagrams and inline monospace CLI chips instead of heavy raster art."
    },
    {
      id: "supabase-sec-04",
      index: "04",
      nameZh: "展开式手风琴客户案例带",
      nameEn: "Expandable Customer Story Accordion",
      selector: "<section>",
      bbox: "1440 × 812px (y: 4126px)",
      img: "/catalog/supabase/sections/04-section.jpg",
      noteZh: "大面积留白中用单张高饱和渐变展开卡与 4 条深色竖条手风琴形成强烈节奏对比，是全站唯一的高饱和视觉焦点。",
      noteEn: "High-contrast expandable customer story card paired with 4 collapsed vertical brand strips as a deliberate focal accent."
    },
    {
      id: "supabase-sec-05",
      index: "05",
      nameZh: "四档等宽数字定价卡片组",
      nameEn: "4-Tier Monospace Pricing Cards",
      selector: "<section>",
      bbox: "1440 × 830px (/pricing y: 64px)",
      img: "/catalog/supabase/sections/05-pricing-tiers.jpg",
      noteZh: "Free / Pro / Team / Enterprise 四列等宽排布，Pro 列以浅绿 Most Popular 标签与唯一 #0E7E4E 实心钮建立清晰转化焦点。",
      noteEn: "4-column tier matrix highlighting Pro with a soft green badge, elevated card frame, and the sole solid #0E7E4E CTA."
    },
    {
      id: "supabase-sec-06",
      index: "06",
      nameZh: "六列目录与邮件订阅页脚",
      nameEn: "6-Column Sitemap & Subscribe Footer",
      selector: "<footer>",
      bbox: "1440 × 820px (y: 6595px)",
      img: "/catalog/supabase/sections/06-footer.jpg",
      noteZh: "浅灰顶分割线下分列左侧品牌订阅区与右侧 6 列全站导航，全员保持 14px 克制灰字与宽松行距。",
      noteEn: "Clean hairline top divider separating the brand newsletter column from 6 spacious navigation columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局浅白画布底",
      roleEn: "Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#FDFDFD",
      share: "78.7%"
    },
    {
      roleZh: "便当卡片纯白底",
      roleEn: "Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "20.0%"
    },
    {
      roleZh: "主标题纯黑墨色",
      roleEn: "Primary Ink",
      cssVar: "--brand-ink",
      hex: "#030303",
      share: "0.5%"
    },
    {
      roleZh: "正文说明中性灰",
      roleEn: "Muted Body Ink",
      cssVar: "--brand-muted",
      hex: "#696969",
      share: "0.3%"
    },
    {
      roleZh: "主按钮森林翡翠绿",
      roleEn: "Primary Forest Emerald",
      cssVar: "--brand-accent",
      hex: "#0E7E4E",
      share: "0.2%"
    },
    {
      roleZh: "图标与高亮荧光绿",
      roleEn: "Brand Mark Emerald",
      cssVar: "--brand-emerald",
      hex: "#3FCF8E",
      share: "0.1%"
    },
    {
      roleZh: "代码与标签深绿字",
      roleEn: "Deep Forest Accent Text",
      cssVar: "--brand-forest",
      hex: "#15593B",
      share: "0.1%"
    },
    {
      roleZh: "卡片极细 1px 描边",
      roleEn: "Hairline Card Border",
      cssVar: "--brand-border",
      hex: "#EAEAEA",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Manrope",
      freeAlternative: "Plus Jakarta Sans",
      size: "46px",
      weight: "500",
      lineHeight: "46px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", \"Manrope\", system-ui, sans-serif; font-size: 46px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: #030303;"
    },
    {
      level: "H2 Card & Section",
      detectedFamily: "Manrope",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "600",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", \"Manrope\", system-ui, sans-serif; font-size: 16px; font-weight: 600; line-height: 1.5; color: #030303;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #696969;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Source Code Pro",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "22px (1.70)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", \"Source Code Pro\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.7; font-variant-numeric: tabular-nums; color: #525252;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏森林翡翠绿主按钮（Start your project）",
      targetEn: "Primary Emerald CTA Button",
      radius: "9px",
      border: "1px inset rgba(0,0,0,0.07)",
      shadow: "0 1px 3px rgba(0,0,0,0.04)",
      extra: "height: 38px · padding: 8px 16px · bg: #0E7E4E",
      cssSnippet: "height: 38px; padding: 8px 16px; border-radius: 9px; background: #0E7E4E; color: #FAFCFB; box-shadow: 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(0,0,0,0.07);"
    },
    {
      targetZh: "纯白细描边次按钮（Request a demo / Sign in）",
      targetEn: "White Outlined Secondary CTA",
      radius: "9px",
      border: "1px inset rgba(0,0,0,0.08)",
      shadow: "0 1px 3px rgba(0,0,0,0.04)",
      extra: "height: 38px · padding: 8px 16px · bg: #FFFFFF",
      cssSnippet: "height: 38px; padding: 8px 16px; border-radius: 9px; background: #FFFFFF; color: #030303; box-shadow: 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(0,0,0,0.08);"
    },
    {
      targetZh: "纯白通栏吸顶导航栏",
      targetEn: "Light Sticky Header Bar",
      radius: "0px",
      border: "1px solid rgba(0,0,0,0.08)",
      shadow: "none",
      extra: "height: 64px · container: 1280px",
      cssSnippet: "height: 64px; background: rgba(253,253,253,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(0,0,0,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翡翠绿主按钮（Start your project）",
      targetEn: "Emerald Primary CTA",
      restBg: "#0E7E4E",
      restBorder: "#0B6E43",
      restColor: "#FAFCFB",
      hoverBg: "#0A6D42",
      hoverBorder: "#085C37",
      hoverColor: "#FAFCFB",
      transition: "200ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet: ".supabase-btn-primary { background: #0E7E4E; color: #FAFCFB; transition: background-color 200ms cubic-bezier(0.22, 1, 0.36, 1); }\n.supabase-btn-primary:hover { background: #0A6D42; }"
    },
    {
      targetZh: "纯白次按钮（Request a demo / Sign in）",
      targetEn: "White Outlined Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#EAEAEA",
      restColor: "#030303",
      hoverBg: "#F7F7F7",
      hoverBorder: "#DCDCDC",
      hoverColor: "#030303",
      transition: "200ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet: ".supabase-btn-secondary { background: #FFFFFF; color: #030303; border: 1px solid #EAEAEA; transition: background-color 200ms cubic-bezier(0.22, 1, 0.36, 1); }\n.supabase-btn-secondary:hover { background: #F7F7F7; }"
    },
    {
      targetZh: "页脚与顶栏中性灰文字链接",
      targetEn: "Muted Navigation Link",
      restBg: "#FDFDFD",
      restBorder: "#EAEAEA",
      restColor: "#696969",
      hoverBg: "#F7F7F7",
      hoverBorder: "#DCDCDC",
      hoverColor: "#030303",
      transition: "200ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet: ".supabase-nav-link { color: #696969; transition: color 200ms cubic-bezier(0.22, 1, 0.36, 1); }\n.supabase-nav-link:hover { color: #030303; }"
    }
  ]
};
