import type { CatalogScrapedData } from "@/core/design-md";

export const youformScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1160px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://youform.com/",
      desktopImg: "/catalog/youform/pages/home-desktop.jpg",
      mobileImg: "/catalog/youform/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖奶油细框顶部导航栏",
          nameEn: "Warm Cream Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 84px，#FBF9F4 纸感底色配 #DEDFD5 底边，右侧以向日葵金立体按钮突出免费注册。",
          noteEn: "84px warm paper bar with #DEDFD5 bottom rule and tactile sunflower-gold signup button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.51 },
            mobile: { topPct: 0, heightPct: 0.32 }
          }
        },
        {
          index: "02",
          nameZh: "编辑感主视觉与交互表单",
          nameEn: "Editorial Hero & Live Form",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "Bricolage Grotesque 紧凑粗体主标题配手写斜体强调，下方衔接无限制表单实景与客户数据横条。",
          noteEn: "Tight Bricolage Grotesque headline with italic flair above live form embeds and trust metrics.",
          bounds: {
            desktop: { topPct: 0.51, heightPct: 11.69 },
            mobile: { topPct: 0.32, heightPct: 8.41 }
          }
        },
        {
          index: "03",
          nameZh: "一键迁移与 AI 构建演示",
          nameEn: "One-Click Import & AI Builder",
          layoutZh: "双栏图文",
          layoutEn: "Split Tour",
          noteZh: "穿插鼠尾草绿（#E6EED9）与暖米卡片，演示导入既有问卷与对话式生成表单流程。",
          noteEn: "Alternates sage-green (#E6EED9) and cream panels detailing instant form migration and AI authoring.",
          bounds: {
            desktop: { topPct: 12.2, heightPct: 18.14 },
            mobile: { topPct: 8.73, heightPct: 15.31 }
          }
        },
        {
          index: "04",
          nameZh: "全题型库与深度逻辑功能",
          nameEn: "Question Types & Logic Flows",
          layoutZh: "网格加卡片",
          layoutEn: "Grid + Cards",
          noteZh: "系统陈列多种交互题型、条件跳转与自定义域名分享预览。",
          noteEn: "Catalogs interactive question types, conditional branching, and branded share URLs.",
          bounds: {
            desktop: { topPct: 30.34, heightPct: 57.66 },
            mobile: { topPct: 24.04, heightPct: 62.96 }
          }
        },
        {
          index: "05",
          nameZh: "暖金转换横幅与深色页脚",
          nameEn: "Gold CTA Banner & Dark Footer",
          layoutZh: "通栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "暖琥珀金横幅承接注册引导，底部以 #1B1A18 深炭色目录与手绘图标收尾。",
          noteEn: "Sunflower-gold conversion card resting above a #1B1A18 charcoal sitemap footer.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://youform.com/pricing",
      desktopImg: "/catalog/youform/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/youform/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页暖奶油导航栏",
          nameEn: "Pricing Warm Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 84px，跨页面保持一致的温暖纸感导航。",
          noteEn: "84px warm paper header matching the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.87 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "三档定价卡与对比矩阵",
          nameEn: "Tier Cards & Feature Table",
          layoutZh: "三列加细表",
          layoutEn: "3-Col + Matrix",
          noteZh: "突出永久免费无上限策略，用森林绿与向日葵金微高亮区分专业与企业档位。",
          noteEn: "Highlights unlimited free forms alongside Pro and Business tiers accented in forest green and gold.",
          bounds: {
            desktop: { topPct: 0.87, heightPct: 85.46 },
            mobile: { topPct: 0.53, heightPct: 82.22 }
          }
        },
        {
          index: "03",
          nameZh: "底部问答引导与深色页脚",
          nameEn: "AI Prompt Banner & Footer",
          layoutZh: "卡片加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "暖金卡片与底部深炭色全站链接目录收束。",
          noteEn: "Closing gold prompt banner above the dark multi-column footer.",
          bounds: {
            desktop: { topPct: 86.33, heightPct: 13.67 },
            mobile: { topPct: 82.75, heightPct: 17.25 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "youform-sec-01",
      index: "01",
      nameZh: "暖奶油顶部导航栏",
      nameEn: "Warm Cream Navbar",
      selector: "<header>",
      bbox: "1440 × 84px (y: 0px)",
      img: "/catalog/youform/sections/01-header.webp",
      noteZh: "84px 暖奶油导航栏搭配向日葵标志、简洁菜单与圆润创建账号胶囊按钮。",
      noteEn: "84px warm cream navbar pairing the sunflower mark, crisp links, and a tactile rounded signup button."
    },
    {
      id: "youform-sec-02",
      index: "02",
      nameZh: "无限制表单主视觉区",
      nameEn: "Unlimited Forms Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/youform/sections/02-section.webp",
      noteZh: "高对比展示字体结合柔和暖色插画，突出免费无限制提交的表单工具定位。",
      noteEn: "Bold display typography paired with playful line doodles highlighting unlimited free form submissions."
    },
    {
      id: "youform-sec-03",
      index: "03",
      nameZh: "品牌信任徽标横条",
      nameEn: "Brand Trust Logo Row",
      selector: "<section>",
      bbox: "1440 × 246px (y: 1539px)",
      img: "/catalog/youform/sections/03-section.webp",
      noteZh: "横排单色企业与团队徽标矩阵，以轻量留白快速建立产品可靠背书。",
      noteEn: "Calm monochrome logo bar providing instant team and startup social proof with generous breathing room."
    },
    {
      id: "youform-sec-04",
      index: "04",
      nameZh: "核心业务规模指标带",
      nameEn: "Platform Metrics Strip",
      selector: "<section>",
      bbox: "1440 × 230px (y: 1785px)",
      img: "/catalog/youform/sections/04-section.webp",
      noteZh: "以大字号等宽感数值横排呈现表单量、提交量与活跃团队规模。",
      noteEn: "Clean numeric row presenting total forms created, responses gathered, and active workspace counts."
    },
    {
      id: "youform-sec-05",
      index: "05",
      nameZh: "一键导入切换演示区",
      nameEn: "One-Click Switch Demo",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2015px)",
      img: "/catalog/youform/sections/05-section.webp",
      noteZh: "演示从 Typeform 等工具一键迁移问卷结构与跳转逻辑的顺畅流程。",
      noteEn: "Product walkthrough showing one-click migration of existing questionnaires and branching logic."
    },
    {
      id: "youform-sec-06",
      index: "06",
      nameZh: "AI 辅助表单构建区",
      nameEn: "AI Form Builder Block",
      selector: "<section>",
      bbox: "1440 × 459px (y: 3080px)",
      img: "/catalog/youform/sections/06-section.webp",
      noteZh: "展示自然语言生成问卷与字段配置的 AI 卡片，降低表单搭建门槛。",
      noteEn: "Focused feature block highlighting prompt-to-form AI generation for faster questionnaire setup."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖奶油纸感主画布",
      roleEn: "Warm Cream Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBF9F4",
      share: "31.8%"
    },
    {
      roleZh: "纯白表单内容卡片面",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "19.4%"
    },
    {
      roleZh: "鼠尾草绿主题衬底色",
      roleEn: "Soft Sage Section Tint",
      cssVar: "--brand-sage",
      hex: "#E6EED9",
      share: "15.6%"
    },
    {
      roleZh: "燕麦浅灰次级容器色",
      roleEn: "Warm Oat Secondary Bg",
      cssVar: "--brand-oat",
      hex: "#F2EFE7",
      share: "13.6%"
    },
    {
      roleZh: "深炭黑页脚与对比块",
      roleEn: "Charcoal Footer Surface",
      cssVar: "--brand-dark",
      hex: "#1B1A18",
      share: "7.4%"
    },
    {
      roleZh: "向日葵金主按钮高亮",
      roleEn: "Sunflower Gold CTA",
      cssVar: "--brand-gold",
      hex: "#F5D77F",
      share: "5.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Bricolage Grotesque",
      freeAlternative: "Bricolage Grotesque",
      size: "32px",
      weight: "600",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.96px (-0.03em)",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 32px; font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; color: #252720;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Bricolage Grotesque",
      freeAlternative: "Bricolage Grotesque",
      size: "34px",
      weight: "600",
      lineHeight: "39.1px (1.15)",
      tracking: "-1.19px (-0.035em)",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 34px; font-weight: 600; line-height: 1.15; letter-spacing: -0.035em; color: #252720;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "26.4px (1.65)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.65; color: #5A5E54;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20.8px (1.60)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; color: #294B3E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "向日葵金立体按压按钮",
      targetEn: "Tactile Gold Primary Button",
      radius: "8px",
      border: "1px solid #D8B354",
      shadow: "0 3px 0 rgba(37, 39, 32, 0.13)",
      extra: "height: 44px · padding: 0 17px",
      cssSnippet: "height: 44px; padding: 0 17px; border-radius: 8px; background: #F6CE6A; color: #252720; border: 1px solid #D8B354; box-shadow: 0 3px 0 rgba(37,39,32,0.13);"
    },
    {
      targetZh: "暖纸细框表单功能卡片",
      targetEn: "Warm Paper Feature Card",
      radius: "12px",
      border: "1px solid #DEDFD5",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DEDFD5; border-radius: 12px; padding: 28px;"
    },
    {
      targetZh: "暖奶油细底边顶部导航",
      targetEn: "Cream Hairline Top Header",
      radius: "0px",
      border: "1px solid #DEDFD5",
      shadow: "none",
      extra: "height: 84px · background: #FBF9F4",
      cssSnippet: "height: 84px; background: #FBF9F4; border-bottom: 1px solid #DEDFD5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "向日葵金主注册按钮",
      targetEn: "Gold Signup Action",
      restBg: "#F6CE6A",
      restBorder: "#D8B354",
      restColor: "#252720",
      hoverBg: "#F1C453",
      hoverBorder: "#C7A040",
      hoverColor: "#252720",
      transition: "160ms ease",
      cssSnippet: ".yf-cta { background: #F6CE6A; color: #252720; border: 1px solid #D8B354; box-shadow: 0 3px 0 rgba(37,39,32,0.13); transition: all 160ms ease; }\n.yf-cta:hover { background: #F1C453; }"
    },
    {
      targetZh: "森林绿等宽链接与按钮",
      targetEn: "Forest Green Accent Link",
      restBg: "#294B3E",
      restBorder: "#294B3E",
      restColor: "#FFFFFF",
      hoverBg: "#1F3B30",
      hoverBorder: "#1F3B30",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".yf-forest { background: #294B3E; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.yf-forest:hover { background: #1F3B30; }"
    }
  ]
};
