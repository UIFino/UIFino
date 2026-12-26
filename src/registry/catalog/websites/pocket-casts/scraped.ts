import type { CatalogScrapedData } from "@/core/design-md";

export const pocketCastsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1140px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://pocketcasts.com/",
      desktopImg: "/catalog/pocket-casts/pages/home-desktop.webp",
      mobileImg: "/catalog/pocket-casts/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白顶栏与红圆徽标",
          nameEn: "White Header & Red Emblem",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 87px（移动 76px），纯白底板左置高辨识红圆声波徽标，右配网页收听深灰按钮。",
          noteEn: "87px desktop (76px mobile) #FFFFFF navbar pairing the iconic red soundwave circle left with crisp nav links and a dark web-player button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.01 },
            mobile: { topPct: 0, heightPct: 1.13 }
          }
        },
        {
          index: "02",
          nameZh: "黑曜舞台与跨端播放器展示",
          nameEn: "Obsidian Hero & Platform Showcase",
          layoutZh: "深浅节奏流",
          layoutEn: "Dark + Light Flow",
          noteZh: "从 #121212 暗黑播放器大标题切入 #FFFFFF / #F7F9FA 清爽功能带，直观展示播客队列、剪辑静默与多端同步。",
          noteEn: "High-contrast #121212 'Beautifully designed.' hero giving way to clean #FFFFFF / #F7F9FA bands showing Trim Silence, Up Next, and cross-platform playback.",
          bounds: {
            desktop: { topPct: 2.01, heightPct: 69.22 },
            mobile: { topPct: 1.13, heightPct: 71.95 }
          }
        },
        {
          index: "03",
          nameZh: "权威媒体与听众口碑带",
          nameEn: "Press & Listener Testimonials",
          layoutZh: "居中金句带",
          layoutEn: "Quote Showcase",
          noteZh: "大字号引号标题搭配精炼媒体星评，突出产品长期积累的播客生态口碑。",
          noteEn: "Oversized editorial pull-quote section backed by press honors and listener ratings.",
          bounds: {
            desktop: { topPct: 71.23, heightPct: 16.19 },
            mobile: { topPct: 73.08, heightPct: 11.05 }
          }
        },
        {
          index: "04",
          nameZh: "多栏产品生态与下载页脚",
          nameEn: "Multi-Column App Footer",
          layoutZh: "多列黑底脚",
          layoutEn: "Dark Footer",
          noteZh: "清晰归类桌面端、移动端、手表与社区入口，底端收束于稳重产品页脚。",
          noteEn: "Structured footer organizing iOS, Android, Desktop, Web, Support, and Automattic brand links.",
          bounds: {
            desktop: { topPct: 87.42, heightPct: 12.58 },
            mobile: { topPct: 84.13, heightPct: 15.87 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/plans",
      url: "https://pocketcasts.com/plans",
      desktopImg: "/catalog/pocket-casts/pages/pricing-desktop.webp",
      mobileImg: "/catalog/pocket-casts/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白顶栏导航",
          nameEn: "Clean Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Navbar",
          noteZh: "复用首页 87px 纯白顶栏（移动 76px），保持全站无缝切换体验。",
          noteEn: "Consistent 87px desktop (76px mobile) white navigation bar shared across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.66 },
            mobile: { topPct: 0, heightPct: 1.03 }
          }
        },
        {
          index: "02",
          nameZh: "方案主标与订阅卡片组",
          nameEn: "Plans Hero & Tier Cards",
          layoutZh: "三卡并列排",
          layoutEn: "Tier Cards",
          noteZh: "明确区隔 Free、Plus 与 Patron 三档听众会员权益与价格周期。",
          noteEn: "Clear tier hero contrasting Free, Plus, and Patron memberships with annual/monthly toggles.",
          bounds: {
            desktop: { topPct: 1.66, heightPct: 19.5 },
            mobile: { topPct: 1.03, heightPct: 13.76 }
          }
        },
        {
          index: "03",
          nameZh: "Plus 与 Patron 专属权益",
          nameEn: "Plus & Patron Features",
          layoutZh: "图文特性带",
          layoutEn: "Feature Bands",
          noteZh: "逐段拆解书签、桌面应用、云存储与随机播放队列等高级音频功能。",
          noteEn: "Visual feature sections walking through Bookmarks, Folders, Up Next Shuffle, and Patron perks.",
          bounds: {
            desktop: { topPct: 21.16, heightPct: 31.26 },
            mobile: { topPct: 14.79, heightPct: 24.39 }
          }
        },
        {
          index: "04",
          nameZh: "完整权益对照表与页脚",
          nameEn: "Comparison Table & Footer",
          layoutZh: "表格加页脚",
          layoutEn: "Matrix + Footer",
          noteZh: "简洁勾选矩阵横向比对全系功能，下方平稳收束至标准产品页脚。",
          noteEn: "Crisp hairline feature matrix comparing every plan tier above the full multi-column footer.",
          bounds: {
            desktop: { topPct: 52.42, heightPct: 47.58 },
            mobile: { topPct: 39.18, heightPct: 60.82 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pc-sec-01",
      index: "01",
      nameZh: "红圆声波纯白顶栏",
      nameEn: "White Navbar & Red Mark",
      selector: "<header>",
      bbox: "1440 × 87px (y: 0px)",
      img: "/catalog/pocket-casts/sections/01-header.webp",
      noteZh: "87px 纯白顶栏以极高辨识红圆标志搭配深炭灰（#292B2E）网页收听主按钮。",
      noteEn: "87px pure-white navbar pairs the iconic red emblem with a compact #292B2E Listen on web action."
    },
    {
      id: "pc-sec-02",
      index: "02",
      nameZh: "黑曜播客播放器首屏",
      nameEn: "Obsidian Audio Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 87px)",
      img: "/catalog/pocket-casts/sections/02-div.webp",
      noteZh: "64px 紧凑无衬线白字悬于深黑 #121212 画布，突显精致彩色播客封面与原生音频控件。",
      noteEn: "Bold 64px white display type anchors a moody #121212 stage highlighting vibrant podcast cover art and player UI."
    },
    {
      id: "pc-sec-03",
      index: "03",
      nameZh: "媒体推荐金句聚焦带",
      nameEn: "Editorial Press Quote",
      selector: "<section>",
      bbox: "1440 × 700px (y: 3080px)",
      img: "/catalog/pocket-casts/sections/03-section.webp",
      noteZh: "大方留白托举高字重引号金句，塑造清晰可靠的音频产品信任感。",
      noteEn: "Generously spaced testimonial band spotlighting press praise and listener endorsements."
    },
    {
      id: "pc-sec-04",
      index: "04",
      nameZh: "全平台生态结构化页脚",
      nameEn: "Platform Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 544px (y: 3780px)",
      img: "/catalog/pocket-casts/sections/04-footer.webp",
      noteZh: "工整分列产品、下载平台、帮助与品牌信息，视觉重心平稳落地。",
      noteEn: "Clean multi-column footer organizing app downloads, help docs, and company links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--pc-canvas",
      hex: "#FFFFFF",
      share: "66.5%"
    },
    {
      roleZh: "冷雾灰辅助面",
      roleEn: "Cool Mist Surface",
      cssVar: "--pc-surface",
      hex: "#F7F9FA",
      share: "18.7%"
    },
    {
      roleZh: "黑曜播客舞台",
      roleEn: "Obsidian Hero Stage",
      cssVar: "--pc-dark",
      hex: "#121212",
      share: "14.5%"
    },
    {
      roleZh: "深炭主按钮底",
      roleEn: "Charcoal Action Button",
      cssVar: "--pc-btn",
      hex: "#292B2E",
      share: "0.5%"
    },
    {
      roleZh: "声波徽标珊瑚红",
      roleEn: "Broadcast Red Brand",
      cssVar: "--pc-red",
      hex: "#C82822",
      share: "0.5%"
    },
    {
      roleZh: "深墨正文字色",
      roleEn: "Primary Body Ink",
      cssVar: "--pc-ink",
      hex: "#1E1E1F",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Retina",
      freeAlternative: "Inter",
      size: "64px",
      weight: "700",
      lineHeight: "73.6px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Retina",
      freeAlternative: "Inter",
      size: "38.88px",
      weight: "700",
      lineHeight: "44.7px (1.15)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 38.88px; font-weight: 700; line-height: 1.15; color: #1E1E1F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro Text",
      freeAlternative: "Inter",
      size: "22px",
      weight: "400",
      lineHeight: "32px (1.45)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 22px; font-weight: 400; line-height: 1.45; letter-spacing: -0.02em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭灰网页收听按钮",
      targetEn: "Charcoal Web-Player CTA",
      radius: "8px",
      border: "1px solid #292B2E",
      shadow: "none",
      extra: "height: 47px · bg: #292B2E · ink: #FFFFFF",
      cssSnippet: "background: #292B2E; color: #FFFFFF; border: 1px solid #292B2E; border-radius: 8px; height: 47px; padding: 0 16px;"
    },
    {
      targetZh: "雾灰功能说明面板",
      targetEn: "Mist Feature Panel",
      radius: "16px",
      border: "1px solid #D7DDE3",
      shadow: "none",
      extra: "bg: #F7F9FA · 1140px container",
      cssSnippet: "background: #F7F9FA; border: 1px solid #D7DDE3; border-radius: 16px; padding: 32px;"
    },
    {
      targetZh: "播客专辑方正封面",
      targetEn: "Podcast Cover Art Frame",
      radius: "12px",
      border: "1px solid rgba(255,255,255,0.12)",
      shadow: "0 12px 32px rgba(0,0,0,0.28)",
      extra: "1:1 square artwork ratio",
      cssSnippet: "border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,0.28);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭主按钮（Listen on web）",
      targetEn: "Primary Charcoal Button",
      restBg: "#292B2E",
      restBorder: "#292B2E",
      restColor: "#FFFFFF",
      hoverBg: "#121212",
      hoverBorder: "#121212",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pc-btn { background: #292B2E; color: #FFFFFF; border-radius: 8px; transition: all 180ms ease; }\n.pc-btn:hover { background: #121212; }"
    },
    {
      targetZh: "播客红主题强调按钮",
      targetEn: "Broadcast Red Accent CTA",
      restBg: "#C82822",
      restBorder: "#C82822",
      restColor: "#FFFFFF",
      hoverBg: "#A81F1A",
      hoverBorder: "#A81F1A",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pc-accent { background: #C82822; color: #FFFFFF; border-radius: 8px; transition: all 180ms ease; }\n.pc-accent:hover { background: #A81F1A; }"
    }
  ]
};
