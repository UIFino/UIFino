import type { CatalogScrapedData } from "@/core/design-md";

export const bridgeXyzScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.bridge.xyz/",
      desktopImg: "/catalog/bridge-xyz/pages/home-desktop.webp",
      mobileImg: "/catalog/bridge-xyz/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimalist Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 纯白顶栏承载 Bridge & Stripe 联名标识、精简稳定币导航与青蓝 #40CFFF 锐角 Get started 按钮。",
          noteEn: "Clean 64px top bar featuring the Bridge emblem, streamlined navigation, and sharp #40CFFF cyan Get started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.48 },
            mobile: { topPct: 0, heightPct: 0.92 }
          }
        },
        {
          index: "02",
          nameZh: "83px 巨型排印与青蓝流向首屏",
          nameEn: "83px Editorial Hero & Flow Diagram",
          layoutZh: "上下图文屏",
          layoutEn: "Stacked Hero",
          noteZh: "98% 纯白画布上矗立 83.2px Make money move 窄字距标题，下方配青蓝几何方块连接 Stablecoin 与银行轨道。",
          noteEn: "Monumental 83.2px Make money move headline above clean cyan geometric tiles illustrating stablecoin money flow.",
          bounds: {
            desktop: { topPct: 1.48, heightPct: 26.52 },
            mobile: { topPct: 0.92, heightPct: 25.08 }
          }
        },
        {
          index: "03",
          nameZh: "单色全球伙伴标志带",
          nameEn: "Monochrome Partner Logo Rail",
          layoutZh: "双排徽标阵",
          layoutEn: "Logo Grid",
          noteZh: "统一炭黑处理呈现 Klarna、Shopify、Coinbase 等全球支付与加密伙伴阵列。",
          noteEn: "Disciplined monochrome grid displaying global fintech and commerce partners.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 7.0 },
            mobile: { topPct: 26.0, heightPct: 10.0 }
          }
        },
        {
          index: "04",
          nameZh: "端到端稳定币平台双栏",
          nameEn: "End-to-End Platform Split",
          layoutZh: "左标右列表",
          layoutEn: "Asymmetric List",
          noteZh: "左侧 56px 章节大标固定呼吸留白，右侧整齐排列 Orchestration、Issuance、Cards 与 Wallets 细线条目。",
          noteEn: "Left 56px editorial anchor opposite hairline-numbered Orchestration, Issuance, Cards, and Wallets modules.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 17.5 },
            mobile: { topPct: 36.0, heightPct: 21.0 }
          }
        },
        {
          index: "05",
          nameZh: "全场景资金流转解决方案",
          nameEn: "Stablecoin Use-Case Matrix",
          layoutZh: "左标右网格",
          layoutEn: "Solution Split",
          noteZh: "延续左标右列秩序，拆解跨境支付、全球出金、链上金融与美元储蓄四大商业用例。",
          noteEn: "Continuation of the asymmetric Swiss grid covering cross-border payouts, global treasury, and onchain finance.",
          bounds: {
            desktop: { topPct: 52.5, heightPct: 15.5 },
            mobile: { topPct: 57.0, heightPct: 21.0 }
          }
        },
        {
          index: "06",
          nameZh: "青蓝光晕转化带与极简页脚",
          nameEn: "Cyan Horizon CTA & Footer",
          layoutZh: "光晕加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "顶部清朗青蓝渐变光带承托 Get started with Bridge，下方回归简洁四列站点地图与合规注释。",
          noteEn: "Soft cyan horizon glow highlighting the closing CTA above a crisp 4-column compliance footer.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 32.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "指南中心",
      titleEn: "Guides",
      path: "/guides",
      url: "https://www.bridge.xyz/guides",
      desktopImg: "/catalog/bridge-xyz/pages/docs-desktop.webp",
      mobileImg: "/catalog/bridge-xyz/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimalist Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用首页 64px 纯白顶栏与锐角青蓝按钮。",
          noteEn: "Reuses the home page's crisp 64px top bar and sharp cyan primary button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.51 },
            mobile: { topPct: 0, heightPct: 2.29 }
          }
        },
        {
          index: "02",
          nameZh: "精选指南与三色专题卡",
          nameEn: "Guides Hero & 3-Color Cards",
          layoutZh: "三等列色卡",
          layoutEn: "3-Col Cards",
          noteZh: "白底居中大标 Guides 下方并排展示翡翠绿、深炭黑与电光蓝三张精选稳定币实践手册卡片。",
          noteEn: "Editorial Guides heading above three bold emerald, charcoal, and cyan-blue playbook cards.",
          bounds: {
            desktop: { topPct: 3.51, heightPct: 63.49 },
            mobile: { topPct: 2.29, heightPct: 68.71 }
          }
        },
        {
          index: "03",
          nameZh: "极简四列合规页脚",
          nameEn: "Clean 4-Column Footer",
          layoutZh: "简洁四列脚",
          layoutEn: "4-Col Footer",
          noteZh: "白底极简联名标识与法律声明收尾，保持与首页一致的瑞士克制气质。",
          noteEn: "Restrained white footer with co-branded emblem and regulatory disclosures.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 33.0 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bridge-xyz-sec-01",
      index: "01",
      nameZh: "巨型排印稳定币首屏",
      nameEn: "Monumental Stablecoin Hero",
      selector: "<section>",
      bbox: "1440 × 538px (y: 0px)",
      img: "/catalog/bridge-xyz/sections/01-section.webp",
      noteZh: "83.2px Abc Diatype 紧凑主标搭配 3px 利落青蓝按钮，极具现代支付基础设施权威感。",
      noteEn: "83.2px tight-tracked display headline paired with a razor-crisp 3px #40CFFF cyan CTA."
    },
    {
      id: "bridge-xyz-sec-02",
      index: "02",
      nameZh: "青蓝几何资金流向示意图",
      nameEn: "Cyan Money-Flow Diagram",
      selector: "<section>",
      bbox: "1440 × 374px (y: 538px)",
      img: "/catalog/bridge-xyz/sections/02-section.webp",
      noteZh: "以极简青蓝与浅灰网格方块直观呈现法币与稳定币清算路径。",
      noteEn: "Minimalist cyan-and-mist schematic visualizing fiat-to-stablecoin orchestration."
    },
    {
      id: "bridge-xyz-sec-03",
      index: "03",
      nameZh: "单色全球伙伴标志矩阵",
      nameEn: "Monochrome Partner Logo Grid",
      selector: "<div>",
      bbox: "1440 × 559px (y: 912px)",
      img: "/catalog/bridge-xyz/sections/03-div.webp",
      noteZh: "统一灰度处理的多行生态客户徽标，维持极致纯净的瑞士留白。",
      noteEn: "Unified monochrome client logo matrix preserving crisp Swiss whitespace."
    },
    {
      id: "bridge-xyz-sec-04",
      index: "04",
      nameZh: "端到端稳定币平台双栏",
      nameEn: "End-to-End Platform Modules",
      selector: "<div>",
      bbox: "1440 × 702px (y: 1471px)",
      img: "/catalog/bridge-xyz/sections/04-div.webp",
      noteZh: "非对称左标右列排版拆解 Orchestration、Issuance、Cards 与 Wallets 核心 API。",
      noteEn: "Asymmetric editorial split detailing core stablecoin API primitives."
    },
    {
      id: "bridge-xyz-sec-05",
      index: "05",
      nameZh: "商业资金流转用例清单",
      nameEn: "Commercial Use-Case Grid",
      selector: "<div>",
      bbox: "1440 × 706px (y: 2173px)",
      img: "/catalog/bridge-xyz/sections/05-div.webp",
      noteZh: "等宽数字编号配极细水平分割线，条理清晰易读。",
      noteEn: "Monospace-indexed commercial scenarios divided cleanly by hairline rules."
    },
    {
      id: "bridge-xyz-sec-06",
      index: "06",
      nameZh: "青蓝地平线转化横幅",
      nameEn: "Cyan Horizon CTA Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2879px)",
      img: "/catalog/bridge-xyz/sections/06-section.webp",
      noteZh: "克制清透的浅青蓝渐变背景收束转化，过渡至洁净纯白页脚。",
      noteEn: "Airy cyan horizon glow anchoring the closing CTA before the white footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bridge-canvas",
      hex: "#FFFFFF",
      share: "88.0%"
    },
    {
      roleZh: "冰雾浅灰次级表面",
      roleEn: "Mist Surface Tint",
      cssVar: "--bridge-surface",
      hex: "#F2F7FA",
      share: "5.2%"
    },
    {
      roleZh: "墨黑主标题与正文字色",
      roleEn: "Deep Ink Black",
      cssVar: "--bridge-ink",
      hex: "#030712",
      share: "3.1%"
    },
    {
      roleZh: "电光青蓝主按钮高亮色",
      roleEn: "Bridge Cyan Highlight",
      cssVar: "--bridge-cyan",
      hex: "#40CFFF",
      share: "1.9%"
    },
    {
      roleZh: "冷雾灰细线分隔边框",
      roleEn: "Hairline Mist Border",
      cssVar: "--bridge-border",
      hex: "#DCE4EC",
      share: "1.1%"
    },
    {
      roleZh: "深海青高对比强调色",
      roleEn: "Deep Ocean Accent",
      cssVar: "--bridge-ocean",
      hex: "#066F96",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Abc Diatype Regular",
      freeAlternative: "Inter",
      size: "83.2px",
      weight: "400",
      lineHeight: "83.2px (1.00)",
      tracking: "-2.88px (-0.035em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 83.2px; font-weight: 400; line-height: 1.0; letter-spacing: -0.035em; color: #030712;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Abc Diatype Regular",
      freeAlternative: "Inter",
      size: "56px",
      weight: "400",
      lineHeight: "56px (1.00)",
      tracking: "-1.68px (-0.03em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.0; letter-spacing: -0.03em; color: #030712;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Abc Diatype Regular",
      freeAlternative: "Inter",
      size: "14.4px",
      weight: "400",
      lineHeight: "20.16px (1.40)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14.4px; font-weight: 400; line-height: 1.4; color: #4B5668;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Abc Diatype Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "400",
      lineHeight: "14.3px (1.30)",
      tracking: "-0.22px (-0.02em)",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 11px; font-weight: 400; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: #066F96;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "3px 锐角电光青蓝主按钮（Get started）",
      targetEn: "3px Sharp Cyan CTA",
      radius: "3px",
      border: "none",
      shadow: "none",
      extra: "height: 41px · padding: 0 12.8px",
      cssSnippet: "height: 41px; padding: 0 12.8px; border-radius: 3px; background: #40CFFF; color: #000000; font-size: 14px;"
    },
    {
      targetZh: "1px 细线瑞士双栏能力条目",
      targetEn: "Swiss Hairline Module Row",
      radius: "0px",
      border: "1px solid #DCE4EC",
      shadow: "none",
      extra: "background: #FFFFFF · flat editorial",
      cssSnippet: "border-radius: 0px; background: #FFFFFF; border-top: 1px solid #DCE4EC; padding: 24px 0;"
    },
    {
      targetZh: "指南中心纯色专题手册卡片",
      targetEn: "Solid Color Playbook Card",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "flat solid fills · bold contrast",
      cssSnippet: "border-radius: 4px; padding: 28px; color: #030712;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光青蓝锐角主按钮",
      targetEn: "Cyan Sharp Button",
      restBg: "#40CFFF",
      restBorder: "#40CFFF",
      restColor: "#000000",
      hoverBg: "#066F96",
      hoverBorder: "#066F96",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".bridge-btn { background: #40CFFF; color: #000000; border-radius: 3px; transition: background-color 250ms ease; }\n.bridge-btn:hover { background: #066F96; color: #FFFFFF; }"
    },
    {
      targetZh: "浅底细线链接按钮",
      targetEn: "Minimal Hairline Link",
      restBg: "transparent",
      restBorder: "#DCE4EC",
      restColor: "#030712",
      hoverBg: "#F2F7FA",
      hoverBorder: "#030712",
      hoverColor: "#030712",
      transition: "200ms ease",
      cssSnippet: ".bridge-link { border: 1px solid #DCE4EC; color: #030712; border-radius: 3px; transition: all 200ms ease; }\n.bridge-link:hover { background: #F2F7FA; border-color: #030712; }"
    }
  ]
};
