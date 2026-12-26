import type { CatalogScrapedData } from "@/core/design-md";

export const commonRoomScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.commonroom.io/",
      desktopImg: "/catalog/common-room/pages/home-desktop.webp",
      mobileImg: "/catalog/common-room/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅薄荷单行主导航栏",
          nameEn: "Mint Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高约 76px（移动 64px）的清爽单行导航栏，左侧菱形品牌标志，右侧配置登录入口与亮墨绿胶囊按钮。",
          noteEn: "Clean ~76px desktop / 64px mobile bar featuring the diamond logo left and crisp dark CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "薄荷渐变首屏与暗漏斗信号",
          nameEn: "Mint Hero & Logo Strip",
          layoutZh: "居中加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "50px Suisse Intl 粗体主标题置于 #D1F3DD 柔和薄荷底面，下方衔接深黑与翡翠双行动点及客户徽标条。",
          noteEn: "50px bold Suisse Intl headline on soft #D1F3DD mint above pill CTAs and enterprise customer marks.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 12.04 },
            mobile: { topPct: 0.57, heightPct: 10.43 }
          }
        },
        {
          index: "03",
          nameZh: "营收操作系统与数据信号流",
          nameEn: "Revenue OS & Buyer Signals",
          layoutZh: "白底双栏叠",
          layoutEn: "Light Split Rows",
          noteZh: "以纯白与 #ECF4F0 浅鼠尾灰交错展示跨社区、GitHub、CRM 与求职异动的实时买方信号图谱。",
          noteEn: "Alternating white and #ECF4F0 zones showcasing unified buyer identity resolution across channels.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 48.0 },
            mobile: { topPct: 11.0, heightPct: 49.0 }
          }
        },
        {
          index: "04",
          nameZh: "客户成果案例与常见问答区",
          nameEn: "Proof Cases & Accordion FAQs",
          layoutZh: "评语加问答",
          layoutEn: "Cases + FAQs",
          noteZh: "薄荷底面精选真实增长团队证言，下方以纯白细线手风琴问答清晰解答数据覆盖与集成疑问。",
          noteEn: "Mint-backed customer ROI stories leading into a hairline-divided white FAQ accordion section.",
          bounds: {
            desktop: { topPct: 61.0, heightPct: 31.29 },
            mobile: { topPct: 60.0, heightPct: 29.68 }
          }
        },
        {
          index: "05",
          nameZh: "纯黑多栏站点地图页脚",
          nameEn: "Pure Black Sitemap Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "极简 #000000 纯黑底板整齐排布反白标志与五列产品、解决方案、社区与公司目录。",
          noteEn: "Crisp #000000 footer pairing the white diamond mark with five clean sitemap columns.",
          bounds: {
            desktop: { topPct: 92.29, heightPct: 7.71 },
            mobile: { topPct: 89.68, heightPct: 10.32 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.commonroom.io/pricing/",
      desktopImg: "/catalog/common-room/pages/pricing-desktop.webp",
      mobileImg: "/catalog/common-room/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅薄荷单行主导航栏",
          nameEn: "Mint Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "跨页保持统一的薄荷浅底单行导航栏，确保主品牌标识与试用按钮一致。",
          noteEn: "Consistent mint-tinted top bar across marketing and pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.42 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与三档方案卡片",
          nameEn: "Pricing Hero & 3-Tier Cards",
          layoutZh: "三列方案卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "纯白与薄荷高光并排呈现 Starter / Team / Enterprise 三档买方情报套件与清晰月度价格。",
          noteEn: "Clean 3-column plan cards separating Starter, Team, and Enterprise tiers with emerald highlights.",
          bounds: {
            desktop: { topPct: 1.42, heightPct: 24.58 },
            mobile: { topPct: 1.0, heightPct: 27.0 }
          }
        },
        {
          index: "03",
          nameZh: "全量情报能力对账表与问答",
          nameEn: "Comparison Matrix & FAQs",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "细灰横线矩阵整齐列明信号源数量、自动化工作流与安全合规规格，底部衔接问答与转化条。",
          noteEn: "Structured comparison table covering signal connectors, workflows, and enterprise governance plus FAQs.",
          bounds: {
            desktop: { topPct: 26.0, heightPct: 62.53 },
            mobile: { topPct: 28.0, heightPct: 53.96 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑多栏站点地图页脚",
          nameEn: "Pure Black Sitemap Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "统一收束于 #000000 纯黑五列页脚，形成全站视觉闭环。",
          noteEn: "Standard #000000 five-column sitemap footer anchoring the pricing page.",
          bounds: {
            desktop: { topPct: 88.53, heightPct: 11.47 },
            mobile: { topPct: 81.96, heightPct: 18.04 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://www.commonroom.io/docs/",
      desktopImg: "/catalog/common-room/pages/docs-desktop.webp",
      mobileImg: "/catalog/common-room/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色文档顶栏",
          nameEn: "Minimal Docs Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高约 72px（移动 64px）清爽白底导航条，居中配备文档快捷检索框。",
          noteEn: "Crisp ~72px desktop / 64px mobile documentation header with integrated search entry.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.21 },
            mobile: { topPct: 0, heightPct: 2.18 }
          }
        },
        {
          index: "02",
          nameZh: "帮助中心分类网格与指南",
          nameEn: "Help Center Topic Grid",
          layoutZh: "白底多卡格",
          layoutEn: "Light Topic Grid",
          noteZh: "清爽白底网格归纳快速上手、信号接入、工作流配置与 API 参考入口。",
          noteEn: "Clean white portal indexing quickstarts, signal connectors, playbooks, and API guides.",
          bounds: {
            desktop: { topPct: 3.21, heightPct: 68.79 },
            mobile: { topPct: 2.18, heightPct: 58.82 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑多栏站点地图页脚",
          nameEn: "Pure Black Sitemap Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "收尾于统一的 #000000 导航目录页脚。",
          noteEn: "Grounded #000000 five-column footer closing the documentation hub.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 61.0, heightPct: 39.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "common-room-sec-01",
      index: "01",
      nameZh: "薄荷浅底首屏与客户徽标条",
      nameEn: "Mint Hero & Customer Logos",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/common-room/sections/01-article.webp",
      noteZh: "#D1F3DD 柔和薄荷底面衬托 50px Suisse Intl 粗体主标题、黑色主胶囊按钮与单色客户标志。",
      noteEn: "Soft #D1F3DD mint canvas backing tight 50px Suisse Intl display type, black pill CTA, and logo strip."
    },
    {
      id: "common-room-sec-02",
      index: "02",
      nameZh: "营收操作系统核心架构带",
      nameEn: "Revenue OS Overview Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/common-room/sections/03-os.webp",
      noteZh: "纯净白底结合浅薄荷卡片，阐明底层高质量买方信号对自动化触达与预测的价值。",
      noteEn: "Clean white band pairing concise narrative copy with mint-tinted buyer intelligence cards."
    },
    {
      id: "common-room-sec-03",
      index: "03",
      nameZh: "多渠道信号聚合界面演示",
      nameEn: "Signal Aggregation UI Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2100px)",
      img: "/catalog/common-room/sections/04-signals.webp",
      noteZh: "以低饱和浅鼠尾灰 #ECF4F0 托起跨渠道买方档案与对话上下文卡片。",
      noteEn: "Calm #ECF4F0 sage-tinted containers highlighting unified buyer profiles and conversation context."
    },
    {
      id: "common-room-sec-04",
      index: "04",
      nameZh: "纯黑五栏站点地图页脚",
      nameEn: "Pure Black Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 613px (y: 7341px)",
      img: "/catalog/common-room/sections/02-footer.webp",
      noteZh: "纯黑 #000000 强烈反差收束底部，反白菱形标与五列灰白目录清爽对称。",
      noteEn: "Stark #000000 footer providing crisp contrast below the airy mint-and-white marketing body."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "48.6%"
    },
    {
      roleZh: "浅薄荷灰过渡底面",
      roleEn: "Soft Sage Surface",
      cssVar: "--brand-surface",
      hex: "#ECF4F0",
      share: "32.6%"
    },
    {
      roleZh: "首屏清爽嫩薄荷底",
      roleEn: "Fresh Mint Hero Tint",
      cssVar: "--brand-mint",
      hex: "#D1F3DD",
      share: "14.2%"
    },
    {
      roleZh: "纯黑页脚与主按钮",
      roleEn: "Pure Black Ink & Footer",
      cssVar: "--brand-dark",
      hex: "#000000",
      share: "2.8%"
    },
    {
      roleZh: "深炭灰正文主墨色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#2D2D2D",
      share: "0.7%"
    },
    {
      roleZh: "鼠尾灰次级说明字",
      roleEn: "Muted Sage-Gray Copy",
      cssVar: "--brand-muted",
      hex: "#5A6862",
      share: "0.5%"
    },
    {
      roleZh: "翡翠绿焦点强调色",
      roleEn: "Brand Emerald Accent",
      cssVar: "--brand-accent",
      hex: "#1BC88C",
      share: "0.4%"
    },
    {
      roleZh: "链接亮钴蓝辅助点",
      roleEn: "Secondary Cobalt Blue",
      cssVar: "--brand-blue",
      hex: "#0B5CFF",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "50px",
      weight: "700",
      lineHeight: "52px (1.04)",
      tracking: "-1.25px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 50px; font-weight: 700; line-height: 1.04; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "36px",
      weight: "400",
      lineHeight: "44px (1.22)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.22; color: #2D2D2D;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "26px",
      weight: "400",
      lineHeight: "30px (1.15)",
      tracking: "-0.65px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 26px; font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "Signals & IDs",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-variant-numeric: tabular-nums; color: #2D2D2D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑紧凑主行动胶囊",
      targetEn: "Solid Ink Pill Button",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · bg: #000000 · fg: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "浅薄荷平面信号卡片",
      targetEn: "Flat Mint Signal Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "background: #ECF4F0 / #D1F3DD",
      cssSnippet: "background: #ECF4F0; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 12px;"
    },
    {
      targetZh: "翡翠绿高亮描边标签",
      targetEn: "Emerald Signal Badge",
      radius: "9999px",
      border: "1px solid #1BC88C",
      shadow: "none",
      extra: "accent tag for active buyer intent",
      cssSnippet: "padding: 4px 10px; border-radius: 9999px; border: 1px solid #1BC88C; color: #0B4D35; font-size: 12px; font-weight: 500;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主按钮（Get Started）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#2D2D2D",
      hoverBorder: "#2D2D2D",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cr-btn-black { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.cr-btn-black:hover { background: #2D2D2D; }"
    },
    {
      targetZh: "翡翠绿强调操作按钮",
      targetEn: "Emerald Accent Action",
      restBg: "#1BC88C",
      restBorder: "#1BC88C",
      restColor: "#062118",
      hoverBg: "#2FD99D",
      hoverBorder: "#2FD99D",
      hoverColor: "#062118",
      transition: "150ms ease",
      cssSnippet: ".cr-btn-mint { background: #1BC88C; color: #062118; border-radius: 9999px; transition: background-color 150ms ease; }\n.cr-btn-mint:hover { background: #2FD99D; }"
    },
    {
      targetZh: "浅薄荷模块卡片边框",
      targetEn: "Mint Module Card Hover",
      restBg: "#ECF4F0",
      restBorder: "#D2E3DA",
      restColor: "#2D2D2D",
      hoverBg: "#E2EFE8",
      hoverBorder: "#1BC88C",
      hoverColor: "#000000",
      transition: "160ms ease",
      cssSnippet: ".cr-card { background: #ECF4F0; border: 1px solid #D2E3DA; border-radius: 12px; transition: all 160ms ease; }\n.cr-card:hover { background: #E2EFE8; border-color: #1BC88C; }"
    }
  ]
};
