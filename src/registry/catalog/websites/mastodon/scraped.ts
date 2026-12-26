import type { CatalogScrapedData } from "@/core/design-md";

export const mastodonScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://joinmastodon.org/",
      desktopImg: "/catalog/mastodon/pages/home-desktop.webp",
      mobileImg: "/catalog/mastodon/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深梅顶部导航栏",
          nameEn: "Plum Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 120px（移动 90px），透明叠于深梅黑首屏，左右排布长毛象徽标与简洁入口。",
          noteEn: "120px desktop / 90px mobile header uniting the elephant wordmark with clean navigation links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "插画首屏与功能带",
          nameEn: "Hero & Features Stack",
          layoutZh: "插画加交替",
          layoutEn: "Hero + Zigzag",
          noteZh: "深梅插画首屏搭配靛蓝加入按钮，随后展开四组左右交替时间线、受众、审核与创意功能。",
          noteEn: "Deep plum mascot hero transitioning into four alternating white bands covering timelines and moderation.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 44.72 },
            mobile: { topPct: 0.85, heightPct: 41.05 }
          }
        },
        {
          index: "03",
          nameZh: "四大核心理念列",
          nameEn: "Why Mastodon Row",
          layoutZh: "四等列图标",
          layoutEn: "4-Col Pillars",
          noteZh: "浅灰带整齐呈现去中心化、开源、非商业出售与互联互通四大支柱。",
          noteEn: "Clean #F6F6F6 strip outlining Decentralized, Open Source, Not for Sale, and Interoperable pillars.",
          bounds: {
            desktop: { topPct: 46.32, heightPct: 9.35 },
            mobile: { topPct: 41.9, heightPct: 6.71 }
          }
        },
        {
          index: "04",
          nameZh: "社区用户口碑评价",
          nameEn: "User Testimonials",
          layoutZh: "三列评价卡",
          layoutEn: "Quote Grid",
          noteZh: "展示真实创作者、记者与普通用户的社区体验反馈卡片。",
          noteEn: "Balanced testimonial cards highlighting authentic voices across journalism and indie communities.",
          bounds: {
            desktop: { topPct: 55.67, heightPct: 12.56 },
            mobile: { topPct: 48.61, heightPct: 10.52 }
          }
        },
        {
          index: "05",
          nameZh: "独立资助与支持墙",
          nameEn: "Independent & Sponsors",
          layoutZh: "插画加徽标",
          layoutEn: "Globe + Logos",
          noteZh: "手绘地球插画传递独立非营利承诺，下方展示赞助机构徽标矩阵。",
          noteEn: "Illustrated globe affirming independence above a crisp grid of supporting foundations and sponsors.",
          bounds: {
            desktop: { topPct: 68.23, heightPct: 24.34 },
            mobile: { topPct: 59.13, heightPct: 27.85 }
          }
        },
        {
          index: "06",
          nameZh: "深梅多列页脚",
          nameEn: "Plum Directory Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "与首屏首尾呼应的深梅黑底多列导航，覆盖产品、资源与组织信息。",
          noteEn: "Deep plum footer echoing the hero framing across Product, Resources, and Company columns.",
          bounds: {
            desktop: { topPct: 92.57, heightPct: 7.43 },
            mobile: { topPct: 86.98, heightPct: 13.02 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mastodon-sec-01",
      index: "01",
      nameZh: "深梅顶部导航栏",
      nameEn: "Plum Top Header",
      selector: "<header>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/mastodon/sections/01-header.webp",
      noteZh: "宽敞 120px 透明顶栏凸显长毛象标志与清爽右对齐菜单。",
      noteEn: "Generous 120px transparent header framing the Mastodon logo and concise link list."
    },
    {
      id: "mastodon-sec-02",
      index: "02",
      nameZh: "深梅插画主视觉",
      nameEn: "Illustrated Hero Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 120px)",
      img: "/catalog/mastodon/sections/02-section.webp",
      noteZh: "标志性紫黑长毛象角色插画搭配高辨识度 68px 粗体标题。",
      noteEn: "Signature mascot illustration paired with punchy 68px ExtraBold Manrope display copy."
    },
    {
      id: "mastodon-sec-03",
      index: "03",
      nameZh: "四大开源价值列",
      nameEn: "Four Core Pillars",
      selector: "<section>",
      bbox: "1440 × 703px (y: 3485px)",
      img: "/catalog/mastodon/sections/03-section.webp",
      noteZh: "四等列线框图标简洁归纳去中心化与开放互联优势。",
      noteEn: "Clean four-column icon grid communicating decentralization and interoperability clearly."
    },
    {
      id: "mastodon-sec-04",
      index: "04",
      nameZh: "社区真实口碑墙",
      nameEn: "Community Quote Wall",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4188px)",
      img: "/catalog/mastodon/sections/04-section.webp",
      noteZh: "整齐圆角头像与轻盈灰底卡片汇聚社区成员原声。",
      noteEn: "Balanced quote cards pairing rounded avatars with candid community testimonials."
    },
    {
      id: "mastodon-sec-05",
      index: "05",
      nameZh: "独立地球插画带",
      nameEn: "Independent Globe Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5133px)",
      img: "/catalog/mastodon/sections/05-section.webp",
      noteZh: "富有亲和力的手绘地球插画强化非商业独立承诺。",
      noteEn: "Approachable illustrated globe spotlighting independent stewardship and open governance."
    },
    {
      id: "mastodon-sec-06",
      index: "06",
      nameZh: "深梅多列导航页脚",
      nameEn: "Plum Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 559px (y: 6964px)",
      img: "/catalog/mastodon/sections/06-footer.webp",
      noteZh: "深梅黑底四列目录与首屏形成完整首尾包裹节奏。",
      noteEn: "Deep plum footer closing the page with strong tonal symmetry and crisp white links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "58.5%"
    },
    {
      roleZh: "浅灰交替带",
      roleEn: "Light Band Surface",
      cssVar: "--bg-muted",
      hex: "#F6F6F6",
      share: "33.2%"
    },
    {
      roleZh: "深梅首尾底",
      roleEn: "Deep Plum Frame",
      cssVar: "--bg-plum",
      hex: "#150118",
      share: "7.5%"
    },
    {
      roleZh: "品牌靛蓝主色",
      roleEn: "Mastodon Indigo",
      cssVar: "--accent-indigo",
      hex: "#6364FF",
      share: "0.8%"
    },
    {
      roleZh: "浅紫副文点缀",
      roleEn: "Soft Lilac Text",
      cssVar: "--text-lilac",
      hex: "#BD8DC8",
      share: "text"
    },
    {
      roleZh: "细线描边灰",
      roleEn: "Hairline Grey",
      cssVar: "--border-grey",
      hex: "#D4D4D4",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "68px",
      weight: "800",
      lineHeight: "75px",
      tracking: "-0.02em",
      cssSnippet: "font: 800 68px/75px 'Manrope', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "50px",
      weight: "800",
      lineHeight: "55px",
      tracking: "-0.015em",
      cssSnippet: "font: 800 50px/55px 'Manrope', sans-serif; letter-spacing: -0.015em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "42px",
      weight: "800",
      lineHeight: "55px",
      tracking: "-0.01em",
      cssSnippet: "font: 800 42px/55px 'Manrope', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "22px",
      weight: "450",
      lineHeight: "30px",
      tracking: "0.01em",
      cssSnippet: "font: 400 22px/30px 'Manrope', sans-serif; letter-spacing: 0.01em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主操作靛蓝按钮",
      targetEn: "Primary Indigo CTA",
      radius: "6px",
      border: "2px solid #6364FF",
      shadow: "none",
      extra: "height: 64px; padding: 0 24px",
      cssSnippet: "height: 64px; padding: 0 24px; border-radius: 6px; background: #6364FF; color: #FFFFFF;"
    },
    {
      targetZh: "透明顶栏导航",
      targetEn: "Hero Overlay Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 120px",
      cssSnippet: "height: 120px; background: transparent;"
    },
    {
      targetZh: "用户评价卡片",
      targetEn: "Testimonial Card",
      radius: "8px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "background: #F6F6F6",
      cssSnippet: "background: #F6F6F6; border: 1px solid #D4D4D4; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "加入社区主按钮",
      targetEn: "Join CTA Button",
      restBg: "#6364FF",
      restBorder: "2px solid #6364FF",
      restColor: "#FFFFFF",
      hoverBg: "#5253E5",
      hoverBorder: "2px solid #5253E5",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease, border-color 0.15s ease",
      cssSnippet: ".btn-join:hover { background: #5253E5; border-color: #5253E5; }"
    },
    {
      targetZh: "次级线框按钮",
      targetEn: "Outline Action Button",
      restBg: "transparent",
      restBorder: "2px solid #6364FF",
      restColor: "#5253E5",
      hoverBg: "#6364FF",
      hoverBorder: "2px solid #6364FF",
      hoverColor: "#FFFFFF",
      transition: "color 0.15s ease, background-color 0.15s ease",
      cssSnippet: ".btn-outline:hover { background: #6364FF; color: #FFFFFF; }"
    }
  ]
};
