import type { CatalogScrapedData } from "@/core/design-md";

export const watershedScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://watershed.com/",
      desktopImg: "/catalog/watershed/pages/home-desktop.jpg",
      mobileImg: "/catalog/watershed/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与极简导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "顶部 40px 深海蓝气候政策日历公告条衔接 67px 纯白顶栏，左置地球仪徽标，中列四项下拉导航，右侧放置浅框 Sign in 与钴蓝 Book a demo 按钮。",
          noteEn: "40px deep-navy policy calendar announcement strip above a 67px crisp white navbar pairing the globe logo, four dropdown menus, outline Sign in, and cobalt Book a demo button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.18 },
            mobile: { topPct: 0, heightPct: 1.01 }
          }
        },
        {
          index: "02",
          nameZh: "拼贴首屏与客户案例",
          nameEn: "Hero Collage & Case Strip",
          layoutZh: "拼贴加案例",
          layoutEn: "Hero + Case",
          noteZh: "72px Messina Sans 紧凑主标题配钴蓝主按钮与橙蓝几何分屏拼贴，下方横向陈列 Stripe、FedEx、Airbnb 等客户标及 Canva 20MW 绿电证言。",
          noteEn: "72px tightly tracked Messina Sans headline and cobalt CTA paired with an orange-and-cobalt geometric hero collage, customer logo rail, and Canva 20MW case highlight.",
          bounds: {
            desktop: { topPct: 1.18, heightPct: 15.94 },
            mobile: { topPct: 1.01, heightPct: 18.98 }
          }
        },
        {
          index: "03",
          nameZh: "双栏平台与实时碳账",
          nameEn: "2-Col Platform Showcase",
          layoutZh: "左文右界面",
          layoutEn: "2-Col Showcase",
          noteZh: "纯白底板上采用左文右图非对称双栏，左侧阐述 ESG 数据与减排价值，右侧嵌放清透的碳足迹与数据管线交互卡片。",
          noteEn: "Asymmetric white-canvas split contrasting platform value copy on the left with clean emissions dashboard and pipeline cards on the right.",
          bounds: {
            desktop: { topPct: 17.12, heightPct: 8.96 },
            mobile: { topPct: 19.99, heightPct: 13.36 }
          }
        },
        {
          index: "04",
          nameZh: "深海蓝披露三步舞台",
          nameEn: "Dark Navy Disclosure Stage",
          layoutZh: "左步骤右图",
          layoutEn: "Dark Stepper",
          noteZh: "#041330 深海蓝通栏暗段，左侧以 01 Measure / 02 Report / 03 Act 细线步骤切换，右侧在山景底图上叠加纯白 CDP、CSRD 与 ISSB 合规披露选择器。",
          noteEn: "Full-bleed #041330 navy band with a 01-03 hairline stepper on the left and crisp white CDP, CSRD, and ISSB disclosure cards layered over alpine dusk photography.",
          bounds: {
            desktop: { topPct: 26.08, heightPct: 11.1 },
            mobile: { topPct: 33.35, heightPct: 8.82 }
          }
        },
        {
          index: "05",
          nameZh: "AI 代理矩阵与愿景横幅",
          nameEn: "AI Agents & Vision Banner",
          layoutZh: "三列加横幅",
          layoutEn: "3-Col + Banner",
          noteZh: "先以三列轻卡片拆解 Watershed AI 价值流，随后衔接等宽钴蓝眉标与三列代理能力卡，底部以全景蓝调高速光轨大图过渡。",
          noteEn: "Three-card AI workflow strip leading into a Geist Mono cobalt eyebrow, 3-column agent capability cards, and a full-bleed blue horizon photography banner.",
          bounds: {
            desktop: { topPct: 37.18, heightPct: 17.85 },
            mobile: { topPct: 42.17, heightPct: 13.58 }
          }
        },
        {
          index: "06",
          nameZh: "影响力指标与气候双栏",
          nameEn: "Impact Stats & Solar Split",
          layoutZh: "四指标加双栏",
          layoutEn: "Stats + Split",
          noteZh: "四列巨幅钴蓝数字（4.1Gt / 16 / 42 / 68+）量化气候核算体量，其下以纯黑文块与大面积光伏电站航拍对半切割收束叙事。",
          noteEn: "Four oversized cobalt metrics (4.1Gt, 16, 42, 68+) quantifying global impact above a dramatic 50/50 split pairing obsidian typography with aerial solar farm imagery.",
          bounds: {
            desktop: { topPct: 55.03, heightPct: 19.72 },
            mobile: { topPct: 55.75, heightPct: 15.39 }
          }
        },
        {
          index: "07",
          nameZh: "实操资源卡与粉蓝转化",
          nameEn: "Resource Cards & Pink CTA",
          layoutZh: "四卡加转化",
          layoutEn: "Cards + CTA",
          noteZh: "四列图文指南与报告卡片之后，采用柔和的冷白至淡粉樱花渐变通栏承托居中 Ready to get started? 标题与单一钴蓝按钮。",
          noteEn: "Four-column guide cards flowing into a signature soft white-to-blush gradient conversion band centered around a single cobalt Request a demo CTA.",
          bounds: {
            desktop: { topPct: 74.75, heightPct: 15.19 },
            mobile: { topPct: 71.14, heightPct: 16.39 }
          }
        },
        {
          index: "08",
          nameZh: "四列白底站点地图页脚",
          nameEn: "4-Column White Sitemap Footer",
          layoutZh: "四列白底脚",
          layoutEn: "4-Col Footer",
          noteZh: "洁白低噪页脚以 1px 浅灰蓝细线分隔，左上角放蓝色徽标，按 Platform / Solutions / Resources / Company 四列有序排布。",
          noteEn: "Clean white footer separated by 1px pale slate rules, pairing the blue globe mark with four structured sitemap columns and legal metadata.",
          bounds: {
            desktop: { topPct: 89.94, heightPct: 10.06 },
            mobile: { topPct: 87.53, heightPct: 12.47 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "合规指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://watershed.com/guides",
      desktopImg: "/catalog/watershed/pages/docs-desktop.webp",
      mobileImg: "/catalog/watershed/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与极简导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "跨频道延续 40px 深海蓝政策公告条与 67px 洁白极简导航栏。",
          noteEn: "Consistent 40px dark navy announcement bar and 67px white global navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.5 },
            mobile: { topPct: 0, heightPct: 1.59 }
          }
        },
        {
          index: "02",
          nameZh: "精选政策指南首屏",
          nameEn: "Featured Policy Guide Hero",
          layoutZh: "左图右摘要",
          layoutEn: "Featured Split",
          noteZh: "Guides 频道大标题配蓝调几何插画主卡，采用左图右文双栏重点推荐 2027 全球气候政策前瞻长文。",
          noteEn: "Guides channel header leading into a split featured editorial card pairing blue geometric cover art with the 2027 sustainability policy outlook.",
          bounds: {
            desktop: { topPct: 2.5, heightPct: 14.22 },
            mobile: { topPct: 1.59, heightPct: 9.32 }
          }
        },
        {
          index: "03",
          nameZh: "合规指南与动态卡片墙",
          nameEn: "Compliance Guides & Updates Grid",
          layoutZh: "三列卡片墙",
          layoutEn: "3-Col Card Grid",
          noteZh: "上方 3×2 网格系统陈列包装 EPR、范围三与财务披露指南，下方以细线切换至 Stay up to date 政策动态三列流。",
          noteEn: "Upper 3x2 editorial grid of EPR, Scope 3, and disclosure guides followed by a hairline-separated Stay up to date policy feed.",
          bounds: {
            desktop: { topPct: 16.72, heightPct: 48.91 },
            mobile: { topPct: 10.91, heightPct: 62.92 }
          }
        },
        {
          index: "04",
          nameZh: "粉蓝渐变转化与四列页脚",
          nameEn: "Gradient CTA & 4-Col Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "复用首页标志性的淡粉至白柔和转化横幅与四列高可读白底站点地图。",
          noteEn: "Reuses the signature soft blush gradient CTA band anchored by the clean 4-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 65.63, heightPct: 34.37 },
            mobile: { topPct: 73.83, heightPct: 26.17 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "watershed-sec-01",
      index: "01",
      nameZh: "通告顶栏与几何拼贴首屏",
      nameEn: "Announcement Nav & Collage Hero",
      selector: '<header class="hero-stage">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/watershed/sections/01-header.webp",
      noteZh: "深蓝公告条、纯白顶栏、72px Messina Sans 紧字距标题与橙蓝几何模块拼贴形成高信任感企业气候金融首屏。",
      noteEn: "Deep-navy top strip, crisp white navbar, tight-tracked 72px Messina Sans headline, and vibrant cobalt-orange editorial collage."
    },
    {
      id: "watershed-sec-02",
      index: "02",
      nameZh: "双栏可持续发展 AI 平台展示",
      nameEn: "2-Col Sustainability AI Platform",
      selector: "<section>",
      bbox: "1440 × 813px (y: 1554px)",
      img: "/catalog/watershed/sections/02-section.webp",
      noteZh: "洁白画布采用左窄文右宽交互界面卡片的克制排版，浅蓝微细边框与柔和蓝白数据图强化专业审计质感。",
      noteEn: "Restrained white-canvas split pairing concise left copy with crisp pale-blue bordered product telemetry visuals."
    },
    {
      id: "watershed-sec-03",
      index: "03",
      nameZh: "深海蓝审计披露步骤舞台",
      nameEn: "Deep Navy Audit Reporting Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2367px)",
      img: "/catalog/watershed/sections/03-section.webp",
      noteZh: "#041330 深海蓝底板上以 01-03 细线导航切换核心阶段，右侧山景照片叠放高反差纯白 CDP/CSRD/ISSB 披露卡片。",
      noteEn: "#041330 dark navy stage with hairline 01-03 step selector alongside crisp white CDP, CSRD, and ISSB report selectors over dusk terrain."
    },
    {
      id: "watershed-sec-04",
      index: "04",
      nameZh: "三列 AI 工作流价值卡片带",
      nameEn: "3-Column AI Workflow Value Strip",
      selector: "<section>",
      bbox: "1440 × 639px (y: 3375px)",
      img: "/catalog/watershed/sections/04-section.webp",
      noteZh: "极简微圆角（2px–4px）白底卡片配合 1px #E6EBF5 浅蓝细框，清晰拆解企业碳数据采集、核算与合规自动化流程。",
      noteEn: "Crisp low-radius white workflow cards framed by 1px #E6EBF5 borders detailing automated ingestion, carbon accounting, and audit controls."
    },
    {
      id: "watershed-sec-05",
      index: "05",
      nameZh: "等宽眉标与双栏章节导语",
      nameEn: "Mono Eyebrow & Split Section Intro",
      selector: '<header class="section-intro">',
      bbox: "1440 × 249px (y: 4110px)",
      img: "/catalog/watershed/sections/06-header.webp",
      noteZh: "上方 14px Geist Mono 钴蓝眉标引出左标右文不对称导语，右下角配细线冷灰蓝 Meet Watershed agents 幽灵按钮。",
      noteEn: "14px cobalt Geist Mono eyebrow introducing a split editorial lead paired with a crisp hairline-bordered ghost action button."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局洁白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "41.8%"
    },
    {
      roleZh: "深海蓝暗段与公告底",
      roleEn: "Deep Navy Dark Band",
      cssVar: "--brand-navy",
      hex: "#041330",
      share: "20.7%"
    },
    {
      roleZh: "品牌钴蓝主行动色",
      roleEn: "Cobalt Primary Accent",
      cssVar: "--brand-accent",
      hex: "#265CFF",
      share: "11.3%"
    },
    {
      roleZh: "浅冰蓝辅助卡片底",
      roleEn: "Ice Blue Tinted Surface",
      cssVar: "--brand-surface",
      hex: "#F5F8FF",
      share: "10.7%"
    },
    {
      roleZh: "深炭靛主标题墨色",
      roleEn: "Deep Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#242633",
      share: "5.2%"
    },
    {
      roleZh: "冷石板灰正文辅助色",
      roleEn: "Cool Slate Body Copy",
      cssVar: "--brand-muted",
      hex: "#666C80",
      share: "4.8%"
    },
    {
      roleZh: "浅灰蓝 1px 细线边框",
      roleEn: "Pale Blue Hairline Border",
      cssVar: "--brand-border",
      hex: "#E6EBF5",
      share: "3.0%"
    },
    {
      roleZh: "微蓝高亮交互描边",
      roleEn: "Periwinkle Active Border",
      cssVar: "--brand-border-strong",
      hex: "#C0D0F0",
      share: "2.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "messinaSans",
      freeAlternative: "Inter",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "-2.88px (-0.040em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: #242633;'
    },
    {
      level: "H2 Section",
      detectedFamily: "messinaSans",
      freeAlternative: "Inter",
      size: "35px",
      weight: "500",
      lineHeight: "40.95px (1.17)",
      tracking: "-1.05px (-0.030em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 35px; font-weight: 500; line-height: 1.17; letter-spacing: -0.03em; color: #242633;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "messinaSans",
      freeAlternative: "Inter",
      size: "21px",
      weight: "500",
      lineHeight: "24.57px (1.17)",
      tracking: "-0.63px (-0.030em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 21px; font-weight: 500; line-height: 1.17; letter-spacing: -0.03em; color: #242633;'
    },
    {
      level: "Body Copy",
      detectedFamily: "messinaSans",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "30px (1.50)",
      tracking: "-0.2px (-0.010em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.5; letter-spacing: -0.01em; color: #666C80;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "Geist Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.43; font-variant-numeric: tabular-nums; color: #265CFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝锐角主操作按钮（Request a demo）",
      targetEn: "Crisp Cobalt Primary Button",
      radius: "2px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 36px",
      cssSnippet: "height: 44px; padding: 0 36px; border-radius: 2px; background: #265CFF; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "浅灰蓝细框幽灵按钮（Sign in / Agents）",
      targetEn: "Hairline Ghost Action Button",
      radius: "2px",
      border: "1px solid #E6EBF5",
      shadow: "none",
      extra: "height: 40px · background: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 2px; background: #FFFFFF; border: 1px solid #E6EBF5; color: #265CFF; font-size: 14px;"
    },
    {
      targetZh: "审计报告卡片与数据面板",
      targetEn: "Audit Report & Telemetry Panel",
      radius: "4px",
      border: "1px solid #C0D0F0",
      shadow: "0 12px 32px rgba(4, 19, 48, 0.06)",
      extra: "background: #FFFFFF · tint: #F5F8FF",
      cssSnippet: "border-radius: 4px; background: #FFFFFF; border: 1px solid #C0D0F0; box-shadow: 0 12px 32px rgba(4, 19, 48, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主操作按钮（Request a demo / Book a demo）",
      targetEn: "Cobalt Primary CTA Button",
      restBg: "#265CFF",
      restBorder: "#265CFF",
      restColor: "#FFFFFF",
      hoverBg: "#1A4AE0",
      hoverBorder: "#1A4AE0",
      hoverColor: "#FFFFFF",
      transition: "120ms ease-in-out",
      cssSnippet: ".watershed-btn { background: #265CFF; color: #FFFFFF; border-radius: 2px; transition: background-color 120ms ease-in-out; }\n.watershed-btn:hover { background: #1A4AE0; }"
    },
    {
      targetZh: "次级白底浅框按钮（Sign in / Meet agents）",
      targetEn: "Secondary Hairline Ghost Button",
      restBg: "#FFFFFF",
      restBorder: "#E6EBF5",
      restColor: "#242633",
      hoverBg: "#F5F8FF",
      hoverBorder: "#C0D0F0",
      hoverColor: "#265CFF",
      transition: "130ms ease-out",
      cssSnippet: ".watershed-ghost { background: #FFFFFF; border: 1px solid #E6EBF5; color: #242633; border-radius: 2px; transition: all 130ms ease-out; }\n.watershed-ghost:hover { background: #F5F8FF; border-color: #C0D0F0; color: #265CFF; }"
    }
  ]
};
