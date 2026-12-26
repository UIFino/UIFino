import type { CatalogScrapedData } from "@/core/design-md";

export const chatwootScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.chatwoot.com/",
      desktopImg: "/catalog/chatwoot/pages/home-desktop.jpg",
      mobileImg: "/catalog/chatwoot/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂白极简导航顶栏",
          nameEn: "Frosted White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "61px 半透明毛玻璃顶栏，底端配 1px #EDEDF0 细线，左侧蓝圆标字标，右侧登录与亮蓝注册按钮。",
          noteEn: "61px frosted white navbar with 1px #EDEDF0 rule, blue Chatwoot mark left, and crisp Sign up CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.39 }
          }
        },
        {
          index: "02",
          nameZh: "晴空云海首屏与工作台",
          nameEn: "Cloud-Sky Hero & Inbox",
          layoutZh: "居中加界面",
          layoutEn: "Hero + App Mock",
          noteZh: "64px 紧凑负字距大标题居中排布，背景融入柔云蓝天摄影，下方嵌套高保真开源客服主界面。",
          noteEn: "64px tight-tracked display headline over cloud-sky photography above an interactive omnichannel inbox frame.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 14.4 },
            mobile: { topPct: 0.39, heightPct: 11.4 }
          }
        },
        {
          index: "03",
          nameZh: "AI 坐席与多渠道色带",
          nameEn: "Captain AI & Channel Bands",
          layoutZh: "粉紫薄荷带",
          layoutEn: "Color-Coded Bands",
          noteZh: "依次以柔雾紫（Captain AI）、浅天蓝（全渠道）与薄荷绿（电话）分色块拆解三大核心产品模块。",
          noteEn: "Distinct soft-violet (Captain AI), ice-blue (omnichannel), and mint (voice desk) bands structuring each pillar.",
          bounds: {
            desktop: { topPct: 15.03, heightPct: 43.97 },
            mobile: { topPct: 11.79, heightPct: 45.21 }
          }
        },
        {
          index: "04",
          nameZh: "自助帮助中心与生态墙",
          nameEn: "Help Center & Proof Grid",
          layoutZh: "卡片网格墙",
          layoutEn: "Cards + Social",
          noteZh: "暖黄点缀过渡至知识库指南、开发集成文档与真实开发者社区评价卡片。",
          noteEn: "Clean white cards detailing Help Center, API extensibility, and open-source community endorsements.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 26.5 },
            mobile: { topPct: 57.0, heightPct: 26.0 }
          }
        },
        {
          index: "05",
          nameZh: "暖黄转化带与站点页脚",
          nameEn: "Amber CTA & Footer Grid",
          layoutZh: "黄带加五列",
          layoutEn: "CTA + 5-Col Foot",
          noteZh: "亮暖黄（#FFCB47）转化横幅配深棕黑字，下方规整收束于清爽多列开源目录页脚。",
          noteEn: "Bold amber (#FFCB47) conversion banner with dark #3C2B10 ink closing into a 5-column directory footer.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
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
      url: "https://www.chatwoot.com/pricing",
      desktopImg: "/catalog/chatwoot/pages/pricing-desktop.webp",
      mobileImg: "/catalog/chatwoot/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂白极简导航顶栏",
          nameEn: "Frosted White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "跨路由维持 61px 半透明毛玻璃导航栏与统一注册动作。",
          noteEn: "Persistent 61px frosted header keeping pricing navigation effortless.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.93 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "四列云端方案定价卡片",
          nameEn: "4-Tier Cloud Plan Grid",
          layoutZh: "四等列卡片",
          layoutEn: "4-Col Tier Grid",
          noteZh: "并排展示 Hacker、Startups、Business 与 Enterprise 档位，亮蓝顶边突出推荐套餐。",
          noteEn: "Side-by-side Hacker, Startups, Business, and Enterprise plan cards accented by crisp #1875EE highlight.",
          bounds: {
            desktop: { topPct: 1.93, heightPct: 39.07 },
            mobile: { topPct: 0.87, heightPct: 49.13 }
          }
        },
        {
          index: "03",
          nameZh: "AI 附加包与问答目录",
          nameEn: "Captain Add-On & FAQs",
          layoutZh: "折叠问答带",
          layoutEn: "Add-On + FAQs",
          noteZh: "独立 Captain AI 附加包与常见计费问答后收束至清爽五列页脚。",
          noteEn: "Captain AI pricing card, expandable billing FAQs, and unified sitemap footer.",
          bounds: {
            desktop: { topPct: 41.0, heightPct: 59.0 },
            mobile: { topPct: 50.0, heightPct: 50.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.chatwoot.com/changelog",
      desktopImg: "/catalog/chatwoot/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/chatwoot/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂白极简导航顶栏",
          nameEn: "Frosted White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持一致的 61px 顶部结构，无缝串联产品页与版本迭代。",
          noteEn: "Consistent 61px translucent top header linking back to core product pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.6 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "双栏时间线版本日志流",
          nameEn: "Chronological Release Feed",
          layoutZh: "左日期右图文",
          layoutEn: "Date + Release",
          noteZh: "极简白底按时间倒序呈现产品功能发版截图、更新要点与版本号。",
          noteEn: "Clean editorial timeline pairing sticky release dates with crisp screenshots and version notes.",
          bounds: {
            desktop: { topPct: 0.6, heightPct: 91.4 },
            mobile: { topPct: 0.47, heightPct: 92.53 }
          }
        },
        {
          index: "03",
          nameZh: "清爽多列站点地图页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "五等列目录",
          layoutEn: "5-Col Footer",
          noteZh: "以低饱和浅灰细线收束至五列导航目录与开源社区入口。",
          noteEn: "Hairline-separated 5-column sitemap and community links anchoring the release log.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 93.0, heightPct: 7.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "chatwoot-sec-01",
      index: "01",
      nameZh: "61px 磨砂白单行顶栏",
      nameEn: "61px Frosted Light Navbar",
      selector: "<header>",
      bbox: "1440 × 61px (y: 0px)",
      img: "/catalog/chatwoot/sections/01-header.webp",
      noteZh: "半透明磨砂白顶栏配合 1px #EDEDF0 细底线，克制突出亮蓝 Sign up 按钮。",
      noteEn: "Translucent 61px navbar separated by a 1px #EDEDF0 rule and crisp #1875EE Sign up CTA."
    },
    {
      id: "chatwoot-sec-02",
      index: "02",
      nameZh: "晴空云海首屏与主工作台",
      nameEn: "Cloud-Sky Hero & Workspace",
      selector: "<div>",
      bbox: "1440 × 840px (y: 61px)",
      img: "/catalog/chatwoot/sections/02-div.webp",
      noteZh: "64px -0.045em 紧凑标题搭配蓝天柔云背景，直观展示多渠道工单界面。",
      noteEn: "Tight 64px headline over soft clouds framing the live open-source support console."
    },
    {
      id: "chatwoot-sec-03",
      index: "03",
      nameZh: "Captain AI 柔雾紫模块",
      nameEn: "Captain AI Violet Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1454px)",
      img: "/catalog/chatwoot/sections/03-section.webp",
      noteZh: "低饱和浅紫底带配合深靛紫字色（#2C1D52）直观呈现 AI 自动应答与知识库联动。",
      noteEn: "Muted lavender surface with deep #2C1D52 ink explaining Captain AI ticket resolution."
    },
    {
      id: "chatwoot-sec-04",
      index: "04",
      nameZh: "全渠道消息汇聚冰蓝带",
      nameEn: "Omnichannel Inbox Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3060px)",
      img: "/catalog/chatwoot/sections/04-section.webp",
      noteZh: "通过连线节点可视化网页、邮件、WhatsApp 等渠道汇入统一收件箱。",
      noteEn: "Clean node diagram illustrating multi-channel messages unifying into one shared inbox."
    },
    {
      id: "chatwoot-sec-05",
      index: "05",
      nameZh: "薄荷绿电话客服协作带",
      nameEn: "Voice Support Desk Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 4410px)",
      img: "/catalog/chatwoot/sections/05-div.webp",
      noteZh: "清爽薄荷绿主题色条区分语音支持能力，延续轻盈平实的圆角卡片体系。",
      noteEn: "Fresh mint highlight band introducing integrated voice desk workflows inside the inbox."
    },
    {
      id: "chatwoot-sec-06",
      index: "06",
      nameZh: "知识库自助服务主张带",
      nameEn: "Help Center Editorial Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5660px)",
      img: "/catalog/chatwoot/sections/06-section.webp",
      noteZh: "以极简排版呈现帮助中心文章编辑界面与自助检索降本成效。",
      noteEn: "Clean editorial band highlighting self-service Help Center authoring and deflection."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "81.1%" },
    { roleZh: "浅灰隔断与描边底", roleEn: "Cool Light Gray Surface", cssVar: "--brand-surface", hex: "#EDEDF0", share: "14.7%" },
    { roleZh: "深墨碳黑正文主色", roleEn: "Primary Charcoal Ink", cssVar: "--brand-ink", hex: "#1C2024", share: "1.4%" },
    { roleZh: "极浅灰白悬浮面板", roleEn: "Subtle Elevated Fill", cssVar: "--brand-elevated", hex: "#F7F8F9", share: "0.9%" },
    { roleZh: "深褐焦墨暗调横幅", roleEn: "Deep Espresso Contrast", cssVar: "--brand-dark", hex: "#1B1206", share: "0.7%" },
    { roleZh: "暖阳琥珀转化强调", roleEn: "Amber CTA Highlight", cssVar: "--brand-amber", hex: "#FFCB47", share: "0.5%" },
    { roleZh: "中灰辅助说明文字", roleEn: "Muted Slate Text", cssVar: "--brand-muted", hex: "#60646C", share: "0.4%" },
    { roleZh: "亮蔚蓝品牌主按钮", roleEn: "Brand Signal Blue", cssVar: "--brand-accent", hex: "#1875EE", share: "0.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Haskoy",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "700",
      lineHeight: "65.28px (1.02)",
      tracking: "-2.88px (-0.045em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1.02; letter-spacing: -0.045em; color: #1C2024;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Haskoy",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "700",
      lineHeight: "41.04px (1.08)",
      tracking: "-1.33px (-0.035em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 700; line-height: 1.08; letter-spacing: -0.035em; color: #1C2024;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #1C2024;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12.5px",
      weight: "400",
      lineHeight: "20px (1.60)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12.5px; font-weight: 400; line-height: 1.6; color: #1C2024;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮蔚蓝注册主按钮",
      targetEn: "Primary Blue CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px · bg: #1875EE",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 6px; background: #1875EE; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "61px 磨砂白顶栏",
      targetEn: "Frosted Light Header",
      radius: "0px",
      border: "1px solid #EDEDF0",
      shadow: "none",
      extra: "height: 61px · backdrop-filter: blur(16px)",
      cssSnippet: "height: 61px; background: rgba(255, 255, 255, 0.78); backdrop-filter: blur(16px) saturate(1.8); border-bottom: 1px solid #EDEDF0;"
    },
    {
      targetZh: "细灰框分色模块卡",
      targetEn: "Hairline Module Card",
      radius: "12px",
      border: "1px solid #E0E2E6",
      shadow: "none",
      extra: "bg: #FFFFFF / #F7F8F9",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E0E2E6; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮蔚蓝主按钮悬停",
      targetEn: "Primary Blue Button",
      restBg: "#1875EE",
      restBorder: "#1875EE",
      restColor: "#FFFFFF",
      hoverBg: "#086DE0",
      hoverBorder: "#086DE0",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cw-btn { background: #1875EE; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.cw-btn:hover { background: #086DE0; }"
    },
    {
      targetZh: "暖黄转化横幅按钮",
      targetEn: "Amber Banner Action",
      restBg: "#FFCB47",
      restBorder: "#FFCB47",
      restColor: "#1B1206",
      hoverBg: "#F5BC2E",
      hoverBorder: "#F5BC2E",
      hoverColor: "#1B1206",
      transition: "150ms ease",
      cssSnippet: ".cw-amber { background: #FFCB47; color: #1B1206; border-radius: 6px; transition: background-color 150ms ease; }\n.cw-amber:hover { background: #F5BC2E; }"
    }
  ]
};
