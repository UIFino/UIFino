import type { CatalogScrapedData } from "@/core/design-md";

export const qontoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://qonto.com/",
      desktopImg: "/catalog/qonto/pages/home-desktop.jpg",
      mobileImg: "/catalog/qonto/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告细条与黑白导航栏",
          nameEn: "Top Strip & Crisp Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Bar",
          noteZh: "简洁顶条下接 80px 纯白导航栏，承载 Qonto 黑字标、中小企业银行菜单与纯黑 8px 圆角 Open an account 按钮。",
          noteEn: "Clean announcement strip above an 80px navbar holding the Qonto wordmark and solid-black Open an account CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.43 },
            mobile: { topPct: 0, heightPct: 1.12 }
          }
        },
        {
          index: "02",
          nameZh: "粗体居中银行首屏与实拍",
          nameEn: "Bold Banking Hero & Photo",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "56px 粗体 QontoSans 标题聚焦连接业务账务，下方铺设高质感企业日常实拍画面。",
          noteEn: "56px bold QontoSans headline connecting every financial figure above crisp business photography.",
          bounds: {
            desktop: { topPct: 1.43, heightPct: 12.57 },
            mobile: { topPct: 1.12, heightPct: 11.88 }
          }
        },
        {
          index: "03",
          nameZh: "曜石黑多端账户演示舞台",
          nameEn: "Obsidian Banking Account Stage",
          layoutZh: "暗黑模块",
          layoutEn: "Dark Bento",
          noteZh: "强力切入 #050505 纯黑板块，以细腻深灰卡片展现商务卡、收款与实时账目流水界面。",
          noteEn: "Full-bleed #050505 obsidian stage spotlighting sleek corporate cards and live cashflow screens.",
          bounds: {
            desktop: { topPct: 14.0, heightPct: 15.0 },
            mobile: { topPct: 13.0, heightPct: 14.0 }
          }
        },
        {
          index: "04",
          nameZh: "AI 助手、合规开票与工具链",
          nameEn: "Qonto AI, Invoicing & Tools",
          layoutZh: "黑白交替带",
          layoutEn: "Alternating Grid",
          noteZh: "纯白底板整齐展示 Qonto AI 对话、三步合规电子开票与多款财务集成生态图标。",
          noteEn: "Pure-white chapters covering Qonto AI agents, compliant e-invoicing, and accounting integrations.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 37.0 },
            mobile: { topPct: 27.0, heightPct: 38.0 }
          }
        },
        {
          index: "05",
          nameZh: "客户口碑、安全保障与转化",
          nameEn: "Testimonials, Security & CTA",
          layoutZh: "暗卡加图文",
          layoutEn: "Proof + CTA",
          noteZh: "深黑大字客户评价衔接欧洲银行级安全保障说明与醒目行动转化区。",
          noteEn: "Bold dark customer stories followed by banking-security credentials and conversion framing.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 22.0 },
            mobile: { topPct: 65.0, heightPct: 22.0 }
          }
        },
        {
          index: "06",
          nameZh: "曜石黑地图与巨幅白字标",
          nameEn: "Dark Sitemap & Giant Wordmark",
          layoutZh: "暗脚加白标",
          layoutEn: "Footer + Mark",
          noteZh: "#050505 多列欧洲银行业务站点地图下方以纯白巨幅 Qonto 字标干脆收束全站。",
          noteEn: "Structured #050505 sitemap resolved by a stark white oversized Qonto wordmark.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "qonto-sec-01",
      index: "01",
      nameZh: "公告细条与黑白导航栏",
      nameEn: "Minimal Top Bar & Navbar",
      selector: "<header>",
      bbox: "1440 × 144px (y: 0px)",
      img: "/catalog/qonto/sections/01-header.webp",
      noteZh: "简洁公告条下接利落黑白导航与 8px 圆角主按钮。",
      noteEn: "Restrained announcement banner above a crisp monochrome header and black CTA."
    },
    {
      id: "qonto-sec-02",
      index: "02",
      nameZh: "法式粗体居中企业银行首屏",
      nameEn: "Bold Business Banking Hero",
      selector: '<section class="hero">',
      bbox: "1440 × 840px (y: 144px)",
      img: "/catalog/qonto/sections/02-header.webp",
      noteZh: "56px 粗体居中标题配实拍商务场景，清晰直击中小企业主诉求。",
      noteEn: "56px bold centered headline grounded by warm documentary business photography."
    },
    {
      id: "qonto-sec-03",
      index: "03",
      nameZh: "曜石黑多端账户演示模块",
      nameEn: "Obsidian Account Bento Stage",
      selector: '<section class="dark-cards">',
      bbox: "1440 × 880px (y: 1360px)",
      img: "/catalog/qonto/sections/04-dark-cards.webp",
      noteZh: "纯粹曜石黑舞台凸显深灰卡片、实体商务卡与移动账务体验。",
      noteEn: "Deep #050505 canvas showcasing matte cards and real mobile account controls."
    },
    {
      id: "qonto-sec-04",
      index: "04",
      nameZh: "合规电子开票三列步骤",
      nameEn: "Compliant Invoicing 3-Steps",
      selector: '<section class="invoicing">',
      bbox: "1440 × 860px (y: 3360px)",
      img: "/catalog/qonto/sections/05-invoicing.webp",
      noteZh: "白底三栏清爽界面拆解开票、收款跟踪与供应商核销全流程。",
      noteEn: "Airy 3-column white grid illustrating automated invoicing and supplier payments."
    },
    {
      id: "qonto-sec-05",
      index: "05",
      nameZh: "高反差客户案例故事卡片",
      nameEn: "Customer Stories Dark Band",
      selector: '<section class="stories">',
      bbox: "1440 × 880px (y: 6660px)",
      img: "/catalog/qonto/sections/06-stories.webp",
      noteZh: "深黑背景衬托清晰客户头像与真实业务提效数据。",
      noteEn: "Crisp dark editorial band pairing founder portraits with measurable outcomes."
    },
    {
      id: "qonto-sec-06",
      index: "06",
      nameZh: "多列暗黑页脚与信任评分",
      nameEn: "Dark Footer & Trust Ratings",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 8857px)",
      img: "/catalog/qonto/sections/03-footer.webp",
      noteZh: "含 Trustpilot 真实星级评语与完整欧洲合规导航的深黑页脚。",
      noteEn: "Comprehensive #050505 footer anchored by verified ratings and sitemap links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--qonto-canvas",
      hex: "#FFFFFF",
      share: "45.2%"
    },
    {
      roleZh: "曜石黑暗黑核心舞台",
      roleEn: "Obsidian Dark Stage",
      cssVar: "--qonto-black",
      hex: "#050505",
      share: "30.0%"
    },
    {
      roleZh: "冷雾浅灰辅助卡片底",
      roleEn: "Soft Mist Surface",
      cssVar: "--qonto-surface",
      hex: "#F5F5F5",
      share: "16.0%"
    },
    {
      roleZh: "深炭灰次级暗卡背景",
      roleEn: "Charcoal Card Surface",
      cssVar: "--qonto-charcoal",
      hex: "#1D1D1B",
      share: "7.7%"
    },
    {
      roleZh: "电光钴蓝点睛强调色",
      roleEn: "Cobalt Highlight Accent",
      cssVar: "--qonto-cobalt",
      hex: "#0247F6",
      share: "0.6%"
    },
    {
      roleZh: "中性浅灰细线边框色",
      roleEn: "Hairline Mist Border",
      cssVar: "--qonto-border",
      hex: "#E8E8E8",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "QontoSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "700",
      lineHeight: "56px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1.0; letter-spacing: -0.02em; color: #050505;'
    },
    {
      level: "H2 Section",
      detectedFamily: "QontoSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "28px",
      weight: "600",
      lineHeight: "36px (1.29)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 28px; font-weight: 600; line-height: 1.29; color: #050505;'
    },
    {
      level: "Body Copy",
      detectedFamily: "QontoSans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #0247F6;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "8px 利落纯黑主按钮（Open an account）",
      targetEn: "8px Solid Black Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 16px",
      cssSnippet: "height: 48px; padding: 0 16px; border-radius: 8px; background: #050505; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "深炭灰暗底账户功能卡",
      targetEn: "Charcoal Banking Module Card",
      radius: "16px",
      border: "1px solid #2E2E2E",
      shadow: "none",
      extra: "background: #141414 · crisp contrast",
      cssSnippet: "border-radius: 16px; background: #141414; border: 1px solid #2E2E2E; padding: 28px;"
    },
    {
      targetZh: "浅灰电子开票步骤卡",
      targetEn: "Soft Mist Invoicing Card",
      radius: "12px",
      border: "1px solid #E0E0E0",
      shadow: "none",
      extra: "background: #F5F5F5 · clean UI",
      cssSnippet: "border-radius: 12px; background: #F5F5F5; border: 1px solid #E0E0E0; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主操作按钮",
      targetEn: "Solid Black Primary CTA",
      restBg: "#050505",
      restBorder: "#050505",
      restColor: "#FFFFFF",
      hoverBg: "#0247F6",
      hoverBorder: "#0247F6",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".qonto-btn { background: #050505; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.qonto-btn:hover { background: #0247F6; }"
    },
    {
      targetZh: "浅底细线描边次级按钮",
      targetEn: "Monochrome Outline CTA",
      restBg: "transparent",
      restBorder: "#D4D4D4",
      restColor: "#050505",
      hoverBg: "#F5F5F5",
      hoverBorder: "#050505",
      hoverColor: "#050505",
      transition: "160ms ease",
      cssSnippet: ".qonto-ghost { border: 1px solid #D4D4D4; color: #050505; border-radius: 8px; transition: all 160ms ease; }\n.qonto-ghost:hover { background: #F5F5F5; border-color: #050505; }"
    }
  ]
};
