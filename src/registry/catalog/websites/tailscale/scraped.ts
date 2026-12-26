import type { CatalogScrapedData } from "@/core/design-md";

export const tailscaleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://tailscale.com/",
      desktopImg: "/catalog/tailscale/pages/home-desktop.webp",
      mobileImg: "/catalog/tailscale/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭顶部活动通告条",
          nameEn: "Dark Event Announcement Strip",
          layoutZh: "单行居中",
          layoutEn: "Centered Strip",
          noteZh: "全宽 #1F1E1E 深炭通告横条，采用 12px MD IO 全大写等宽字排布活动入口。",
          noteEn: "Full-bleed #1F1E1E top announcement bar set in uppercase 12px MD IO monospace.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "暖灰吸顶导航栏",
          nameEn: "Warm Stone Sticky Navbar",
          layoutZh: "左标中链右行动",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 74px，左侧 3×3 圆点矩阵标识与字标，右侧放纯黑 #1F1E1E 8px 圆角主注册按钮。",
          noteEn: "74px height bar pairing the 3x3 dot-matrix mark on the left with a #1F1E1E 8px-radius CTA on the right.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 1.3 },
            mobile: { topPct: 0.64, heightPct: 1.25 }
          }
        },
        {
          index: "03",
          nameZh: "居中大字首屏与五场景标签卡",
          nameEn: "Centered Hero & 5-Use-Case Tab Deck",
          layoutZh: "居中标题 + 5 列标签 + 演示框",
          layoutEn: "Hero + 5 Tabs + Stage",
          noteZh: "64px Inter 中粗居中大标题（#2E2D2D），下方五列能力切换卡以砖红 #D04841 标记当前选中态，紧接白底客户端实景框。",
          noteEn: "64px Inter medium headline (#2E2D2D) above 5 switchable capability tiles (active tile in #D04841 terracotta) and a crisp white macOS status showcase.",
          bounds: {
            desktop: { topPct: 2.25, heightPct: 28.75 },
            mobile: { topPct: 1.89, heightPct: 31.11 }
          }
        },
        {
          index: "04",
          nameZh: "企业信任数据与多云拓扑拆解",
          nameEn: "Customer Scale & Zero-Trust Topology",
          layoutZh: "指标横幅 + 错落图文卡",
          layoutEn: "Metrics + Bento Grid",
          noteZh: "温暖米灰画布（#F9F7F6）与纯白 16px 圆角卡片交替推进，展示零信任身份鉴权、ACL 策略与跨云节点直连。",
          noteEn: "Alternating #F9F7F6 warm linen canvas and white 16px-radius cards illustrating identity-based mesh ACLs and multi-cloud routing.",
          bounds: {
            desktop: { topPct: 31, heightPct: 33 },
            mobile: { topPct: 33, heightPct: 30 }
          }
        },
        {
          index: "05",
          nameZh: "开发者生态集成与转化收尾",
          nameEn: "Ecosystem Integrations & Closing CTA",
          layoutZh: "多列集成网 + 居中转化",
          layoutEn: "Grid + Centered CTA",
          noteZh: "展示 Kubernetes、AWS、GitHub Actions 等生态接入点与极简双按钮转化区。",
          noteEn: "Integration cards for Kubernetes, AWS, and CI/CD pipelines culminating in a clean dual-action CTA.",
          bounds: {
            desktop: { topPct: 64, heightPct: 26.57 },
            mobile: { topPct: 63, heightPct: 19.22 }
          }
        },
        {
          index: "06",
          nameZh: "暖灰多栏架构页脚",
          nameEn: "Multi-Column Warm Stone Footer",
          layoutZh: "品牌标 + 5 列目录",
          layoutEn: "Logo + 5-Col Sitemap",
          noteZh: "1px #EEEBEA 细分割线承接五栏站点地图与版权声明，延续克制技术手册气质。",
          noteEn: "5-column sitemap footer divided by a 1px #EEEBEA hairline preserving the calm technical-manual tone.",
          bounds: {
            desktop: { topPct: 90.57, heightPct: 9.43 },
            mobile: { topPct: 82.22, heightPct: 17.78 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://tailscale.com/pricing",
      desktopImg: "/catalog/tailscale/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/tailscale/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭顶部活动通告条",
          nameEn: "Dark Event Announcement Strip",
          layoutZh: "单行居中",
          layoutEn: "Centered Strip",
          noteZh: "与首页一致的深炭等宽字通告条。",
          noteEn: "Consistent #1F1E1E monospace announcement bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.54 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "暖灰吸顶导航栏",
          nameEn: "Warm Stone Sticky Navbar",
          layoutZh: "左标中链右行动",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 74px，保持与首页一致的导航层级与深炭按钮。",
          noteEn: "74px height navigation bar consistent with the home page.",
          bounds: {
            desktop: { topPct: 0.54, heightPct: 0.74 },
            mobile: { topPct: 0.45, heightPct: 0.89 }
          }
        },
        {
          index: "03",
          nameZh: "透明阶梯套餐卡片组",
          nameEn: "Transparent Tier Cards",
          layoutZh: "多列纯白圆角卡",
          layoutEn: "Multi-Col Plan Cards",
          noteZh: "Personal / Starter / Premium / Enterprise 套餐卡以 #EEEBEA 1px 描边清晰区隔，按活跃用户计费规则直观透明。",
          noteEn: "Personal, Starter, Premium, and Enterprise plan cards framed with 1px #EEEBEA borders and clear active-user billing.",
          bounds: {
            desktop: { topPct: 1.28, heightPct: 14.62 },
            mobile: { topPct: 1.34, heightPct: 12.9 }
          }
        },
        {
          index: "04",
          nameZh: "AI 治理与平台扩展模块",
          nameEn: "Aperture AI & Platform Extensions",
          layoutZh: "模块化双栏卡片",
          layoutEn: "Modular 2-Col Cards",
          noteZh: "独立拆分 AI 代理管控与企业扩展能力，卡片内配清晰条目清单与单价标签。",
          noteEn: "Dedicated sections for AI workload governance and enterprise platform extensions with scannable price tags.",
          bounds: {
            desktop: { topPct: 15.9, heightPct: 11.16 },
            mobile: { topPct: 14.24, heightPct: 15 }
          }
        },
        {
          index: "05",
          nameZh: "附加包与全量功能对账矩阵",
          nameEn: "Add-Ons & Full Feature Matrix",
          layoutZh: "分组明细对比表",
          layoutEn: "Grouped Comparison Table",
          noteZh: "长表格按安全、路由、审计、支持分组展开，行间仅以淡灰细线分隔，高频勾选对比一目了然。",
          noteEn: "Grouped feature table across security, routing, audit logs, and SLA tiers separated by crisp #EEEBEA hairlines.",
          bounds: {
            desktop: { topPct: 27.06, heightPct: 35.47 },
            mobile: { topPct: 29.24, heightPct: 38 }
          }
        },
        {
          index: "06",
          nameZh: "云市场采购入口与站点页脚",
          nameEn: "Cloud Marketplaces & Footer",
          layoutZh: "云商徽章 + 5 列页脚",
          layoutEn: "Marketplaces + Footer",
          noteZh: "提供 AWS / GCP / Azure Marketplace 采购说明，底部承接完整五栏页脚。",
          noteEn: "Cloud marketplace procurement cards followed by the standard 5-column Tailscale footer.",
          bounds: {
            desktop: { topPct: 62.53, heightPct: 37.47 },
            mobile: { topPct: 67.24, heightPct: 32.76 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tailscale-sec-01",
      index: "01",
      nameZh: "深炭顶部通告横幅",
      nameEn: "Dark Announcement Strip",
      selector: "<section>",
      bbox: "1440 × 54px (y: 0px)",
      img: "/catalog/tailscale/sections/01-section.webp",
      noteZh: "实测高 54px，深炭 #1F1E1E 底配全大写 MD IO 等宽字通告与下划线跳转链接。",
      noteEn: "Measured 54px #1F1E1E strip with uppercase MD IO monospace notice and underlined CTA."
    },
    {
      id: "tailscale-sec-02",
      index: "02",
      nameZh: "暖灰吸顶导航栏",
      nameEn: "Sticky Navigation Header",
      selector: "<header>",
      bbox: "1440 × 74px (y: 54px)",
      img: "/catalog/tailscale/sections/02-header.webp",
      noteZh: "实测高 74px，左侧 3×3 节点点阵标，右侧 #1F1E1E 实心 8px 圆角注册按钮。",
      noteEn: "Measured 74px header pairing the 3x3 node dot mark with a solid #1F1E1E 8px-radius CTA."
    },
    {
      id: "tailscale-sec-03",
      index: "03",
      nameZh: "居中首屏与砖红能力切换卡",
      nameEn: "Hero & Terracotta Capability Deck",
      selector: "<div>",
      bbox: "1440 × 840px (y: 128px)",
      img: "/catalog/tailscale/sections/03-div.webp",
      noteZh: "64px Inter 中粗大标题居中排版，下方五列能力选项卡由 #D04841 砖红高亮激活态并联动客户端实景。",
      noteEn: "Centered 64px Inter headline over a 5-column capability bar with #D04841 active card and macOS client preview."
    },
    {
      id: "tailscale-sec-04",
      index: "04",
      nameZh: "五栏技术手册页脚",
      nameEn: "5-Column Technical Footer",
      selector: "<footer>",
      bbox: "1440 × 60px (y: 5159px)",
      img: "/catalog/tailscale/sections/04-footer.jpg",
      noteZh: "浅米灰底板上以细线收束五栏导航与品牌标识，无杂乱装饰元素。",
      noteEn: "Clean 5-column footer anchored on the #F9F7F6 warm stone ground."
    }
  ],
  measuredColors: [
    { roleZh: "纯白卡片底板", roleEn: "Card Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "61.5%" },
    { roleZh: "暖米石画布底", roleEn: "Warm Linen Canvas", cssVar: "--brand-canvas", hex: "#F9F7F6", share: "33.2%" },
    { roleZh: "主标题石墨炭", roleEn: "Primary Charcoal Ink", cssVar: "--brand-ink", hex: "#181717", share: "2.2%" },
    { roleZh: "次级深灰文字", roleEn: "Secondary Graphite", cssVar: "--brand-muted", hex: "#2E2D2D", share: "1.3%" },
    { roleZh: "1px 暖灰细边框", roleEn: "Warm Hairline Border", cssVar: "--brand-border", hex: "#EEEBEA", share: "0.8%" },
    { roleZh: "深炭主按钮底", roleEn: "Primary Button Fill", cssVar: "--brand-cta", hex: "#1F1E1E", share: "0.5%" },
    { roleZh: "砖红场景激活色", roleEn: "Terracotta Active Accent", cssVar: "--brand-accent", hex: "#D04841", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "500",
      lineHeight: "70.4px (1.10)",
      tracking: "-0.64px (-0.01em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; color: #2E2D2D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "52.8px (1.10)",
      tracking: "-0.48px (-0.01em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; color: #181717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.13px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4A4847;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "MD IO",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.6px (0.05em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭圆角主行动按钮（Get started / Start connecting）",
      targetEn: "Charcoal Primary CTA Button",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 8px 12px",
      cssSnippet: "height: 36px; padding: 8px 12px; border-radius: 8px; background: #1F1E1E; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯白产品演示与能力大卡片",
      targetEn: "White Product Stage Card",
      radius: "16px",
      border: "1px solid #EEEBEA",
      shadow: "0 4px 8px rgba(24, 23, 23, 0.02)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #EEEBEA; border-radius: 16px; box-shadow: 0 4px 8px rgba(24, 23, 23, 0.02);"
    },
    {
      targetZh: "砖红选中态场景选项卡",
      targetEn: "Active Terracotta Capability Tile",
      radius: "12px",
      border: "1px solid #D04841",
      shadow: "none",
      extra: "background: #D04841 · color: #FFFFFF",
      cssSnippet: "background: #D04841; color: #FFFFFF; border-radius: 12px; padding: 20px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭实心主按钮（Get started - it's free!）",
      targetEn: "Solid Charcoal Primary CTA",
      restBg: "#1F1E1E",
      restBorder: "#1F1E1E",
      restColor: "#FFFFFF",
      hoverBg: "#343232",
      hoverBorder: "#343232",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ts-cta { background: #1F1E1E; color: #FFFFFF; border-radius: 8px; transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ts-cta:hover { background: #343232; }"
    },
    {
      targetZh: "场景选项卡（未选中态 → 悬浮态）",
      targetEn: "Capability Tab Tile",
      restBg: "#F9F7F6",
      restBorder: "#EEEBEA",
      restColor: "#2E2D2D",
      hoverBg: "#FFFFFF",
      hoverBorder: "#D8D3D1",
      hoverColor: "#181717",
      transition: "180ms ease",
      cssSnippet: ".ts-tab { background: #F9F7F6; border: 1px solid #EEEBEA; border-radius: 12px; transition: all 180ms ease; }\n.ts-tab:hover { background: #FFFFFF; border-color: #D8D3D1; }"
    },
    {
      targetZh: "次级下划线文字链接（Contact sales）",
      targetEn: "Underlined Secondary Link",
      restBg: "#F9F7F6",
      restBorder: "#2E2D2D",
      restColor: "#2E2D2D",
      hoverBg: "#F9F7F6",
      hoverBorder: "#D04841",
      hoverColor: "#D04841",
      transition: "160ms ease",
      cssSnippet: ".ts-link { color: #2E2D2D; border-bottom: 1px solid #2E2D2D; transition: color 160ms ease, border-color 160ms ease; }\n.ts-link:hover { color: #D04841; border-color: #D04841; }"
    }
  ]
};
