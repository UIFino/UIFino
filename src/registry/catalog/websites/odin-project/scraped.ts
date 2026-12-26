import type { CatalogScrapedData } from "@/core/design-md";

export const odinProjectScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.theodinproject.com/",
      desktopImg: "/catalog/odin-project/pages/home-desktop.webp",
      mobileImg: "/catalog/odin-project/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽顶栏导航",
          nameEn: "Clean Header Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "左侧维京徽标与品牌字标，右侧导航链接与深青绿“Get Started”按钮。",
          noteEn: "Left Viking crest wordmark balanced by concise links and a teal Get Started button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.44 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "居中主标与等距插画",
          nameEn: "Hero & Isometric Art",
          layoutZh: "标题接插画",
          layoutEn: "Hero + Iso Art",
          noteZh: "60px 标题嵌暖金棕重点词，配白底描边按钮与全幅温暖等距学习路径插画。",
          noteEn: "60px headline with warm gold accent above a bordered button and wide isometric art banner.",
          bounds: {
            desktop: { topPct: 1.44, heightPct: 23.12 },
            mobile: { topPct: 1.0, heightPct: 10.0 }
          }
        },
        {
          index: "03",
          nameZh: "三步学习法说明区",
          nameEn: "How It Works Trio",
          layoutZh: "三等列图文",
          layoutEn: "3-Col Steps",
          noteZh: "Learn / Build / Connect 三列插画与简洁导读阐明开源自学路径。",
          noteEn: "Learn, Build, and Connect columns with line illustrations outlining the study path.",
          bounds: {
            desktop: { topPct: 24.56, heightPct: 13.88 },
            mobile: { topPct: 11.0, heightPct: 17.5 }
          }
        },
        {
          index: "04",
          nameZh: "九宫格全栈课程矩阵",
          nameEn: "Curriculum Badge Grid",
          layoutZh: "三乘三网格",
          layoutEn: "3x3 Badge Grid",
          noteZh: "浅灰背景上排布 HTML/CSS、JavaScript、数据库、Node、React 等圆形徽章卡。",
          noteEn: "Neutral #F3F4F6 band displaying 9 track cards from HTML/CSS to Node, React, and Rails.",
          bounds: {
            desktop: { topPct: 38.44, heightPct: 28.06 },
            mobile: { topPct: 28.5, heightPct: 34.5 }
          }
        },
        {
          index: "05",
          nameZh: "学员成功故事双栏",
          nameEn: "Alumni Success Stories",
          layoutZh: "二乘二证言",
          layoutEn: "2x2 Quotes",
          noteZh: "圆形头像搭配转行工程师真实反馈，底部附更多故事入口。",
          noteEn: "Circular portraits paired with career-switcher stories and an archive link.",
          bounds: {
            desktop: { topPct: 66.5, heightPct: 15.5 },
            mobile: { topPct: 63.0, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "开源赞助引导横幅",
          nameEn: "Support Us Band",
          layoutZh: "居中双按钮",
          layoutEn: "Support CTA",
          noteZh: "精炼文案感谢开源赞助者，并列“Learn more”与深青“Donate now”双按钮。",
          noteEn: "Grateful open-source pledge pairing a subtle Learn more button with a teal Donate CTA.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 8.91 },
            mobile: { topPct: 81.0, heightPct: 7.17 }
          }
        },
        {
          index: "07",
          nameZh: "四列开源导航页脚",
          nameEn: "Open-Source Footer",
          layoutZh: "多列导航底",
          layoutEn: "Nav Footer",
          noteZh: "左侧维京徽标与 GitHub/Discord 图标，右侧分列关于、指南、支持与法律条款。",
          noteEn: "Left brand lockup and social icons paired with About, Support, Guides, and Legal columns.",
          bounds: {
            desktop: { topPct: 90.91, heightPct: 9.09 },
            mobile: { topPct: 88.17, heightPct: 11.83 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "odin-sec-01",
      index: "01",
      nameZh: "首屏主标题与等距插画",
      nameEn: "Hero Headline & Iso Art",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/odin-project/sections/01-header.webp",
      noteZh: "暖金棕重点词提亮居中标题，下方衔接细腻低饱和全栈学习等距插画。",
      noteEn: "Warm gold emphasis centers the headline above the bespoke isometric learning illustration."
    },
    {
      id: "odin-sec-02",
      index: "02",
      nameZh: "简洁多列开源页脚",
      nameEn: "Multi-Column OSS Footer",
      selector: "<footer>",
      bbox: "1440 × 405px (y: 4051px)",
      img: "/catalog/odin-project/sections/02-footer.webp",
      noteZh: "清爽白底页脚呈现维京标识、开源社区图标与四栏结构化导航。",
      noteEn: "Airy white footer combining the Viking crest, community icons, and four clean link columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和浅灰底",
      roleEn: "Alabaster Canvas",
      cssVar: "--bg-canvas",
      hex: "#F9FAFB",
      share: "41.2%"
    },
    {
      roleZh: "纯白卡片面",
      roleEn: "Card White",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "30.7%"
    },
    {
      roleZh: "中性分隔带",
      roleEn: "Track Band Gray",
      cssVar: "--bg-elevated",
      hex: "#F3F4F6",
      share: "27.9%"
    },
    {
      roleZh: "深青绿主色",
      roleEn: "Brand Teal",
      cssVar: "--color-accent",
      hex: "#00786F",
      share: "0.5%"
    },
    {
      roleZh: "暖金棕强调",
      roleEn: "Ochre Gold Accent",
      cssVar: "--color-gold",
      hex: "#A9792B",
      share: "1.2%"
    },
    {
      roleZh: "深石板标题",
      roleEn: "Slate Heading Ink",
      cssVar: "--color-ink",
      hex: "#1E2939",
      share: "3.1%"
    },
    {
      roleZh: "正文灰墨水",
      roleEn: "Body Slate Muted",
      cssVar: "--color-muted",
      hex: "#4A5565",
      share: "4.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "500",
      lineHeight: "60px",
      tracking: "-3px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 60px; font-weight: 500; line-height: 1; letter-spacing: -0.05em;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "500",
      lineHeight: "36px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 30px; font-weight: 500; line-height: 1.2;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 400; line-height: 1.43;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局白底描边钮",
      targetEn: "Primary Outline Button",
      radius: "6px",
      border: "1px solid #D1D5DC",
      shadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
      extra: "height: 50px; padding: 0 24px",
      cssSnippet:
        "height: 50px; padding: 0 24px; border-radius: 6px; background: #FFFFFF; color: #364153; border: 1px solid #D1D5DC; box-shadow: 0 1px 2px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "深青绿主行动钮",
      targetEn: "Teal Action Button",
      radius: "6px",
      border: "0px none",
      shadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
      extra: "height: 40px; padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 6px; background: #00786F; color: #FFFFFF; border: none;"
    },
    {
      targetZh: "课程轨道徽章卡",
      targetEn: "Course Track Card",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "0px 1px 3px rgba(0, 0, 0, 0.06)",
      extra: "container-max: 1200px",
      cssSnippet:
        "border-radius: 8px; border: 1px solid #E5E7EB; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "白底课程主按钮",
      targetEn: "Curriculum Outline Button",
      restBg: "#FFFFFF",
      restBorder: "1px solid #D1D5DC",
      restColor: "#364153",
      hoverBg: "#F3F4F6",
      hoverBorder: "1px solid #99A1AF",
      hoverColor: "#101828",
      transition: "all 0.15s ease",
      cssSnippet: ".btn-curriculum:hover { background: #F3F4F6; border-color: #99A1AF; color: #101828; }"
    },
    {
      targetZh: "深青绿行动按钮",
      targetEn: "Teal Primary Button",
      restBg: "#00786F",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#005F58",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-teal:hover { background: #005F58; color: #FFFFFF; }"
    }
  ]
};
