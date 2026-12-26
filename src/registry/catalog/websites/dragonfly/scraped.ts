import type { CatalogScrapedData } from "@/core/design-md";

export const dragonflyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.dragonflydb.io/",
      desktopImg: "/catalog/dragonfly/pages/home-desktop.webp",
      mobileImg: "/catalog/dragonfly/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "88px 深紫黑极光顶栏",
          nameEn: "88px Deep-Violet Aurora Navbar",
          layoutZh: "88px 暗紫顶栏 + 32k 星标 + 紫红渐变按钮",
          layoutEn: "88px Dark Header + 32k Stars + Violet-Magenta CTA",
          noteZh: "实测高 88px，深黑紫方格底板上左置极简蜻蜓圆角方标，右侧展示 32k GitHub 星标与 6px 紫红渐光 Sign up 按钮。",
          noteEn: "88px dark grid header pairing the white Dragonfly icon, 32k GitHub stars, and a vivid 6px violet-magenta Sign up button.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.88
            },
            mobile: {
              topPct: 0,
              heightPct: 1.15
            }
          }
        },
        {
          index: "02",
          nameZh: "暗网格 25× 吞吐基准柱状图首屏",
          nameEn: "Dark-Grid 25× QPS Benchmark Hero",
          layoutZh: "左 64px Archivo 700 主标 + 紫红主按钮 + 右双基准对比卡",
          layoutEn: "Left 64px Archivo 700 Hero + Right 25× QPS & Memory Cards",
          noteZh: "在 #05040C 极暗深黑方格纸与左上紫光晕上，左侧 64px Archivo 700 粗体标题配发光紫红主按钮，右侧直接用两张 12px 圆角透明暗卡以横向紫蓝红柱状图量化比 Redis 高 25 倍 QPS 与省 30% 内存。",
          noteEn: "#05040C obsidian-violet grid pairing a punchy 64px Archivo 700 headline and violet-magenta CTA with two benchmark cards comparing 25× QPS and 30% memory savings against Redis and Valkey.",
          bounds: {
            desktop: {
              topPct: 1.88,
              heightPct: 18.39
            },
            mobile: {
              topPct: 1.15,
              heightPct: 19.85
            }
          }
        },
        {
          index: "03",
          nameZh: "全球客户徽标条与多线程内核优势段",
          nameEn: "Enterprise Logo Strip & Multi-Threaded Kernel Band",
          layoutZh: "客户徽标带 + 44px Archivo 标题 + 无共享架构图",
          layoutEn: "Customer Logos + 44px Archivo Heading + Shared-Nothing Diagram",
          noteZh: "剖析 Dragonfly 现代多线程无共享内存引擎如何释放多核 CPU 吞吐，彻底突破传统单线程缓存瓶颈。",
          noteEn: "Explains Dragonfly's modern multi-threaded shared-nothing architecture eliminating single-thread cache bottlenecks.",
          bounds: {
            desktop: {
              topPct: 20.27,
              heightPct: 30.4
            },
            mobile: {
              topPct: 21,
              heightPct: 30
            }
          }
        },
        {
          index: "04",
          nameZh: "单实例集群替代效应与节点精简价值段",
          nameEn: "Single-Instance Scale & Node Consolidation Proof",
          layoutZh: "服务器节省对比 + 架构图解",
          layoutEn: "Node Reduction Visuals + Cost Savings Proof",
          noteZh: "量化更少节点带来的运维减负、云账单下降与亚毫秒级 P99 尾部延迟稳定性。",
          noteEn: "Quantifies lower node counts, reduced cloud bills, and sub-millisecond P99 tail latency stability.",
          bounds: {
            desktop: {
              topPct: 50.67,
              heightPct: 36.11
            },
            mobile: {
              topPct: 51,
              heightPct: 35
            }
          }
        },
        {
          index: "05",
          nameZh: "深渊紫黑开发者页脚",
          nameEn: "Obsidian-Violet Developer Footer",
          layoutZh: "619px 多栏页脚 + 社区索引",
          layoutEn: "619px Multi-Column Sitemap Footer",
          noteZh: "收束 Dragonfly Cloud、Redis/Valkey 迁移文档、开源仓库与企业支持通道。",
          noteEn: "Indexes Dragonfly Cloud, Redis/Valkey migration guides, open-source repo, and enterprise contacts.",
          bounds: {
            desktop: {
              topPct: 86.78,
              heightPct: 13.22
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
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.dragonflydb.io/pricing",
      desktopImg: "/catalog/dragonfly/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dragonfly/pages/pricing-mobile.webp",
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
              heightPct: 2.59
            },
            mobile: {
              topPct: 0,
              heightPct: 1.29
            }
          }
        },
        {
          index: "02",
          nameZh: "Dragonfly Cloud 透明定价卡",
          nameEn: "Dragonfly Cloud Tier Cards",
          layoutZh: "88px 顶栏 + 云端集群报价卡",
          layoutEn: "88px Header + Cloud Tier Cards",
          noteZh: "对比开源自托管、BYOC 私有云与全托管 Dragonfly Cloud 计费方案。",
          noteEn: "Contrasts open-source self-hosting, BYOC, and fully managed Dragonfly Cloud plans.",
          bounds: {
            desktop: {
              topPct: 2.59,
              heightPct: 45.65
            },
            mobile: {
              topPct: 1.29,
              heightPct: 46.71
            }
          }
        },
        {
          index: "03",
          nameZh: "内存与吞吐成本算价器及页脚",
          nameEn: "Memory & Throughput Pricing Calculator & Footer",
          layoutZh: "交互算价滑块 + 619px 页脚",
          layoutEn: "Interactive Cost Calculator + 619px Footer",
          noteZh: "输入内存容量与高可用副本数即可实时估算月费，底部承接全局页脚。",
          noteEn: "Estimates monthly cloud spend by RAM tier and HA replicas above the global footer.",
          bounds: {
            desktop: {
              topPct: 48.24,
              heightPct: 51.76
            },
            mobile: {
              topPct: 48,
              heightPct: 52
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dragonfly-sec-01",
      index: "01",
      nameZh: "深紫黑微网格首屏与 25× 吞吐基准柱状卡",
      nameEn: "Deep-Violet Grid Hero & 25× QPS Benchmark Cards",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/dragonfly/sections/hero.webp",
      noteZh: "#05040C 暗网格配左上紫雾辉光、64px Archivo 700 粗体标题与右侧直击痛点的 25× QPS / 30% 内存效率横向柱状对比卡。",
      noteEn: "#05040C dark grid with violet corner glow, 64px Archivo 700 bold headline, and right-aligned 25× QPS and 30% memory bar-chart cards."
    },
    {
      id: "dragonfly-sec-02",
      index: "02",
      nameZh: "多线程无共享内存引擎架构区",
      nameEn: "Multi-Threaded Shared-Nothing Engine Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1217px)",
      img: "/catalog/dragonfly/sections/features.webp",
      noteZh: "44px Archivo 粗标题结合细线暗卡，直观解释多线程并发调度与 Redis 协议 100% 兼容。",
      noteEn: "44px Archivo bold heading paired with dark hairline cards detailing multi-core scaling and Redis API compatibility."
    },
    {
      id: "dragonfly-sec-03",
      index: "03",
      nameZh: "单实例集群替代与节点精简实证区",
      nameEn: "Single-Instance Consolidation Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2621px)",
      img: "/catalog/dragonfly/sections/showcase.webp",
      noteZh: "以紫蓝电光柱状图呈现更少服务器节点带来的架构简化与 TCO 成本大幅压缩。",
      noteEn: "Visualizes dramatic node reduction and TCO savings through electric violet-blue comparison graphics."
    },
    {
      id: "dragonfly-sec-04",
      index: "04",
      nameZh: "深紫黑极客索引页脚",
      nameEn: "Obsidian-Violet Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 4021px)",
      img: "/catalog/dragonfly/sections/footer.webp",
      noteZh: "规整收束开源仓库、云端托管、迁移指南与基准白皮书入口。",
      noteEn: "Indexes open-source repositories, cloud documentation, migration guides, and benchmark reports."
    }
  ],
  measuredColors: [
    {
      roleZh: "深渊紫黑主画布",
      roleEn: "Obsidian-Violet Canvas",
      cssVar: "--brand-canvas",
      hex: "#05040C",
      share: "62.0%"
    },
    {
      roleZh: "暗炭半透基准卡片底",
      roleEn: "Dark Translucent Card",
      cssVar: "--brand-surface",
      hex: "#12111D",
      share: "15.4%"
    },
    {
      roleZh: "电光紫红主行动渐变",
      roleEn: "Electric Violet-Magenta CTA",
      cssVar: "--brand-accent",
      hex: "#A838FF",
      share: "7.2%"
    },
    {
      roleZh: "靛蓝柱状对比辅色",
      roleEn: "Indigo Benchmark Accent",
      cssVar: "--brand-indigo",
      hex: "#5465FF",
      share: "4.6%"
    },
    {
      roleZh: "纯白高对比粗标题",
      roleEn: "Pure White Bold Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "4.0%"
    },
    {
      roleZh: "冷薰衣草辅助正文",
      roleEn: "Cool Lavender Muted Ink",
      cssVar: "--brand-muted",
      hex: "#A6A3BC",
      share: "3.2%"
    },
    {
      roleZh: "细暗紫灰方格描边",
      roleEn: "Dark Grid Hairline Border",
      cssVar: "--brand-border",
      hex: "#28263A",
      share: "2.4%"
    },
    {
      roleZh: "对照基准警示红柱",
      roleEn: "Legacy Redis Red Bar",
      cssVar: "--brand-red",
      hex: "#C83E37",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Archivo",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "700",
      lineHeight: "70px (1.09)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", Archivo, sans-serif; font-size: 64px; font-weight: 700; line-height: 1.09; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Archivo",
      freeAlternative: "Space Grotesk",
      size: "44px",
      weight: "700",
      lineHeight: "50px (1.14)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Space Grotesk\", Archivo, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.14; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #A6A3BC;"
    },
    {
      level: "Benchmark Metrics",
      detectedFamily: "Archivo",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "700",
      lineHeight: "36px (1.13)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", Archivo, sans-serif; font-size: 32px; font-weight: 700; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫红渐变 6px 主行动键（Get started for free）",
      targetEn: "Electric Violet-Magenta 6px Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "0 0 24px rgba(168, 56, 255, 0.35)",
      extra: "background: linear-gradient(90deg, #6366F1, #C026D3) · color: #FFFFFF",
      cssSnippet: "padding: 12px 24px; border-radius: 6px; background: linear-gradient(90deg, #6366F1, #C026D3); color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "暗网格 12px 吞吐对比卡片",
      targetEn: "12px Dark-Grid Benchmark Card",
      radius: "12px",
      border: "1px solid #28263A",
      shadow: "none",
      extra: "background: rgba(18, 17, 29, 0.85) · inset KPI badge + horizontal bars",
      cssSnippet: "background: rgba(18,17,29,0.85); border: 1px solid #28263A; border-radius: 12px; padding: 18px;"
    },
    {
      targetZh: "88px 深紫极光顶栏与描边次按钮",
      targetEn: "88px Dark Navbar & Outlined Secondary CTA",
      radius: "6px",
      border: "1px solid #3A3752",
      shadow: "none",
      extra: "header height: 88px · ghost CTA: transparent + 1px #3A3752",
      cssSnippet: "padding: 12px 24px; border-radius: 6px; background: transparent; border: 1px solid #3A3752; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫红 6px 主行动键",
      targetEn: "Electric Violet-Magenta 6px Primary CTA",
      restBg: "#A838FF",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#BE5CFF",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".df-btn-primary { background: linear-gradient(90deg, #6366F1, #C026D3); color: #FFFFFF; border-radius: 6px; transition: filter 180ms ease; }\n.df-btn-primary:hover { filter: brightness(1.12); }"
    },
    {
      targetZh: "暗紫描边次级按钮（Get In Touch）",
      targetEn: "Dark-Bordered Secondary CTA",
      restBg: "transparent",
      restBorder: "#3A3752",
      restColor: "#FFFFFF",
      hoverBg: "#1A182B",
      hoverBorder: "#A838FF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".df-btn-ghost { background: transparent; border: 1px solid #3A3752; color: #FFFFFF; border-radius: 6px; transition: all 180ms ease; }\n.df-btn-ghost:hover { background: #1A182B; border-color: #A838FF; }"
    }
  ]
};
