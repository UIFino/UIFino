import type { CatalogScrapedData } from "@/core/design-md";

export const hypefuryScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1080px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hypefury.com/",
      desktopImg: "/catalog/hypefury/pages/home-desktop.jpg",
      mobileImg: "/catalog/hypefury/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽单行导航栏",
          nameEn: "Clean Single-Row Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 77px，浅雾白底配 #E6E8F2 细底边，右侧以皇家蓝实心圆角按钮承载免费试用入口。",
          noteEn: "77px soft off-white bar with an #E6E8F2 hairline bottom rule and royal-blue rounded trial CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "左文右队列演示首屏",
          nameEn: "Split Hero & Queue Card",
          layoutZh: "左右分栏",
          layoutEn: "2-Col Split",
          noteZh: "64px Sora 粗体标题搭配 7 平台发布图标与右侧实时排期队列卡片，首屏下方承接深蓝通栏公告。",
          noteEn: "64px extra-bold Sora headline paired with 7 social platform icons and a live post queue card.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 10 },
            mobile: { topPct: 0.47, heightPct: 9.8 }
          }
        },
        {
          index: "03",
          nameZh: "AI 写手与多平台排期",
          nameEn: "AI Writing & Scheduling Bands",
          layoutZh: "交错图文",
          layoutEn: "Alternating Rows",
          noteZh: "通过交错双栏卡片逐段展示一句指令生成一周内容、口吻复刻与无拍摄短视频。",
          noteEn: "Alternating split cards detailing one-prompt weekly queues, voice cloning, and automated reels.",
          bounds: {
            desktop: { topPct: 10.8, heightPct: 21.6 },
            mobile: { topPct: 10.27, heightPct: 22.8 }
          }
        },
        {
          index: "04",
          nameZh: "用户评价与评论转线索",
          nameEn: "Testimonials & Engagement Rows",
          layoutZh: "卡片网格",
          layoutEn: "Quote Grid",
          noteZh: "纯白描边卡片呈现创作者评价、自动私信转化与跨平台定时分发规则。",
          noteEn: "Crisp white bordered cards showing creator quotes, comment-to-lead automation, and cross-posting.",
          bounds: {
            desktop: { topPct: 32.4, heightPct: 28.7 },
            mobile: { topPct: 33.07, heightPct: 28.5 }
          }
        },
        {
          index: "05",
          nameZh: "工具替代对比与三档定价",
          nameEn: "Tool Comparison & 3-Tier Pricing",
          layoutZh: "对比加三列",
          layoutEn: "Compare + 3-Col",
          noteZh: "白色宽面板列出被替代的 5 款订阅费用，紧接三栏透明定价卡与 FAQ 折叠区。",
          noteEn: "White comparison card tallying replaced subscriptions followed by 3 transparent pricing tiers and FAQs.",
          bounds: {
            desktop: { topPct: 61.1, heightPct: 35.89 },
            mobile: { topPct: 61.57, heightPct: 35.26 }
          }
        },
        {
          index: "06",
          nameZh: "四栏清爽页脚",
          nameEn: "Compact 4-Column Footer",
          layoutZh: "四列网格",
          layoutEn: "4-Col Footer",
          noteZh: "品牌鸟标与简短定位居左，右侧按工具、公司与法务三组整齐收束。",
          noteEn: "Bird wordmark left alongside neatly aligned Tools, Company, and Legal sitemap columns.",
          bounds: {
            desktop: { topPct: 96.99, heightPct: 3.01 },
            mobile: { topPct: 96.83, heightPct: 3.17 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hypefury-sec-01",
      index: "01",
      nameZh: "顶栏导航与试用按钮",
      nameEn: "Global Navigation Bar",
      selector: "<header>",
      bbox: "1440 × 77px (y: 0px)",
      img: "/catalog/hypefury/sections/01-header.webp",
      noteZh: "浅雾白顶栏集成简洁品牌鸟标、精简导航与高对比皇家蓝试用主按钮。",
      noteEn: "Clean fog-white masthead pairing the bird mark, compact links, and a high-contrast royal-blue trial CTA."
    },
    {
      id: "hypefury-sec-02",
      index: "02",
      nameZh: "双栏首屏与排期队列",
      nameEn: "Split Hero & Queue",
      selector: "<section>",
      bbox: "1440 × 723px (y: 77px)",
      img: "/catalog/hypefury/sections/02-hero.webp",
      noteZh: "左侧直白利益点标题配双操作按钮，右侧直观呈现多平台内容排期队列卡片。",
      noteEn: "Left value-prop headline and dual CTAs balanced beside a live multi-platform scheduling queue preview."
    },
    {
      id: "hypefury-sec-03",
      index: "03",
      nameZh: "指令排期功能展示",
      nameEn: "Prompt Scheduling Block",
      selector: "<section>",
      bbox: "1440 × 681px (y: 1039px)",
      img: "/catalog/hypefury/sections/03-features.webp",
      noteZh: "以纯白描边面板直观拆解自动化发帖与指令排期核心工作流。",
      noteEn: "Crisp white bordered module breaking down prompt-driven scheduling and automated posting workflows."
    },
    {
      id: "hypefury-sec-04",
      index: "04",
      nameZh: "创作者评价与评论转化",
      nameEn: "Quotes & Lead Flows",
      selector: "<section>",
      bbox: "1440 × 856px (y: 3104px)",
      img: "/catalog/hypefury/sections/04-testimonials.webp",
      noteZh: "集中呈现真实创作者背书卡片与自动私信评论转化链路示意。",
      noteEn: "Pairs authentic creator testimonial cards with visual auto-DM and reply-to-lead conversion flows."
    },
    {
      id: "hypefury-sec-05",
      index: "05",
      nameZh: "替代对比与三档定价",
      nameEn: "Comparison & Pricing",
      selector: "<section>",
      bbox: "1440 × 1200px (y: 6320px)",
      img: "/catalog/hypefury/sections/05-pricing.webp",
      noteZh: "通过替代工具清单与三档清晰方案卡突出性价比，主推档使用皇家蓝高亮边框。",
      noteEn: "Stacks tool-replacement math above three crisp pricing tiers with a royal-blue highlight on the primary plan."
    },
    {
      id: "hypefury-sec-06",
      index: "06",
      nameZh: "四栏站点收尾页脚",
      nameEn: "4-Column Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 339px (y: 9240px)",
      img: "/catalog/hypefury/sections/06-footer.webp",
      noteZh: "深午夜蓝四栏站点目录页脚收束全页，层次分明且信息完整。",
      noteEn: "Deep midnight-navy four-column sitemap footer anchoring the page with clear hierarchy and complete links."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅雾白主画布底色",
      roleEn: "Cool Fog Canvas",
      cssVar: "--brand-canvas",
      hex: "#F6F7FB",
      share: "54.5%"
    },
    {
      roleZh: "纯白功能与定价卡片",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "36%"
    },
    {
      roleZh: "午夜深蓝证明横幅",
      roleEn: "Midnight Navy Banner",
      cssVar: "--brand-navy",
      hex: "#0D1230",
      share: "4%"
    },
    {
      roleZh: "皇家蓝主行动高亮色",
      roleEn: "Royal Blue Accent",
      cssVar: "--brand-accent",
      hex: "#3B5BFF",
      share: "2.3%"
    },
    {
      roleZh: "深海军蓝卡片底色",
      roleEn: "Dark Slate Navy Surface",
      cssVar: "--brand-navy-elevated",
      hex: "#161D40",
      share: "1.5%"
    },
    {
      roleZh: "冰蓝弱高亮衬底",
      roleEn: "Soft Periwinkle Tint",
      cssVar: "--brand-tint",
      hex: "#EEF1FF",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sora",
      freeAlternative: "Sora",
      size: "64px",
      weight: "800",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.28px (-0.02em)",
      cssSnippet: "font-family: \"Sora\", sans-serif; font-size: 64px; font-weight: 800; line-height: 1.1; letter-spacing: -0.02em; color: #0E1330;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sora",
      freeAlternative: "Sora",
      size: "38.4px",
      weight: "800",
      lineHeight: "42.24px (1.10)",
      tracking: "-0.384px (-0.01em)",
      cssSnippet: "font-family: \"Sora\", sans-serif; font-size: 38.4px; font-weight: 800; line-height: 1.1; letter-spacing: -0.01em; color: #0E1330;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "16.8px",
      weight: "700",
      lineHeight: "18.48px (1.10)",
      tracking: "normal",
      cssSnippet: "font-family: \"Manrope\", sans-serif; font-size: 16.8px; font-weight: 700; line-height: 1.1; color: #0E1330;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "17px",
      weight: "500",
      lineHeight: "27.2px (1.60)",
      tracking: "normal",
      cssSnippet: "font-family: \"Manrope\", sans-serif; font-size: 17px; font-weight: 500; line-height: 1.6; color: #545B7F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝试用行动按钮",
      targetEn: "Primary Royal Blue Button",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "height: 54px · padding: 0 24px",
      cssSnippet: "height: 54px; padding: 0 24px; border-radius: 12px; background: #3B5BFF; color: #FFFFFF; font-weight: 700;"
    },
    {
      targetZh: "排期演示与定价卡片",
      targetEn: "Queue & Pricing Card",
      radius: "16px",
      border: "1px solid #E6E8F2",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E6E8F2; border-radius: 16px; padding: 28px;"
    },
    {
      targetZh: "单行细底边导航栏",
      targetEn: "Single-Row Hairline Navbar",
      radius: "0px",
      border: "1px solid #E6E8F2",
      shadow: "none",
      extra: "height: 77px · background: #F6F7FB",
      cssSnippet: "height: 77px; background: #F6F7FB; border-bottom: 1px solid #E6E8F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝免费试用按钮",
      targetEn: "Royal Blue Trial CTA",
      restBg: "#3B5BFF",
      restBorder: "#3B5BFF",
      restColor: "#FFFFFF",
      hoverBg: "#2D49E0",
      hoverBorder: "#2D49E0",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".hf-cta { background: #3B5BFF; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.hf-cta:hover { background: #2D49E0; }"
    },
    {
      targetZh: "导航与页脚次级链接",
      targetEn: "Nav & Footer Secondary Link",
      restBg: "#F6F7FB",
      restBorder: "#E6E8F2",
      restColor: "#545B7F",
      hoverBg: "#EEF1FF",
      hoverBorder: "#CBD2F0",
      hoverColor: "#0E1330",
      transition: "150ms ease",
      cssSnippet: ".hf-link { color: #545B7F; transition: color 150ms ease; }\n.hf-link:hover { color: #0E1330; }"
    }
  ]
};
