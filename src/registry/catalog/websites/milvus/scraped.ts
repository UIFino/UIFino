import type { CatalogScrapedData } from "@/core/design-md";

export const milvusScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1170px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://milvus.io/",
      desktopImg: "/catalog/milvus/pages/home-desktop.webp",
      mobileImg: "/catalog/milvus/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑云通告与天蓝开源主顶栏",
          nameEn: "Black Cloud Promo & Sky-Blue Open-Source Header",
          layoutZh: "52px 黑底通告条 + 59px 白底导航 + 天蓝按钮",
          layoutEn: "52px Black Strip + 59px White Nav + Sky CTA",
          noteZh: "上方纯黑 Zilliz Cloud 推广条配蓝紫渐变按钮，下方极净白底顶栏集成 Milvus 标志、46.8K GitHub 星标与 #00B3FF 天蓝 Try Managed Milvus 按钮。",
          noteEn: "Black Zilliz Cloud promo banner over a crisp white header displaying 46.8K GitHub stars and a #00B3FF Try Managed Milvus CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.77
            },
            mobile: {
              topPct: 0,
              heightPct: 0.82
            }
          }
        },
        {
          index: "02",
          nameZh: "柔彩弥散光晕向量引擎首屏",
          nameEn: "Iridescent Pastel Mist Vector Engine Hero",
          layoutZh: "居中 72px 双色主标 + 等宽正文 + 黑白双按钮",
          layoutEn: "Centered 72px Dual-Tone Hero + Mono Body + Dual CTAs",
          noteZh: "白底上浮动极轻粉彩虹光，72px Geist 700 粗体主标以 #00B3FF 天蓝高亮 Vector Database，下方采用等宽体排版简介并配 #00131A 深海墨与白描边双按钮。",
          noteEn: "Airy iridescent wash behind a 72px Geist 700 headline highlighting Vector Database in #00B3FF sky blue, paired with monospace lead copy and high-contrast buttons.",
          bounds: {
            desktop: {
              topPct: 1.77,
              heightPct: 12.54
            },
            mobile: {
              topPct: 0.82,
              heightPct: 12
            }
          }
        },
        {
          index: "03",
          nameZh: "秒级安装命令启动条（pip install）",
          nameEn: "Instant Quickstart Command Strip",
          layoutZh: "42px 标题 + 一键复制终端面板",
          layoutEn: "42px Heading + Copyable Terminal Widget",
          noteZh: "突出开源向量数据库零门槛上手体验，一键运行 Milvus Lite 本地脚本。",
          noteEn: "Spotlights instant local setup via pip install pymilvus with copyable terminal tabs.",
          bounds: {
            desktop: {
              topPct: 14.31,
              heightPct: 5.86
            },
            mobile: {
              topPct: 12.82,
              heightPct: 5.66
            }
          }
        },
        {
          index: "04",
          nameZh: "分层部署选项矩阵（Lite / Standalone / Distributed）",
          nameEn: "Tiered Deployment Options Grid",
          layoutZh: "三列 16px 白底描边架构卡",
          layoutEn: "3-Col 16px Bordered Architecture Cards",
          noteZh: "以 16px 圆角纯白卡片配 1px #ECECEE 浅灰描边，对比笔记本原型、单机容器与百亿级分布式集群三种部署形态。",
          noteEn: "16px white cards framed in 1px #ECECEE borders comparing Milvus Lite, Standalone, and Distributed cluster architectures.",
          bounds: {
            desktop: {
              topPct: 20.17,
              heightPct: 15.84
            },
            mobile: {
              topPct: 18.48,
              heightPct: 23.18
            }
          }
        },
        {
          index: "05",
          nameZh: "全球 AI 团队徽标信任条",
          nameEn: "Global GenAI Adopters Logo Bar",
          layoutZh: "单排企业标志横带",
          layoutEn: "Horizontal Enterprise Logo Strip",
          noteZh: "在 #F9F9F9 极浅灰底上展示全球大规模向量检索生产案例标志。",
          noteEn: "Displays production GenAI adopters on a clean #F9F9F9 light surface.",
          bounds: {
            desktop: {
              topPct: 36.01,
              heightPct: 3.8
            },
            mobile: {
              topPct: 41.66,
              heightPct: 5.23
            }
          }
        },
        {
          index: "06",
          nameZh: "GenAI 生态集成、开发者证言与页脚",
          nameEn: "GenAI Ecosystem Integrations, Testimonials & Footer",
          layoutZh: "生态连接器矩阵 + 社区证言 + 浅灰多栏页脚",
          layoutEn: "Connector Matrix + Developer Proof + Light Footer",
          noteZh: "串联 LangChain / LlamaIndex / OpenAI 等生态连接器、开源社区评价及完整文档页脚。",
          noteEn: "Brings together RAG ecosystem connectors, developer testimonials, newsletter signup, and sitemap footer.",
          bounds: {
            desktop: {
              topPct: 39.81,
              heightPct: 60.19
            },
            mobile: {
              topPct: 46.89,
              heightPct: 53.11
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "社区博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://milvus.io/blog",
      desktopImg: "/catalog/milvus/pages/changelog-desktop.webp",
      mobileImg: "/catalog/milvus/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 111px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~111px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.61
            },
            mobile: {
              topPct: 0,
              heightPct: 0.75
            }
          }
        },
        {
          index: "02",
          nameZh: "Milvus 3.0 置顶发版横幅",
          nameEn: "Milvus 3.0 Featured Release",
          layoutZh: "顶栏 + 置顶精选大卡",
          layoutEn: "Header + Featured Release Hero",
          noteZh: "置顶呈现湖仓原生向量检索 Milvus 3.0 核心升级文章。",
          noteEn: "Highlights the flagship Milvus 3.0 lake-native vector search announcement.",
          bounds: {
            desktop: {
              topPct: 2.61,
              heightPct: 17.88
            },
            mobile: {
              topPct: 0.75,
              heightPct: 17.31
            }
          }
        },
        {
          index: "03",
          nameZh: "上下文工程技术文章网格与作者榜",
          nameEn: "Context Engineering Articles & Top Authors",
          layoutZh: "三列白底文章卡 + 核心贡献者行",
          layoutEn: "3-Col Article Grid + Contributors Row",
          noteZh: "汇聚 RAG 检索优化、智能体上下文工程教程与开源贡献者榜单。",
          noteEn: "Catalogs RAG benchmarks, agent context engineering guides, and top community authors.",
          bounds: {
            desktop: {
              topPct: 20.49,
              heightPct: 63.27
            },
            mobile: {
              topPct: 18.06,
              heightPct: 67.85
            }
          }
        },
        {
          index: "04",
          nameZh: "版本订阅条与社区页脚",
          nameEn: "Updates Subscription & Community Footer",
          layoutZh: "邮件订阅 + 多栏索引页脚",
          layoutEn: "Newsletter Form + Sitemap Footer",
          noteZh: "收束社区阅读流并提供版本动态订阅与多语种文档入口。",
          noteEn: "Closes with release newsletter signup and multilingual documentation links.",
          bounds: {
            desktop: {
              topPct: 83.76,
              heightPct: 16.24
            },
            mobile: {
              topPct: 85.91,
              heightPct: 14.09
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "开发文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://milvus.io/docs",
      desktopImg: "/catalog/milvus/pages/docs-desktop.webp",
      mobileImg: "/catalog/milvus/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "开源文档顶栏与版本切换条",
          nameEn: "Docs Masthead & Version Selector",
          layoutZh: "顶栏 + 文档导航条",
          layoutEn: "Header + Docs Utility Strip",
          noteZh: "支持多版本文档切换、全站检索与多语言切换。",
          noteEn: "Provides version switcher, instant search, and locale selector.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 3.73
            },
            mobile: {
              topPct: 0,
              heightPct: 1.32
            }
          }
        },
        {
          index: "02",
          nameZh: "向量数据库技术文档主索引区",
          nameEn: "Vector Database Documentation Directory",
          layoutZh: "左侧目录树 + 卡片式快速入口",
          layoutEn: "Left TOC Sidebar + Quickstart Card Grid",
          noteZh: "结构化组织快速开始、索引算法（HNSW/DiskANN）、SDK 参考与运维指南。",
          noteEn: "Organizes quickstart tutorials, index algorithms, SDK references, and cluster operations.",
          bounds: {
            desktop: {
              topPct: 3.73,
              heightPct: 73
            },
            mobile: {
              topPct: 1.32,
              heightPct: 71.54
            }
          }
        },
        {
          index: "03",
          nameZh: "文档页脚与社区支持入口",
          nameEn: "Docs Footer & Community Links",
          layoutZh: "多栏页脚",
          layoutEn: "Multi-Column Footer",
          noteZh: "承接 GitHub、Discord 与 Zilliz Cloud 托管入口。",
          noteEn: "Links to GitHub, Discord, and managed Zilliz Cloud resources.",
          bounds: {
            desktop: {
              topPct: 76.73,
              heightPct: 23.27
            },
            mobile: {
              topPct: 72.86,
              heightPct: 27.14
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "milvus-sec-01",
      index: "01",
      nameZh: "纯黑云通告带与天蓝开源顶栏",
      nameEn: "Black Promo Strip & Sky-Blue OSS Header",
      selector: "<header>",
      bbox: "1440 × 111px (y: 0px)",
      img: "/catalog/milvus/sections/01-header.webp",
      noteZh: "实测总高 111px，黑色 Zilliz Cloud 顶条与纯白开源导航叠放，右侧 #00B3FF 天蓝主按钮极具清爽科技感。",
      noteEn: "111px combined masthead pairing the black Zilliz Cloud banner with a white open-source navbar and #00B3FF primary CTA."
    },
    {
      id: "milvus-sec-02",
      index: "02",
      nameZh: "柔彩虹光天蓝关键词首屏",
      nameEn: "Pastel Iridescent & Sky-Blue Hero",
      selector: "<section>",
      bbox: "1440 × 789px (y: 111px)",
      img: "/catalog/milvus/sections/03-section.webp",
      noteZh: "72px Geist 700 粗体主标题将 Vector Database 染为 #00B3FF，下方配等宽体简介与 #00131A 深海墨实心按钮。",
      noteEn: "72px Geist 700 display heading with #00B3FF Vector Database highlight, monospace description, and #00131A primary button."
    },
    {
      id: "milvus-sec-03",
      index: "03",
      nameZh: "秒级启动代码交互区",
      nameEn: "Start Running in Seconds Code Block",
      selector: "<section>",
      bbox: "1440 × 368px (y: 900px)",
      img: "/catalog/milvus/sections/04-section.webp",
      noteZh: "42px Geist 600 章节标题搭配简洁终端安装指令面板，体现开源向量引擎即装即用的研发友好度。",
      noteEn: "42px Geist 600 section heading paired with a clean copyable pip quickstart block."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白开源主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "49.2%"
    },
    {
      roleZh: "极浅雪灰次级区块",
      roleEn: "Soft Snow Surface",
      cssVar: "--brand-surface",
      hex: "#F9F9F9",
      share: "35.6%"
    },
    {
      roleZh: "淡雾白卡片底色",
      roleEn: "Light Fog Elevated",
      cssVar: "--brand-elevated",
      hex: "#FAFAFA",
      share: "12.8%"
    },
    {
      roleZh: "深海墨主按钮与深墨",
      roleEn: "Deep Teal-Black Ink",
      cssVar: "--brand-ink",
      hex: "#00131A",
      share: "1.5%"
    },
    {
      roleZh: "纯黑通告条底色",
      roleEn: "Pure Black Banner",
      cssVar: "--brand-banner",
      hex: "#000000",
      share: "0.8%"
    },
    {
      roleZh: "天蓝品牌核心亮色",
      roleEn: "Milvus Sky-Cyan Accent",
      cssVar: "--brand-accent",
      hex: "#00B3FF",
      share: "0.5%"
    },
    {
      roleZh: "冷灰结构细描边",
      roleEn: "Light Hairline Border",
      cssVar: "--brand-border",
      hex: "#ECECEE",
      share: "0.3%"
    },
    {
      roleZh: "青灰辅助正文墨",
      roleEn: "Slate-Teal Muted Text",
      cssVar: "--brand-muted",
      hex: "#667176",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "72px",
      weight: "700",
      lineHeight: "80px (1.11)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1.11; color: #020617;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "42px",
      weight: "600",
      lineHeight: "54px (1.29)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 42px; font-weight: 600; line-height: 1.29; color: #00131A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "24px",
      weight: "600",
      lineHeight: "32px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.33; color: #000000;"
    },
    {
      level: "Mono Lead & CTA",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 14px; font-weight: 500; line-height: 1.5; color: #667176;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海墨圆角主行动按钮（Milvus Quickstart）",
      targetEn: "Deep Teal-Black Primary CTA",
      radius: "8px",
      border: "1px solid #00131A",
      shadow: "none",
      extra: "height: 48px · background: #00131A · font-family: Geist Mono",
      cssSnippet: "height: 48px; padding: 12px 24px; border-radius: 8px; background: #00131A; color: #FFFFFF; font-family: \"Geist Mono\", monospace;"
    },
    {
      targetZh: "16px 开源架构部署白卡",
      targetEn: "16px Open-Source Architecture Card",
      radius: "16px",
      border: "1px solid #ECECEE",
      shadow: "none",
      extra: "background: #FFFFFF · crisp 1px hairline border",
      cssSnippet: "background: #FFFFFF; border: 1px solid #ECECEE; border-radius: 16px;"
    },
    {
      targetZh: "天蓝托管云顶栏按钮（Try Managed Milvus）",
      targetEn: "Sky-Blue Managed Cloud Header CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #00B3FF · color: #FFFFFF · max-width: 1170px container",
      cssSnippet: "padding: 8px 16px; border-radius: 6px; background: #00B3FF; color: #FFFFFF; font-family: \"Geist Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海墨主按钮（Milvus Quickstart）",
      targetEn: "Deep Teal-Black Primary CTA",
      restBg: "#00131A",
      restBorder: "#00131A",
      restColor: "#FFFFFF",
      hoverBg: "#00B3FF",
      hoverBorder: "#00B3FF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".mv-btn-primary { background: #00131A; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.mv-btn-primary:hover { background: #00B3FF; }"
    },
    {
      targetZh: "白底深海墨描边次按钮（Try Managed Milvus）",
      targetEn: "White Outlined Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#00131A",
      restColor: "#00131A",
      hoverBg: "#F9F9F9",
      hoverBorder: "#00B3FF",
      hoverColor: "#00131A",
      transition: "180ms ease",
      cssSnippet: ".mv-btn-outline { background: #FFFFFF; border: 1px solid #00131A; color: #00131A; border-radius: 8px; transition: all 180ms ease; }\n.mv-btn-outline:hover { background: #F9F9F9; border-color: #00B3FF; }"
    }
  ]
};
