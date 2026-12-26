import type { CatalogScrapedData } from "@/core/design-md";

export const medusaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://medusajs.com/",
      desktopImg: "/catalog/medusa/pages/home-desktop.webp",
      mobileImg: "/catalog/medusa/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深锌黑安全公告与细线顶栏",
          nameEn: "Zinc Banner & Hairline Nav",
          layoutZh: "黑条配白顶栏",
          layoutEn: "Banner + White Bar",
          noteZh: "40px #18181B 深锌黑安全通告条下接 65px 纯白细线顶栏，右侧陈列 37.5k 星标与 28px 紧凑双按钮。",
          noteEn: "40px #18181B security announcement strip above a 65px #FFFFFF 1px-ruled navbar with `37.5k` stars and 6px CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.64 },
            mobile: { topPct: 0, heightPct: 1.26 }
          }
        },
        {
          index: "02",
          nameZh: "代理电商首屏与后台订单台",
          nameEn: "Agentic Hero & Order Admin",
          layoutZh: "左标题配五格",
          layoutEn: "Hero + 5-Tab Admin",
          noteZh: "左对齐干净标题下方贯通五列模块选项卡，槽内嵌入高保真 Order #2456 订单履约后台，下接 5×2 客户徽标格。",
          noteEn: "Left-aligned hero and 5-column capability tabs framing a live `Order #2456` Admin UI above a 5x2 1px-ruled logo grid.",
          bounds: {
            desktop: { topPct: 1.64, heightPct: 23.19 },
            mobile: { topPct: 1.26, heightPct: 17.3 }
          }
        },
        {
          index: "03",
          nameZh: "多渠道运营与云监控三列卡",
          nameEn: "Operations & Cloud 3-Grid",
          layoutZh: "双组细线卡廊",
          layoutEn: "Ops + 3-Col Cloud",
          noteZh: "商品管理与多销售渠道后台滑动卡片下方，以三列细线格拆解云端智能助手、自动扩缩容曲线与透明账单柱状图。",
          noteEn: "Product and sales-channel UI cards above a 3-column Medusa Cloud grid (AI chat, traffic autoscaling, usage billing).",
          bounds: {
            desktop: { topPct: 24.83, heightPct: 29.88 },
            mobile: { topPct: 18.56, heightPct: 36.72 }
          }
        },
        {
          index: "04",
          nameZh: "十倍提速预览窗与客户证言",
          nameEn: "Agentic Storefront & Quote",
          layoutZh: "彩晕窗配证言",
          layoutEn: "Preview + Quotes",
          noteZh: "暖橙柔光衬托自然语言实时生成精品咖啡独立站界面，下方连接 EightSleep、喜力、三菱可切换证言框。",
          noteEn: "Warm gradient stage showcasing AI storefront generation above an EightSleep/Heineken/Mitsubishi quote switcher.",
          bounds: {
            desktop: { topPct: 54.71, heightPct: 24.29 },
            mobile: { topPct: 55.28, heightPct: 22.72 }
          }
        },
        {
          index: "05",
          nameZh: "二十九美元起云横幅与页脚",
          nameEn: "$29 Cloud CTA & 5-Col Foot",
          layoutZh: "收尾配五栏底",
          layoutEn: "Cloud CTA + 5-Col",
          noteZh: "居中排印 `$29` 起步云端入驻召唤与缩略图标按钮，底部为五栏极简细线站点导航与邮件订阅。",
          noteEn: "Centered `$29` Cloud CTA with thumbnail pill button above a structured 5-column 1px-ruled sitemap footer.",
          bounds: {
            desktop: { topPct: 79.0, heightPct: 21.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价矩阵",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://medusajs.com/pricing",
      desktopImg: "/catalog/medusa/pages/pricing-desktop.webp",
      mobileImg: "/catalog/medusa/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深锌黑通告与白底细线顶栏",
          nameEn: "Promo Strip & Ruled Navbar",
          layoutZh: "黑条配白顶栏",
          layoutEn: "Banner + White Bar",
          noteZh: "105px 双层顶栏与下方 1px 银灰价格表格基准线精准对齐。",
          noteEn: "105px header aligning flush with the 4-column Swiss pricing grid rails.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "四档云套餐与零抽成承诺带",
          nameEn: "4-Tier Plans & 0% GMV Strip",
          layoutZh: "四列套餐矩阵",
          layoutEn: "4-Tier + 4-KPI",
          noteZh: "`$29`、`99`、`$299` 与企业定制四列细线卡片，下方四格承诺 99.99% 可用性、全球区域与零交易抽成。",
          noteEn: "4-column 1px-ruled tiers (`$29`/`$99`/`$299`/Custom) above a 4-cell SLA, region, SOC 2, and full-ownership strip.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 8.54 },
            mobile: { topPct: 0.78, heightPct: 18.86 }
          }
        },
        {
          index: "03",
          nameZh: "十组全维度瑞士细线对账表",
          nameEn: "10-Group Swiss Feature Matrix",
          layoutZh: "五列细线对账",
          layoutEn: "5-Col Spec Ledger",
          noteZh: "连续十组严整 1px 细灰横竖线表格，逐项核对零抽成商流、智能体工具链、全球边缘、安全防火墙与算力配额。",
          noteEn: "Ten exhaustive 5-column 1px-ruled specification tables covering Commerce, Agents, Edge, DDoS, Search, and Compute.",
          bounds: {
            desktop: { topPct: 9.39, heightPct: 69.79 },
            mobile: { topPct: 19.64, heightPct: 62.77 }
          }
        },
        {
          index: "04",
          nameZh: "左标右列十四问与细线页脚",
          nameEn: "Split 14-Row FAQ & Footer",
          layoutZh: "双栏问答配底",
          layoutEn: "2-Col FAQ + Footer",
          noteZh: "左栏固定标题与文档入口，右栏平铺十四道计费与私有化迁移折叠项，下接细线页脚。",
          noteEn: "2-column split pairing a sticky FAQ heading with 14 expandable billing rows above the 5-column footer.",
          bounds: {
            desktop: { topPct: 79.18, heightPct: 20.82 },
            mobile: { topPct: 82.41, heightPct: 17.59 }
          }
        }
      ]
    },
    {
      id: "cloud",
      titleZh: "云托管台",
      titleEn: "Medusa Cloud",
      path: "/cloud",
      url: "https://medusajs.com/cloud",
      desktopImg: "/catalog/medusa/pages/cloud-desktop.webp",
      mobileImg: "/catalog/medusa/pages/cloud-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深黑安全条与纯白导航顶栏",
          nameEn: "Security Strip & White Nav",
          layoutZh: "黑条配白顶栏",
          layoutEn: "Banner + White Bar",
          noteZh: "105px 全局顶栏开启清爽紧凑的云托管专题页。",
          noteEn: "105px global header introducing the focused Medusa Cloud product page.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.55 },
            mobile: { topPct: 0, heightPct: 2.0 }
          }
        },
        {
          index: "02",
          nameZh: "八枚胶囊导航与部署工作台",
          nameEn: "8-Pill Bar & Deploy Stage",
          layoutZh: "胶囊配工作台",
          layoutEn: "8-Tab + Deploy UI",
          noteZh: "居中标题与八枚云能力胶囊下方，大白卡上半部展示 Git 推送自动构建预览流，下半部三列拆解多环境与自动排障。",
          noteEn: "8-pill feature switcher above a unified card pairing a `git push origin main` pipeline UI with 3 deployment columns.",
          bounds: {
            desktop: { topPct: 3.55, heightPct: 45.45 },
            mobile: { topPct: 2.0, heightPct: 48.0 }
          }
        },
        {
          index: "03",
          nameZh: "四列云指标与企业护航白卡",
          nameEn: "4-KPI Strip & Enterprise",
          layoutZh: "四指标配白卡",
          layoutEn: "4-KPI + 2-Col Card",
          noteZh: "线性图标引导可用性、起步价、多区域与内建防火墙四列指标，下方白底圆角大卡说明专属架构师与安全合规。",
          noteEn: "4-column icon KPI row above a clean elevated card detailing SSO/RBAC, 24/7 SLAs, and dedicated engineers.",
          bounds: {
            desktop: { topPct: 49.0, heightPct: 24.35 },
            mobile: { topPct: 50.0, heightPct: 21.46 }
          }
        },
        {
          index: "04",
          nameZh: "五栏结构化细线全局页脚",
          nameEn: "5-Column Structured Footer",
          layoutZh: "五栏细线页脚",
          layoutEn: "5-Col Ruled Footer",
          noteZh: "纯白底五栏产品与生态目录，右侧附邮件订阅框与绿点服务在线标识。",
          noteEn: "Crisp #FFFFFF 5-column sitemap with newsletter input and green `Medusa Cloud` status indicator.",
          bounds: {
            desktop: { topPct: 73.35, heightPct: 26.65 },
            mobile: { topPct: 71.46, heightPct: 28.54 }
          }
        }
      ]
    },
    {
      id: "enterprise",
      titleZh: "企业专版",
      titleEn: "Enterprise",
      path: "/enterprise",
      url: "https://medusajs.com/enterprise",
      desktopImg: "/catalog/medusa/pages/enterprise-desktop.webp",
      mobileImg: "/catalog/medusa/pages/enterprise-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深锌黑一体式暗黑网格顶栏",
          nameEn: "Dark Zinc Architectural Bar",
          layoutZh: "暗黑细线顶栏",
          layoutEn: "Dark Zinc Topbar",
          noteZh: "企业专页全站切换为 #09090B 极夜黑与 #27272A 1px 暗灰网格线，气质冷峻沉稳。",
          noteEn: "105px #09090B dark-mode header ruled by 1px #27272A Zinc hairlines.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.14 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "五倍提速曲线与三巨头案例",
          nameEn: "5x Velocity & Global Cases",
          layoutZh: "双栏配三案例",
          layoutEn: "Hero + 3 Cases",
          noteZh: "对比传统平台上线周期图与 `$25b+` 年交易额三项大数字，下接喜力、EightSleep、SPAR 实景案例摄影卡与迁移时间轴。",
          noteEn: "5x migration chart and `$25b+`/`15b+`/`500k+` KPIs above Heineken, EightSleep, and SPAR photo case cards.",
          bounds: {
            desktop: { topPct: 1.14, heightPct: 28.69 },
            mobile: { topPct: 0.9, heightPct: 30.2 }
          }
        },
        {
          index: "03",
          nameZh: "权限矩阵与可用性柱状图",
          nameEn: "RBAC Matrix & 99.99% Chart",
          layoutZh: "矩阵配柱状图",
          layoutEn: "2x2 + Uptime Chart",
          noteZh: "四张暗黑架构面板拆解安全防线与蓝点权限矩阵，中段以蓝白发光柱状图直观呈现大促流量自动扩容与 99.99% 稳定度。",
          noteEn: "2x2 dark security/RBAC panels above a glowing blue-and-white `99.99%` autoscaling instance histogram.",
          bounds: {
            desktop: { topPct: 29.83, heightPct: 36.17 },
            mobile: { topPct: 31.1, heightPct: 36.9 }
          }
        },
        {
          index: "04",
          nameZh: "百万订单扩展零抽成与暗底",
          nameEn: "Scale Bento, FAQ & Dark Foot",
          layoutZh: "四宫配暗页脚",
          layoutEn: "2x2 + FAQ + Footer",
          noteZh: "`48,218` 实时吞吐与零交易抽成四宫格下方，衔接双栏企业问答、预约迁移栏与极夜黑页脚。",
          noteEn: "Million-order throughput and 0%-cut 2x2 bento followed by enterprise FAQ, `Talk to sales` bar, and dark footer.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 34.0 },
            mobile: { topPct: 68.0, heightPct: 32.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "medusa-sec-01",
      index: "01",
      nameZh: "深锌黑通告条与瑞士细线顶栏",
      nameEn: "Dark Security Strip & Hairline Navbar",
      selector: "<header>",
      bbox: "1440 × 105px (y: 0px)",
      img: "/catalog/medusa/sections/01-header.webp",
      noteZh: "40px 锌黑安全发布条搭配 65px 纯白顶栏，几何六边形圆环标志与 28px 高小圆角双按钮精巧克制。",
      noteEn: "105px dual-bar header pairing the hexagonal-ring Medusa mark with `37.5k` GitHub stars and 28px-tall 6px CTAs."
    },
    {
      id: "medusa-sec-02",
      index: "02",
      nameZh: "代理式电商标题与五列模块栏",
      nameEn: "Agentic Commerce Hero & 5-Column Tabs",
      selector: "<section>",
      bbox: "1440 × 940px (y: 105px)",
      img: "/catalog/medusa/sections/02-section.webp",
      noteZh: "贯穿全宽的 1px #E4E4E7 细灰基准线内，左对齐大标题下接五等分模块导航与真实后台订单详情界面。",
      noteEn: "1px #E4E4E7 container rails framing the left-aligned hero, 6px dual CTAs, 5-column tab strip, and `Order #2456` UI."
    },
    {
      id: "medusa-sec-03",
      index: "03",
      nameZh: "十格名企徽标墙与多渠道后台",
      nameEn: "5x2 Enterprise Logo Grid & Operations",
      selector: "<section>",
      bbox: "1440 × 940px (y: 1483px)",
      img: "/catalog/medusa/sections/03-section.webp",
      noteZh: "喜力、三菱、蔚来等十家企业单色徽标严整嵌入 5×2 细线格，下方开启大规模电商运营后台卡片。",
      noteEn: "Monochrome logos (EightSleep, Heineken, Mitsubishi, NIO) in a 5x2 1px-ruled grid above Admin operation previews."
    },
    {
      id: "medusa-sec-04",
      index: "04",
      nameZh: "云端智能助手与弹性账单三格",
      nameEn: "Medusa Cloud AI, Traffic & Billing Trio",
      selector: "<section>",
      bbox: "1440 × 940px (y: 2861px)",
      img: "/catalog/medusa/sections/04-section.webp",
      noteZh: "三等分细线白卡并列展示集成问答气泡、绿色流量自动扩缩容曲线与紫橙分项基础设施账单图。",
      noteEn: "Three 1px-divided columns showcasing Cloud AI chat, green autoscaling telemetry, and `$141.00` usage bar charts."
    },
    {
      id: "medusa-sec-05",
      index: "05",
      nameZh: "暖光生成式独立站实时预览舞台",
      nameEn: "AI-Generated Storefront Live Stage",
      selector: "<section>",
      bbox: "1440 × 940px (y: 4239px)",
      img: "/catalog/medusa/sections/05-section.webp",
      noteZh: "克制全白页面中唯一一处琥珀暖光舞台，框定对话式实时生成的极简咖啡商城界面。",
      noteEn: "Warm amber-glowing viewport framing an AI-generated coffee storefront alongside `Agentic tooling` and `MCP` chips."
    },
    {
      id: "medusa-sec-06",
      index: "06",
      nameZh: "五栏结构化细线页脚与状态灯",
      nameEn: "5-Column Architectural Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 788px (y: 5619px)",
      img: "/catalog/medusa/sections/06-footer.webp",
      noteZh: "延续 1px 银灰分割秩序的清爽白底页脚，清晰归类无头框架、云服务、智能体与开源生态入口。",
      noteEn: "Clean #FFFFFF footer organizing Commerce, Cloud, Agents, and Ecosystem links beside a newsletter box and green status dot."
    }
  ],
  measuredColors: [
    {
      roleZh: "瑞士纯白主结构画布",
      roleEn: "Swiss Pure White Canvas",
      cssVar: "--medusa-canvas",
      hex: "#FFFFFF",
      share: "86.2%"
    },
    {
      roleZh: "后台预览凹槽浅锌灰",
      roleEn: "Preview Well Zinc-50",
      cssVar: "--medusa-surface",
      hex: "#FAFAFA",
      share: "7.4%"
    },
    {
      roleZh: "全站贯通单像素网格线",
      roleEn: "1px Architectural Grid Line",
      cssVar: "--medusa-border",
      hex: "#E4E4E7",
      share: "3.1%"
    },
    {
      roleZh: "主标题与深色模式炭黑",
      roleEn: "Primary Display Zinc-900",
      cssVar: "--medusa-ink",
      hex: "#18181B",
      share: "1.6%"
    },
    {
      roleZh: "内高光微投影主按钮底",
      roleEn: "Inset-Bevel Button Zinc-800",
      cssVar: "--medusa-btn",
      hex: "#27272A",
      share: "1.0%"
    },
    {
      roleZh: "正文说明与表头中锌灰",
      roleEn: "Body & Spec Zinc-600",
      cssVar: "--medusa-muted",
      hex: "#52525B",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "54px (1.13)",
      tracking: "-0.96px (-0.02em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.13; letter-spacing: -0.02em; color: #18181B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.64px (-0.016em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; letter-spacing: -0.016em; color: #18181B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #52525B;'
    },
    {
      level: "CLI & Order IDs",
      detectedFamily: "Roboto Mono",
      freeAlternative: "JetBrains Mono",
      size: "12.5px",
      weight: "400",
      lineHeight: "18px (1.44)",
      tracking: "0em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12.5px; font-weight: 400; line-height: 1.44; color: #18181B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "内高光炭黑主按钮（Start for free）",
      targetEn: "Inset-Bevel Zinc-800 Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "inset 0 0.75px 0 rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px #18181B",
      extra: "height: 32px · 13px medium Inter",
      cssSnippet:
        "height: 32px; padding: 0 12px; border-radius: 6px; background: #27272A; color: #FFFFFF; font-size: 13px; font-weight: 500; box-shadow: inset 0 0.75px 0 rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px #18181B;"
    },
    {
      targetZh: "微环阴影纯白次按钮（View demo / Contact sales）",
      targetEn: "1px Ring-Shadow White Secondary CTA",
      radius: "6px",
      border: "none",
      shadow: "0 1px 2px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.08)",
      extra: "height: 32px · crisp tactile elevation",
      cssSnippet:
        "height: 32px; padding: 0 12px; border-radius: 6px; background: #FFFFFF; color: #18181B; font-size: 13px; font-weight: 500; box-shadow: 0 1px 2px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.08);"
    },
    {
      targetZh: "单像素银灰贯通网格单元",
      targetEn: "1px #E4E4E7 Structural Grid Cell",
      radius: "0px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "shared hairline rails across full page",
      cssSnippet:
        "background: #FFFFFF; border-right: 1px solid #E4E4E7; border-bottom: 1px solid #E4E4E7; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑内高光主按钮（Start for free）",
      targetEn: "Zinc-800 Tactile Primary CTA",
      restBg: "#27272A",
      restBorder: "#18181B",
      restColor: "#FFFFFF",
      hoverBg: "#3F3F46",
      hoverBorder: "#18181B",
      hoverColor: "#FFFFFF",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".medusa-btn-dark { background: #27272A; color: #FFFFFF; border-radius: 6px; transition: all 150ms cubic-bezier(0.4,0,0.2,1); }\n.medusa-btn-dark:hover { background: #3F3F46; }"
    },
    {
      targetZh: "纯白外环阴影次按钮（Contact sales）",
      targetEn: "White Ring-Shadow Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E7",
      restColor: "#18181B",
      hoverBg: "#FAFAFA",
      hoverBorder: "#D4D4D8",
      hoverColor: "#09090B",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".medusa-btn-light { background: #FFFFFF; color: #18181B; border-radius: 6px; box-shadow: 0 0 0 1px rgba(0,0,0,0.08); transition: all 150ms ease; }\n.medusa-btn-light:hover { background: #FAFAFA; }"
    },
    {
      targetZh: "五列模块导航单元（Modules / Admin / Framework）",
      targetEn: "5-Column Capability Tab Cell",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E7",
      restColor: "#52525B",
      hoverBg: "#FAFAFA",
      hoverBorder: "#18181B",
      hoverColor: "#18181B",
      transition: "background-color 150ms ease, color 150ms ease",
      cssSnippet:
        ".medusa-tab-cell { background: #FFFFFF; color: #52525B; border-bottom: 2px solid transparent; transition: all 150ms ease; }\n.medusa-tab-cell:hover { background: #FAFAFA; color: #18181B; }"
    }
  ]
};
