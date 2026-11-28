import type { CatalogScrapedData } from "@/core/design-md";

export const vercelScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://vercel.com/",
      desktopImg: "/catalog/vercel/pages/home-desktop.jpg",
      mobileImg: "/catalog/vercel/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏极简吸顶导航栏",
          nameEn: "Minimal Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，左侧三角标与 4 项精简导航，右侧以 1px #EBEBEB 细环白底按钮配纯黑 Sign Up 锚点。",
          noteEn: "64px height; triangle mark and 4 links left, #FFFFFF 1px-ring secondary actions paired with #171717 Sign Up right.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.52
            },
            mobile: {
              topPct: 0,
              heightPct: 3.71
            }
          }
        },
        {
          index: "02",
          nameZh: "三栏首屏舞台与客户标志带",
          nameEn: "3-Column Hero & Logo Strip",
          layoutZh: "三栏对称 + 6 标",
          layoutEn: "3-Col + 6 Logos",
          noteZh: "左侧 64px GeistSans 紧字距大标题与黑白双胶囊，居中黑三角视觉锚点，右侧 Geist Mono 三行宣言，底部 6 枚单色标杆客户标。",
          noteEn: "Left 64px tight-tracked GeistSans title with black/white pills, central triangle mark, right Geist Mono manifesto, anchored by 6 monochrome logos.",
          bounds: {
            desktop: {
              topPct: 1.52,
              heightPct: 14.11
            },
            mobile: {
              topPct: 3.71,
              heightPct: 13.11
            }
          }
        },
        {
          index: "03",
          nameZh: "三段错位客户案例实景带",
          nameEn: "Alternating Customer Showcases",
          layoutZh: "左右交替三段",
          layoutEn: "3 Alternating Splits",
          noteZh: "依次以 Notion AI 对话、Zapier 百万级流量与 Mintlify 文档平台为实景，56px 标题配右侧 24px 导语与精简能力清单。",
          noteEn: "Three alternating real-product case studies (Notion, Zapier, Mintlify) pairing 56px headings with 24px lead copy and feature lists.",
          bounds: {
            desktop: {
              topPct: 15.63,
              heightPct: 44.28
            },
            mobile: {
              topPct: 16.82,
              heightPct: 40.8
            }
          }
        },
        {
          index: "04",
          nameZh: "近期发布不对称便当格",
          nameEn: "Recently Shipped Bento Grid",
          layoutZh: "左 1 右 2 便当格",
          layoutEn: "1+2 Asymmetric Bento",
          noteZh: "纯白 1px 细框卡片组成 1+2 网格，左侧高卡展示 Backends 折角视觉，右侧上下叠放 Agents 对话卡与 Sandbox 阵列卡。",
          noteEn: "Crisp 1px-bordered white cards in a 1+2 asymmetric bento highlighting Backends, Agents chat stream, and Sandbox matrix.",
          bounds: {
            desktop: {
              topPct: 59.91,
              heightPct: 15.62
            },
            mobile: {
              topPct: 57.62,
              heightPct: 15.28
            }
          }
        },
        {
          index: "05",
          nameZh: "居中双胶囊转化横幅",
          nameEn: "Centered Agent Conversion CTA",
          layoutZh: "单栏居中双钮",
          layoutEn: "Centered Dual CTA",
          noteZh: "大留白衬托居中 56px 收尾标题，下方并列纯黑 Deploy now 主胶囊与带生态图标的一键复制命令胶囊。",
          noteEn: "Generous #FAFAFA whitespace framing a centered headline over black Deploy now pill and agent onboarding copy pill.",
          bounds: {
            desktop: {
              topPct: 75.53,
              heightPct: 11.61
            },
            mobile: {
              topPct: 72.9,
              heightPct: 7.1
            }
          }
        },
        {
          index: "06",
          nameZh: "六列双层站点地图与状态页脚",
          nameEn: "6-Column Sitemap & Status Footer",
          layoutZh: "两排 6 列 + 状态条",
          layoutEn: "2×6 Grid + Telemetry",
          noteZh: "两排 6 列高密度目录覆盖产品、框架、SDK 与合规，左下角以 #0072F5 蓝点配等宽体展示系统状态，右下角提供主题切换器。",
          noteEn: "Two 6-column directory tiers anchored by a #0072F5 monospace status indicator on the left and theme switcher on the right.",
          bounds: {
            desktop: {
              topPct: 87.14,
              heightPct: 12.86
            },
            mobile: {
              topPct: 80,
              heightPct: 20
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
      url: "https://vercel.com/pricing",
      desktopImg: "/catalog/vercel/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/vercel/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，与首页保持完全一致的极简顶栏与按钮尺寸。",
          noteEn: "64px height matching the homepage navigation chrome and 64px action buttons.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2
            },
            mobile: {
              topPct: 0,
              heightPct: 3.71
            }
          }
        },
        {
          index: "02",
          nameZh: "三档竖线分割套餐卡",
          nameEn: "3-Tier Hairline Pricing Cards",
          layoutZh: "3 等列 1px 竖线",
          layoutEn: "3-Col Divided",
          noteZh: "Hobby（$0）、Pro（$20，附 Popular 灰标）与 Enterprise（Custom）三列共框竖线分割，仅 Pro 主行动钮使用实心纯黑胶囊。",
          noteEn: "Shared-border 3-column grid for Hobby ($0), Pro ($20 with subtle Popular tag), and Enterprise (Custom); only Pro uses solid #171717 CTA.",
          bounds: {
            desktop: {
              topPct: 2,
              heightPct: 6.06
            },
            mobile: {
              topPct: 3.71,
              heightPct: 8.8
            }
          }
        },
        {
          index: "03",
          nameZh: "按量计费架构与全量价目表",
          nameEn: "Usage-Based & Full Rate Matrix",
          layoutZh: "分组细线对账表",
          layoutEn: "Grouped Rate Tables",
          noteZh: "按 CDN 流量、Fluid Compute、AI Gateway、安全防护与可观测性逐项列明配额与超额单价，全部数字严格等宽对齐。",
          noteEn: "Comprehensive hairline comparison tables covering Delivery Network, Fluid Compute, AI Gateway, and Security with tabular pricing figures.",
          bounds: {
            desktop: {
              topPct: 8.06,
              heightPct: 75.06
            },
            mobile: {
              topPct: 12.51,
              heightPct: 67.49
            }
          }
        },
        {
          index: "04",
          nameZh: "底部企业咨询与六栏页脚",
          nameEn: "Enterprise CTA & 6-Column Footer",
          layoutZh: "转化条 + 6 列页脚",
          layoutEn: "CTA + 6-Col Footer",
          noteZh: "页尾衔接团队迁移与企业顾问入口，底部收口至统一的双排六栏页脚。",
          noteEn: "Closing enterprise consultation banner flowing directly into the standard 2×6 sitemap footer.",
          bounds: {
            desktop: {
              topPct: 83.12,
              heightPct: 16.88
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://vercel.com/changelog",
      desktopImg: "/catalog/vercel/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/vercel/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "左导航右操作",
          layoutEn: "Split Header",
          noteZh: "高度 64px，保持全站统一的顶栏高度与纯黑注册主钮。",
          noteEn: "Consistent 64px global navigation bar across marketing and editorial routes.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 3.1
            },
            mobile: {
              topPct: 0,
              heightPct: 3.71
            }
          }
        },
        {
          index: "02",
          nameZh: "频道标题与分类检索横条",
          nameEn: "Changelog Title & Filter Strip",
          layoutZh: "左标签右搜索",
          layoutEn: "Tabs + Search Bar",
          noteZh: "大号左对齐 Changelog 标题下方平铺 9 枚频道切换标签，右侧对齐圆角搜索框与 RSS 订阅图标。",
          noteEn: "Left-aligned heading above 9 category tabs paired with a pill search input and RSS icon on the right.",
          bounds: {
            desktop: {
              topPct: 3.1,
              heightPct: 10.22
            },
            mobile: {
              topPct: 3.71,
              heightPct: 9.77
            }
          }
        },
        {
          index: "03",
          nameZh: "左时间竖轴与双栏日志流",
          nameEn: "Date Timeline & Release Stream",
          layoutZh: "左日期轴 + 右条目",
          layoutEn: "2-Col Timeline",
          noteZh: "左侧以 1px 浅灰细竖线串联发布日期，右侧纵向排列无外框更新标题、一句话摘要与作者小头像组。",
          noteEn: "1px vertical hairline date rail on the left paired with frameless release titles, crisp summaries, and author avatar stacks.",
          bounds: {
            desktop: {
              topPct: 13.32,
              heightPct: 66.68
            },
            mobile: {
              topPct: 13.48,
              heightPct: 66.52
            }
          }
        },
        {
          index: "04",
          nameZh: "六列双层站点地图与页脚",
          nameEn: "6-Column Sitemap Footer",
          layoutZh: "两排 6 列",
          layoutEn: "2×6 Directory",
          noteZh: "底部保留完整的 12 组全站目录与系统状态遥测条。",
          noteEn: "Full 12-group architectural directory footer with live system status telemetry.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80,
              heightPct: 20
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
      url: "https://vercel.com/docs",
      desktopImg: "/catalog/vercel/pages/docs-desktop.jpg",
      mobileImg: "/catalog/vercel/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏与快捷键入口",
          nameEn: "Docs Topbar & Ask AI Chrome",
          layoutZh: "品牌 + 子导航 + 操作",
          layoutEn: "Docs Header Bar",
          noteZh: "高度 64px，左侧接入 Docs 子目录切换，右侧提供 Ask AI、Log In 与纯黑 Sign Up 按钮。",
          noteEn: "64px docs navigation bar featuring section menus on the left and Ask AI / Log In / Sign Up actions on the right.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2
            },
            mobile: {
              topPct: 0,
              heightPct: 3.71
            }
          }
        },
        {
          index: "02",
          nameZh: "左侧树导航与文档首屏终端卡",
          nameEn: "Sidebar Tree & Quickstart CLI",
          layoutZh: "左树 + 双栏首屏",
          layoutEn: "Sidebar + Split Hero",
          noteZh: "左侧固定 ⌘K 搜索框与折叠树目录，主区左右分排大标题三按钮组与可切换终端命令卡片。",
          noteEn: "Fixed left ⌘K search and tree menu beside a split hero combining quickstart actions and a tabbed CLI terminal card.",
          bounds: {
            desktop: {
              topPct: 2,
              heightPct: 7.28
            },
            mobile: {
              topPct: 3.71,
              heightPct: 6.84
            }
          }
        },
        {
          index: "03",
          nameZh: "编码代理接入卡与最近更新",
          nameEn: "Coding Agent Grid & What's New",
          layoutZh: "3 列卡片 + 日期列表",
          layoutEn: "3-Col Cards + List",
          noteZh: "上方内置一键复制 Agent Prompt 折叠框与 6 枚 3 列白底细框插件卡，下方衔接带日期前缀的最近更新流。",
          noteEn: "Copyable Agent Prompt box and 6 hairline white integration cards above a dated What's New feed.",
          bounds: {
            desktop: {
              topPct: 9.28,
              heightPct: 24.98
            },
            mobile: {
              topPct: 10.55,
              heightPct: 18.82
            }
          }
        },
        {
          index: "04",
          nameZh: "分组三列产品能力卡片矩阵",
          nameEn: "Grouped 3-Column Capability Matrix",
          layoutZh: "多组 3 等列卡片",
          layoutEn: "Grouped 3-Col Grid",
          noteZh: "按 Build with AI、Build your app、Secure、Deploy 与 Guides 分组，统一使用单色线框图标 + 1px 浅灰描边白卡。",
          noteEn: "Five thematic sections (AI, App, Security, Deploy, Guides) rendered as uniform 3-column 1px-bordered white cards with monochrome icons.",
          bounds: {
            desktop: {
              topPct: 34.26,
              heightPct: 48.86
            },
            mobile: {
              topPct: 29.37,
              heightPct: 50.63
            }
          }
        },
        {
          index: "05",
          nameZh: "文档反馈条与全站页脚",
          nameEn: "Feedback Strip & Footer",
          layoutZh: "反馈胶囊 + 页脚",
          layoutEn: "Feedback + Footer",
          noteZh: "正文底部提供轻量表情反馈胶囊与下一页引导，底端回归全站标准页脚。",
          noteEn: "Compact emoji helpfulness pill and next-page link transitioning cleanly into the standard footer.",
          bounds: {
            desktop: {
              topPct: 83.12,
              heightPct: 16.88
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "vercel-sec-01",
      index: "01",
      nameZh: "极简通栏顶栏",
      nameEn: "Minimal Top Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/vercel/sections/01-header.jpg",
      noteZh: "实测高度 64px，左侧实心黑三角与 4 项精简导航，右侧 32px 高、6px 圆角白底细框按钮配 #171717 Sign Up。",
      noteEn: "Measured 64px header with monochrome triangle mark, 4 links, and 32px 6px-radius white/black control cluster."
    },
    {
      id: "vercel-sec-02",
      index: "02",
      nameZh: "三栏首屏与客户标志带",
      nameEn: "3-Column Hero & Logo Strip",
      selector: "<section>",
      bbox: "1440 × 836px (y: 64px)",
      img: "/catalog/vercel/sections/02-hero.jpg",
      noteZh: "64px GeistSans（-3.84px 紧字距）左对齐主标题与 40px 全圆角双胶囊，中轴黑三角配右侧 Geist Mono 宣言，底部 6 枚单色客户标。",
      noteEn: "64px tight-tracked GeistSans hero with 40px pills, centered black triangle anchor, Geist Mono bullets, and 6 monochrome logos."
    },
    {
      id: "vercel-sec-03",
      index: "03",
      nameZh: "客户实景错位叙事段",
      nameEn: "Notion AI Customer Showcase",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1108px)",
      img: "/catalog/vercel/sections/03-showcase.jpg",
      noteZh: "56px（450 字重、-3.36px 字距）大标题领衔，下方展示纯白 1px 细框真实软件对话界面，右侧紧排 24px 导语与 Features 列表。",
      noteEn: "56px 450-weight section heading over a crisp white real-app preview paired with 24px summary copy and feature links."
    },
    {
      id: "vercel-sec-04",
      index: "04",
      nameZh: "近期发布不对称便当格",
      nameEn: "Recently Shipped 1+2 Bento",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3526px)",
      img: "/catalog/vercel/sections/04-bento.jpg",
      noteZh: "纯白底色与 1px #EBEBEB 细框构建左 1 右 2 便当格，仅在左下折角点缀一抹克制蓝，其余全部保持极致黑白灰。",
      noteEn: "1+2 white hairline bento grid keeping >95% neutral monochrome surfaces with a single restrained blue corner accent."
    },
    {
      id: "vercel-sec-05",
      index: "05",
      nameZh: "三列竖线分割定价矩阵",
      nameEn: "3-Tier Hairline Pricing Grid",
      selector: "<section>",
      bbox: "1440 × 836px (/pricing y: 64px)",
      img: "/catalog/vercel/sections/05-pricing-tiers.jpg",
      noteZh: "Hobby / Pro / Enterprise 三列共框 1px 细线分割，大号等宽价格数字醒目对齐，仅主推 Pro 档使用纯黑实心按钮。",
      noteEn: "3-column border-collapsed pricing grid with crisp tabular prices and a single #171717 solid pill CTA on Pro."
    },
    {
      id: "vercel-sec-06",
      index: "06",
      nameZh: "双排六列建筑页脚与遥测条",
      nameEn: "2×6 Directory Footer & Status",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5140px)",
      img: "/catalog/vercel/sections/06-footer.jpg",
      noteZh: "两排 6 列无修饰文字目录覆盖 12 个业务域，底部用 #0072F5 蓝色等宽体显示 ALL SYSTEMS NORMAL. 并附三态主题切换器。",
      noteEn: "12-column two-tier sitemap anchored by a #0072F5 monospace status badge and compact 3-mode theme switcher."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局浅灰画布底",
      roleEn: "Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "74%"
    },
    {
      roleZh: "卡片与演示框纯白",
      roleEn: "Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "18%"
    },
    {
      roleZh: "主标题与纯黑实心钮",
      roleEn: "Primary Ink & Solid CTA",
      cssVar: "--brand-ink",
      hex: "#171717",
      share: "4%"
    },
    {
      roleZh: "正文说明中性深灰",
      roleEn: "Secondary Copy",
      cssVar: "--brand-muted",
      hex: "#4D4D4D",
      share: "2%"
    },
    {
      roleZh: "1px 细环分割线",
      roleEn: "1px Structural Ring",
      cssVar: "--brand-border",
      hex: "#EBEBEB",
      share: "1%"
    },
    {
      roleZh: "悬停浅灰填充底",
      roleEn: "Subtle Hover Fill",
      cssVar: "--brand-hover",
      hex: "#F2F2F2",
      share: "0.4%"
    },
    {
      roleZh: "辅助元信息灰字",
      roleEn: "Meta Caption Gray",
      cssVar: "--brand-subtle",
      hex: "#666666",
      share: "0.4%"
    },
    {
      roleZh: "系统状态遥测蓝",
      roleEn: "Telemetry Status Blue",
      cssVar: "--brand-accent",
      hex: "#0072F5",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "64px",
      weight: "400",
      lineHeight: "64px (1.00)",
      tracking: "-3.84px (-0.06em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1; letter-spacing: -0.06em; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "56px",
      weight: "450",
      lineHeight: "56px (1.00)",
      tracking: "-3.36px (-0.06em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 56px; font-weight: 450; line-height: 1; letter-spacing: -0.06em; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "24px",
      weight: "450",
      lineHeight: "32px (1.33)",
      tracking: "-0.96px (-0.04em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 24px; font-weight: 450; line-height: 1.33; letter-spacing: -0.04em; color: #4D4D4D;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal (0em)",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 16px; font-weight: 400; line-height: 1.5; font-variant-numeric: tabular-nums; color: #4D4D4D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏全圆角主胶囊按钮（Deploy now）",
      targetEn: "Hero Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 12px · bg: #171717",
      cssSnippet: "height: 40px; padding: 0 12px; border-radius: 9999px; background: #171717; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "顶栏次级 1px 细环按钮（Get a Demo / Log In）",
      targetEn: "Header 1px-Ring Control",
      radius: "6px",
      border: "0px (1px ring via box-shadow)",
      shadow: "0 0 0 1px #EBEBEB",
      extra: "height: 32px · padding: 0 6px · bg: #FFFFFF",
      cssSnippet: "height: 32px; padding: 0 10px; border-radius: 6px; background: #FFFFFF; color: #171717; box-shadow: 0 0 0 1px #EBEBEB;"
    },
    {
      targetZh: "极简通栏吸顶导航栏",
      targetEn: "Minimal Sticky Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · container: 1200px",
      cssSnippet: "height: 64px; background: rgba(250, 250, 250, 0.88); backdrop-filter: blur(12px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑实心主按钮（Deploy now / Sign Up）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FFFFFF",
      hoverBg: "#383838",
      hoverBorder: "#383838",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vercel-btn-primary { background: #171717; color: #FFFFFF; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.vercel-btn-primary:hover { background: #383838; }"
    },
    {
      targetZh: "白底 1px 细环次按钮（Get a Demo / Talk to sales）",
      targetEn: "White 1px-Ring Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#EBEBEB",
      restColor: "#171717",
      hoverBg: "#F2F2F2",
      hoverBorder: "#EBEBEB",
      hoverColor: "#171717",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vercel-btn-secondary { background: #FFFFFF; color: #171717; box-shadow: 0 0 0 1px #EBEBEB; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.vercel-btn-secondary:hover { background: #F2F2F2; }"
    },
    {
      targetZh: "顶栏与页脚中性灰文字链接",
      targetEn: "Muted Nav & Directory Link",
      restBg: "#FAFAFA",
      restBorder: "#EBEBEB",
      restColor: "#4D4D4D",
      hoverBg: "#F2F2F2",
      hoverBorder: "#DCDCDC",
      hoverColor: "#171717",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vercel-nav-link { color: #4D4D4D; transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.vercel-nav-link:hover { color: #171717; }"
    }
  ]
};
