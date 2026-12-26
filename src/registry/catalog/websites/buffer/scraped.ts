import type { CatalogScrapedData } from "@/core/design-md";

export const bufferScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://buffer.com/",
      desktopImg: "/catalog/buffer/pages/home-desktop.webp",
      mobileImg: "/catalog/buffer/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖白通透品牌顶栏",
          nameEn: "Warm Ivory Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 73px，暖白 #FEFDFB 底栏左置 Buffer 叠层标、中列五项频道、右置薄荷绿 #B0EC9C 主按钮。",
          noteEn: "73px #FEFDFB header uniting the stacked Buffer mark, nav links, and a mint #B0EC9C primary button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与邮箱入口",
          nameEn: "Hero Headline & Capture",
          layoutZh: "居中大舞台",
          layoutEn: "Centered Hero",
          noteZh: "75.8px 紧凑 Stolzl 标题配居中邮箱启动条，两侧轻盈环绕粉彩社媒动态悬浮小卡。",
          noteEn: "75.8px tight-tracked Stolzl headline and centered email capture flanked by pastel floating post cards.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 10.27 },
            mobile: { topPct: 0.7, heightPct: 6.8 }
          }
        },
        {
          index: "03",
          nameZh: "柔彩核心特性卡片矩阵",
          nameEn: "Pastel Core Feature Cards",
          layoutZh: "双列彩卡阵",
          layoutEn: "2-Col Bento",
          noteZh: "薄荷绿、浅桃粉、柔薰衣草与暖琥珀圆角大卡分栏呈现发布、创作、互动与数据分析工作流。",
          noteEn: "Pastel mint, blush, lavender, and amber rounded cards detailing Publish, Create, Engage, and Analyze.",
          bounds: {
            desktop: { topPct: 11.2, heightPct: 30.8 },
            mobile: { topPct: 7.5, heightPct: 39.8 }
          }
        },
        {
          index: "04",
          nameZh: "深林绿 AI 助手与支持区",
          nameEn: "Dark AI Assistant & Support",
          layoutZh: "暗区加双列",
          layoutEn: "Dark + Split",
          noteZh: "整段切入 #213130 深林绿展示 AI 排期协同，随后回到暖白呈现真人客服团队与公开透明指标。",
          noteEn: "Dark #213130 AI assistant band transitioning back to #FEFDFB human support and open-company metrics.",
          bounds: {
            desktop: { topPct: 42, heightPct: 40 },
            mobile: { topPct: 47.3, heightPct: 32.7 }
          }
        },
        {
          index: "05",
          nameZh: "薄荷绿转化横幅与深绿页脚",
          nameEn: "Mint CTA Banner & Dark Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "高辨识度 #B0EC9C 薄荷绿圆角转化卡无缝衔接 #213130 深林绿多栏站点地图与社交图标。",
          noteEn: "Rounded #B0EC9C mint conversion banner seated directly above the deep #213130 multi-column footer.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://buffer.com/pricing",
      desktopImg: "/catalog/buffer/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/buffer/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖白通透品牌顶栏",
          nameEn: "Warm Ivory Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 73px，跨页面保持一致的暖白顶栏与薄荷绿快速注册入口。",
          noteEn: "73px consistent global header bar over the #FEFDFB pricing canvas.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "按渠道计费三档卡与对比表",
          nameEn: "3-Tier Cards & Feature Matrix",
          layoutZh: "三卡加矩阵",
          layoutEn: "3-Col + Matrix",
          noteZh: "Free / Essentials / Team 三档卡片配渠道数量滑块，下方展开清爽分组能力对账矩阵。",
          noteEn: "Free, Essentials, and Team cards paired with a channel slider and hairline feature comparison table.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 81.34 },
            mobile: { topPct: 0.91, heightPct: 65.91 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答折叠区",
          nameEn: "Pricing FAQs Section",
          layoutZh: "双列问答条",
          layoutEn: "FAQ Accordion",
          noteZh: "细灰横线整齐排布计费与团队权限常见问题。",
          noteEn: "Clean hairline FAQ accordion addressing billing and multi-channel permissions.",
          bounds: {
            desktop: { topPct: 82.05, heightPct: 9.02 },
            mobile: { topPct: 66.82, heightPct: 13.11 }
          }
        },
        {
          index: "04",
          nameZh: "深林绿多栏站点页脚",
          nameEn: "Dark Pine Sitemap Footer",
          layoutZh: "多列暗页脚",
          layoutEn: "Dark Footer",
          noteZh: "与首页保持一致的 #213130 深林绿五列导航页脚。",
          noteEn: "Consistent #213130 multi-column footer anchoring the pricing route.",
          bounds: {
            desktop: { topPct: 91.07, heightPct: 8.93 },
            mobile: { topPct: 79.93, heightPct: 20.07 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://buffer.com/changelog",
      desktopImg: "/catalog/buffer/pages/changelog-desktop.webp",
      mobileImg: "/catalog/buffer/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖白通透品牌顶栏",
          nameEn: "Warm Ivory Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 73px，保持全局一致的品牌标志与操作入口。",
          noteEn: "73px consistent global bar across changelog updates.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.51 },
            mobile: { topPct: 0, heightPct: 1.96 }
          }
        },
        {
          index: "02",
          nameZh: "日志头图与更新卡片流",
          nameEn: "Changelog Title & Stream",
          layoutZh: "单栏时间流",
          layoutEn: "Update Stream",
          noteZh: "清晰日期标签与柔绿配图卡片呈现最新 LinkedIn 提及、标签扩容与权限更新。",
          noteEn: "Structured release cards pairing date badges with crisp mint-tinted product previews.",
          bounds: {
            desktop: { topPct: 2.51, heightPct: 49.45 },
            mobile: { topPct: 1.96, heightPct: 47.49 }
          }
        },
        {
          index: "03",
          nameZh: "薄荷绿转化横幅与页脚",
          nameEn: "Mint CTA Banner & Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底部承接 Ready to grow with Buffer? 柔绿横幅与深林绿多栏页脚。",
          noteEn: "Closing #B0EC9C conversion banner above the full #213130 footer directory.",
          bounds: {
            desktop: { topPct: 51.96, heightPct: 48.04 },
            mobile: { topPct: 49.45, heightPct: 50.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "buffer-sec-01",
      index: "01",
      nameZh: "暖白通透品牌顶栏",
      nameEn: "Warm Ivory Header",
      selector: "<header>",
      bbox: "1440 × 73px (y: 0px)",
      img: "/catalog/buffer/sections/01-header.webp",
      noteZh: "实测高 73px，#FEFDFB 暖白底板上排列 Buffer 叠层标、简洁下拉导航与 10px 圆角薄荷绿主按钮。",
      noteEn: "Measured 73px #FEFDFB bar with stacked Buffer logo, nav links, and 10px-radius mint CTA button."
    },
    {
      id: "buffer-sec-02",
      index: "02",
      nameZh: "居中首屏与邮箱启动框",
      nameEn: "Centered Hero & Email Box",
      selector: "<div>",
      bbox: "1440 × 660px (y: 73px)",
      img: "/catalog/buffer/sections/02-div.webp",
      noteZh: "75.8px 紧字距 Stolzl 主标题配极简邮箱输入框与深绿主按钮，四周点缀柔彩悬浮动态小卡。",
      noteEn: "75.8px tight-tracked Stolzl title with inline email signup framed by pastel floating cards."
    },
    {
      id: "buffer-sec-03",
      index: "03",
      nameZh: "创作者规模背书横条",
      nameEn: "Creator Count Proof Strip",
      selector: "<section>",
      bbox: "1440 × 151px (y: 733px)",
      img: "/catalog/buffer/sections/03-section.webp",
      noteZh: "以柔和数字节奏呈现 473,289+ 创作者与品牌背书数据。",
      noteEn: "Clean typographic trust strip showcasing 473,289+ active creators and teams."
    },
    {
      id: "buffer-sec-04",
      index: "04",
      nameZh: "粉彩核心特性双列卡片",
      nameEn: "Pastel Core Feature Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 884px)",
      img: "/catalog/buffer/sections/04-section.webp",
      noteZh: "薄荷绿 #B0EC9C 与柔和粉紫圆角大卡内嵌真实产品排期面板与简洁功能标题。",
      noteEn: "Mint #B0EC9C and blush rounded cards framing real scheduling and publishing UI previews."
    },
    {
      id: "buffer-sec-05",
      index: "05",
      nameZh: "扩展能力柔彩拼块组",
      nameEn: "Extended Features Pastel Grid",
      selector: "<section>",
      bbox: "1440 × 669px (y: 2444px)",
      img: "/catalog/buffer/sections/05-section.webp",
      noteZh: "暖黄、浅青与淡紫卡片轻快错落，展示灵感板、落地页与多平台协作能力。",
      noteEn: "Playful amber, aqua, and lavender cards covering idea boards, start pages, and team approvals."
    },
    {
      id: "buffer-sec-06",
      index: "06",
      nameZh: "多社交渠道图标连接带",
      nameEn: "Social Channels Strip",
      selector: "<section>",
      bbox: "1440 × 194px (y: 3113px)",
      img: "/catalog/buffer/sections/06-section.webp",
      noteZh: "一排整齐的彩色社交平台方块徽章清晰直观展现全渠道接入范围。",
      noteEn: "Compact row of square rounded platform badges illustrating broad social network support."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局暖白纸感画布",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--brand-canvas",
      hex: "#FEFDFB",
      share: "68%"
    },
    {
      roleZh: "深林绿文字与页脚底",
      roleEn: "Deep Pine Ink & Footer",
      cssVar: "--brand-ink",
      hex: "#213130",
      share: "12%"
    },
    {
      roleZh: "品牌薄荷绿焦点色",
      roleEn: "Signature Mint Accent",
      cssVar: "--brand-accent",
      hex: "#B0EC9C",
      share: "5%"
    },
    {
      roleZh: "柔彩卡片暖琥珀",
      roleEn: "Pastel Amber Card",
      cssVar: "--brand-amber",
      hex: "#FFD88A",
      share: "3.5%"
    },
    {
      roleZh: "柔彩卡片浅桃粉",
      roleEn: "Pastel Blush Card",
      cssVar: "--brand-blush",
      hex: "#F3BDFF",
      share: "3%"
    },
    {
      roleZh: "柔彩卡片冰薄荷青",
      roleEn: "Pastel Aqua Card",
      cssVar: "--brand-aqua",
      hex: "#9FEAE2",
      share: "2.5%"
    },
    {
      roleZh: "细线浅米边框色",
      roleEn: "Soft Beige Border",
      cssVar: "--brand-border",
      hex: "#E4E3DD",
      share: "6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Stolzl",
      freeAlternative: "Plus Jakarta Sans",
      size: "75.8px",
      weight: "400",
      lineHeight: "83.4px (1.10)",
      tracking: "-1.516px (-0.02em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 76px; font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; color: #213130;'
    },
    {
      level: "H3 Eyebrow",
      detectedFamily: "Figtree",
      freeAlternative: "Figtree",
      size: "15.5px",
      weight: "500",
      lineHeight: "21.7px (1.40)",
      tracking: "0.97px (0.06em)",
      cssSnippet: 'font-family: "Figtree", system-ui, sans-serif; font-size: 15.5px; font-weight: 500; line-height: 1.4; letter-spacing: 0.06em; color: #337047;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Figtree",
      freeAlternative: "Figtree",
      size: "18px",
      weight: "400",
      lineHeight: "25.2px (1.40)",
      tracking: "0.12px",
      cssSnippet: 'font-family: "Figtree", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: 0.006em; color: #213130;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷绿主行动按钮",
      targetEn: "Mint Primary Action Button",
      radius: "10px",
      border: "1px solid #B0EC9C",
      shadow: "none",
      extra: "height: 55px · padding: 0 28px",
      cssSnippet: "height: 55px; padding: 0 28px; border-radius: 10px; background: #B0EC9C; color: #213130; border: 1px solid #B0EC9C; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "柔彩特性大圆角卡片",
      targetEn: "Pastel Feature Card",
      radius: "16px",
      border: "1px solid #E4E3DD",
      shadow: "none",
      extra: "background: #B0EC9C / #FFD88A / #F3BDFF",
      cssSnippet: "border-radius: 16px; border: 1px solid #E4E3DD; padding: 32px; overflow: hidden;"
    },
    {
      targetZh: "暖白无阴影吸顶顶栏",
      targetEn: "Flat Ivory Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 73px · background: #FEFDFB",
      cssSnippet: "height: 73px; background: #FEFDFB; max-width: 1200px; margin: 0 auto;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷绿主操作按钮（Get started / Learn more）",
      targetEn: "Mint Primary Action Button",
      restBg: "#B0EC9C",
      restBorder: "#B0EC9C",
      restColor: "#213130",
      hoverBg: "#9EE588",
      hoverBorder: "#9EE588",
      hoverColor: "#213130",
      transition: "150ms ease-out",
      cssSnippet: ".buffer-cta { background: #B0EC9C; color: #213130; border-radius: 10px; transition: background-color 150ms ease-out; }\n.buffer-cta:hover { background: #9EE588; }"
    },
    {
      targetZh: "深林绿描边与导航次按钮",
      targetEn: "Deep Pine Secondary Button",
      restBg: "#FEFDFB",
      restBorder: "#E4E3DD",
      restColor: "#213130",
      hoverBg: "#F1F0EE",
      hoverBorder: "#D0CFC7",
      hoverColor: "#213130",
      transition: "150ms ease-out",
      cssSnippet: ".buffer-sec-btn { background: #FEFDFB; border: 1px solid #E4E3DD; color: #213130; border-radius: 10px; transition: all 150ms ease-out; }\n.buffer-sec-btn:hover { background: #F1F0EE; }"
    }
  ]
};
