import type { CatalogScrapedData } from "@/core/design-md";

export const timescaleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.timescale.com/",
      desktopImg: "/catalog/timescale/pages/home-desktop.webp",
      mobileImg: "/catalog/timescale/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "电光蓝公告带与 Tiger Data 顶栏",
          nameEn: "Cobalt Announcement Strip & Tiger Data Header",
          layoutZh: "蓝底通告条 + 70px 白底导航 + 双矩形按钮",
          layoutEn: "Blue Banner + 70px White Header + Dual CTAs",
          noteZh: "顶部以高饱和电光蓝点阵通告条发布 Tiger Lake 公告，下方 70px 纯白顶栏集成虎头标识、GitHub 星标计数与 4px 锐利黑按钮。",
          noteEn: "Cobalt blue announcement strip above a crisp 70px white header with the Tiger Data mark, GitHub star count, and sharp 4px black CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.42
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "荧光黄徽章与居中时序首屏",
          nameEn: "Neon-Yellow Badge & Centered Time-Series Hero",
          layoutZh: "居中 80px 粗黑主标 + 双按钮 + 客户 Logo 带",
          layoutEn: "Centered 80px Bold Hero + Dual CTAs + Logo Row",
          noteZh: "纯白 #FFFFFF 画布上方悬浮 #F1FF5C 荧光黄 CREATORS OF TIMESCALEDB 等宽标签，下方 80px GeistSans 700 紧凑负字距主标极具工业力量感。",
          noteEn: "Pure #FFFFFF canvas with a #F1FF5C neon-yellow CREATORS OF TIMESCALEDB pill above a tight-tracked 80px GeistSans 700 headline.",
          bounds: {
            desktop: {
              topPct: 1.42,
              heightPct: 12.13
            },
            mobile: {
              topPct: 0.87,
              heightPct: 10.05
            }
          }
        },
        {
          index: "03",
          nameZh: "碳黑单实例极限规模遥测带",
          nameEn: "Carbon-Black Single-Instance Scale Telemetry Band",
          layoutZh: "暗黑点阵纹理底板 + 荧光黄大指标",
          layoutEn: "Dark Halftone Texture Band + Yellow Metrics",
          noteZh: "画面骤然切入 #101013 碳黑工业点阵面板，以 #F1FF5C 等宽荧光黄数字呈现日均 3 万亿指标、千万亿数据点与 3PB 存储量级。",
          noteEn: "Dramatic contrast shift to a #101013 halftone carbon band showcasing 3 trillion daily metrics and 3 petabytes in #F1FF5C monospace.",
          bounds: {
            desktop: {
              topPct: 13.55,
              heightPct: 12.48
            },
            mobile: {
              topPct: 10.92,
              heightPct: 7.56
            }
          }
        },
        {
          index: "04",
          nameZh: "极限机器数据负载核心特性矩阵",
          nameEn: "Hardest Machine-Data Workloads Capability Grid",
          layoutZh: "52px 章节标题 + 多列工业能力卡",
          layoutEn: "52px Section Heading + Industrial Feature Grid",
          noteZh: "以 #FAFAFA 与 #FFFFFF 交替底色配 #CCCCD5 机械灰细框，分栏解析自动分区、列式压缩与实时连续聚合。",
          noteEn: "Alternates #FAFAFA and #FFFFFF surfaces with #CCCCD5 crisp borders covering automatic partitioning, columnar compression, and continuous aggregates.",
          bounds: {
            desktop: {
              topPct: 26.03,
              heightPct: 18.85
            },
            mobile: {
              topPct: 18.48,
              heightPct: 20.99
            }
          }
        },
        {
          index: "05",
          nameZh: "基准吞吐对比与湖仓同步演示",
          nameEn: "Throughput Benchmarks & Lakehouse Sync Band",
          layoutZh: "深浅对照图表 + 架构图解",
          layoutEn: "Contrast Charts + Lakehouse Diagram",
          noteZh: "展示标准 PostgreSQL 与 TimescaleDB 在高频写入、压缩比和冷热分层查询下的性能差距。",
          noteEn: "Compares standard Postgres against TimescaleDB compression ratios, ingest throughput, and tiered lakehouse sync.",
          bounds: {
            desktop: {
              topPct: 44.88,
              heightPct: 14.06
            },
            mobile: {
              topPct: 39.47,
              heightPct: 10.52
            }
          }
        },
        {
          index: "06",
          nameZh: "工业物联网伙伴与客户实证区",
          nameEn: "Industrial Partners & Customer Proof",
          layoutZh: "伙伴徽标墙 + 深度行业案例",
          layoutEn: "Partner Logo Wall + Vertical Case Studies",
          noteZh: "覆盖能源电网、制造工厂、车队遥测与金融行情等硬核工业场景案例。",
          noteEn: "Highlights industrial telemetry deployments across energy grids, manufacturing, fleet tracking, and financial tick data.",
          bounds: {
            desktop: {
              topPct: 58.94,
              heightPct: 20.45
            },
            mobile: {
              topPct: 49.99,
              heightPct: 27.28
            }
          }
        },
        {
          index: "07",
          nameZh: "快速迁移转化带与多栏页脚",
          nameEn: "Migration CTA & Multi-Column Footer",
          layoutZh: "高对比转化卡 + 碳黑页脚",
          layoutEn: "Closing Migration CTA + Dark Footer",
          noteZh: "提供从原生 Postgres 一键迁移或 30 天云端试用的行动入口，底部收束文档、社区与合规索引。",
          noteEn: "Closes with instant migration and cloud trial CTAs above the structured product, developer, and legal footer.",
          bounds: {
            desktop: {
              topPct: 79.39,
              heightPct: 20.61
            },
            mobile: {
              topPct: 77.27,
              heightPct: 22.73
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
      url: "https://www.timescale.com/pricing",
      desktopImg: "/catalog/timescale/pages/pricing-desktop.webp",
      mobileImg: "/catalog/timescale/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与核心计费理念",
          nameEn: "Pricing Hero & Transparent Billing Philosophy",
          layoutZh: "顶栏 + 居中定价标题 + 算价引导",
          layoutEn: "Header + Centered Pricing Hero + Calculator Intro",
          noteZh: "阐明按实际压缩后存储与弹性算力透明计费的原则，消除时序存储账单焦虑。",
          noteEn: "Introduces Tiger Data's transparent compute and post-compression storage pricing model.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 22.75
            },
            mobile: {
              topPct: 0,
              heightPct: 7.33
            }
          }
        },
        {
          index: "02",
          nameZh: "云端套餐阶梯与全量特性矩阵",
          nameEn: "Cloud Tier Cards & Feature Comparison Matrix",
          layoutZh: "多档套餐卡 + 规格明细对照表",
          layoutEn: "Tier Cards + Detailed Capability Table",
          noteZh: "细致对比开发版、性能版、规模版与企业专属集群在高可用副本、S3 分层与合规 SLA 上的配置差异。",
          noteEn: "Contrasts cloud tiers across high availability, S3 tiered storage, read replicas, and enterprise compliance SLAs.",
          bounds: {
            desktop: {
              topPct: 22.75,
              heightPct: 41.52
            },
            mobile: {
              topPct: 7.33,
              heightPct: 52.51
            }
          }
        },
        {
          index: "03",
          nameZh: "常见计费问答、行动横幅与页脚",
          nameEn: "Billing FAQ, Quickstart CTA & Footer",
          layoutZh: "手风琴问答 + 转化条 + 页脚",
          layoutEn: "Accordion FAQ + Closing CTA + Footer",
          noteZh: "解答压缩率估算、试用额度与企业采购流程并收束至标准页脚。",
          noteEn: "Answers storage compression, trial credit, and enterprise procurement questions above the footer.",
          bounds: {
            desktop: {
              topPct: 64.27,
              heightPct: 35.73
            },
            mobile: {
              topPct: 59.84,
              heightPct: 40.16
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://www.timescale.com/blog",
      desktopImg: "/catalog/timescale/pages/changelog-desktop.webp",
      mobileImg: "/catalog/timescale/pages/changelog-mobile.webp",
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
              heightPct: 2.18
            },
            mobile: {
              topPct: 0,
              heightPct: 1.22
            }
          }
        },
        {
          index: "02",
          nameZh: "Tiger Lake 置顶发布横幅",
          nameEn: "Featured Release Banner",
          layoutZh: "70px 白顶栏 + 置顶精选文章卡",
          layoutEn: "70px White Header + Featured Launch Card",
          noteZh: "聚焦 Tiger Lake 与 pg_vectorscale 等核心内核发布动态。",
          noteEn: "Spotlights flagship product launches including Tiger Lake and pg_vectorscale.",
          bounds: {
            desktop: {
              topPct: 2.18,
              heightPct: 26.84
            },
            mobile: {
              topPct: 1.22,
              heightPct: 29.2
            }
          }
        },
        {
          index: "03",
          nameZh: "Postgres 时序工程文章流与页脚",
          nameEn: "Postgres Engineering Feed & Footer",
          layoutZh: "多列技术文章网格 + 碳黑页脚",
          layoutEn: "Multi-Column Engineering Grid + Footer",
          noteZh: "按主题归档内核优化、SQL 基准评测与架构实战长文。",
          noteEn: "Organizes kernel benchmarks, Postgres tuning guides, and architecture deep dives above the footer.",
          bounds: {
            desktop: {
              topPct: 29.02,
              heightPct: 70.98
            },
            mobile: {
              topPct: 30.42,
              heightPct: 69.58
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "timescale-sec-01",
      index: "01",
      nameZh: "电光蓝通告带与 70px 极简白顶栏",
      nameEn: "Cobalt Promo Banner & 70px White Masthead",
      selector: "<section>",
      bbox: "1440 × 210px (y: 0px)",
      img: "/catalog/timescale/sections/01-section.webp",
      noteZh: "上方电光蓝点阵通告带搭配 70px 纯白顶栏、GitHub 星标数以及 4px 锐利黑主行动键。",
      noteEn: "Cobalt halftone release banner paired with the 70px white header, GitHub star indicator, and sharp 4px black CTA."
    },
    {
      id: "timescale-sec-02",
      index: "02",
      nameZh: "荧光黄徽章与 80px 粗黑主标首屏",
      nameEn: "Neon-Yellow Badge & 80px Bold Hero",
      selector: "<div>",
      bbox: "1440 × 513px (y: 210px)",
      img: "/catalog/timescale/sections/02-header.webp",
      noteZh: "#F1FF5C 荧光黄等宽徽标锚定视线，下方 80px GeistSans 700 紧密字距标题与黑白双按钮建立极高工业辨识度。",
      noteEn: "#F1FF5C neon-yellow monospace pill anchoring the tight-tracked 80px GeistSans 700 headline and monochrome button pair."
    },
    {
      id: "timescale-sec-03",
      index: "03",
      nameZh: "工业客户标带与碳黑点阵遥测条",
      nameEn: "Industrial Logos & Carbon Halftone Telemetry",
      selector: "<section>",
      bbox: "1440 × 390px (y: 723px)",
      img: "/catalog/timescale/sections/03-section.webp",
      noteZh: "黑白工业伙伴标志下方无缝衔接 #101013 碳黑点阵面板，用 #F1FF5C 等宽荧光黄数字量化单实例 PB 级吞吐。",
      noteEn: "Monochrome industrial logos stepping into the #101013 halftone carbon strip with #F1FF5C monospace petabyte metrics."
    },
    {
      id: "timescale-sec-04",
      index: "04",
      nameZh: "硬核机器数据工作负载能力模块",
      nameEn: "Machine-Data Workloads Feature Block",
      selector: "<section>",
      bbox: "1440 × 448px (y: 1389px)",
      img: "/catalog/timescale/sections/04-section.webp",
      noteZh: "52px 紧凑字阶标题配合直角 #CCCCD5 机械灰边框与清晰工程术语卡片，展现时序数据库底层优势。",
      noteEn: "52px tight section header with square #CCCCD5 mechanical borders detailing automatic partitioning and compression."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简工程画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "41.8%"
    },
    {
      roleZh: "碳黑工业遥测面板",
      roleEn: "Carbon Black Telemetry Surface",
      cssVar: "--brand-carbon",
      hex: "#101013",
      share: "20.7%"
    },
    {
      roleZh: "极浅冷灰次级底",
      roleEn: "Cool Off-White Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "10.9%"
    },
    {
      roleZh: "炭灰深色卡片面",
      roleEn: "Charcoal Elevated Dark",
      cssVar: "--brand-dark-card",
      hex: "#1A1A1D",
      share: "7.5%"
    },
    {
      roleZh: "机械冷灰结构描边",
      roleEn: "Mechanical Gray Border",
      cssVar: "--brand-border",
      hex: "#CCCCD5",
      share: "5.6%"
    },
    {
      roleZh: "深墨黑主标题与按钮",
      roleEn: "Obsidian Ink & Primary CTA",
      cssVar: "--brand-ink",
      hex: "#0A0A0C",
      share: "5.6%"
    },
    {
      roleZh: "荧光虎黄高能徽章色",
      roleEn: "Tiger Neon-Yellow Accent",
      cssVar: "--brand-accent",
      hex: "#F1FF5C",
      share: "4.5%"
    },
    {
      roleZh: "电光蓝通告横幅色",
      roleEn: "Cobalt Announcement Blue",
      cssVar: "--brand-cobalt",
      hex: "#3B7BFF",
      share: "3.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "80px",
      weight: "700",
      lineHeight: "88px (1.10)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 80px; font-weight: 700; line-height: 1.1; letter-spacing: -2.4px; color: #0A0A0C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "52px",
      weight: "600",
      lineHeight: "57.2px (1.10)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 52px; font-weight: 600; line-height: 1.1; letter-spacing: -1.56px; color: #101013;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "22px",
      weight: "600",
      lineHeight: "33px (1.50)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 22px; font-weight: 600; line-height: 1.5; letter-spacing: -0.22px; color: #101013;"
    },
    {
      level: "Telemetry & Mono Badge",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "0.04em",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 14px; font-weight: 500; line-height: 1.5; text-transform: uppercase; color: #0A0A0C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 锐利黑主行动按钮（Start a free trial）",
      targetEn: "4px Crisp Black Primary CTA",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 43px · padding: 10px 16px · background: #0A0A0C",
      cssSnippet: "height: 43px; padding: 10px 16px; border-radius: 4px; background: #0A0A0C; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "机械直角工业特性容器",
      targetEn: "Square Industrial Feature Container",
      radius: "0px",
      border: "1px solid #CCCCD5",
      shadow: "none",
      extra: "background: #FAFAFA · 0px sharp industrial corners",
      cssSnippet: "background: #FAFAFA; border: 1px solid #CCCCD5; border-radius: 0px;"
    },
    {
      targetZh: "70px 纯白极简顶栏",
      targetEn: "70px Minimal White Header",
      radius: "0px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "height: 70px · max-width: 1360px · background: #FFFFFF",
      cssSnippet: "height: 70px; max-width: 1360px; margin: 0 auto; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑 4px 主行动键",
      targetEn: "4px Obsidian Primary CTA",
      restBg: "#0A0A0C",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#27272A",
      hoverBorder: "transparent",
      hoverColor: "#F1FF5C",
      transition: "180ms ease",
      cssSnippet: ".ts-btn-primary { background: #0A0A0C; color: #FFFFFF; border-radius: 4px; transition: all 180ms ease; }\n.ts-btn-primary:hover { background: #27272A; color: #F1FF5C; }"
    },
    {
      targetZh: "白底机械灰描边次级按钮（Contact sales）",
      targetEn: "White Outline Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#CCCCD5",
      restColor: "#0A0A0C",
      hoverBg: "#FAFAFA",
      hoverBorder: "#0A0A0C",
      hoverColor: "#0A0A0C",
      transition: "180ms ease",
      cssSnippet: ".ts-btn-outline { background: #FFFFFF; border: 1px solid #CCCCD5; color: #0A0A0C; border-radius: 4px; transition: all 180ms ease; }\n.ts-btn-outline:hover { background: #FAFAFA; border-color: #0A0A0C; }"
    }
  ]
};
