import type { CatalogScrapedData } from "@/core/design-md";

export const loopsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "920px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://loops.so/",
      desktopImg: "/catalog/loops/pages/home-desktop.webp",
      mobileImg: "/catalog/loops/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶部导航栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 44px（桌面）/ 52px（移动），极简暖白透明顶栏放置 Loops 徽标、Product / Pricing / Docs / Changelog 与登录注册入口。",
          noteEn: "Compact 44px desktop / 52px mobile transparent header aligning the Loops mark with concise links and sign-in actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.61 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "衬线首屏与可视化编辑器舞台",
          nameEn: "Serif Hero & Email Editor UI",
          layoutZh: "居中叠卡",
          layoutEn: "Hero + Editor",
          noteZh: "44px Newsreader 人文衬线主标题置于焦橙色弧线边框之上，下方内嵌高保真暖白邮件编排与触发器工作台截图。",
          noteEn: "44px Newsreader serif headline framed by signature burnt-orange curved accents above a framed email and workflow editor preview.",
          bounds: {
            desktop: { topPct: 0.61, heightPct: 24.39 },
            mobile: { topPct: 0.57, heightPct: 19.43 }
          }
        },
        {
          index: "03",
          nameZh: "自动化工作流与事件编排区",
          nameEn: "Lifecycle Workflows Showcase",
          layoutZh: "图文编排卡",
          layoutEn: "Workflow Cards",
          noteZh: "以 #FDFDFC 亮白细框卡片分层展示 Acquisition、Onboarding、Timer 条件分支与 API 触发节点。",
          noteEn: "Hairline #E9E8E6 cards presenting event-driven Acquisition, Onboarding, Timer branches, and API triggers.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 28.0 },
            mobile: { topPct: 20.0, heightPct: 29.0 }
          }
        },
        {
          index: "04",
          nameZh: "一次设计全端发送模块",
          nameEn: "Design Once Send Everywhere",
          layoutZh: "编辑预览区",
          layoutEn: "Editor Preview",
          noteZh: "30px 衬线副标引导展示可视化模板块、变量插值与多端渲染预览卡片。",
          noteEn: "30px editorial serif heading introducing visual email blocks, dynamic variables, and preview tooling.",
          bounds: {
            desktop: { topPct: 53.0, heightPct: 15.0 },
            mobile: { topPct: 49.0, heightPct: 17.0 }
          }
        },
        {
          index: "05",
          nameZh: "送达率指标与客户证言墙",
          nameEn: "Deliverability & Testimonials",
          layoutZh: "折线加证言",
          layoutEn: "Metrics + Wall",
          noteZh: "浅米暖色渐层展示 99.x% 到达率曲线、三项关键数据以及 SaaS 创作者证言。",
          noteEn: "Warm amber-tinted telemetry curve, key sending benchmarks, and SaaS founder testimonials.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 17.0 },
            mobile: { topPct: 66.0, heightPct: 17.0 }
          }
        },
        {
          index: "06",
          nameZh: "深栗红渐变转化与多栏页脚",
          nameEn: "Espresso CTA & Sitemap Footer",
          layoutZh: "深红底页脚",
          layoutEn: "Banner + Footer",
          noteZh: "极具辨识度的焦橙至深栗红（#2E0B04）收尾卡片，承载 Start sending better email today 与完整站点链接。",
          noteEn: "Signature burnt-orange to deep espresso (#2E0B04) closing card uniting final signup CTA and compact sitemap footer.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 83.0, heightPct: 17.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://loops.so/pricing",
      desktopImg: "/catalog/loops/pages/pricing-desktop.webp",
      mobileImg: "/catalog/loops/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶部导航栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 44px（桌面）/ 52px（移动），跨定价频道保持统一顶部秩序。",
          noteEn: "44px desktop / 52px mobile header consistent across Loops marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "联系人滑块与套餐卡片",
          nameEn: "Contact Slider & Plan Cards",
          layoutZh: "滑块加定价",
          layoutEn: "Slider + Tiers",
          noteZh: "简洁居中定价标题搭配焦橙色滑块估算器，实时联动 Free / Pro / Enterprise 月费报价。",
          noteEn: "Centered pricing masthead with interactive orange subscriber slider dynamically updating tier quotes.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 26.2 },
            mobile: { topPct: 0.63, heightPct: 24.37 }
          }
        },
        {
          index: "03",
          nameZh: "全量对比表与客户背书",
          nameEn: "Comparison Matrix & Trust",
          layoutZh: "细线对账表",
          layoutEn: "Matrix + Logos",
          noteZh: "1px #E9E8E6 浅暖细线对齐特性勾选与 100% of Flume's email 客户证言。",
          noteEn: "Warm hairline feature comparison matrix followed by customer trust metrics.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 45.0 },
            mobile: { topPct: 25.0, heightPct: 46.0 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与极简浅色页脚",
          nameEn: "FAQs & Clean Light Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "折叠常见问题下方承接四列简洁浅底站点地图。",
          noteEn: "Hairline FAQ list leading into the compact 4-column light sitemap footer.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://loops.so/changelog",
      desktopImg: "/catalog/loops/pages/changelog-desktop.webp",
      mobileImg: "/catalog/loops/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶部导航栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 44px（桌面）/ 52px（移动），保持一致的轻量顶栏导航。",
          noteEn: "44px desktop / 52px mobile transparent header bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志标题与月份索引",
          nameEn: "Changelog Masthead & Index",
          layoutZh: "居中标题带",
          layoutEn: "Masthead",
          noteZh: "居中衬线 Changelog 大标题配简洁说明与订阅入口。",
          noteEn: "Centered editorial serif Changelog title and update cadence summary.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 6.9 },
            mobile: { topPct: 0.84, heightPct: 4.16 }
          }
        },
        {
          index: "03",
          nameZh: "高密度单列发布列表",
          nameEn: "Compact Release Entry List",
          layoutZh: "单列日志表",
          layoutEn: "Single-Col List",
          noteZh: "仅用 1px #E9E8E6 横向细线分隔数十条迭代标题与右对齐日期，阅读效率极高。",
          noteEn: "Ultra-clean hairline-divided rows aligning concise release titles with right-aligned dates.",
          bounds: {
            desktop: { topPct: 8.0, heightPct: 82.26 },
            mobile: { topPct: 5.0, heightPct: 80.0 }
          }
        },
        {
          index: "04",
          nameZh: "极简四栏浅色页脚",
          nameEn: "4-Column Light Sitemap Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "与定价页保持一致的简洁浅色站点地图。",
          noteEn: "Consistent minimal 4-column light sitemap footer.",
          bounds: {
            desktop: { topPct: 90.26, heightPct: 9.74 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "loops-sec-01",
      index: "01",
      nameZh: "衬线首屏与工作流编辑舞台",
      nameEn: "Serif Hero & Workflow Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/loops/sections/01-div.webp",
      noteZh: "焦橙色弧线边框托举 44px Newsreader 衬线标题与高保真暖白 SaaS 邮件工作台界面。",
      noteEn: "Signature burnt-orange framing curves wrapping a 44px Newsreader serif headline and crisp SaaS editor preview."
    },
    {
      id: "loops-sec-02",
      index: "02",
      nameZh: "事件驱动自动化流程图",
      nameEn: "Event-Driven Workflow Canvas",
      selector: "<section>",
      bbox: "1440 × 1010px (y: 2021px)",
      img: "/catalog/loops/sections/03-workflows.webp",
      noteZh: "清晰呈现 Timer、分支条件与触发事件卡片，仅靠 1px #E9E8E6 暖灰细线建立层级。",
      noteEn: "Highlights Timer, branch, and trigger nodes styled with 1px #E9E8E6 warm hairlines and zero clutter."
    },
    {
      id: "loops-sec-03",
      index: "03",
      nameZh: "送达率曲线与客户量化背书",
      nameEn: "Deliverability Chart & Metrics",
      selector: "<section>",
      bbox: "1440 × 867px (y: 4908px)",
      img: "/catalog/loops/sections/04-metrics.webp",
      noteZh: "低饱和暖橙渐层折线图配三列等宽关键发送数据与客户评价。",
      noteEn: "Restrained warm-amber area chart paired with three clean sending benchmarks and social proof."
    },
    {
      id: "loops-sec-04",
      index: "04",
      nameZh: "深栗红焦橙转化收尾页脚",
      nameEn: "Espresso Gradient Footer",
      selector: "<footer>",
      bbox: "1440 × 510px (y: 6709px)",
      img: "/catalog/loops/sections/02-footer.webp",
      noteZh: "焦橙至深栗红（#2E0B04）高饱和温暖渐变卡片承接终极注册入口与四栏链接。",
      noteEn: "Warm burnt-orange to deep espresso (#2E0B04) closing card combining CTA and sitemap links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯暖白主卡面底色",
      roleEn: "Warm Ivory Card Surface",
      cssVar: "--brand-surface",
      hex: "#FDFDFC",
      share: "52%"
    },
    {
      roleZh: "全局温润米白画布",
      roleEn: "Alabaster Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#F9F9F8",
      share: "38%"
    },
    {
      roleZh: "浅暖石辅助底槽",
      roleEn: "Warm Stone Well",
      cssVar: "--brand-elevated",
      hex: "#F1F0EF",
      share: "7%"
    },
    {
      roleZh: "1px 暖灰结构细线",
      roleEn: "Warm Hairline Border",
      cssVar: "--brand-border",
      hex: "#E9E8E6",
      share: "1.5%"
    },
    {
      roleZh: "主标题暖炭黑字",
      roleEn: "Warm Espresso Ink",
      cssVar: "--brand-ink",
      hex: "#21201C",
      share: "0.8%"
    },
    {
      roleZh: "正文说明暖灰字",
      roleEn: "Secondary Warm Gray",
      cssVar: "--brand-muted",
      hex: "#63635E",
      share: "0.4%"
    },
    {
      roleZh: "焦橙品牌主强调色",
      roleEn: "Burnt Orange Accent",
      cssVar: "--brand-accent",
      hex: "#D9581A",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Newsreader",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "500",
      lineHeight: "47.52px (1.08)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 44px; font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; color: #21201C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-serif",
      freeAlternative: "Newsreader",
      size: "30px",
      weight: "400",
      lineHeight: "33.6px (1.12)",
      tracking: "-0.6px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 30px; font-weight: 400; line-height: 1.12; letter-spacing: -0.02em; color: #21201C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "-0.165px (-0.011em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.5; letter-spacing: -0.011em; color: #63635E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.5; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "工作流分类切签按钮",
      targetEn: "Workflow Filter Tab",
      radius: "8px",
      border: "1px solid #E9E8E6",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 8px; background: #FDFDFC; color: #21201C; border: 1px solid #E9E8E6; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖炭黑实心主操作按钮",
      targetEn: "Espresso Primary CTA",
      radius: "8px",
      border: "1px solid #21201C",
      shadow: "none",
      extra: "height: 38px · padding: 0 16px",
      cssSnippet:
        "height: 38px; padding: 0 16px; border-radius: 8px; background: #21201C; color: #FDFDFC; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "邮件画布与节点细线卡片",
      targetEn: "Email Canvas Hairline Card",
      radius: "12px",
      border: "1px solid #E9E8E6",
      shadow: "0 1px 2px rgba(33, 32, 28, 0.04)",
      extra: "background: #FDFDFC",
      cssSnippet:
        "background: #FDFDFC; border: 1px solid #E9E8E6; border-radius: 12px; box-shadow: 0 1px 2px rgba(33, 32, 28, 0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖白细线切签按钮（Acquisition）",
      targetEn: "Warm Hairline Tab Button",
      restBg: "#FDFDFC",
      restBorder: "#E9E8E6",
      restColor: "#21201C",
      hoverBg: "#F1F0EF",
      hoverBorder: "#CFCECA",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".loops-tab { background: #FDFDFC; color: #21201C; border: 1px solid #E9E8E6; border-radius: 8px; transition: all 150ms ease; }\n.loops-tab:hover { background: #F1F0EF; border-color: #CFCECA; }"
    },
    {
      targetZh: "焦橙品牌高亮按钮",
      targetEn: "Burnt Orange Accent CTA",
      restBg: "#C84B11",
      restBorder: "#C84B11",
      restColor: "#FFFFFF",
      hoverBg: "#B13F0B",
      hoverBorder: "#B13F0B",
      hoverColor: "#FFFFFF",
      transition: "160ms ease-out",
      cssSnippet:
        ".loops-cta-orange { background: #C84B11; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease-out; }\n.loops-cta-orange:hover { background: #B13F0B; }"
    }
  ]
};
