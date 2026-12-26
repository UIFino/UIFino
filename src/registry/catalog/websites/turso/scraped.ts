import type { CatalogScrapedData } from "@/core/design-md";

export const tursoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://turso.tech/",
      desktopImg: "/catalog/turso/pages/home-desktop.webp",
      mobileImg: "/catalog/turso/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨青通栏导航栏",
          nameEn: "Deep Slate-Teal Top Navbar",
          layoutZh: "左青标中 7 链右双入口",
          layoutEn: "3-Zone Edge Header",
          noteZh: "高度 84px，深墨青画布（#0D1318）内嵌通栏左右竖轨，左侧青绿 TURSO 标，右侧 Login 与 #4FF8D2 荧光青绿主胶囊。",
          noteEn: "84px header framed by vertical rail rules on #0D1318, pairing the #4FF8D2 TURSO mark, 7 nav items, Login, and mint pill CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "左重标题右 SDK 代码首屏与客户条",
          nameEn: "Split Hero, TypeScript SDK & Logo Rail",
          layoutZh: "左文右码 + 细线客户条",
          layoutEn: "Split Code Hero + Logos",
          noteZh: "左侧 60px Inter 800 极粗标题并用 #4FF8D2 高亮第二行，右侧直接展示 14 行 setup.ts 创建每用户数据库代码，下方紧接 8 家技术团队徽标。",
          noteEn: "60px 800-weight Inter headline with #4FF8D2 accent line opposite a live setup.ts snippet, grounded by an 8-logo trust strip.",
          bounds: {
            desktop: {
              topPct: 2,
              heightPct: 10.98
            },
            mobile: {
              topPct: 4,
              heightPct: 10.91
            }
          }
        },
        {
          index: "03",
          nameZh: "单库集中模式与多租户舰队架构对比",
          nameEn: "Centralized vs Fleet Control Plane Diagram",
          layoutZh: "居中论述 + 双侧拓扑图",
          layoutEn: "Manifesto + Split Diagram",
          noteZh: "以暗底细框（#283944）左右对照传统共享单库 T1–T9 与 Turso 每租户独立数据库集群架构，信息密度直观清晰。",
          noteEn: "Hairline-bordered dark schematic contrasting a single shared database (T1–T9) against Turso's isolated per-tenant fleet plane.",
          bounds: {
            desktop: {
              topPct: 12.98,
              heightPct: 24.06
            },
            mobile: {
              topPct: 14.91,
              heightPct: 20.45
            }
          }
        },
        {
          index: "04",
          nameZh: "嵌入式端云同步与三列实战案例",
          nameEn: "Embedded Replication & Production Cases",
          layoutZh: "左说明右证言 + 3 列案例",
          layoutEn: "Split Quote + 3-Col Cases",
          noteZh: "左侧阐述零延迟本地读写与端云同步，右侧放 CTO 证言卡片，下方三列展示 Engine Labs、Adaptive 与 Poke.com 真实百万库规模。",
          noteEn: "Explains local-first embedded replication beside a CTO testimonial card, followed by a 3-column production showcase.",
          bounds: {
            desktop: {
              topPct: 37.04,
              heightPct: 29.73
            },
            mobile: {
              topPct: 35.36,
              heightPct: 25.36
            }
          }
        },
        {
          index: "05",
          nameZh: "核心技术特性格栅与收尾转化",
          nameEn: "Architecture Properties & Closing CTA",
          layoutZh: "细线网格 + 居中青绿钮",
          layoutEn: "Grid + Centered Mint CTA",
          noteZh: "在贯穿全页的左右细线轨道内收敛 SQLite 架构优势并引导免费启动云端实例。",
          noteEn: "Summarizes core SQLite edge properties inside the vertical rail frame before a centered #4FF8D2 launch CTA.",
          bounds: {
            desktop: {
              topPct: 66.77,
              heightPct: 20.37
            },
            mobile: {
              topPct: 60.72,
              heightPct: 19.29
            }
          }
        },
        {
          index: "06",
          nameZh: "四列青绿分组与社交图标页脚",
          nameEn: "4-Column Mint-Headed Directory Footer",
          layoutZh: "4 列目录 + 底栏图标",
          layoutEn: "4-Col Links + Socials",
          noteZh: "分组标题以 #4FF8D2 荧光青绿点亮（Turso Cloud / Turso Database / Company），底栏左侧品牌徽标与右侧 6 枚社区图标平衡收尾。",
          noteEn: "#4FF8D2 section headers organize Turso Cloud, Database, and Company links above a clean copyright and social icon bar.",
          bounds: {
            desktop: {
              topPct: 87.14,
              heightPct: 12.86
            },
            mobile: {
              topPct: 80.01,
              heightPct: 19.99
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
      url: "https://turso.tech/pricing",
      desktopImg: "/catalog/turso/pages/pricing-desktop.webp",
      mobileImg: "/catalog/turso/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏导航栏",
          nameEn: "Top Navbar",
          layoutZh: "左青标中 7 链右双入口",
          layoutEn: "3-Zone Edge Header",
          noteZh: "高度 84px，延续首页通栏竖轨与荧光青绿行动胶囊。",
          noteEn: "84px header keeping the vertical rail lines and #4FF8D2 primary pill.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.63
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "月年切换与五档青边套餐卡片",
          nameEn: "Billing Toggle & 5-Tier Mint-Border Plans",
          layoutZh: "居中首屏 + 5 列卡片",
          layoutEn: "Hero + 5-Col Plan Cards",
          noteZh: "顶部大标题突出 every stage，下方月/年切换胶囊引导 Free、Developer、Scaler、Pro 与 Enterprise 五档青绿微描边套餐卡。",
          noteEn: "Bold centered hero with Monthly/Yearly toggle leading into 5 teal-hairline plan cards from Free ($0) to Enterprise.",
          bounds: {
            desktop: {
              topPct: 2.63,
              heightPct: 41.34
            },
            mobile: {
              topPct: 4,
              heightPct: 40.34
            }
          }
        },
        {
          index: "03",
          nameZh: "读写行数配额矩阵与计费说明",
          nameEn: "Usage Quotas Matrix & Billing FAQ",
          layoutZh: "全宽对照表 + 问答",
          layoutEn: "Comparison Grid + FAQ",
          noteZh: "透明拆分行读取、行写入、存储容量与数据库数量上限，底部附常见计费问答。",
          noteEn: "Transparently itemizes row reads, row writes, storage, and database limits alongside a concise billing FAQ.",
          bounds: {
            desktop: {
              topPct: 43.97,
              heightPct: 39.15
            },
            mobile: {
              topPct: 44.34,
              heightPct: 35.66
            }
          }
        },
        {
          index: "04",
          nameZh: "四列青绿页脚",
          nameEn: "4-Column Directory Footer",
          layoutZh: "4 列目录 + 底栏图标",
          layoutEn: "4-Col Footer",
          noteZh: "保持全站一致的四列站点地图与版权栏。",
          noteEn: "Consistent 4-column Turso sitemap footer.",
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
      path: "/blog",
      url: "https://turso.tech/blog",
      desktopImg: "/catalog/turso/pages/changelog-desktop.webp",
      mobileImg: "/catalog/turso/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏导航栏",
          nameEn: "Top Navbar",
          layoutZh: "左青标中 7 链右双入口",
          layoutEn: "3-Zone Edge Header",
          noteZh: "高度 84px，深墨青顶栏统一承载工程博客入口。",
          noteEn: "84px slate-teal header anchoring engineering blog and release routes.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.63
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "工程发布与 SQLite 技术博客流",
          nameEn: "Engineering Releases & SQLite Blog Grid",
          layoutZh: "精选头图 + 多列卡片流",
          layoutEn: "Featured + Card Grid",
          noteZh: "聚合架构公告、边缘数据库基准评测与版本发布日志，采用统一深墨青细线卡片容器。",
          noteEn: "Engineering announcements, benchmarks, and release dispatches organized in dark slate hairline cards.",
          bounds: {
            desktop: {
              topPct: 2.63,
              heightPct: 80.49
            },
            mobile: {
              topPct: 4,
              heightPct: 76
            }
          }
        },
        {
          index: "03",
          nameZh: "四列青绿页脚",
          nameEn: "4-Column Directory Footer",
          layoutZh: "4 列目录 + 底栏图标",
          layoutEn: "4-Col Footer",
          noteZh: "统一四列青绿分组页脚。",
          noteEn: "Standard 4-column directory footer.",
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
      id: "about",
      titleZh: "关于产品",
      titleEn: "About",
      path: "/about",
      url: "https://turso.tech/about",
      desktopImg: "/catalog/turso/pages/about-desktop.webp",
      mobileImg: "/catalog/turso/pages/about-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏导航栏",
          nameEn: "Top Navbar",
          layoutZh: "左青标中 7 链右双入口",
          layoutEn: "3-Zone Edge Header",
          noteZh: "高度 84px，与主站保持完全一致的顶部轨道结构。",
          noteEn: "84px global navigation bar matching the main rail layout.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.63
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "多库架构愿景、核心团队与投资方",
          nameEn: "Mission, Engineering Team & Backers",
          layoutZh: "宣言 + 团队网格",
          layoutEn: "Mission + Team Grid",
          noteZh: "呈现开源数据库团队背景、工程价值观与机构投资方墙，延续深墨青网格语言。",
          noteEn: "Presents the open-source database mission, core engineers, and investors inside the slate hairline grid.",
          bounds: {
            desktop: {
              topPct: 2.63,
              heightPct: 80.49
            },
            mobile: {
              topPct: 4,
              heightPct: 76
            }
          }
        },
        {
          index: "03",
          nameZh: "四列青绿页脚",
          nameEn: "4-Column Directory Footer",
          layoutZh: "4 列目录 + 底栏图标",
          layoutEn: "4-Col Footer",
          noteZh: "收口至标准四列目录页脚。",
          noteEn: "Closes with the standard 4-column footer.",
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
      id: "turso-sec-01",
      index: "01",
      nameZh: "深墨青通栏导航与荧光青主胶囊",
      nameEn: "Slate-Teal Navbar & Mint Pill CTA",
      selector: "<header>",
      bbox: "1440 × 84px (y: 40px)",
      img: "/catalog/turso/sections/01-header.webp",
      noteZh: "实测高度 84px，#0D1318 深海墨青底板两侧以 1px #283944 竖线收边，右侧高辨识度 #4FF8D2 荧光青胶囊搭配纯黑粗字。",
      noteEn: "Measured 84px #0D1318 navbar framed by vertical #283944 rail lines and anchored by a vivid #4FF8D2 pill button."
    },
    {
      id: "turso-sec-02",
      index: "02",
      nameZh: "极粗双色大标题与实时 SDK 代码窗",
      nameEn: "ExtraBold Dual-Tone Hero & Code Card",
      selector: "<section>",
      bbox: "1440 × 760px (y: 124px)",
      img: "/catalog/turso/sections/02-hero.webp",
      noteZh: "左侧 60px Inter 800 极粗标题用纯白+青绿撞色强化记忆，右侧 setup.ts 代码框直示单行创建数据库 API。",
      noteEn: "60px 800-weight Inter headline pairing white and #4FF8D2 ink opposite an interactive setup.ts dark code window."
    },
    {
      id: "turso-sec-03",
      index: "03",
      nameZh: "单库集中 vs 多租户控制面拓扑图",
      nameEn: "Centralized vs Fleet Control Plane",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1060px)",
      img: "/catalog/turso/sections/03-section.webp",
      noteZh: "大圆角暗卡（#101317 + 1px #283944）左右对比传统单库与每租户独立 SQLite 舰队模型，极简线条不添炫光。",
      noteEn: "Rounded dark container (#101317, 1px #283944 border) cleanly contrasting shared single-DB tenancy with isolated per-tenant DBs."
    },
    {
      id: "turso-sec-04",
      index: "04",
      nameZh: "嵌入式同步与三列 AI 代理客户案例",
      nameEn: "Embedded Sync & 3-Col Agent Cases",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3200px)",
      img: "/catalog/turso/sections/04-section.webp",
      noteZh: "上方左右分栏呈现本地零延迟同步与 CTO 评语，下方三列细框卡片顶部各配一条青绿短下划线聚焦标杆数据。",
      noteEn: "Split embedded-replication narrative and CTO quote over a 3-column case grid accented by crisp #4FF8D2 underlines."
    },
    {
      id: "turso-sec-05",
      index: "05",
      nameZh: "五档青边套餐卡与月年切换胶囊",
      nameEn: "5-Tier Mint-Bordered Pricing Grid",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 110px)",
      img: "/catalog/turso/sections/05-pricing-tiers.webp",
      noteZh: "居中大标题与 #4FF8D2 焦点词引导 Monthly/Yearly 胶囊切换，下方五档套餐卡采用微青绿顶边细框呈现。",
      noteEn: "Centered pricing hero with Monthly/Yearly pill toggle above 5 subtle teal-bordered tier cards."
    },
    {
      id: "turso-sec-06",
      index: "06",
      nameZh: "四列青绿分类页脚",
      nameEn: "4-Column Mint-Headed Footer",
      selector: "<footer>",
      bbox: "1440 × 575px (y: 7655px)",
      img: "/catalog/turso/sections/06-footer.webp",
      noteZh: "延续页面左右垂直结构线，四列目录用青绿小标题引导，底部左标右 6 枚社交图标利落收尾。",
      noteEn: "Preserves the page's outer vertical rail borders around 4 mint-titled columns and a compact copyright/social footer row."
    }
  ],
  measuredColors: [
    {
      roleZh: "深海墨青主画布",
      roleEn: "Deep Slate-Teal Canvas",
      cssVar: "--brand-canvas",
      hex: "#0D1318",
      share: "32.9%"
    },
    {
      roleZh: "深炭区块底板",
      roleEn: "Dark Charcoal Band",
      cssVar: "--brand-surface",
      hex: "#0F1317",
      share: "27.2%"
    },
    {
      roleZh: "卡片内层暗面",
      roleEn: "Inner Card Surface",
      cssVar: "--brand-elevated",
      hex: "#101317",
      share: "27.1%"
    },
    {
      roleZh: "次级导航暗底",
      roleEn: "Secondary Slate Surface",
      cssVar: "--brand-slate",
      hex: "#152029",
      share: "11.0%"
    },
    {
      roleZh: "标志性荧光青绿焦点色",
      roleEn: "Turso Electric Mint",
      cssVar: "--brand-accent",
      hex: "#4FF8D2",
      share: "0.8%"
    },
    {
      roleZh: "高亮浅青交互色",
      roleEn: "Hover Light Mint",
      cssVar: "--brand-accent-hover",
      hex: "#7FFADE",
      share: "0.5%"
    },
    {
      roleZh: "主标题纯白墨色",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.3%"
    },
    {
      roleZh: "正文冷灰蓝墨色",
      roleEn: "Muted Cool Gray Ink",
      cssVar: "--brand-muted",
      hex: "#C5CACE",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "800",
      lineHeight: "60px (1.00)",
      tracking: "-1.5px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 800; line-height: 1.0; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.9px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "32px (1.78)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.78; color: #C5CACE;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "24px (1.85)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.85; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光青绿主胶囊按钮（Start for free now）",
      targetEn: "Electric Mint Primary Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px · bg: #4FF8D2",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 9999px; background: #4FF8D2; color: #0D1318; font-weight: 600;"
    },
    {
      targetZh: "架构拓扑与代码框细线暗卡",
      targetEn: "Hairline Slate Code & Diagram Card",
      radius: "12px",
      border: "1px solid #283945",
      shadow: "none",
      extra: "bg: #101317 · rail: 1px solid rgba(40,57,68,0.6)",
      cssSnippet: "border-radius: 12px; background: #101317; border: 1px solid #283945;"
    },
    {
      targetZh: "深墨青通栏顶栏",
      targetEn: "Slate-Teal Top Navbar",
      radius: "0px",
      border: "1px solid rgba(40,57,68,0.6)",
      shadow: "none",
      extra: "height: 84px · container: 1280px",
      cssSnippet: "height: 84px; background: #0D1318; border-bottom: 1px solid rgba(40,57,68,0.6);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光青绿主胶囊（Try Cloud free / Start for free now）",
      targetEn: "Electric Mint Primary Pill",
      restBg: "#4FF8D2",
      restBorder: "#4FF8D2",
      restColor: "#0D1318",
      hoverBg: "#7FFADE",
      hoverBorder: "#7FFADE",
      hoverColor: "#0D1318",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".turso-btn-primary { background: #4FF8D2; color: #0D1318; border-radius: 9999px; transition: background-color 150ms ease; }\n.turso-btn-primary:hover { background: #7FFADE; }"
    },
    {
      targetZh: "顶栏与导航文字入口（Login / Product）",
      targetEn: "Header Navigation Link",
      restBg: "#0D1318",
      restBorder: "#283945",
      restColor: "#C5CACE",
      hoverBg: "#152029",
      hoverBorder: "#3A4E5C",
      hoverColor: "#4FF8D2",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".turso-nav-link { color: #C5CACE; transition: color 150ms ease; }\n.turso-nav-link:hover { color: #4FF8D2; }"
    },
    {
      targetZh: "案例与套餐细框卡片",
      targetEn: "Hairline Feature & Tier Card",
      restBg: "#101317",
      restBorder: "#283945",
      restColor: "#FFFFFF",
      hoverBg: "#152029",
      hoverBorder: "#4FF8D2",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".turso-card { background: #101317; border: 1px solid #283945; border-radius: 12px; transition: border-color 200ms ease, background-color 200ms ease; }\n.turso-card:hover { background: #152029; border-color: rgba(79,248,210,0.7); }"
    }
  ]
};
