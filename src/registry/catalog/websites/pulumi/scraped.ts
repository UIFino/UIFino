import type { CatalogScrapedData } from "@/core/design-md";

export const pulumiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pulumi.com/",
      desktopImg: "/catalog/pulumi/pages/home-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与纯白导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层单行",
          layoutEn: "Strip + Navbar",
          noteZh: "高度 105px（含顶部公告条与 65px 纯白顶栏），左置三色立方字标，右置紫色 Sign up 按钮。",
          noteEn: "105px header combining a slim announcement strip with the 65px white navbar, Pulumi wordmark, and #5A30C5 Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.24 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "深紫圆角主视觉卡片",
          nameEn: "Deep Violet Hero Card",
          layoutZh: "居中暗卡",
          layoutEn: "Dark Hero Card",
          noteZh: "在纯白画布内嵌 #231F33 圆角暗紫主卡，以 60px Inter 粗体反白标题与双按钮聚焦智能体云基建。",
          noteEn: "Inset #231F33 dark-violet hero card inside the #FFFFFF canvas with 60px white Inter headline and dual CTAs.",
          bounds: {
            desktop: { topPct: 1.24, heightPct: 10.76 },
            mobile: { topPct: 0.77, heightPct: 9.73 }
          }
        },
        {
          index: "03",
          nameZh: "多语言能力与平台矩阵",
          nameEn: "Multi-Language Platform Grid",
          layoutZh: "淡紫卡片组",
          layoutEn: "Tinted Grid",
          noteZh: "以 #F5F5FF 极淡薰衣草底板与细灰线框呈现 IaC 语言支持、部署体验与智能体协同。",
          noteEn: "Soft #F5F5FF lavender cards and hairline #E0DFE2 borders highlighting multi-language IaC and agent workflows.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 18.0 },
            mobile: { topPct: 10.5, heightPct: 18.5 }
          }
        },
        {
          index: "04",
          nameZh: "治理洞察与架构模块",
          nameEn: "Governance & Insights Flow",
          layoutZh: "图文交替流",
          layoutEn: "Alternating Rows",
          noteZh: "纯白底色交替排布 ESC 密钥管理、策略校验与跨云资产发现图解模块。",
          noteEn: "Alternating white editorial bands covering secrets management, policy guardrails, and cloud asset insights.",
          bounds: {
            desktop: { topPct: 30.0, heightPct: 30.35 },
            mobile: { topPct: 29.0, heightPct: 28.58 }
          }
        },
        {
          index: "05",
          nameZh: "亮青指标横幅与案例墙",
          nameEn: "Cyan Metrics & Case Studies",
          layoutZh: "青带加双列",
          layoutEn: "Cyan + Cases",
          noteZh: "高饱和 #2BB6E9 亮青数据带配合企业客户徽标墙与开发者案例卡片形成节奏转折。",
          noteEn: "High-contrast #2BB6E9 cyan metrics banner anchored above enterprise customer logos and engineering case studies.",
          bounds: {
            desktop: { topPct: 60.35, heightPct: 29.37 },
            mobile: { topPct: 57.58, heightPct: 27.71 }
          }
        },
        {
          index: "06",
          nameZh: "底部转化条与声明带",
          nameEn: "Bottom Conversion Strip",
          layoutZh: "单行横幅",
          layoutEn: "Slim CTA Strip",
          noteZh: "以紧凑纯白单行收束品牌口号，衔接右侧主按钮引导注册体验。",
          noteEn: "Compact single-row white strip reiterating the platform slogan with a direct conversion trigger.",
          bounds: {
            desktop: { topPct: 89.72, heightPct: 1.23 },
            mobile: { topPct: 85.29, heightPct: 1.34 }
          }
        },
        {
          index: "07",
          nameZh: "深紫黑多列站点页脚",
          nameEn: "Dark Plum Multi-Col Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Multi-Col Footer",
          noteZh: "切换到 #1F1B21 深紫黑页脚，放置开源引导卡片、反白品牌标与完整目录链接。",
          noteEn: "Deep #1F1B21 plum footer pairing an open-source starter callout with inverted wordmark and sitemap columns.",
          bounds: {
            desktop: { topPct: 90.95, heightPct: 9.05 },
            mobile: { topPct: 86.63, heightPct: 13.37 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.pulumi.com/pricing/",
      desktopImg: "/catalog/pulumi/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与纯白导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层单行",
          layoutEn: "Strip + Navbar",
          noteZh: "延续首页 105px 公告条与纯白导航栏结构，保持全局切换一致性。",
          noteEn: "Consistent 105px header structure carrying over from the homepage across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 0.75 }
          }
        },
        {
          index: "02",
          nameZh: "免费试用说明首屏",
          nameEn: "Free Trial Intro",
          layoutZh: "居中标题块",
          layoutEn: "Centered Header",
          noteZh: "简洁呈现 14 天全功能免费试用主标题与副文案说明。",
          noteEn: "Clean centered introduction highlighting the 14-day full-feature trial offer.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 3.4 },
            mobile: { topPct: 0.75, heightPct: 2.93 }
          }
        },
        {
          index: "03",
          nameZh: "套餐分档与对比矩阵",
          nameEn: "Plan Tiers & Feature Matrix",
          layoutZh: "多列定价表",
          layoutEn: "Pricing Matrix",
          noteZh: "紫框高亮推荐套餐卡，下方衔接细灰分割线的全功能能力对照表。",
          noteEn: "Violet-highlighted plan cards above a hairline-bordered feature comparison table.",
          bounds: {
            desktop: { topPct: 4.62, heightPct: 45.51 },
            mobile: { topPct: 3.68, heightPct: 58.65 }
          }
        },
        {
          index: "04",
          nameZh: "青色指标带与常见问答",
          nameEn: "Cyan Proof Band & FAQ",
          layoutZh: "横幅加问答",
          layoutEn: "Banner + FAQ",
          noteZh: "中段复用亮青客户成果条与徽标墙，下方接手风琴折叠常见问题列表。",
          noteEn: "Reuses the cyan proof banner and logo strip above an accordion-style FAQ section.",
          bounds: {
            desktop: { topPct: 50.13, heightPct: 39.72 },
            mobile: { topPct: 62.33, heightPct: 23.32 }
          }
        },
        {
          index: "05",
          nameZh: "底部转化条与声明带",
          nameEn: "Bottom Conversion Strip",
          layoutZh: "单行横幅",
          layoutEn: "Slim CTA Strip",
          noteZh: "紧贴页脚上方的单行转化收口，保持全站统一视觉节奏。",
          noteEn: "Unified single-row CTA strip anchored immediately above the dark footer.",
          bounds: {
            desktop: { topPct: 89.85, heightPct: 1.21 },
            mobile: { topPct: 85.65, heightPct: 1.31 }
          }
        },
        {
          index: "06",
          nameZh: "深紫黑多列站点页脚",
          nameEn: "Dark Plum Multi-Col Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Multi-Col Footer",
          noteZh: "深紫黑多列页脚收尾，保证定价路径与文档、社区入口直连。",
          noteEn: "Dark plum multi-column footer linking pricing back to docs and community hubs.",
          bounds: {
            desktop: { topPct: 91.06, heightPct: 8.94 },
            mobile: { topPct: 86.96, heightPct: 13.04 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/releases/",
      url: "https://www.pulumi.com/releases/",
      desktopImg: "/catalog/pulumi/pages/changelog-desktop.webp",
      mobileImg: "/catalog/pulumi/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与纯白导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层单行",
          layoutEn: "Strip + Navbar",
          noteZh: "统一 105px 顶部公告与纯白主导航。",
          noteEn: "Shared 105px announcement strip and white main navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.67 },
            mobile: { topPct: 0, heightPct: 1.22 }
          }
        },
        {
          index: "02",
          nameZh: "版本发布时间轴长流",
          nameEn: "Releases Timeline Feed",
          layoutZh: "双栏时间轴",
          layoutEn: "Timeline Feed",
          noteZh: "按时间倒序排布产品更新图文摘要，左侧留白日期锚点，右侧清晰正文。",
          noteEn: "Chronological release stream pairing clean dates with concise engineering update notes.",
          bounds: {
            desktop: { topPct: 1.67, heightPct: 84.44 },
            mobile: { topPct: 1.22, heightPct: 75.66 }
          }
        },
        {
          index: "03",
          nameZh: "底部转化条与声明带",
          nameEn: "Bottom Conversion Strip",
          layoutZh: "单行横幅",
          layoutEn: "Slim CTA Strip",
          noteZh: "承接阅读完更新日志后的产品试用引导。",
          noteEn: "Compact CTA row converting changelog readers into trial users.",
          bounds: {
            desktop: { topPct: 86.11, heightPct: 1.65 },
            mobile: { topPct: 76.88, heightPct: 2.14 }
          }
        },
        {
          index: "04",
          nameZh: "深紫黑多列站点页脚",
          nameEn: "Dark Plum Multi-Col Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Multi-Col Footer",
          noteZh: "完整暗色页脚维持多页视觉闭环。",
          noteEn: "Consistent dark plum footer closing the releases route.",
          bounds: {
            desktop: { topPct: 87.76, heightPct: 12.24 },
            mobile: { topPct: 79.02, heightPct: 20.98 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://www.pulumi.com/docs/",
      desktopImg: "/catalog/pulumi/pages/docs-desktop.webp",
      mobileImg: "/catalog/pulumi/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与纯白导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层单行",
          layoutEn: "Strip + Navbar",
          noteZh: "沿用全局 105px 公告条与纯白顶栏，方便文档与官网互跳。",
          noteEn: "Shared 105px announcement and navbar connecting docs smoothly to marketing pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.73 },
            mobile: { topPct: 0, heightPct: 1.32 }
          }
        },
        {
          index: "02",
          nameZh: "文档中心卡片网格",
          nameEn: "Docs Hub & Card Grid",
          layoutZh: "三列卡片网",
          layoutEn: "3-Col Card Grid",
          noteZh: "以轻量 #E0DFE2 细边卡片组织 IaC、ESC 与 Insights 快速上手入口。",
          noteEn: "Clean hairline-bordered cards indexing quickstarts across IaC, ESC, and Insights.",
          bounds: {
            desktop: { topPct: 2.73, heightPct: 74.64 },
            mobile: { topPct: 1.32, heightPct: 73.42 }
          }
        },
        {
          index: "03",
          nameZh: "底部转化条与声明带",
          nameEn: "Bottom Conversion Strip",
          layoutZh: "单行横幅",
          layoutEn: "Slim CTA Strip",
          noteZh: "统一单行口号收口与右侧主色按钮。",
          noteEn: "Unified single-row slogan band with primary violet CTA.",
          bounds: {
            desktop: { topPct: 77.37, heightPct: 2.7 },
            mobile: { topPct: 74.74, heightPct: 2.31 }
          }
        },
        {
          index: "04",
          nameZh: "深紫黑多列站点页脚",
          nameEn: "Dark Plum Multi-Col Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Multi-Col Footer",
          noteZh: "深紫黑多列页脚完整收尾文档首页。",
          noteEn: "Dark plum multi-column footer completing the docs portal.",
          bounds: {
            desktop: { topPct: 80.07, heightPct: 19.93 },
            mobile: { topPct: 77.05, heightPct: 22.95 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pulumi-sec-01",
      index: "01",
      nameZh: "顶部公告条与纯白导航栏",
      nameEn: "Announcement Strip & Navbar",
      selector: "<header>",
      bbox: "1440 × 105px (y: 0px)",
      img: "/catalog/pulumi/sections/01-header.webp",
      noteZh: "含 40px 顶部公告条与 65px 纯白主导航，配 1px #E0DFE2 底线与紫色按钮。",
      noteEn: "Combines a slim announcement banner with the 65px white header, 1px #E0DFE2 bottom border, and violet CTA."
    },
    {
      id: "pulumi-sec-02",
      index: "02",
      nameZh: "深紫圆角主视觉首屏卡",
      nameEn: "Deep Violet Hero Card",
      selector: "<div>",
      bbox: "1440 × 840px (y: 105px)",
      img: "/catalog/pulumi/sections/02-div.webp",
      noteZh: "白底内嵌 #231F33 圆角暗紫卡片，居中呈现 60px Inter 反白大标题与双行动按钮。",
      noteEn: "Rounded #231F33 dark-violet hero container framed by generous white margins with centered 60px white headline."
    },
    {
      id: "pulumi-sec-03",
      index: "03",
      nameZh: "亮青客户指标与徽标带",
      nameEn: "Cyan Metrics & Customer Strip",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5121px)",
      img: "/catalog/pulumi/sections/03-article.webp",
      noteZh: "采用高对比 #2BB6E9 亮青指标横幅（2 weeks → 1 day）搭配单色企业客户标志网格。",
      noteEn: "Vibrant #2BB6E9 cyan proof strip (2 weeks to 1 day) paired with monochrome enterprise customer logos."
    },
    {
      id: "pulumi-sec-04",
      index: "04",
      nameZh: "底部紧凑口号转化条",
      nameEn: "Compact Bottom CTA Strip",
      selector: "<section>",
      bbox: "1440 × 104px (y: 7614px)",
      img: "/catalog/pulumi/sections/04-section.webp",
      noteZh: "纯白底紧凑横幅收束品牌主标语，右侧放置紫色圆角注册按钮。",
      noteEn: "Tight white conversion band aligning the platform headline with a right-side violet action button."
    },
    {
      id: "pulumi-sec-05",
      index: "05",
      nameZh: "深紫黑开源与目录页脚",
      nameEn: "Dark Plum Multi-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 768px (y: 7718px)",
      img: "/catalog/pulumi/sections/05-footer.webp",
      noteZh: "以 #1F1B21 深紫黑底色承托开源入口横幅、反白徽标与多列站点导航。",
      noteEn: "Deep #1F1B21 plum footer hosting the open-source callout card, inverted wordmark, and sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "73.5%"
    },
    {
      roleZh: "深紫黑页脚与暗块",
      roleEn: "Dark Plum Footer Surface",
      cssVar: "--brand-footer",
      hex: "#1F1B21",
      share: "10.7%"
    },
    {
      roleZh: "暮夜紫首屏主卡底",
      roleEn: "Hero Deep Violet Card",
      cssVar: "--brand-hero",
      hex: "#231F33",
      share: "9.6%"
    },
    {
      roleZh: "极淡薰衣草卡片底",
      roleEn: "Soft Lavender Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5FF",
      share: "3.8%"
    },
    {
      roleZh: "高饱和亮青指标带",
      roleEn: "Cyan Proof Highlight",
      cssVar: "--brand-cyan",
      hex: "#2BB6E9",
      share: "2.2%"
    },
    {
      roleZh: "品牌主紫强调色",
      roleEn: "Primary Brand Violet",
      cssVar: "--brand-accent",
      hex: "#5A30C5",
      share: "0.5%"
    },
    {
      roleZh: "石墨紫主文字墨色",
      roleEn: "Primary Plum-Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#2E2932",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px (1.00)",
      tracking: "-0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1; letter-spacing: -0.05em; color: #FAFAFA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "600",
      lineHeight: "33px (1.10)",
      tracking: "-0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.1; letter-spacing: -0.05em; color: #2E2932;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "23.4px (1.30)",
      tracking: "-0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 600; line-height: 1.3; color: #2E2932;"
    },
    {
      level: "Body & Meta",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #56535A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "紫色圆角主行动按钮",
      targetEn: "Primary Violet Button",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 0 10px",
      cssSnippet: "height: 36px; padding: 0 10px; border-radius: 6px; background: #5A30C5; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯白底细线顶部导航",
      targetEn: "White Hairline Navbar",
      radius: "0px",
      border: "0 0 1px 0 solid #E0DFE2",
      shadow: "none",
      extra: "height: 65px",
      cssSnippet: "height: 65px; background: #FFFFFF; border-bottom: 1px solid #E0DFE2;"
    },
    {
      targetZh: "淡紫细框特性卡片",
      targetEn: "Soft Lavender Feature Card",
      radius: "12px",
      border: "1px solid #E0DFE2",
      shadow: "none",
      extra: "background: #F5F5FF",
      cssSnippet: "background: #F5F5FF; border: 1px solid #E0DFE2; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "紫色主注册按钮",
      targetEn: "Primary Sign Up Button",
      restBg: "#5A30C5",
      restBorder: "#5A30C5",
      restColor: "#FFFFFF",
      hoverBg: "#4924A8",
      hoverBorder: "#4924A8",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pulumi-btn { background: #5A30C5; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms cubic-bezier(0.4,0,0.2,1); }\n.pulumi-btn:hover { background: #4924A8; }"
    },
    {
      targetZh: "细灰描边特性容器卡",
      targetEn: "Hairline Feature Card",
      restBg: "#FFFFFF",
      restBorder: "#E0DFE2",
      restColor: "#2E2932",
      hoverBg: "#F5F5FF",
      hoverBorder: "#9078F4",
      hoverColor: "#2E2932",
      transition: "180ms ease",
      cssSnippet: ".pulumi-card { background: #FFFFFF; border: 1px solid #E0DFE2; border-radius: 12px; transition: all 180ms ease; }\n.pulumi-card:hover { background: #F5F5FF; border-color: #9078F4; }"
    }
  ]
};
