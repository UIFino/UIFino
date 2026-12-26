import type { CatalogScrapedData } from "@/core/design-md";

export const motherduckScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1302px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://motherduck.com/",
      desktopImg: "/catalog/motherduck/pages/home-desktop.webp",
      mobileImg: "/catalog/motherduck/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "明黄活动公告与 2px 黑框顶栏组合",
          nameEn: "Yellow Promo Strip & Hard-Bordered Masthead",
          layoutZh: "明黄通告带 + 暖沙顶栏 + 天蓝硬框按钮",
          layoutEn: "Yellow Ticker + Warm Cream Masthead + Sky CTA",
          noteZh: "顶部以高饱和 #FFDE00 明黄条配黑色底线发布直播活动，下方暖沙 #F4EFEA 顶栏左侧置橙鸭标识，右侧以 2px #383838 实线描边的 #97D4FF 天蓝硬框按钮收尾。",
          noteEn: "#FFDE00 yellow promo bar above the #F4EFEA warm-sand masthead featuring the orange duck mark and 2px #383838-bordered #97D4FF sky CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.39
            },
            mobile: {
              topPct: 0,
              heightPct: 0.54
            }
          }
        },
        {
          index: "02",
          nameZh: "暖沙新粗野工程首屏与产品演示框",
          nameEn: "Warm Sand Neo-Brutalist Hero & Product Demo Frame",
          layoutZh: "左全大写等宽叙事 + 右 2px 黑框互动演示",
          layoutEn: "Left Uppercase Mono Copy + Right Framed Demo",
          noteZh: "全大写 44px Aeonik Fono 机械等宽标题 YOUR AI DATA TEAM 配天蓝硬框主按钮与白底描边次按钮，右侧以锐利黑框承载 MCP 智能体工作流视频。",
          noteEn: "Uppercase 44px Aeonik Fono monospace headline paired with #97D4FF hard-bordered buttons and a sharp-framed interactive product demo.",
          bounds: {
            desktop: {
              topPct: 1.39,
              heightPct: 8
            },
            mobile: {
              topPct: 0.54,
              heightPct: 6.96
            }
          }
        },
        {
          index: "03",
          nameZh: "天蓝云朵手绘无服务器分析段",
          nameEn: "Sky-Blue Cloud Serverless Analytics Band",
          layoutZh: "全宽 #97D4FF 天蓝底 + 手绘白云插画",
          layoutEn: "Full-Bleed #97D4FF Band + Drawn Cloud Art",
          noteZh: "以实线横界切入 #97D4FF 天蓝画布，搭配粗黑描边手绘云朵与全大写 40px 章节标题，呈现 DuckDB 本地与云端协同计算魅力。",
          noteEn: "Crisp horizontal rule opens into a #97D4FF sky-blue section with black-inked hand-drawn clouds and 40px uppercase display type.",
          bounds: {
            desktop: {
              topPct: 9.39,
              heightPct: 12.1
            },
            mobile: {
              topPct: 7.5,
              heightPct: 13.25
            }
          }
        },
        {
          index: "04",
          nameZh: "双引擎查询实战演示卡片（Flights）",
          nameEn: "Dual-Execution Interactive Showcase (Flights)",
          layoutZh: "直角硬框数据案例卡",
          layoutEn: "Sharp-Bordered Interactive Query Card",
          noteZh: "通过真实航班数据集 SQL 查询演练本地浏览器与云端算力无缝分流。",
          noteEn: "Demonstrates hybrid local-plus-cloud DuckDB SQL execution over live flight datasets.",
          bounds: {
            desktop: {
              topPct: 21.49,
              heightPct: 9.99
            },
            mobile: {
              topPct: 20.75,
              heightPct: 3.24
            }
          }
        },
        {
          index: "05",
          nameZh: "智能体优先隔离算力架构段",
          nameEn: "Agent-First Dedicated Compute Architecture",
          layoutZh: "硬框图解 + 性能对比模块",
          layoutEn: "Architectural Blocks + Compute Isolation Specs",
          noteZh: "拆解按人按智能体隔离的独立 Duckling 算力实例，避免 BI 与 AI 查询互相抢占资源。",
          noteEn: "Explains per-human and per-agent dedicated Duckling instances eliminating noisy-neighbor contention.",
          bounds: {
            desktop: {
              topPct: 31.48,
              heightPct: 12.55
            },
            mobile: {
              topPct: 23.99,
              heightPct: 3.06
            }
          }
        },
        {
          index: "06",
          nameZh: "现代数据栈生态连接器矩阵",
          nameEn: "Modern Data Stack Ecosystem Grid",
          layoutZh: "多列硬框工具徽标网格",
          layoutEn: "Bordered Integration Logo Grid",
          noteZh: "展示与 dbt、Airbyte、Fivetran、Hex、Looker 及代码智能体的即插即用集成。",
          noteEn: "Showcases turnkey connections with dbt, Airbyte, Fivetran, Hex, BI tools, and coding agents.",
          bounds: {
            desktop: {
              topPct: 44.03,
              heightPct: 15.71
            },
            mobile: {
              topPct: 27.05,
              heightPct: 8.15
            }
          }
        },
        {
          index: "07",
          nameZh: "客户案例实证、转化横幅与碳灰页脚",
          nameEn: "Customer Stories, Closing CTA & Charcoal Footer",
          layoutZh: "证言卡流 + 明黄行动带 + #383838 炭灰页脚",
          layoutEn: "Proof Cards + CTA Strip + #383838 Footer",
          noteZh: "集中呈现前沿团队的迁移案例，最终落入 #383838 深炭灰硬派页脚索引全站文档与社区。",
          noteEn: "Features frontier engineering case studies concluding in a #383838 dark charcoal footer.",
          bounds: {
            desktop: {
              topPct: 59.74,
              heightPct: 40.26
            },
            mobile: {
              topPct: 35.2,
              heightPct: 64.8
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/product/pricing/",
      url: "https://motherduck.com/product/pricing/",
      desktopImg: "/catalog/motherduck/pages/pricing-desktop.webp",
      mobileImg: "/catalog/motherduck/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖沙定价页首屏与免费档位卡",
          nameEn: "Warm Sand Pricing Hero & Tier Cards",
          layoutZh: "明黄公告 + 顶栏 + 硬框多列套餐卡",
          layoutEn: "Promo Strip + Header + Hard-Bordered Tier Cards",
          noteZh: "以 2px #383838 实线直角卡片清晰列出 Free、Lite、Business 与 Enterprise 档位及每 CU 算力单价。",
          noteEn: "Lays out Free, Lite, Business, and Enterprise plans in 2px #383838 bordered neo-brutalist tier cards.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 14.93
            },
            mobile: {
              topPct: 0,
              heightPct: 45
            }
          }
        },
        {
          index: "02",
          nameZh: "全量功能对照表与无服务器实例规格",
          nameEn: "Plan Comparison Matrix & Instance Specs",
          layoutZh: "硬线表格矩阵 + 实例规格卡 + 页脚",
          layoutEn: "Crisp Grid Table + Instance Cards + Footer",
          noteZh: "逐行对照并发连接、安全认证、S3 直连与无服务器实例规格表，收束至炭灰页脚。",
          noteEn: "Compares concurrency, security certifications, and serverless Duckling instance tiers above the footer.",
          bounds: {
            desktop: {
              topPct: 14.93,
              heightPct: 85.07
            },
            mobile: {
              topPct: 45,
              heightPct: 55
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "工程博客",
      titleEn: "Blog",
      path: "/blog/",
      url: "https://motherduck.com/blog/",
      desktopImg: "/catalog/motherduck/pages/changelog-desktop.webp",
      mobileImg: "/catalog/motherduck/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "博客头图与 DuckDB 生态月报置顶",
          nameEn: "Blog Masthead & DuckDB Ecosystem Featured Post",
          layoutZh: "全大写刊头 + 置顶双栏卡片",
          layoutEn: "Uppercase Masthead + Featured Split Card",
          noteZh: "延续暖沙 #F4EFEA 与 2px 炭灰硬框风格，高亮 DuckDB 生态动态与数据工程专题。",
          noteEn: "Maintains the #F4EFEA warm-sand and 2px #383838 framed style for DuckDB ecosystem newsletters.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 25.03
            },
            mobile: {
              topPct: 0,
              heightPct: 12.79
            }
          }
        },
        {
          index: "02",
          nameZh: "数据管道文章网格与炭灰页脚",
          nameEn: "Data Engineering Articles & Charcoal Footer",
          layoutZh: "直角硬框文章流 + 炭灰页脚",
          layoutEn: "Framed Article Grid + Charcoal Footer",
          noteZh: "规整呈现分析架构评论、发布说明与教程，底部衔接炭灰全站导航。",
          noteEn: "Presents analytics essays, release updates, and tutorials ending in the #383838 charcoal footer.",
          bounds: {
            desktop: {
              topPct: 25.03,
              heightPct: 74.97
            },
            mobile: {
              topPct: 12.79,
              heightPct: 87.21
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "motherduck-sec-01",
      index: "01",
      nameZh: "明黄通告带与暖沙硬框页眉组合",
      nameEn: "Yellow Announcement Strip & Warm Sand Masthead",
      selector: "<header>",
      bbox: "1440 × 122px (y: 0px)",
      img: "/catalog/motherduck/sections/01-header.webp",
      noteZh: "#FFDE00 明黄横幅叠加 #F4EFEA 暖沙导航，所有按钮采用 2px #383838 实线描边与 2px 锐角。",
      noteEn: "#FFDE00 yellow promo bar over the #F4EFEA masthead with 2px #383838 outlined sky-blue buttons."
    },
    {
      id: "motherduck-sec-02",
      index: "02",
      nameZh: "全大写等宽首屏与黑框产品演示",
      nameEn: "Uppercase Monospace Hero & Framed Demo",
      selector: "<section>",
      bbox: "1440 × 633px (y: 122px)",
      img: "/catalog/motherduck/sections/02-section.webp",
      noteZh: "44px Aeonik Fono 全大写主标配天蓝硬框 TRY 7 DAYS FREE 按钮，右侧 2px 实黑框呈现 MCP 智能体工作流。",
      noteEn: "44px uppercase Aeonik Fono headline with #97D4FF sharp buttons beside a crisp 2px-bordered interactive product video."
    },
    {
      id: "motherduck-sec-03",
      index: "03",
      nameZh: "天蓝手绘云朵无服务器分析段",
      nameEn: "Sky-Blue Hand-Drawn Cloud Analytics Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 755px)",
      img: "/catalog/motherduck/sections/03-section.webp",
      noteZh: "以黑实线横切大面积 #97D4FF 天蓝区块并配复古漫画云朵，形成强烈色块节拍与趣味工程人格。",
      noteEn: "Crisp horizontal rule into a full-bleed #97D4FF sky band with comic-inked clouds delivering unmistakable playful engineering character."
    },
    {
      id: "motherduck-sec-04",
      index: "04",
      nameZh: "Flights 交互式混合查询案例卡",
      nameEn: "Flights Hybrid Query Interactive Card",
      selector: "<article>",
      bbox: "1440 × 803px (y: 1727px)",
      img: "/catalog/motherduck/sections/04-article.webp",
      noteZh: "以 0px 直角卡片与 32px 等宽标题拆解 DuckDB 混合执行路径，兼顾复古手册质感与现代数据清晰度。",
      noteEn: "0px square technical manual cards with 32px monospace subheadings demonstrating hybrid DuckDB execution."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖沙再生纸画布",
      roleEn: "Warm Sand Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#F4EFEA",
      share: "57.1%"
    },
    {
      roleZh: "复古天蓝区块与主按钮",
      roleEn: "Retro Sky Blue Band & CTA",
      cssVar: "--brand-accent",
      hex: "#97D4FF",
      share: "34.1%"
    },
    {
      roleZh: "纯白演示卡片底",
      roleEn: "Crisp White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "4.5%"
    },
    {
      roleZh: "深炭灰描边与主文字",
      roleEn: "Charcoal Ink & 2px Borders",
      cssVar: "--brand-ink",
      hex: "#383838",
      share: "2.9%"
    },
    {
      roleZh: "鸭黄醒目通告色",
      roleEn: "Duck Yellow Banner Accent",
      cssVar: "--brand-yellow",
      hex: "#FFDE00",
      share: "0.8%"
    },
    {
      roleZh: "薄荷冰青辅助亮色",
      roleEn: "Mint Cyan Secondary Highlight",
      cssVar: "--brand-mint",
      hex: "#B0FFF4",
      share: "0.5%"
    },
    {
      roleZh: "中灰辅助说明文字",
      roleEn: "Muted Technical Gray",
      cssVar: "--brand-muted",
      hex: "#666666",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik Fono",
      freeAlternative: "Space Mono",
      size: "44px",
      weight: "400",
      lineHeight: "48px (1.09)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"Space Mono\", monospace; font-size: 44px; font-weight: 400; line-height: 1.09; text-transform: uppercase; color: #383838;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik Fono",
      freeAlternative: "Space Mono",
      size: "40px",
      weight: "400",
      lineHeight: "48px (1.20)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"Space Mono\", monospace; font-size: 40px; font-weight: 400; line-height: 1.2; text-transform: uppercase; color: #383838;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Aeonik Fono",
      freeAlternative: "Space Mono",
      size: "32px",
      weight: "400",
      lineHeight: "38.4px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Space Mono\", monospace; font-size: 32px; font-weight: 400; line-height: 1.2; color: #383838;"
    },
    {
      level: "Body & Banner Meta",
      detectedFamily: "Aeonik Fono",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.57; color: #383838;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "2px 炭灰描边天蓝主按钮（START FREE）",
      targetEn: "2px Charcoal-Bordered Sky Primary CTA",
      radius: "2px",
      border: "2px solid #383838",
      shadow: "none",
      extra: "height: 44px · padding: 11.5px 18px · background: #97D4FF",
      cssSnippet: "height: 44px; padding: 11.5px 18px; border-radius: 2px; background: #97D4FF; color: #383838; border: 2px solid #383838; text-transform: uppercase;"
    },
    {
      targetZh: "0px 直角黑框工程卡片",
      targetEn: "0px Sharp-Bordered Engineering Card",
      radius: "0px",
      border: "2px solid #383838",
      shadow: "none",
      extra: "background: #FFFFFF · crisp technical manual framing",
      cssSnippet: "background: #FFFFFF; border: 2px solid #383838; border-radius: 0px;"
    },
    {
      targetZh: "明黄公告条与暖沙顶栏",
      targetEn: "Yellow Strip & Warm Sand Header",
      radius: "0px",
      border: "1px solid #383838",
      shadow: "none",
      extra: "total height: 122px · max-width: 1302px · background: #F4EFEA",
      cssSnippet: "max-width: 1302px; margin: 0 auto; background: #F4EFEA; border-bottom: 1px solid #383838;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天蓝硬框主行动键（START FREE）",
      targetEn: "Sky Hard-Bordered Primary CTA",
      restBg: "#97D4FF",
      restBorder: "#383838",
      restColor: "#383838",
      hoverBg: "#FFDE00",
      hoverBorder: "#383838",
      hoverColor: "#383838",
      transition: "140ms ease",
      cssSnippet: ".md-btn-primary { background: #97D4FF; border: 2px solid #383838; color: #383838; border-radius: 2px; transition: background-color 140ms ease; }\n.md-btn-primary:hover { background: #FFDE00; }"
    },
    {
      targetZh: "暖沙底炭灰框次级按钮（BOOK A DEMO）",
      targetEn: "Warm Sand Outlined Secondary CTA",
      restBg: "#F4EFEA",
      restBorder: "#383838",
      restColor: "#383838",
      hoverBg: "#383838",
      hoverBorder: "#383838",
      hoverColor: "#F4EFEA",
      transition: "140ms ease",
      cssSnippet: ".md-btn-ghost { background: #F4EFEA; border: 2px solid #383838; color: #383838; border-radius: 2px; transition: all 140ms ease; }\n.md-btn-ghost:hover { background: #383838; color: #F4EFEA; }"
    }
  ]
};
