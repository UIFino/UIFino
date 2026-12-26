import type { CatalogScrapedData } from "@/core/design-md";

export const vendureScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.vendure.io/",
      desktopImg: "/catalog/vendure/pages/home-desktop.jpg",
      mobileImg: "/catalog/vendure/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏暗黑导航栏",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段暗顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 65px，纯黑底配天青立体 V 标、五项主菜单、Ctrl+K 检索框与黑白双按钮。",
          noteEn: "Measured 65px pitch-dark header with cyan V-cube mark, 5 nav links, Ctrl+K search bar, and monochrome CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "B2B 商城首屏与客户墙",
          nameEn: "B2B Hero & Enterprise Wall",
          layoutZh: "居中双框屏",
          layoutEn: "Centered Hero UI",
          noteZh: "60px 粗体居中标题配双按钮，下叠暗黑采购前台与侧边价格表浮窗，接 IBM、Kohler、Breitling 等十二企徽标。",
          noteEn: "Centered 60px headline above layered B2B storefront and price-list admin mockups followed by a 12-logo enterprise strip.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 14.33 },
            mobile: { topPct: 0.45, heightPct: 10.55 }
          }
        },
        {
          index: "03",
          nameZh: "五步采购流与标杆案例",
          nameEn: "Order Flow & Case Study",
          layoutZh: "步进双栏台",
          layoutEn: "Step-by-Step Split",
          noteZh: "左侧五步采购审批时间轴联动右侧暗色订单演练框，下方接瑞士不锈钢供应商迁移指标案例卡。",
          noteEn: "Left 5-step procurement stepper synchronized with a live order preview, followed by an industrial ERP migration case study.",
          bounds: {
            desktop: { topPct: 15, heightPct: 18 },
            mobile: { topPct: 11, heightPct: 18 }
          }
        },
        {
          index: "04",
          nameZh: "B2B 核心工具四宫格",
          nameEn: "B2B Capabilities Grid",
          layoutZh: "二乘二微缩",
          layoutEn: "2x2 UI Matrix",
          noteZh: "以极细 17% 灰白边框承托快速复购、合同阶梯价、企业审批与操作审计四组微缩后台实景。",
          noteEn: "Hairline-bordered 2x2 grid showcasing quick reorder, contract pricing, company approvals, and audit logs.",
          bounds: {
            desktop: { topPct: 33, heightPct: 15 },
            mobile: { topPct: 29, heightPct: 19 }
          }
        },
        {
          index: "05",
          nameZh: "核心优势与 ERP 生态集成",
          nameEn: "Value Pillars & ERP Mesh",
          layoutZh: "三列架构带",
          layoutEn: "Pillars + ERP Tree",
          noteZh: "三列核心优势与 GitHub 星标数据下接 ERP/PIM/CRM 节点连接树及多渠道 B2B+B2C 共台图解。",
          noteEn: "Three-column open-source value pillars descending into ERP/PIM integration trees and multi-channel architecture views.",
          bounds: {
            desktop: { topPct: 48, heightPct: 19.5 },
            mobile: { topPct: 48, heightPct: 18 }
          }
        },
        {
          index: "06",
          nameZh: "上线路径、代码接口与问答",
          nameEn: "Go-Live, TypeScript & FAQ",
          layoutZh: "代码加问答",
          layoutEn: "Code + FAQ Stack",
          noteZh: "三步上线卡、TypeScript GraphQL 代码实景、六条常见问题手风琴与底部试用收口。",
          noteEn: "3-step launch strip, live TypeScript GraphQL schema snippet, 6-row FAQ accordion, and closing trial CTA.",
          bounds: {
            desktop: { topPct: 67.5, heightPct: 25.57 },
            mobile: { topPct: 66, heightPct: 24.1 }
          }
        },
        {
          index: "07",
          nameZh: "订阅横幅与四列目录页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Footer",
          noteZh: "上方邮箱订阅条衔接天青标志、GitHub 星标徽章与四列产品开发者文档导航。",
          noteEn: "Newsletter signup row above the cyan Vendure mark, GitHub star badge, and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 93.07, heightPct: 6.93 },
            mobile: { topPct: 90.1, heightPct: 9.9 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.vendure.io/pricing",
      desktopImg: "/catalog/vendure/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/vendure/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏暗黑导航栏",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段暗顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 65px，延续全站深黑细线导航、快捷检索框与黑白双操作按钮。",
          noteEn: "Measured 65px pitch-dark header with search trigger and high-contrast monochrome CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.74 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "三档云方案与企业定制区",
          nameEn: "3-Tier Cloud & Enterprise",
          layoutZh: "三卡加企定",
          layoutEn: "3 Tiers + Custom",
          noteZh: "币种与年付切换下并排 Starter / Growth / Scale 三卡，下方附 Cloud Included 条、Enterprise 通栏卡与选型问答器。",
          noteEn: "Currency/billing toggle over 3 tier cards, Cloud Included banner, Enterprise card, and interactive plan estimator.",
          bounds: {
            desktop: { topPct: 0.74, heightPct: 28.26 },
            mobile: { topPct: 0.5, heightPct: 37.5 }
          }
        },
        {
          index: "03",
          nameZh: "全项能力逐行对比矩阵",
          nameEn: "Line-by-Line Feature Matrix",
          layoutZh: "四列青钩表",
          layoutEn: "4-Col Matrix",
          noteZh: "按商业账号、询价、支付、权限、检索分组列出 40+ 能力项，以天青色勾选符号精准对照四档权益。",
          noteEn: "Grouped 40+ row comparison table using cyan checkmarks across accounts, quotes, pricing, governance, and search.",
          bounds: {
            desktop: { topPct: 29, heightPct: 31 },
            mobile: { topPct: 38, heightPct: 26 }
          }
        },
        {
          index: "04",
          nameZh: "开源框架代码、问答与迁移",
          nameEn: "Open Source, FAQ & Migration",
          layoutZh: "代码问答带",
          layoutEn: "OSS + FAQ Strip",
          noteZh: "左文右码展示 GPLv3 开源引擎，下接十条计费问答手风琴与 Shopify/Magento 等五平台迁移入口。",
          noteEn: "Split open-source framework block with TypeScript snippet, 10-item billing FAQ, and 5 platform migration cards.",
          bounds: {
            desktop: { topPct: 60, heightPct: 32.35 },
            mobile: { topPct: 64, heightPct: 25.02 }
          }
        },
        {
          index: "05",
          nameZh: "订阅条与四列目录页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Footer",
          noteZh: "底栏邮件订阅区衔接四列全站目录与法律隐私链接。",
          noteEn: "Closing newsletter form above the 4-column Vendure sitemap and compliance footer.",
          bounds: {
            desktop: { topPct: 92.35, heightPct: 7.65 },
            mobile: { topPct: 89.02, heightPct: 10.98 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "vendure-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/vendure/sections/01-header.webp",
      nameZh: "暗黑工程顶栏导航",
      nameEn: "Dark Industrial Top Header",
      noteZh: "实测高度 65px，天青立体 V 标配五项菜单、Ctrl+K 检索框及反白主按钮。",
      noteEn: "Measured 65px dark header with cyan V-cube emblem, Ctrl+K search input, and white primary CTA."
    },
    {
      id: "vendure-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 840px (y: 65px)",
      img: "/catalog/vendure/sections/02-div.webp",
      nameZh: "复杂 B2B 商城首屏与双窗实景",
      nameEn: "B2B Hero & Dual Storefront UI",
      noteZh: "居中 60px 紧距粗体主标下嵌工业品采购前台与 Vendure Dashboard 价格表双暗窗。",
      noteEn: "Centered 60px display headline over dual dark B2B storefront and contract price-list mockups."
    },
    {
      id: "vendure-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1410px)",
      img: "/catalog/vendure/sections/03-order-flow.webp",
      nameZh: "五步订单流交互双栏台",
      nameEn: "5-Step B2B Order Flow Stage",
      noteZh: "左侧编号步骤轨配天青进度细线，右侧实时联动阶梯价商品详情与批量加购控件。",
      noteEn: "Numbered 5-step procurement rail with cyan progress accent synchronized to an interactive tier-pricing SKU panel."
    },
    {
      id: "vendure-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1280px (y: 3110px)",
      img: "/catalog/vendure/sections/04-b2b-tools.webp",
      nameZh: "B2B 业务工具四格微缩卡",
      nameEn: "B2B Commerce Tooling Grid",
      noteZh: "完整呈现 What you can build 标题与 2×2 细框微缩卡，涵盖批量复购、合同阶梯价、企业审批与审计日志。",
      noteEn: "Full 2×2 hairline tooling grid under 'What you can build' illustrating bulk reorder, contract pricing, approvals, and audit logs."
    },
    {
      id: "vendure-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 668px (y: 8966px)",
      img: "/catalog/vendure/sections/05-footer.webp",
      nameZh: "订阅条与四列开源社区页脚",
      nameEn: "Newsletter & 4-Col OSS Footer",
      noteZh: "上方订阅表单衔接左栏 8.6k 星标开源标识与右侧四列清晰导航目录。",
      noteEn: "Newsletter bar above the 8.6k-star open-source badge and 4-column engineering sitemap."
    }
  ],
  measuredColors: [
    { roleZh: "极夜黑主画布", roleEn: "Obsidian Base Canvas", cssVar: "--brand-canvas", hex: "#050809", share: "50.0%" },
    { roleZh: "深炭黑卡片底", roleEn: "Carbon Panel Surface", cssVar: "--brand-surface", hex: "#0A0E10", share: "33.1%" },
    { roleZh: "暗灰浮层表面", roleEn: "Elevated Slate Layer", cssVar: "--brand-elevated", hex: "#0F1214", share: "14.1%" },
    { roleZh: "冷白主文字色", roleEn: "Cool White Primary Ink", cssVar: "--brand-ink", hex: "#ECEFF1", share: "1.4%" },
    { roleZh: "钢灰次级文字", roleEn: "Steel Muted Text", cssVar: "--brand-muted", hex: "#8C9092", share: "0.9%" },
    { roleZh: "天青电光品牌色", roleEn: "Electric Cyan Brand", cssVar: "--brand-accent", hex: "#16C1FE", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Public Sans Variable",
      freeAlternative: "Public Sans",
      size: "60px",
      weight: "600",
      lineHeight: "60px (1.00)",
      tracking: "-1.5px",
      cssSnippet: 'font-family: "Public Sans", sans-serif; font-size: 60px; font-weight: 600; line-height: 1; letter-spacing: -0.025em; color: #ECEFF1;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Public Sans Variable",
      freeAlternative: "Public Sans",
      size: "18px",
      weight: "600",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: 'font-family: "Public Sans", sans-serif; font-size: 18px; font-weight: 600; line-height: 1.56; color: #ECEFF1;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #8C9092;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono Variable",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "Geist Mono", monospace; font-size: 14px; font-weight: 400; line-height: 1.43; color: #8C9092;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "冷白高反差主行动按钮",
      targetEn: "High-Contrast White Primary CTA",
      radius: "4px",
      border: "1px solid #ECEFF1",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px · bg: #ECEFF1",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 4px; background: #ECEFF1; color: #050809; font-weight: 600;"
    },
    {
      targetZh: "顶栏 Ctrl+K 暗色检索框",
      targetEn: "Header Ctrl+K Search Input",
      radius: "4px",
      border: "1px solid rgba(225, 231, 231, 0.17)",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px · bg: #0A0E10",
      cssSnippet: "height: 36px; padding: 0 12px; border-radius: 4px; background: #0A0E10; border: 1px solid rgba(225, 231, 231, 0.17); color: #8C9092;"
    },
    {
      targetZh: "B2B 采购界面演示容器",
      targetEn: "B2B Storefront Preview Frame",
      radius: "6px",
      border: "1px solid rgba(225, 231, 231, 0.17)",
      shadow: "none",
      extra: "bg: #0A0E10 · crisp 1px hairlines",
      cssSnippet: "border-radius: 6px; background: #0A0E10; border: 1px solid rgba(225, 231, 231, 0.17);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "冷白主行动按钮",
      targetEn: "White Primary CTA",
      restBg: "#ECEFF1",
      restBorder: "#ECEFF1",
      restColor: "#050809",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#050809",
      transition: "100ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vendure-primary { background: #ECEFF1; color: #050809; border-radius: 4px; transition: background-color 100ms ease; }\n.vendure-primary:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "细线暗色次级按钮",
      targetEn: "Hairline Secondary Button",
      restBg: "#0A0E10",
      restBorder: "#252D31",
      restColor: "#ECEFF1",
      hoverBg: "#13191D",
      hoverBorder: "#16C1FE",
      hoverColor: "#FFFFFF",
      transition: "100ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vendure-secondary { background: #0A0E10; color: #ECEFF1; border: 1px solid #252D31; border-radius: 4px; transition: all 100ms ease; }\n.vendure-secondary:hover { background: #13191D; border-color: #16C1FE; }"
    }
  ]
};
