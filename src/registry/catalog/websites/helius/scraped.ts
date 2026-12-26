import type { CatalogScrapedData } from "@/core/design-md";

export const heliusScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "平台首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.helius.dev/",
      desktopImg: "/catalog/helius/pages/home-desktop.jpg",
      mobileImg: "/catalog/helius/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与黑曜石顶栏",
          nameEn: "Announcement Strip & Dark Nav",
          layoutZh: "双层暗调顶栏",
          layoutEn: "2-Tier Dark Nav",
          noteZh: "116px 暗底顶栏包含顶部 LaserStream 案例公告条、烈橙日芒徽标与产品/定价/文档单行入口。",
          noteEn: "116px dark header pairing a slim LaserStream announcement strip with the sunburst mark and core links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "流光轨迹首屏与信任带",
          nameEn: "Light-Streak Hero & Logos",
          layoutZh: "暗棚流光主屏",
          layoutEn: "Streak Dark Hero",
          noteZh: "纯黑画布斜贯暖橙高速光轨，大字号 TWK Lausanne 标题下衔接单行合作钱包与 DEX 徽标。",
          noteEn: "Obsidian stage crossed by warm orange velocity streaks above a monochrome partner trust bar.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 10.77 },
            mobile: { topPct: 0.58, heightPct: 9.42 }
          }
        },
        {
          index: "03",
          nameZh: "核心接口矩阵与三产品",
          nameEn: "API Wheel & Core Products",
          layoutZh: "星轨图配三栏",
          layoutEn: "Orbital + 3 Rows",
          noteZh: "以橙蓝节点轨道图领衔 The API for Internet Markets，下分 LaserStream、Sender 与 Solana RPCs 三大图文区。",
          noteEn: "Orbital API graphic introducing LaserStream, Sender, and Solana RPCs in alternating dark feature bands.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 31.5 },
            mobile: { topPct: 10.0, heightPct: 30.0 }
          }
        },
        {
          index: "04",
          nameZh: "企业级可靠性指标块",
          nameEn: "Enterprise Reliability & SLA",
          layoutZh: "大字指标三列",
          layoutEn: "3-Col SLA Stats",
          noteZh: "以醒目大字与等宽注释横排 99.99% 在线率、全局节点覆盖与 24/7 支持徽章。",
          noteEn: "Oversized numeric KPIs highlighting 99.99% uptime, global edge nodes, and 24/7 engineering support.",
          bounds: {
            desktop: { topPct: 43.5, heightPct: 15.0 },
            mobile: { topPct: 40.0, heightPct: 13.0 }
          }
        },
        {
          index: "05",
          nameZh: "行业方案与客户评价",
          nameEn: "Solutions & Team Proof",
          layoutZh: "方案卡配引言",
          layoutEn: "Solutions + Proof",
          noteZh: "按交易员、钱包、DeFi 与企业分栏展示解决方案，紧接一线 Solana 团队证言。",
          noteEn: "Segmented use-case cards for traders, wallets, and institutions paired with customer testimonials.",
          bounds: {
            desktop: { topPct: 58.5, heightPct: 16.0 },
            mobile: { topPct: 53.0, heightPct: 16.0 }
          }
        },
        {
          index: "06",
          nameZh: "深度研究文章与末屏CTA",
          nameEn: "Research Posts & Ready CTA",
          layoutZh: "双列研报收口",
          layoutEn: "Research + CTA",
          noteZh: "呈现后量子安全等硬核技术博客卡片，并以居中烈橙微光 Ready to build? 收束转化。",
          noteEn: "Technical research cards leading into a warm-glow Ready to build? conversion banner.",
          bounds: {
            desktop: { topPct: 74.5, heightPct: 15.68 },
            mobile: { topPct: 69.0, heightPct: 16.82 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑多列生态页脚",
          nameEn: "Obsidian Multi-Column Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Mega Footer",
          noteZh: "完整纯黑底栏展开 Product、Developers、Company、Legal 列及 SOC 2 合规徽章。",
          noteEn: "Full #000000 footer grouping Product, Developers, Company, and SOC 2 compliance marks.",
          bounds: {
            desktop: { topPct: 90.18, heightPct: 9.82 },
            mobile: { topPct: 85.82, heightPct: 14.18 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.helius.dev/pricing",
      desktopImg: "/catalog/helius/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/helius/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "单行黑底导航栏",
          nameEn: "Dark Single-Line Header",
          layoutZh: "黑底单行顶栏",
          layoutEn: "Dark Single Nav",
          noteZh: "72px 纯黑通栏顶栏，高亮当前 Pricing 路由并保持精简操作按钮。",
          noteEn: "72px #000000 header keeping navigation concise beside crisp login and start triggers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.79 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "套餐卡与独享节点配置",
          nameEn: "Plan Tiers & Dedicated Nodes",
          layoutZh: "多列定价卡片",
          layoutEn: "Tiered Plan Cards",
          noteZh: "按业务规模分列 Free 至 Enterprise 套餐，以细灰描边与烈橙高光区分主力方案及弹性计费。",
          noteEn: "Structured pricing tiers from Free to Enterprise accented by crisp hairlines and warm orange highlights.",
          bounds: {
            desktop: { topPct: 0.79, heightPct: 35.21 },
            mobile: { topPct: 0.47, heightPct: 32.53 }
          }
        },
        {
          index: "03",
          nameZh: "全量能力对比矩阵",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "暗格对比表格",
          layoutEn: "Dark Spec Matrix",
          noteZh: "高密度表格横向对比吞吐量、gRPC、Webhooks 与 SLA 指标，附带与同类 RPC 的基准对比块。",
          noteEn: "Dense matrix comparing throughput, gRPC streams, webhooks, and competitor RPC benchmarks.",
          bounds: {
            desktop: { topPct: 36.0, heightPct: 27.0 },
            mobile: { topPct: 33.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答与客户证言",
          nameEn: "FAQs, Trust & Final CTA",
          layoutZh: "折叠问答收口",
          layoutEn: "FAQ + Proof CTA",
          noteZh: "手风琴 FAQ 解答计费额度疑问，衔接客户评价与烈橙底光注册引导。",
          noteEn: "Accordion billing FAQs paired with ecosystem logos and the final conversion banner.",
          bounds: {
            desktop: { topPct: 63.0, heightPct: 26.5 },
            mobile: { topPct: 67.0, heightPct: 22.5 }
          }
        },
        {
          index: "05",
          nameZh: "定价页黑底页脚",
          nameEn: "Pricing Sitemap Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Mega Footer",
          noteZh: "与首页一致的纯黑多列链接索引与版权信息收口。",
          noteEn: "Consistent obsidian multi-column sitemap footer and legal attribution.",
          bounds: {
            desktop: { topPct: 89.5, heightPct: 10.5 },
            mobile: { topPct: 89.5, heightPct: 10.5 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.helius.dev/docs",
      desktopImg: "/catalog/helius/pages/docs-desktop.webp",
      mobileImg: "/catalog/helius/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏与快捷搜索",
          nameEn: "Docs Header & Search Bar",
          layoutZh: "暗底文档顶栏",
          layoutEn: "Docs Topbar",
          noteZh: "88px 深灰顶栏集成全局搜索与快速跳转 API 导航，维持低噪点阅读环境。",
          noteEn: "88px dark docs header pairing search access with direct API reference tabs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.91 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "文档主视窗与快速开始",
          nameEn: "Documentation Quickstart Grid",
          layoutZh: "侧栏配主文档",
          layoutEn: "Sidebar + Docs",
          noteZh: "清晰呈现左侧目录树与右侧暗调快速开始卡片矩阵，突出烈橙状态徽章。",
          noteEn: "Left tree navigation flanking dark quickstart cards with subtle volcanic-orange highlights.",
          bounds: {
            desktop: { topPct: 1.91, heightPct: 42.09 },
            mobile: { topPct: 0.85, heightPct: 41.15 }
          }
        },
        {
          index: "03",
          nameZh: "接口参考与工具目录",
          nameEn: "API Reference & SDK Cards",
          layoutZh: "双列文档卡片",
          layoutEn: "2-Col API Cards",
          noteZh: "分类陈列 DAS API、增强交易、Webhooks 与 LaserStream gRPC 开发者入口。",
          noteEn: "Structured two-column cards indexing DAS API, Enhanced Transactions, Webhooks, and gRPC.",
          bounds: {
            desktop: { topPct: 44.0, heightPct: 36.0 },
            mobile: { topPct: 42.0, heightPct: 32.58 }
          }
        },
        {
          index: "04",
          nameZh: "附加资源与文档底栏",
          nameEn: "Resources & Docs Footer",
          layoutZh: "精简资源收尾",
          layoutEn: "Docs Footer",
          noteZh: "集中收录社区 Discord、状态页与更新日志入口。",
          noteEn: "Compact footer grouping community support, system status, and changelog links.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 74.58, heightPct: 25.42 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "helius-sec-01",
      index: "01",
      nameZh: "公告条与黑曜石顶栏",
      nameEn: "Announcement Strip & Header",
      selector: "<header>",
      bbox: "1440 × 116px (y: 0px)",
      img: "/catalog/helius/sections/01-header.webp",
      noteZh: "116px 纯黑顶栏叠合顶部公告条与日芒橙徽标，克制无冗余投影。",
      noteEn: "116px obsidian header combining the slim promo strip with the sunburst Helius emblem."
    },
    {
      id: "helius-sec-02",
      index: "02",
      nameZh: "高速光轨首屏主舞台",
      nameEn: "Velocity Streak Hero Stage",
      selector: "<article>",
      bbox: "1440 × 840px (y: 116px)",
      img: "/catalog/helius/sections/02-article.webp",
      noteZh: "暗底斜贯烈橙速度光轨，搭配 56px 紧凑无衬线大标与合作伙伴徽标带。",
      noteEn: "Pure black stage energized by orange light streaks beneath a 56px tight-tracked display title."
    },
    {
      id: "helius-sec-03",
      index: "03",
      nameZh: "纯黑多列生态页脚",
      nameEn: "Obsidian Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 8510px)",
      img: "/catalog/helius/sections/03-footer.webp",
      noteZh: "深沉纯黑页脚按四列规整展开全量产品文档与合规认证信息。",
      noteEn: "Expansive dark footer organizing product routes, developer links, and compliance badges."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主背景画布",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--helius-canvas",
      hex: "#000000",
      share: "71.8%"
    },
    {
      roleZh: "深炭黑面板表面色",
      roleEn: "Charcoal Panel Surface",
      cssVar: "--helius-surface",
      hex: "#0E0E11",
      share: "26.7%"
    },
    {
      roleZh: "招牌日芒烈橙强调色",
      roleEn: "Solar Flare Orange",
      cssVar: "--helius-accent",
      hex: "#E84326",
      share: "0.8%"
    },
    {
      roleZh: "高对比亮白正文墨色",
      roleEn: "Crisp Snow White Ink",
      cssVar: "--helius-ink",
      hex: "#FAFAFA",
      share: "1.4%"
    },
    {
      roleZh: "冷紫灰辅助说明字色",
      roleEn: "Cool Slate Muted",
      cssVar: "--helius-muted",
      hex: "#7D7D8C",
      share: "0.9%"
    },
    {
      roleZh: "极细暗灰描边分割线",
      roleEn: "Graphite Hairline Border",
      cssVar: "--helius-border",
      hex: "#3E3E47",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TWK Lausanne Pan",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "56px (1.00)",
      tracking: "-0.025em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 56px; font-weight: 500; line-height: 1.0; letter-spacing: -0.025em; color: #FAFAFA;'
    },
    {
      level: "H2 Section",
      detectedFamily: "TWK Lausanne Pan",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "52px (1.08)",
      tracking: "-0.025em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.08; letter-spacing: -0.025em; color: #FAFAFA;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #9F9FAC;'
    },
    {
      level: "Mono Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.025em",
      cssSnippet:
        'font-family: "Geist Mono", monospace; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: 0.025em; color: #7D7D8C;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深灰圆角工具切换按钮",
      targetEn: "Dark Elevated Control",
      radius: "10px",
      border: "1px solid #3E3E47",
      shadow: "none",
      extra: "height: 36px · background: #26262B",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 10px; background: #26262B; border: 1px solid #3E3E47; color: #FAFAFA;"
    },
    {
      targetZh: "黑曜石暗面功能卡片",
      targetEn: "Obsidian Surface Card",
      radius: "12px",
      border: "1px solid #26262B",
      shadow: "none",
      extra: "background: #0E0E11",
      cssSnippet:
        "padding: 24px; border-radius: 12px; background: #0E0E11; border: 1px solid #26262B; box-shadow: none;"
    },
    {
      targetZh: "烈橙主行动触发按钮",
      targetEn: "Solar Flare Primary CTA",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · #E84326 accent",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 10px; background: #FF664D; color: #000000; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "烈橙主按钮（Get Started）",
      targetEn: "Primary Solar CTA",
      restBg: "#FF664D",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#FF7B66",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".helius-btn { background: #FF664D; color: #000000; border-radius: 10px; transition: background-color 180ms ease; }\n.helius-btn:hover { background: #FF7B66; }"
    },
    {
      targetZh: "暗底工具栏按钮",
      targetEn: "Elevated Dark Button",
      restBg: "#26262B",
      restBorder: "#3E3E47",
      restColor: "#FAFAFA",
      hoverBg: "#313138",
      hoverBorder: "#565661",
      hoverColor: "#FFFFFF",
      transition: "all 180ms ease",
      cssSnippet:
        ".helius-btn-dark { background: #26262B; border: 1px solid #3E3E47; color: #FAFAFA; }\n.helius-btn-dark:hover { background: #313138; border-color: #565661; }"
    }
  ]
};
