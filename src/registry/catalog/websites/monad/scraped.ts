import type { CatalogScrapedData } from "@/core/design-md";

export const monadScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1154px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.monad.xyz/",
      desktopImg: "/catalog/monad/pages/home-desktop.jpg",
      mobileImg: "/catalog/monad/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimalist Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "106px 通透顶栏承载 Monad 菱环徽标与字标、机构金融精简菜单及深灰圆角 Get in touch 按钮。",
          noteEn: "Airy 106px top bar housing the Monad emblem+wordmark, streamlined navigation, and pill Get in touch CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.24 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "机构级居中主视觉与指标条",
          nameEn: "Institutional Hero & KPIs",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "54px brittiSans 居中主标配极简折线背景与 800 ms / 140 / 90+ / $827.5M 四列细线性能指标。",
          noteEn: "54px brittiSans centered display headline paired with architectural linework and four crisp performance KPIs.",
          bounds: {
            desktop: { topPct: 1.24, heightPct: 11.76 },
            mobile: { topPct: 0.65, heightPct: 9.85 }
          }
        },
        {
          index: "03",
          nameZh: "资金流转矩阵与生态墙",
          nameEn: "Money Movement & Ecosystem",
          layoutZh: "图文网格带",
          layoutEn: "Card Grid Band",
          noteZh: "柔和 #FAFAFC 画布用清晰 1px 细线切分支付、清算、托管场景与合作机构单色徽标矩阵。",
          noteEn: "Soft #FAFAFC architectural grid structuring payments, settlement, custody, and monochrome ecosystem marks.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 26.0 },
            mobile: { topPct: 10.5, heightPct: 24.5 }
          }
        },
        {
          index: "04",
          nameZh: "实时性能数据与探索模块",
          nameEn: "Live Performance & Apps Stage",
          layoutZh: "双栏加卡片",
          layoutEn: "Metrics + Apps",
          noteZh: "先以细线图卡呈现 EVM 实时指标，再切入 #6E54FF 品牌紫视觉窗口展示生态应用。",
          noteEn: "Hairline EVM throughput charts flowing into a vibrant #6E54FF violet showcase introducing live apps.",
          bounds: {
            desktop: { topPct: 39.0, heightPct: 21.0 },
            mobile: { topPct: 35.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "建设者动态与新闻报道",
          nameEn: "Builders & Press Coverage",
          layoutZh: "三列内容墙",
          layoutEn: "3-Col Stories",
          noteZh: "以高对比摄影卡片呈现开发者访谈、行业大会现场及权威财经媒体报道。",
          noteEn: "Crisp editorial photography cards spotlighting core builders, industry talks, and financial press features.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 20.0 },
            mobile: { topPct: 54.0, heightPct: 23.0 }
          }
        },
        {
          index: "06",
          nameZh: "常见问题、转化带与页脚",
          nameEn: "FAQ, CTA Band & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "左侧简洁标题配右侧细线折叠问答，下方收束于居中转化横幅与浅灰四列站点地图页脚。",
          noteEn: "Split hairline FAQ accordion followed by a spacious closing CTA band and clean 4-column light footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 77.0, heightPct: 23.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "monad-sec-01",
      index: "01",
      nameZh: "极简纯白顶部导航栏",
      nameEn: "Minimalist White Header",
      selector: "<header>",
      bbox: "1440 × 106px (y: 0px)",
      img: "/catalog/monad/sections/01-header.webp",
      noteZh: "通透无框顶栏呈现 Monad 标志与精简机构级导航，留白从容。",
      noteEn: "Borderless 106px header showcasing the Monad logo mark and restrained navigation."
    },
    {
      id: "monad-sec-02",
      index: "02",
      nameZh: "机构金融首屏与核心指标",
      nameEn: "Institutional Hero & Metrics",
      selector: '<div class="hero-stage">',
      bbox: "1440 × 840px (y: 106px)",
      img: "/catalog/monad/sections/02-div.webp",
      noteZh: "清朗冷白画布搭配 54px 主标与细线四列性能数据，彻底摒弃夸张加密霓虹风。",
      noteEn: "Airy cool-white stage pairing a crisp 54px headline with hairline-ruled throughput KPIs."
    },
    {
      id: "monad-sec-03",
      index: "03",
      nameZh: "单色机构合作标志带",
      nameEn: "Monochrome Partner Logo Strip",
      selector: "<article>",
      bbox: "1440 × 336px (y: 2298px)",
      img: "/catalog/monad/sections/03-article.webp",
      noteZh: "统一灰度处理的金融与基础设施伙伴徽标横排，保持秩序感。",
      noteEn: "Unified monochrome partner marks aligned cleanly across subtle vertical dividers."
    },
    {
      id: "monad-sec-04",
      index: "04",
      nameZh: "细线性能网格与数据里程碑",
      nameEn: "Hairline Scale & Data Grid",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2634px)",
      img: "/catalog/monad/sections/04-article.webp",
      noteZh: "等宽数字与轻盈背景水印呈现链上交易体量，极具瑞士金融报表气质。",
      noteEn: "Tabular numerals and quiet watermarked scale figures echoing Swiss financial reports."
    },
    {
      id: "monad-sec-05",
      index: "05",
      nameZh: "全球团队与媒体报道墙",
      nameEn: "Builders & Media Gallery",
      selector: "<article>",
      bbox: "1440 × 824px (y: 5268px)",
      img: "/catalog/monad/sections/05-article.webp",
      noteZh: "高质感实拍人物与活动卡片为冷峻数据页注入真实温度。",
      noteEn: "Crisp documentary photography balancing the disciplined technical layout with human warmth."
    },
    {
      id: "monad-sec-06",
      index: "06",
      nameZh: "细线问答与生态收尾区",
      nameEn: "Hairline FAQ & Closing Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6092px)",
      img: "/catalog/monad/sections/06-article.webp",
      noteZh: "清晰左标右问答布局配 1px 细线分隔与轻快 #E4FF3F / #6E54FF 点缀。",
      noteEn: "Structured split FAQ list separated by 1px dividers with subtle violet and lime cues."
    }
  ],
  measuredColors: [
    {
      roleZh: "冷雪白全局主画布",
      roleEn: "Cool Off-White Canvas",
      cssVar: "--monad-canvas",
      hex: "#FAFAFC",
      share: "64.9%"
    },
    {
      roleZh: "纯净白内容卡片底色",
      roleEn: "Pure White Surface",
      cssVar: "--monad-white",
      hex: "#FFFFFF",
      share: "16.4%"
    },
    {
      roleZh: "冷雾淡紫辅助底板",
      roleEn: "Mist Lavender Surface",
      cssVar: "--monad-mist",
      hex: "#F4F4F8",
      share: "11.9%"
    },
    {
      roleZh: "品牌电光紫高亮主题色",
      roleEn: "Electric Violet Brand",
      cssVar: "--monad-violet",
      hex: "#6E54FF",
      share: "3.4%"
    },
    {
      roleZh: "深墨灰标题与主按钮",
      roleEn: "Graphite Ink Neutral",
      cssVar: "--monad-ink",
      hex: "#26262B",
      share: "2.4%"
    },
    {
      roleZh: "萤光青柠与珊瑚微点缀",
      roleEn: "Lime Micro Accent",
      cssVar: "--monad-lime",
      hex: "#E4FF3F",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "brittiSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "62px (1.15)",
      tracking: "-1.35px (-0.025em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 54px; font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; color: #141122;'
    },
    {
      level: "H2 Section",
      detectedFamily: "brittiSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "400",
      lineHeight: "40px (1.25)",
      tracking: "-0.576px (-0.018em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.25; letter-spacing: -0.018em; color: #141122;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "24px (1.60)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.6; color: #57526E;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Roboto Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.96px (0.08em)",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; font-variant-numeric: tabular-nums; color: #5A3CE8;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角深墨灰主按钮（Get in touch）",
      targetEn: "Full-Pill Graphite CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 14px",
      cssSnippet: "height: 32px; padding: 0 14px; border-radius: 9999px; background: #26262B; color: #FAFAFC; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "1px 细线性能指标单元格",
      targetEn: "Hairline KPI Grid Cell",
      radius: "0px",
      border: "1px solid #DFDCF0",
      shadow: "none",
      extra: "background: #FFFFFF · tabular nums",
      cssSnippet: "border-radius: 0px; background: #FFFFFF; border: 1px solid #DFDCF0; padding: 24px;"
    },
    {
      targetZh: "品牌紫生态重点展示卡",
      targetEn: "Violet Ecosystem Feature Card",
      radius: "12px",
      border: "1px solid #5A3CE8",
      shadow: "none",
      extra: "background: #6E54FF · crisp accent",
      cssSnippet: "border-radius: 12px; background: #6E54FF; border: 1px solid #5A3CE8; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "全圆角深墨灰主按钮",
      targetEn: "Graphite Pill Button",
      restBg: "#26262B",
      restBorder: "#26262B",
      restColor: "#FAFAFC",
      hoverBg: "#5A3CE8",
      hoverBorder: "#5A3CE8",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      cssSnippet: ".monad-btn { background: #26262B; color: #FAFAFC; border-radius: 9999px; transition: background-color 150ms ease; }\n.monad-btn:hover { background: #5A3CE8; }"
    },
    {
      targetZh: "浅底细线胶囊按钮",
      targetEn: "Hairline Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#DFDCF0",
      restColor: "#141122",
      hoverBg: "#F4F4F8",
      hoverBorder: "#6E54FF",
      hoverColor: "#5A3CE8",
      transition: "150ms ease",
      cssSnippet: ".monad-ghost { background: #FFFFFF; border: 1px solid #DFDCF0; color: #141122; border-radius: 9999px; transition: all 150ms ease; }\n.monad-ghost:hover { background: #F4F4F8; border-color: #6E54FF; color: #5A3CE8; }"
    }
  ]
};
