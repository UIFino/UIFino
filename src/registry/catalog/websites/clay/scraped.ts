import type { CatalogScrapedData } from "@/core/design-md";

export const clayScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.clay.com/",
      desktopImg: "/catalog/clay/pages/home-desktop.jpg",
      mobileImg: "/catalog/clay/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与顶部导航",
          nameEn: "Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高 110px，顶部墨绿公告条配柠檬黄 CTA 按钮，下方纯白导航栏置品牌彩虹标、五项主链接与黑白胶囊操作。",
          noteEn: "Measured 110px two-tier bar combining dark forest announcement banner with crisp white nav and pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.96 }
          }
        },
        {
          index: "02",
          nameZh: "彩泥雕塑与墨绿首屏",
          nameEn: "Clay World Hero Stage",
          layoutZh: "全幅视觉屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "蓝天草坡手工彩泥管道雕塑自然过渡至深墨绿底，左置 88px 紧凑主标题，右配白与柠檬黄（#CBD810）双行动按钮。",
          noteEn: "Handcrafted 3D clay landscape flowing into deep forest green with 88px headline and white plus lime (#CBD810) CTAs.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 8.18 },
            mobile: { topPct: 0.96, heightPct: 5.24 }
          }
        },
        {
          index: "03",
          nameZh: "客户徽标与成效矩阵",
          nameEn: "Customer Logo & Proof Wall",
          layoutZh: "圆角暖石带",
          layoutEn: "Stone Proof Card",
          noteZh: "大圆角暖石（#F3F2ED）浮板承托 OpenAI、Anthropic、Figma、Stripe 等徽标与翻倍转化数据卡。",
          noteEn: "Rounded warm-stone (#F3F2ED) showcase uniting enterprise logos with verified enrichment and reply-rate tiles.",
          bounds: {
            desktop: { topPct: 9.25, heightPct: 4.92 },
            mobile: { topPct: 6.2, heightPct: 4.09 }
          }
        },
        {
          index: "04",
          nameZh: "增长工程交互演练台",
          nameEn: "GTM Workbench Showcase",
          layoutZh: "页签工作台",
          layoutEn: "Tabbed Workbench",
          noteZh: "居中 72px 主标下置七枚横向场景胶囊，联动下方真实多源补全数据表与 CRM 推送浮窗。",
          noteEn: "Centered 72px heading over 7 horizontal workflow pills driving an interactive multi-source audience table mockup.",
          bounds: {
            desktop: { topPct: 14.17, heightPct: 9.87 },
            mobile: { topPct: 10.29, heightPct: 6.32 }
          }
        },
        {
          index: "05",
          nameZh: "自然语言构建输入框",
          nameEn: "Natural Prompt Composer",
          layoutZh: "居中指令框",
          layoutEn: "Centered Prompt",
          noteZh: "极简纯白画布中央悬浮大圆角提示词输入框与三枚快捷示例胶囊，引导零门槛启动数据任务。",
          noteEn: "Minimal white canvas centering a rounded prompt input with quick-start suggestion pills for people, company, and job data.",
          bounds: {
            desktop: { topPct: 24.04, heightPct: 5.03 },
            mobile: { topPct: 16.61, heightPct: 3.98 }
          }
        },
        {
          index: "06",
          nameZh: "四大彩泥主题能力长卷",
          nameEn: "Four Pastel Capability Cards",
          layoutZh: "四段双栏卡",
          layoutEn: "4 Split Cards",
          noteZh: "依次以浅蓝、暖杏、柔绿、浅粉柔和底色搭配独立 3D 彩泥雕塑，拆解数据市场、智能体、画布与剧本。",
          noteEn: "Alternating sky, peach, sage, and blush split cards pairing bespoke 3D clay sculptures with core GTM modules.",
          bounds: {
            desktop: { topPct: 29.07, heightPct: 29.11 },
            mobile: { topPct: 20.59, heightPct: 32.01 }
          }
        },
        {
          index: "07",
          nameZh: "销售提效与团队证言",
          nameEn: "Rep Productivity & Stories",
          layoutZh: "图文故事带",
          layoutEn: "Editorial Stories",
          noteZh: "上方左右分栏说明销售协同系统，下方接多彩彩泥雕塑视频故事与增长工程图文阅读矩阵。",
          noteEn: "Two-column rep productivity strip followed by sculptural team stories and a GTM engineering article grid.",
          bounds: {
            desktop: { topPct: 58.18, heightPct: 26.82 },
            mobile: { topPct: 52.6, heightPct: 31.4 }
          }
        },
        {
          index: "08",
          nameZh: "彩泥花海转化与多列页脚",
          nameEn: "Closing CTA & Clay Footer",
          layoutZh: "彩泥多列脚",
          layoutEn: "Illustrated Footer",
          noteZh: "纯白收口标题配黑白双胶囊，下方以满幅彩泥山丘插画框住五列地图导航与版权条款。",
          noteEn: "Closing CTA above a full-bleed clay hillside illustration framing a warm-stone 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.clay.com/pricing",
      desktopImg: "/catalog/clay/pages/pricing-desktop.webp",
      mobileImg: "/catalog/clay/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与顶部导航",
          nameEn: "Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高 110px，延续深墨绿公告条与纯白产品导航栏，右置登录、演示与免费试用按钮。",
          noteEn: "Measured 110px announcement banner and primary navigation bar carrying through to the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.12 },
            mobile: { topPct: 0, heightPct: 1.45 }
          }
        },
        {
          index: "02",
          nameZh: "彩色四档定价矩阵与用量说明",
          nameEn: "4-Tier Color Pricing & Usage",
          layoutZh: "四列色头卡",
          layoutEn: "4-Col Tier Grid",
          noteZh: "蓝、翠绿、洋红、靛紫四色顶帽区分 Free / Launch / Growth / Enterprise 档位，下接按量计费与客户 ROI 指标卡。",
          noteEn: "Four color-capped tier cards (blue, emerald, magenta, violet) followed by usage-based credits and ROI proof tiles.",
          bounds: {
            desktop: { topPct: 2.12, heightPct: 42.94 },
            mobile: { topPct: 1.45, heightPct: 55.01 }
          }
        },
        {
          index: "03",
          nameZh: "企业级安全合规徽章",
          nameEn: "Enterprise Security Badges",
          layoutZh: "五枚印章带",
          layoutEn: "5 Compliance Seals",
          noteZh: "以彩色波浪边彩泥风格印章展示 SOC 2 Type II、GDPR、CCPA、ISO 27001 与 ISO 42001 认证。",
          noteEn: "Playful scalloped clay-palette compliance seals highlighting SOC 2 Type II, GDPR, CCPA, ISO 27001, and ISO 42001.",
          bounds: {
            desktop: { topPct: 45.06, heightPct: 12.94 },
            mobile: { topPct: 56.46, heightPct: 11.46 }
          }
        },
        {
          index: "04",
          nameZh: "定价常见问答手风琴",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "纯白底细横线分隔六条高频计费与额度结转问答，右侧置简洁加号展开触点。",
          noteEn: "Minimal hairline-divided accordion covering plan selection, action credits rollover, and BYO API keys.",
          bounds: {
            desktop: { topPct: 58, heightPct: 12.67 },
            mobile: { topPct: 67.92, heightPct: 7.81 }
          }
        },
        {
          index: "05",
          nameZh: "彩泥花海收口与页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "彩泥多列脚",
          layoutEn: "Illustrated Footer",
          noteZh: "收口行动横幅衔接满幅多彩彩泥丘陵与暖石底多列站点地图页脚。",
          noteEn: "Final conversion prompt descending into the signature clay landscape frame and multi-column sitemap.",
          bounds: {
            desktop: { topPct: 70.67, heightPct: 29.33 },
            mobile: { topPct: 75.73, heightPct: 24.27 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "clay-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 110px (y: 0px)",
      img: "/catalog/clay/sections/01-div.webp",
      nameZh: "墨绿通告条与纯白顶栏",
      nameEn: "Forest Banner & White Nav",
      noteZh: "实测总高 110px，顶部 #102B03 公告带配 #CBD810 柠檬黄按钮，下接纯白导航栏与黑白胶囊动作。",
      noteEn: "Measured 110px two-tier bar stacking a #102B03 announcement banner above the white navigation header."
    },
    {
      id: "clay-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 110px)",
      img: "/catalog/clay/sections/02-section.webp",
      nameZh: "3D 彩泥雕塑与墨绿主舞台",
      nameEn: "3D Clay Sculpture Hero",
      noteZh: "手工质感蓝色管道与彩色漏斗雕塑无缝落入墨绿坡地，衬托 88px 紧距白字标题与柠檬黄按钮。",
      noteEn: "Tactile 3D clay pipeline diorama blending into a deep emerald slope framing the 88px headline and lime CTA."
    },
    {
      id: "clay-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 508px (y: 954px)",
      img: "/catalog/clay/sections/03-section.webp",
      nameZh: "客户徽标与数据卡片墙",
      nameEn: "Enterprise Logo & Proof Wall",
      noteZh: "圆角暖石容器内横向排布 OpenAI、Figma、Stripe、Ramp 徽标及关键增幅数据块。",
      noteEn: "Warm-stone rounded surface displaying enterprise logos alongside crisp metric proof tiles."
    },
    {
      id: "clay-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1462px)",
      img: "/catalog/clay/sections/04-section.webp",
      nameZh: "GTM 工程师多源数据演练台",
      nameEn: "GTM Data Enrichment Workbench",
      noteZh: "七枚场景胶囊切换真实的 Clay Audiences 表格界面与 CRM 清洗回写浮窗。",
      noteEn: "Seven pill tabs driving a live Clay Audiences table specimen with enrichment status popovers."
    },
    {
      id: "clay-sec-05",
      index: "05",
      selector: "<div>",
      bbox: "1440 × 519px (y: 2481px)",
      img: "/catalog/clay/sections/05-div.webp",
      nameZh: "自然语言指令启动区",
      nameEn: "Prompt Starter Box",
      noteZh: "大面积留白聚焦 48px 提问标题、柔和投影圆角输入框与三枚快捷示例芯片。",
      noteEn: "Generous white space isolating a 48px prompt heading, soft-bordered input card, and starter chips."
    },
    {
      id: "clay-sec-06",
      index: "06",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3000px)",
      img: "/catalog/clay/sections/06-section.webp",
      nameZh: "浅蓝数据市场双栏卡片",
      nameEn: "Data Marketplace Split Card",
      noteZh: "柔和淡蓝大圆角双栏容器左排功能阐述与 Mistral 客户证言，右配 3D 放大镜雕塑。",
      noteEn: "Soft ice-blue split card pairing marketplace copy and a Mistral case snippet with a 3D clay loupe render."
    }
  ],
  measuredColors: [
    { roleZh: "纯白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "78.4%" },
    { roleZh: "暖石次级面", roleEn: "Warm Stone Surface", cssVar: "--brand-surface", hex: "#F3F2ED", share: "8.2%" },
    { roleZh: "深墨绿首屏底", roleEn: "Deep Forest Green", cssVar: "--brand-forest", hex: "#102B03", share: "6.4%" },
    { roleZh: "暖灰细边框", roleEn: "Warm Stone Border", cssVar: "--brand-border", hex: "#E0DEDC", share: "3.1%" },
    { roleZh: "柠檬黄焦点色", roleEn: "Lime Signal Accent", cssVar: "--brand-accent", hex: "#CBD810", share: "2.2%" },
    { roleZh: "纯黑标题墨色", roleEn: "Primary Ink Black", cssVar: "--brand-ink", hex: "#000000", share: "1.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Roobert Variable",
      freeAlternative: "Space Grotesk",
      size: "88px",
      weight: "575",
      lineHeight: "88px (1.00)",
      tracking: "-3.52px",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 88px; font-weight: 600; line-height: 1; letter-spacing: -0.04em; color: #FEFDFB;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Roobert Variable",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "-2.16px",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; color: #000000;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roobert Variable",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-1.92px",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 48px; font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Roobert Variable",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.5; color: #1B1A18;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "导航暖石次级按钮（Get a demo）",
      targetEn: "Warm Stone Secondary Button",
      radius: "12px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 39px · padding: 0 16px · bg: #F3F2ED",
      cssSnippet: "height: 39px; padding: 0 16px; border-radius: 12px; background: #F3F2ED; color: #000000;"
    },
    {
      targetZh: "首屏柠檬黄高对比按钮（Get a demo）",
      targetEn: "Lime High-Contrast Hero CTA",
      radius: "12px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · bg: #CBD810 · ink: #102B03",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 12px; background: #CBD810; color: #102B03; font-weight: 600;"
    },
    {
      targetZh: "大圆角浅彩双栏能力卡片",
      targetEn: "Pastel Split Capability Card",
      radius: "24px",
      border: "1px solid #F4F3F0",
      shadow: "none",
      extra: "max-width: 1344px · soft pastel tints",
      cssSnippet: "border-radius: 24px; border: 1px solid #F4F3F0; background: #F3F2ED;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏柠檬黄行动按钮",
      targetEn: "Hero Lime CTA",
      restBg: "#CBD810",
      restBorder: "#CBD810",
      restColor: "#102B03",
      hoverBg: "#DCE822",
      hoverBorder: "#DCE822",
      hoverColor: "#102B03",
      transition: "300ms cubic-bezier(0.075, 0.82, 0.165, 1)",
      cssSnippet: ".clay-lime-btn { background: #CBD810; color: #102B03; border-radius: 12px; transition: background-color 300ms cubic-bezier(0.075, 0.82, 0.165, 1); }\n.clay-lime-btn:hover { background: #DCE822; }"
    },
    {
      targetZh: "顶栏暖石次级按钮",
      targetEn: "Header Stone Button",
      restBg: "#F3F2ED",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#E6E4DC",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "300ms cubic-bezier(0.075, 0.82, 0.165, 1)",
      cssSnippet: ".clay-stone-btn { background: #F3F2ED; color: #000000; border-radius: 12px; transition: background-color 300ms cubic-bezier(0.075, 0.82, 0.165, 1); }\n.clay-stone-btn:hover { background: #E6E4DC; }"
    }
  ]
};
