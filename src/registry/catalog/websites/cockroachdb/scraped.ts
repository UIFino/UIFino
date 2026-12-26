import type { CatalogScrapedData } from "@/core/design-md";

export const cockroachdbScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.cockroachlabs.com/",
      desktopImg: "/catalog/cockroachdb/pages/home-desktop.webp",
      mobileImg: "/catalog/cockroachdb/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.73
            },
            mobile: {
              topPct: 0,
              heightPct: 0.5
            }
          }
        },
        {
          index: "02",
          nameZh: "Continuum 首屏",
          nameEn: "Violet Aurora Masthead & Continuum Hero",
          layoutZh: "紫顶通告条 + 黑底顶栏 + 80px 极细主标",
          layoutEn: "Purple Ticker + Black Header + 80px Light Hero",
          noteZh: "纯黑 #000000 画布上以 #9059FF 电光紫流体极光包裹 80px Geist 200 超轻字重主标题，关键词采用 #AEDE54 青柠绿点亮，并配 35px 胶囊主按钮与视频演示卡。",
          noteEn: "Pure #000000 canvas framed by #9059FF electric-violet aurora waves, 80px Geist 200 ultra-light headline accented in #AEDE54 lime, and 35px pill CTAs.",
          bounds: {
            desktop: {
              topPct: 0.73,
              heightPct: 7.87
            },
            mobile: {
              topPct: 0.5,
              heightPct: 7.12
            }
          }
        },
        {
          index: "03",
          nameZh: "分布式弹性架构定位带",
          nameEn: "Distributed Resilience Positioning Strip",
          layoutZh: "全宽黑底价值主张区",
          layoutEn: "Full-Bleed Dark Value Band",
          noteZh: "衔接首屏高反差叙事，提炼全球多活集群零妥协弹性与智能体云数据库架构主张。",
          noteEn: "Continues the high-contrast dark narrative highlighting zero-compromise multi-region resilience for agentic workloads.",
          bounds: {
            desktop: {
              topPct: 8.6,
              heightPct: 3.97
            },
            mobile: {
              topPct: 7.62,
              heightPct: 3.06
            }
          }
        },
        {
          index: "04",
          nameZh: "全球多活容灾能力展示区",
          nameEn: "Global Active-Active Capability Showcase",
          layoutZh: "黑底图解 + 冰青高光标签",
          layoutEn: "Dark Architecture Visual + Cyan Accents",
          noteZh: "结合 #60ECFF 冰青与 #C8ACFF 淡紫等宽标签呈现跨区复制、零停机扩容与强一致性机制。",
          noteEn: "Combines #60ECFF cyan and #C8ACFF lavender monospace markers to present active-active replication and zero-downtime scale.",
          bounds: {
            desktop: {
              topPct: 12.57,
              heightPct: 6.38
            },
            mobile: {
              topPct: 10.68,
              heightPct: 6.34
            }
          }
        },
        {
          index: "05",
          nameZh: "云原生自动化编排与安全底座",
          nameEn: "Cloud Automation & Enterprise Security Band",
          layoutZh: "双栏特性卡 + 数据隔离图谱",
          layoutEn: "Two-Column Feature Grid + Security Diagram",
          noteZh: "面向金融与高并发业务呈现精细化区域合规、加密隔离与弹性算力调度。",
          noteEn: "Details regional compliance, data domiciling, encryption isolation, and elastic compute scaling.",
          bounds: {
            desktop: {
              topPct: 18.95,
              heightPct: 5.7
            },
            mobile: {
              topPct: 17.02,
              heightPct: 4.33
            }
          }
        },
        {
          index: "06",
          nameZh: "关键性能指标与 SLA 承诺条",
          nameEn: "Throughput Metrics & Availability Band",
          layoutZh: "冰青大数字指标行",
          layoutEn: "Cyan Oversized Metric Strip",
          noteZh: "以 40px GeistSans 200 搭配 #60ECFF 亮青数字凸显 PB 级在线数据规模与五个九可用率。",
          noteEn: "Sets 40px GeistSans 200 metrics in #60ECFF cyan highlighting petabyte-scale live data and five-nines availability.",
          bounds: {
            desktop: {
              topPct: 24.65,
              heightPct: 3.45
            },
            mobile: {
              topPct: 21.35,
              heightPct: 7.46
            }
          }
        },
        {
          index: "07",
          nameZh: "客户故事引导标题带",
          nameEn: "Customer Stories Intro Header",
          layoutZh: "16px 大写等宽眉标 + 40px 标题",
          layoutEn: "16px Mono Kicker + 40px Section Heading",
          noteZh: "使用 3.2px 宽字距 #60ECFF GeistMono 眉标引出全球标杆客户实证模块。",
          noteEn: "Uses wide-tracked 3.2px #60ECFF GeistMono kickers to introduce enterprise customer case studies.",
          bounds: {
            desktop: {
              topPct: 28.1,
              heightPct: 1.7
            },
            mobile: {
              topPct: 28.81,
              heightPct: 0.65
            }
          }
        },
        {
          index: "08",
          nameZh: "企业案例矩阵、资讯流与深黑页脚",
          nameEn: "Customer Matrix, Articles & Black Footer",
          layoutZh: "多列案例卡 + 浅色反差条 + 页脚",
          layoutEn: "Case Study Grid + Editorial Band + Footer",
          noteZh: "集成全球客户落地数据、#AEDE54 绿标最新技术文章流、底部免费试用转化卡与完整站点地图。",
          noteEn: "Combines enterprise case study cards, #AEDE54-tagged engineering articles, closing trial CTA, and full dark sitemap footer.",
          bounds: {
            desktop: {
              topPct: 29.8,
              heightPct: 70.2
            },
            mobile: {
              topPct: 29.46,
              heightPct: 70.54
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
      url: "https://www.cockroachlabs.com/blog/",
      desktopImg: "/catalog/cockroachdb/pages/changelog-desktop.webp",
      mobileImg: "/catalog/cockroachdb/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "分布式数据库工程博客索引流",
          nameEn: "Engineering Blog Directory & Featured Posts",
          layoutZh: "精选置顶卡 + 分类筛选 + 多列文章网格",
          layoutEn: "Featured Card + Category Filter + Post Grid",
          noteZh: "集中收录 CockroachDB 内核架构解析、AI 数据云发布公告与高可用最佳实践文章。",
          noteEn: "Indexes CockroachDB kernel deep dives, release announcements, and distributed SQL engineering posts.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 61.34
            },
            mobile: {
              topPct: 0,
              heightPct: 64.59
            }
          }
        },
        {
          index: "02",
          nameZh: "免费试用转化区与全局页脚",
          nameEn: "Get Started CTA & Global Footer",
          layoutZh: "转化横幅 + 五栏页脚",
          layoutEn: "Closing CTA Banner + Sitemap Footer",
          noteZh: "收束博客阅读路径并引导体验 CockroachDB Cloud 免费集群，底部承接企业合规与文档导航。",
          noteEn: "Closes the blog flow with a free cluster CTA above the full multi-column corporate footer.",
          bounds: {
            desktop: {
              topPct: 61.34,
              heightPct: 38.66
            },
            mobile: {
              topPct: 64.59,
              heightPct: 35.41
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cockroachdb-sec-01",
      index: "01",
      nameZh: "紫雾流体极光首屏与双胶囊操作区",
      nameEn: "Violet Aurora Hero & Dual Pill Actions",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/cockroachdb/sections/01-div.webp",
      noteZh: "纯黑 #000000 基底结合紫红流动极光曲面、80px Geist 200 超轻标题与 #AEDE54 青柠绿强调词，右侧嵌视频卡片。",
      noteEn: "Pure #000000 hero with #9059FF flowing aurora waves, 80px Geist 200 ultra-light headline accented in #AEDE54 lime, and video card."
    },
    {
      id: "cockroachdb-sec-02",
      index: "02",
      nameZh: "分布式云数据库核心能力图示区",
      nameEn: "Distributed Cloud Architecture Showcase",
      selector: "<div>",
      bbox: "1440 × 664px (y: 1309px)",
      img: "/catalog/cockroachdb/sections/03-div.webp",
      noteZh: "在 1296px 宽容器内以纯黑负空间衬托柔和淡紫、冰青与青柠粉彩色块，清晰拆解跨区域容灾能力。",
      noteEn: "Uses pure black negative space inside a 1296px container to frame pastel cyan, violet, and lime capability modules."
    },
    {
      id: "cockroachdb-sec-03",
      index: "03",
      nameZh: "企业级可靠性与性能标尺段",
      nameEn: "Enterprise Resilience & Scale Band",
      selector: "<div>",
      bbox: "1440 × 450px (y: 1973px)",
      img: "/catalog/cockroachdb/sections/04-div.webp",
      noteZh: "通过轻盈 200 字重无衬线大标题与等宽遥测标签形成锋利对比，强化关键任务数据库的科技张力。",
      noteEn: "Contrasts 200-weight thin display typography against wide-tracked monospace telemetry labels for mission-critical authority."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑绝对画布",
      roleEn: "Pure Black Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "91.7%"
    },
    {
      roleZh: "冰青极光柔和面",
      roleEn: "Ice Cyan Pastel Surface",
      cssVar: "--brand-cyan-tint",
      hex: "#DFFBFF",
      share: "2.2%"
    },
    {
      roleZh: "青柠绿柔和强调面",
      roleEn: "Lime Pastel Accent",
      cssVar: "--brand-lime-tint",
      hex: "#D7EEA9",
      share: "2.2%"
    },
    {
      roleZh: "薰衣草淡紫高光面",
      roleEn: "Lavender Highlight",
      cssVar: "--brand-lavender",
      hex: "#C8ACFF",
      share: "2.2%"
    },
    {
      roleZh: "电光紫主行动色",
      roleEn: "Electric Violet Primary",
      cssVar: "--brand-accent",
      hex: "#9059FF",
      share: "1.6%"
    },
    {
      roleZh: "荧光青柠关键词色",
      roleEn: "Neon Lime Keyword Ink",
      cssVar: "--brand-lime",
      hex: "#AEDE54",
      share: "0.9%"
    },
    {
      roleZh: "冰青遥测指标色",
      roleEn: "Telemetry Cyan Ink",
      cssVar: "--brand-cyan",
      hex: "#60ECFF",
      share: "0.7%"
    },
    {
      roleZh: "纯白核心标题墨",
      roleEn: "Pure White Display Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "80px",
      weight: "200",
      lineHeight: "88px (1.10)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 80px; font-weight: 200; line-height: 1.1; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "40px",
      weight: "200",
      lineHeight: "50px (1.25)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 40px; font-weight: 200; line-height: 1.25; letter-spacing: -1px; color: #FFFFFF;"
    },
    {
      level: "H3 Metric Display",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "40px",
      weight: "200",
      lineHeight: "50px (1.25)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 40px; font-weight: 200; line-height: 1.25; color: #60ECFF;"
    },
    {
      level: "Kicker & Mono Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "16px",
      weight: "200",
      lineHeight: "24px (1.50)",
      tracking: "0.2em",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 16px; font-weight: 200; line-height: 1.5; letter-spacing: 3.2px; text-transform: uppercase; color: #60ECFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫大胶囊主行动键（Try Continuum for Free）",
      targetEn: "Electric Violet Pill Primary CTA",
      radius: "35px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 12px 24px · background: #9059FF",
      cssSnippet: "height: 48px; padding: 12px 24px; border-radius: 35px; background: #9059FF; color: #FFFFFF; font-family: \"Geist Mono\", monospace;"
    },
    {
      targetZh: "黑底细白描边次级胶囊键（Request a Demo）",
      targetEn: "Hairline White Pill Secondary CTA",
      radius: "35px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 48px · padding: 12px 24px · background: transparent",
      cssSnippet: "height: 48px; padding: 12px 24px; border-radius: 35px; background: transparent; border: 1px solid #FFFFFF; color: #FFFFFF;"
    },
    {
      targetZh: "顶部黑底导航栏与 1296px 内容轨",
      targetEn: "Black Header & 1296px Content Rail",
      radius: "0px",
      border: "1px solid rgba(255,255,255,0.14)",
      shadow: "none",
      extra: "max-width: 1296px · top #9059FF ticker strip",
      cssSnippet: "max-width: 1296px; margin: 0 auto; background: #000000; border-bottom: 1px solid rgba(255,255,255,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫胶囊主按钮",
      targetEn: "Electric Violet Pill Primary CTA",
      restBg: "#9059FF",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#A478FF",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "200ms ease",
      cssSnippet: ".crdb-btn-primary { background: #9059FF; color: #FFFFFF; border-radius: 35px; transition: all 200ms ease; }\n.crdb-btn-primary:hover { background: #A478FF; color: #000000; }"
    },
    {
      targetZh: "青柠绿描边顶栏试用键（Try For Free）",
      targetEn: "Lime-Bordered Header Trial Pill",
      restBg: "transparent",
      restBorder: "#AEDE54",
      restColor: "#FFFFFF",
      hoverBg: "#AEDE54",
      hoverBorder: "#AEDE54",
      hoverColor: "#000000",
      transition: "200ms ease",
      cssSnippet: ".crdb-btn-lime { background: transparent; border: 1px solid #AEDE54; color: #FFFFFF; border-radius: 35px; transition: all 200ms ease; }\n.crdb-btn-lime:hover { background: #AEDE54; color: #000000; }"
    }
  ]
};
