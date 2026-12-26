import type { CatalogScrapedData } from "@/core/design-md";

export const looxScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://loox.io/",
      desktopImg: "/catalog/loox/pages/home-desktop.jpg",
      mobileImg: "/catalog/loox/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "桃粉吸顶主导航栏",
          nameEn: "Blush Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，暖桃粉顶栏承载无限符号风 Loox 字标、精简产品链接与右侧深松绿/薄荷绿胶囊按钮。",
          noteEn: "72px warm-blush header aligning the looping Loox wordmark, concise links, and mint/pine pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "全大写主标与晒图瀑布首屏",
          nameEn: "Bold Hero & Review Strip",
          layoutZh: "大标加图带",
          layoutEn: "Headline + Photos",
          noteZh: "粗体全大写标题坐镇柔桃粉画布上方，底部满宽横向排布高质感真实买家竖版照片评价。",
          noteEn: "Bold uppercase display headline above a full-bleed strip of real vertical shopper review cards.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 11.15 },
            mobile: { topPct: 0.58, heightPct: 8.4 }
          }
        },
        {
          index: "03",
          nameZh: "七格彩色产品能力卡片流",
          nameEn: "7-Card Colorblock Feature Stack",
          layoutZh: "撞色堆叠卡",
          layoutEn: "Colorblock Stack",
          noteZh: "依次以珊瑚粉、淡紫罗兰、深松绿与极浅米白双栏圆角卡片拆解晒图收集、推荐引流与转化插件。",
          noteEn: "Alternating peach, lavender, pine-green, and white split cards illustrating reviews, referrals, and upsells.",
          bounds: {
            desktop: { topPct: 11.85, heightPct: 41.87 },
            mobile: { topPct: 8.98, heightPct: 33.97 }
          }
        },
        {
          index: "04",
          nameZh: "工具集成矩阵与客户支持",
          nameEn: "Integrations & Support Metrics",
          layoutZh: "徽标加数据",
          layoutEn: "Icons + Support",
          noteZh: "纯白底板居中呈列彩色电商生态图标，下方接 24/7 客户支持响应速度与评分指标。",
          noteEn: "Centered colorful ecommerce app integration marks followed by clean white customer-success stats.",
          bounds: {
            desktop: { topPct: 53.72, heightPct: 18.93 },
            mobile: { topPct: 42.95, heightPct: 20.03 }
          }
        },
        {
          index: "05",
          nameZh: "商户视频口碑与增长故事",
          nameEn: "Merchant Quotes & Case Guides",
          layoutZh: "视频加文章",
          layoutEn: "Videos + Stories",
          noteZh: "珊瑚浅粉底板展示商家真实视频评价与深度增长案例卡片。",
          noteEn: "Soft blush testimonial band presenting merchant video quotes and growth story thumbnails.",
          bounds: {
            desktop: { topPct: 72.65, heightPct: 16.53 },
            mobile: { topPct: 62.98, heightPct: 17.4 }
          }
        },
        {
          index: "06",
          nameZh: "深松绿转化幕与纯黑页脚",
          nameEn: "Pine CTA & Obsidian Footer",
          layoutZh: "绿幕加黑脚",
          layoutEn: "CTA + Dark Footer",
          noteZh: "圆角 #266A50 深松绿收尾横幅承接免费试用按钮，下方深邃纯黑页脚排布四列导航与品牌标。",
          noteEn: "Rounded deep pine-green conversion block anchored above a clean black 4-column footer.",
          bounds: {
            desktop: { topPct: 89.18, heightPct: 10.82 },
            mobile: { topPct: 80.38, heightPct: 19.62 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "loox-sec-01",
      index: "01",
      nameZh: "全大写标题与买家秀首屏",
      nameEn: "Bold Hero & Shopper Photo Strip",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/loox/sections/01-header.webp",
      noteZh: "桃粉底板上极简导航衔接粗黑大标题与真实买家竖版晒图带，一秒直击产品价值。",
      noteEn: "Warm blush header and uppercase hero headline anchored directly over real vertical shopper reviews."
    },
    {
      id: "loox-sec-02",
      index: "02",
      nameZh: "珊瑚粉图文评价能力双卡",
      nameEn: "Peach Review Collection Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1217px)",
      img: "/catalog/loox/sections/02-section.webp",
      noteZh: "扁平高辨识度珊瑚粉卡片配合清爽手机评价界面演示，直观传达自动邀评流程。",
      noteEn: "Flat coral-peach feature cards juxtaposing punchy copy with live mobile review widget previews."
    },
    {
      id: "loox-sec-03",
      index: "03",
      nameZh: "彩色电商工具集成徽标带",
      nameEn: "Colorful Tool Integration Row",
      selector: "<section>",
      bbox: "1440 × 580px (y: 5516px)",
      img: "/catalog/loox/sections/03-section.webp",
      noteZh: "居中高留白白底排布常用 Shopify 生态圆标，轻松建立无缝接入预期。",
      noteEn: "Centered crisp row of ecommerce ecosystem logos on airy whitespace."
    },
    {
      id: "loox-sec-04",
      index: "04",
      nameZh: "客户成功与响应指标模块",
      nameEn: "Support Metrics Split Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6096px)",
      img: "/catalog/loox/sections/04-section.webp",
      noteZh: "暖白画布以清晰大数字与卡片展示 24/7 客服响应与全球商户满意度。",
      noteEn: "Clean white band pairing bold response metrics with concise merchant-support proofs."
    },
    {
      id: "loox-sec-05",
      index: "05",
      nameZh: "媒体与平台信任徽标条",
      nameEn: "Trust Strip Banner",
      selector: "<section>",
      bbox: "1440 × 485px (y: 6975px)",
      img: "/catalog/loox/sections/05-section.webp",
      noteZh: "简洁横排权威合作与评价数背书条，过渡至商户视频区。",
      noteEn: "Compact horizontal trust strip bridging support proofs into customer testimonials."
    },
    {
      id: "loox-sec-06",
      index: "06",
      nameZh: "柔粉底商户证言视频标题区",
      nameEn: "Blush Merchant Testimonial Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7460px)",
      img: "/catalog/loox/sections/06-section.webp",
      noteZh: "柔和桃粉大底块承托真实店主推荐语与竖屏视频卡，温度感十足。",
      noteEn: "Soft blush canvas highlighting real merchant stories and portrait video cards."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔桃粉主画布",
      roleEn: "Warm Blush Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFF6F4",
      share: "52.5%"
    },
    {
      roleZh: "浅珊瑚次级底",
      roleEn: "Soft Peach Surface",
      cssVar: "--brand-surface",
      hex: "#FFEBE8",
      share: "6.3%"
    },
    {
      roleZh: "深松绿品牌焦点",
      roleEn: "Deep Pine Green Accent",
      cssVar: "--brand-accent",
      hex: "#266A50",
      share: "5.6%"
    },
    {
      roleZh: "珊瑚粉高亮卡面",
      roleEn: "Coral Feature Block",
      cssVar: "--brand-coral",
      hex: "#FFC8C1",
      share: "5.1%"
    },
    {
      roleZh: "浅紫罗兰穿插卡",
      roleEn: "Soft Lavender Accent",
      cssVar: "--brand-lavender",
      hex: "#E9E5FF",
      share: "5.0%"
    },
    {
      roleZh: "薄荷绿胶囊按钮",
      roleEn: "Mint Pill CTA Fill",
      cssVar: "--brand-mint",
      hex: "#9DCDB9",
      share: "2.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "800",
      lineHeight: "56px (1.00)",
      tracking: "-1.12px (-0.02em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; color: #141A17;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "40px (1.00)",
      tracking: "-0.75px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; color: #141A17;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; color: #574D4B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷绿全圆角主钮（Start free）",
      targetEn: "Mint Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 39px · padding: 0 20px",
      cssSnippet: "height: 39px; padding: 0 20px; border-radius: 9999px; background: #9DCDB9; color: #141A17; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "彩色双栏功能卡片",
      targetEn: "Rounded Colorblock Feature Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #FFC8C1 · padding: 40px",
      cssSnippet: "background: #FFC8C1; border-radius: 16px; padding: 40px; overflow: hidden;"
    },
    {
      targetZh: "桃粉吸顶极简导航栏",
      targetEn: "Blush Sticky Top Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · background: #FFF6F4",
      cssSnippet: "height: 72px; background: #FFF6F4; display: flex; align-items: center; justify-content: space-between;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷绿胶囊按钮（Start free）",
      targetEn: "Mint Solid Pill Button",
      restBg: "#9DCDB9",
      restBorder: "#9DCDB9",
      restColor: "#141A17",
      hoverBg: "#266A50",
      hoverBorder: "#266A50",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".loox-cta { background: #9DCDB9; color: #141A17; border-radius: 9999px; transition: all 200ms ease; }\n.loox-cta:hover { background: #266A50; color: #FFFFFF; }"
    },
    {
      targetZh: "深松绿实心行动按钮",
      targetEn: "Deep Pine Secondary Pill",
      restBg: "#266A50",
      restBorder: "#266A50",
      restColor: "#FFFFFF",
      hoverBg: "#003122",
      hoverBorder: "#003122",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".loox-pine-btn { background: #266A50; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.loox-pine-btn:hover { background: #003122; }"
    }
  ]
};
