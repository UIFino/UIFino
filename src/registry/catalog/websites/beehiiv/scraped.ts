import type { CatalogScrapedData } from "@/core/design-md";

export const beehiivScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.beehiiv.com/",
      desktopImg: "/catalog/beehiiv/pages/home-desktop.jpg",
      mobileImg: "/catalog/beehiiv/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶暗色导航栏",
          nameEn: "Sticky Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，#060419 午夜蓝黑底上左置白色蜂巢字标，中列功能下拉，右侧双操作按钮。",
          noteEn: "64px #060419 bar with white beehiiv mark left, compact product dropdowns center, and Login/Start free actions right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.44 }
          }
        },
        {
          index: "02",
          nameZh: "巨幅首屏与品牌背书",
          nameEn: "Bold Hero & Logo Bar",
          layoutZh: "左右分栏首屏",
          layoutEn: "Split Hero + Logos",
          noteZh: "左侧 60px 全大写粗体 Clash Grotesk 宣言与 #2F39BA 钴蓝按钮，右侧展示暗色工作台实景，底部排列合作媒体标志。",
          noteEn: "Left-aligned 60px uppercase Clash Grotesk headline and #2F39BA CTA beside a dark UI stage, anchored by media logos.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 9.33 },
            mobile: { topPct: 0.44, heightPct: 9.56 }
          }
        },
        {
          index: "03",
          nameZh: "六大增长产品矩阵",
          nameEn: "6-Module Bento Grid",
          layoutZh: "双列高反差卡",
          layoutEn: "2-Col Feature Grid",
          noteZh: "深紫黑容器内嵌入高亮度纯白界面预览图，依次呈现通讯、播客、数字商品、变现、社群与建站六大模块。",
          noteEn: "Dark indigo cards framing crisp white product UI previews across Newsletters, Podcasts, Products, Monetization, Community, and Sites.",
          bounds: {
            desktop: { topPct: 10, heightPct: 24 },
            mobile: { topPct: 10, heightPct: 29 }
          }
        },
        {
          index: "04",
          nameZh: "创作者证言与数据墙",
          nameEn: "Creator Proof & Metrics",
          layoutZh: "图文混排矩阵",
          layoutEn: "Creator Photo Grid",
          noteZh: "杂志感创作者肖像卡穿插 50-60%、$32K、60% 等大字增长战绩指标。",
          noteEn: "Editorial creator portraits interleaved with oversized revenue and open-rate growth callouts.",
          bounds: {
            desktop: { topPct: 34, heightPct: 15 },
            mobile: { topPct: 39, heightPct: 10.5 }
          }
        },
        {
          index: "05",
          nameZh: "四档高对比定价卡",
          nameEn: "4-Tier Pricing Cards",
          layoutZh: "四列白卡阵",
          layoutEn: "4-Col White Cards",
          noteZh: "深夜画布上跃出四张高反差纯白圆角套餐卡（$0 / $49 / $95 / Custom），用柔和粉紫渐变框高亮推荐档。",
          noteEn: "Four crisp white pricing cards ($0 / $49 / $95 / Custom) popping off the #060419 canvas with #2F39BA CTAs.",
          bounds: {
            desktop: { topPct: 49, heightPct: 13 },
            mobile: { topPct: 49.5, heightPct: 23 }
          }
        },
        {
          index: "06",
          nameZh: "核心指标与生态集成",
          nameEn: "Stats & Integrations",
          layoutZh: "四列数加图标",
          layoutEn: "4-Col + Icons",
          noteZh: "品红粉色（#F092DD）巨幅增长数据（44% / 2.78X / 188K+ / 400M+）与底部整排彩色第三方工具图标。",
          noteEn: "Pastel-pink (#F092DD) oversized scale metrics paired with a horizontal bar of third-party app integration icons.",
          bounds: {
            desktop: { topPct: 62, heightPct: 14 },
            mobile: { topPct: 72.5, heightPct: 10.5 }
          }
        },
        {
          index: "07",
          nameZh: "常见问题与转化横幅",
          nameEn: "FAQ & Closing CTA",
          layoutZh: "问答加横幅",
          layoutEn: "Split FAQ + Banner",
          noteZh: "左题右折的深色手风琴问答区，下方收束至蓝紫光晕全宽转化横幅。",
          noteEn: "Two-column dark FAQ accordion leading into an indigo-glow full-width closing conversion banner.",
          bounds: {
            desktop: { topPct: 76, heightPct: 19 },
            mobile: { topPct: 83, heightPct: 10 }
          }
        },
        {
          index: "08",
          nameZh: "四栏暗夜站点页脚",
          nameEn: "4-Col Dark Footer",
          layoutZh: "四列目录底",
          layoutEn: "4-Col Footer",
          noteZh: "深邃 #060419 底部细线分区，承载四列站点索引、订阅邮件输入框与极简版权信息。",
          noteEn: "Deep #060419 footer with subtle top divider, 4-column sitemap links, and inline newsletter signup.",
          bounds: {
            desktop: { topPct: 95, heightPct: 5 },
            mobile: { topPct: 93, heightPct: 7 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.beehiiv.com/pricing",
      desktopImg: "/catalog/beehiiv/pages/pricing-desktop.webp",
      mobileImg: "/catalog/beehiiv/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶暗色导航栏",
          nameEn: "Sticky Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持跨页一致的午夜黑底导航与试用按钮。",
          noteEn: "64px global dark navigation bar matching the main marketing shell.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.92 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "定价首屏与四档卡片",
          nameEn: "Hero & 4-Tier Cards",
          layoutZh: "居中加四列卡",
          layoutEn: "Header + 4 Cards",
          noteZh: "订阅规模滑块搭配四张纯白反差套餐卡，清晰区分免费起步与专业增长档位。",
          noteEn: "Subscriber-tier slider above four stark white plan cards with blue-accented CTA buttons.",
          bounds: {
            desktop: { topPct: 0.92, heightPct: 19.08 },
            mobile: { topPct: 0.53, heightPct: 25.97 }
          }
        },
        {
          index: "03",
          nameZh: "创作者证言与功能表",
          nameEn: "Proof & Feature Matrix",
          layoutZh: "五列对账矩阵",
          layoutEn: "5-Col Compare",
          noteZh: "横向创作者头像带下接高密度五列功能对账矩阵，按暗色细线分组清晰展开。",
          noteEn: "Creator portrait bar above a detailed 5-column dark comparison matrix grouped by workflow.",
          bounds: {
            desktop: { topPct: 20, heightPct: 32 },
            mobile: { topPct: 26.5, heightPct: 25.5 }
          }
        },
        {
          index: "04",
          nameZh: "平台全能力卡片墙",
          nameEn: "Platform Capabilities",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Feature Grid",
          noteZh: "以六张白面产品界面卡片重申选择任一档位皆可拥有的全栈发布能力。",
          noteEn: "Six white-framed UI preview cards highlighting included platform capabilities across every plan.",
          bounds: {
            desktop: { topPct: 52, heightPct: 22 },
            mobile: { topPct: 52, heightPct: 24.5 }
          }
        },
        {
          index: "05",
          nameZh: "问答与底部转化页脚",
          nameEn: "FAQ, CTA & Footer",
          layoutZh: "问答加四列底",
          layoutEn: "FAQ + CTA + Footer",
          noteZh: "定价高频问题手风琴、靛蓝发光收尾横幅与标准四列暗夜页脚。",
          noteEn: "Pricing FAQ accordion, glowing indigo conversion band, and standard 4-column dark footer.",
          bounds: {
            desktop: { topPct: 74, heightPct: 26 },
            mobile: { topPct: 76.5, heightPct: 23.5 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.beehiiv.com/changelog",
      desktopImg: "/catalog/beehiiv/pages/changelog-desktop.webp",
      mobileImg: "/catalog/beehiiv/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶暗色导航栏",
          nameEn: "Sticky Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，延续全站深午夜蓝黑导航栏。",
          noteEn: "64px global dark bar transitioning into the product changelog feed.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.13 },
            mobile: { topPct: 0, heightPct: 1 }
          }
        },
        {
          index: "02",
          nameZh: "频道首屏与最新月报",
          nameEn: "Hero & Latest Month",
          layoutZh: "粉底双列展板",
          layoutEn: "Pink Expand Panel",
          noteZh: "居中大标下方默认展开最新月份的柔粉底色（#FFC8EB）双列图文更新卡片。",
          noteEn: "Centered changelog title opening directly into an expanded pastel-pink (#FFC8EB) 2-column release grid.",
          bounds: {
            desktop: { topPct: 1.13, heightPct: 28.87 },
            mobile: { topPct: 1, heightPct: 32 }
          }
        },
        {
          index: "03",
          nameZh: "粉彩月度折叠日志流",
          nameEn: "Pink Monthly Accordion",
          layoutZh: "单列折叠条",
          layoutEn: "Stacked Accordions",
          noteZh: "按月倒序排列的高饱和粉彩圆角折叠条，与深邃 #060419 暗底形成极具辨识度的潮牌反差。",
          noteEn: "Chronological stack of high-contrast pastel-pink monthly accordion bars against the midnight #060419 ground.",
          bounds: {
            desktop: { topPct: 30, heightPct: 61.5 },
            mobile: { topPct: 33, heightPct: 48 }
          }
        },
        {
          index: "04",
          nameZh: "四栏暗夜站点页脚",
          nameEn: "4-Col Dark Footer",
          layoutZh: "四列目录底",
          layoutEn: "4-Col Footer",
          noteZh: "统一暗色四列目录与订阅栏收尾。",
          noteEn: "Consistent 4-column dark sitemap footer anchoring the monthly archive.",
          bounds: {
            desktop: { topPct: 91.5, heightPct: 8.5 },
            mobile: { topPct: 81, heightPct: 19 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "beehiiv-sec-01",
      index: "01",
      nameZh: "午夜暗黑首屏与标志带",
      nameEn: "Midnight Hero & Logo Strip",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/beehiiv/sections/01-div.webp",
      noteZh: "60px 全大写粗体 Clash Grotesk 左侧发力，搭配 #2F39BA 主按钮与暗光工作台截图。",
      noteEn: "Left-aligned 60px uppercase Clash Grotesk headline paired with #2F39BA CTA and dark creator studio mockup."
    },
    {
      id: "beehiiv-sec-02",
      index: "02",
      nameZh: "暗底四列白卡定价墙",
      nameEn: "4-Tier White Pricing Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5043px)",
      img: "/catalog/beehiiv/sections/02-article.webp",
      noteZh: "暗紫夜色背景中以四张纯白圆角套餐卡拉开极高明度反差，金额与操作按钮一眼可辨。",
      noteEn: "Four stark white rounded plan cards set against deep #060419 ground for immediate price scannability."
    },
    {
      id: "beehiiv-sec-03",
      index: "03",
      nameZh: "柔粉增长数字与生态条",
      nameEn: "Pink Metrics & Integrations",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6768px)",
      img: "/catalog/beehiiv/sections/03-article.webp",
      noteZh: "标志性 #F092DD 柔粉大字展现 44% / 2.78X / 188K+ / 400M+ 四维战绩与整行工具集成徽标。",
      noteEn: "Signature #F092DD pastel-pink metrics band (44% / 2.78X / 188K+ / 400M+) above a full integration icon bar."
    },
    {
      id: "beehiiv-sec-04",
      index: "04",
      nameZh: "午夜四栏品牌页脚",
      nameEn: "Midnight 4-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 462px (y: 9059px)",
      img: "/catalog/beehiiv/sections/04-footer.webp",
      noteZh: "低饱和冷灰链接与极细顶部边框收束于 #060419 纯暗底部。",
      noteEn: "Restrained #9393A9 muted sitemap columns framed by a crisp hairline on #060419."
    }
  ],
  measuredColors: [
    {
      roleZh: "午夜靛黑主画布",
      roleEn: "Midnight Indigo Canvas",
      cssVar: "--brand-canvas",
      hex: "#060419",
      share: "61.2%"
    },
    {
      roleZh: "深靛紫卡片面",
      roleEn: "Deep Indigo Surface",
      cssVar: "--brand-surface",
      hex: "#0D0B28",
      share: "25.1%"
    },
    {
      roleZh: "浮层紫黑底面",
      roleEn: "Elevated Panel Indigo",
      cssVar: "--brand-elevated",
      hex: "#1C1940",
      share: "7.2%"
    },
    {
      roleZh: "亮白冷紫主文字",
      roleEn: "Primary Crisp White",
      cssVar: "--brand-ink",
      hex: "#F7F5FF",
      share: "3.1%"
    },
    {
      roleZh: "静音灰紫说明字",
      roleEn: "Muted Slate Ink",
      cssVar: "--brand-muted",
      hex: "#9393A9",
      share: "1.9%"
    },
    {
      roleZh: "电光钴蓝主按钮",
      roleEn: "Cobalt Primary CTA",
      cssVar: "--brand-accent",
      hex: "#2F39BA",
      share: "0.8%"
    },
    {
      roleZh: "潮酷柔粉点睛色",
      roleEn: "Signature Pastel Pink",
      cssVar: "--brand-pink",
      hex: "#F092DD",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ClashGroteskFont",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "700",
      lineHeight: "60px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ClashGroteskFont",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "700",
      lineHeight: "48px (1.00)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "SatoshiFont",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "700",
      lineHeight: "32px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 32px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SatoshiFont",
      freeAlternative: "Plus Jakarta Sans",
      size: "15px",
      weight: "500",
      lineHeight: "22px (1.47)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 22px; color: #F7F5FF;"
    },
    {
      level: "Metric Counter",
      detectedFamily: "ClashGroteskFont",
      freeAlternative: "JetBrains Mono",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; color: #F092DD;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光钴蓝主按钮（Try for free）",
      targetEn: "Cobalt Primary CTA",
      radius: "6px",
      border: "1px solid #2F39BA",
      shadow: "none",
      extra: "height: 46px · padding: 0 24px · bg: #2F39BA",
      cssSnippet: "height: 46px; padding: 0 24px; border-radius: 6px; background: #2F39BA; border: 1px solid #2F39BA; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暗夜模块展示大卡",
      targetEn: "Midnight Bento Feature Card",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "0 20px 50px rgba(6, 4, 25, 0.55)",
      extra: "background: #0D0B28",
      cssSnippet: "background: #0D0B28; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; box-shadow: 0 20px 50px rgba(6, 4, 25, 0.55);"
    },
    {
      targetZh: "反差纯白定价卡与粉彩折叠条",
      targetEn: "High-Contrast Pricing & Accordion",
      radius: "12px",
      border: "1px solid #2F39BA",
      shadow: "none",
      extra: "pricing bg: #FFFFFF · changelog bar: #FFC8EB",
      cssSnippet: "background: #FFFFFF; border-radius: 12px; border: 1px solid #DDDCE8; color: #0D0B28;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主转化按钮（Try for free）",
      targetEn: "Cobalt Primary Button",
      restBg: "#2F39BA",
      restBorder: "#2F39BA",
      restColor: "#FFFFFF",
      hoverBg: "#3F4AD4",
      hoverBorder: "#535EE0",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".beehiiv-cta { background: #2F39BA; border: 1px solid #2F39BA; color: #FFFFFF; border-radius: 6px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.beehiiv-cta:hover { background: #3F4AD4; border-color: #535EE0; }"
    },
    {
      targetZh: "粉彩月度更新折叠条",
      targetEn: "Pink Changelog Accordion",
      restBg: "#FFC8EB",
      restBorder: "#F092DD",
      restColor: "#0D0B28",
      hoverBg: "#F092DD",
      hoverBorder: "#FF5EC4",
      hoverColor: "#060419",
      transition: "150ms ease",
      cssSnippet: ".beehiiv-month { background: #FFC8EB; border: 1px solid #F092DD; color: #0D0B28; transition: background-color 150ms ease; }\n.beehiiv-month:hover { background: #F092DD; }"
    }
  ]
};
