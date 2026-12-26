import type { CatalogScrapedData } from "@/core/design-md";

export const clueAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://helloclue.com/",
      desktopImg: "/catalog/clue-app/pages/home-desktop.webp",
      mobileImg: "/catalog/clue-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "促销公告条与白色顶栏",
          nameEn: "Promo Strip & White Navbar",
          layoutZh: "双层红白栏",
          layoutEn: "Strip + Bar",
          noteZh: "合计高度 147px（移动 132px），顶部亮朱红（#E03336）活动横幅衔接纯白导航条、红色 Clue 花瓣标与紧凑菜单。",
          noteEn: "147px desktop (132px mobile) header pairing a #E03336 promo announcement strip with a crisp white navbar and crimson Clue mark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.47 },
            mobile: { topPct: 0, heightPct: 1.61 }
          }
        },
        {
          index: "02",
          nameZh: "酒红大标首屏与女性实景图",
          nameEn: "Crimson Hero & App Portrait",
          layoutZh: "左文右人像",
          layoutEn: "2-Col Hero",
          noteZh: "左栏 72px TT Commons 常规字重深酒红（#A80014）主标题配朱红胶囊主钮与评分星级，右栏圆角暖调人像叠加手机 UI 界面。",
          noteEn: "Left 72px deep crimson (#A80014) headline with vermilion pill CTA and ratings beside a warm portrait and live app mockup.",
          bounds: {
            desktop: { topPct: 2.47, heightPct: 11.69 },
            mobile: { topPct: 1.61, heightPct: 7.3 }
          }
        },
        {
          index: "03",
          nameZh: "暖腮红功能清单与四步卡",
          nameEn: "Blush Feature Overview",
          layoutZh: "双栏图示格",
          layoutEn: "2-Col Features",
          noteZh: "在 #FAF6F4 暖腮红白底上居中大标，下方双列紧凑展示周期追踪、症状预测、科学解读等圆点图文项。",
          noteEn: "Soft #FAF6F4 blush surface arranging core cycle tracking, symptom logging, and insight items in a balanced two-column layout.",
          bounds: {
            desktop: { topPct: 14.16, heightPct: 13.03 },
            mobile: { topPct: 8.91, heightPct: 16.17 }
          }
        },
        {
          index: "04",
          nameZh: "权威媒体单色背书横条",
          nameEn: "Press Logos Strip",
          layoutZh: "单行徽标条",
          layoutEn: "Logo Strip",
          noteZh: "高度 132px，居中排布 Bloomberg、TechCrunch、Glamour 等浅灰单色出版徽标，克制过渡到隐私板块。",
          noteEn: "132px horizontal band hosting muted monochrome press marks (Bloomberg, TechCrunch, Glamour) before the crimson privacy block.",
          bounds: {
            desktop: { topPct: 27.19, heightPct: 2.22 },
            mobile: { topPct: 25.08, heightPct: 2.05 }
          }
        },
        {
          index: "05",
          nameZh: "酒红隐私保护盾牌通栏",
          nameEn: "Crimson Privacy Guarantee Band",
          layoutZh: "左文右徽章",
          layoutEn: "Red Split Band",
          noteZh: "全幅深酒红（#A80014）色块强调欧盟 GDPR 隐私承诺，右侧以纯白扁平盾牌锁标形成强烈信任视觉锚点。",
          noteEn: "Full-bleed #A80014 crimson slab highlighting European data privacy protection paired with crisp white padlock iconography.",
          bounds: {
            desktop: { topPct: 29.41, heightPct: 7.41 },
            mobile: { topPct: 27.13, heightPct: 9.05 }
          }
        },
        {
          index: "06",
          nameZh: "科研合作彩绘插画与红带",
          nameEn: "Science Gap & Global Reach",
          layoutZh: "插画加双色带",
          layoutEn: "Art + Red Band",
          noteZh: "浅天蓝（#EBF1FF）底上呈现学术合作图标与全球女性健康研究使命，紧接第二条朱红全球用户规模通栏。",
          noteEn: "Pale sky-blue (#EBF1FF) research showcase leading into a vermilion global trust banner highlighting 190+ countries.",
          bounds: {
            desktop: { topPct: 36.82, heightPct: 18.47 },
            mobile: { topPct: 36.18, heightPct: 10.87 }
          }
        },
        {
          index: "07",
          nameZh: "双档订阅方案与模式切换",
          nameEn: "Free vs Plus Plan Cards",
          layoutZh: "双列对比卡",
          layoutEn: "2-Col Pricing",
          noteZh: "Free 与 Clue Plus 双卡并列于暖白底板，红边线勾勒主推付费卡并配对比勾选列表，下方衔接薄荷绿（#E9F7F4）多模式体验卡。",
          noteEn: "Side-by-side Free and Clue Plus cards with crisp red accent framing above a mint-green (#E9F7F4) tracking modes showcase.",
          bounds: {
            desktop: { topPct: 55.29, heightPct: 29.71 },
            mobile: { topPct: 47.05, heightPct: 38.95 }
          }
        },
        {
          index: "08",
          nameZh: "暖腮红女性团队与多栏页脚",
          nameEn: "Team Story & Sitemap Footer",
          layoutZh: "暖底多列脚",
          layoutEn: "Blush Footer",
          noteZh: "回归 #FAF6F4 暖腮红底收束创始人及医疗顾问背书、红色 Clue 标志、五组简洁链接、双端下载标与社媒图标。",
          noteEn: "Warm #FAF6F4 closing section uniting the Clue wordmark, 5 structured link columns, app store badges, and social links.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "clue-app-sec-01",
      index: "01",
      nameZh: "促销公告条与白色导航栏",
      nameEn: "Promo Strip & White Header",
      selector: "<header>",
      bbox: "1440 × 147px (y: 0px)",
      img: "/catalog/clue-app/sections/01-header.webp",
      noteZh: "朱红（#E03336）促销条与纯白导航层双层叠合，底部以 1px #E9E8E7 浅灰线利落界定首屏起点。",
      noteEn: "Two-tier header pairing a #E03336 promo strip over a clean white navbar with a 1px #E9E8E7 bottom divider."
    },
    {
      id: "clue-app-sec-02",
      index: "02",
      nameZh: "酒红主标首屏与女性实景",
      nameEn: "Crimson Headline Hero Stage",
      selector: "<section>",
      bbox: "1440 × 694px (y: 147px)",
      img: "/catalog/clue-app/sections/02-section.webp",
      noteZh: "72px 常规字重酒红标题（#A80014）搭配暖调女性人像与实机 UI，兼顾科学可信度与亲和力。",
      noteEn: "72px regular-weight #A80014 headline balanced with joyful portrait photography and clean mobile app preview."
    },
    {
      id: "clue-app-sec-03",
      index: "03",
      nameZh: "暖腮红核心功能概览双列",
      nameEn: "Blush Feature Overview Grid",
      selector: "<section>",
      bbox: "1440 × 774px (y: 841px)",
      img: "/catalog/clue-app/sections/03-section.webp",
      noteZh: "轻柔 #FAF6F4 底板上以彩色功能圆点与精炼短句组织日常记录、趋势预测与百科科普。",
      noteEn: "Soft #FAF6F4 backdrop organizing period, mood, and science insights into crisp icon-led rows."
    },
    {
      id: "clue-app-sec-04",
      index: "04",
      nameZh: "权威媒体浅灰徽标横条",
      nameEn: "Monochrome Press Logo Strip",
      selector: "<section>",
      bbox: "1440 × 132px (y: 1615px)",
      img: "/catalog/clue-app/sections/04-section.webp",
      noteZh: "132px 紧凑留白带集中排布知名商业与时尚媒体标识，克制无喧嚣色块。",
      noteEn: "132px understated press strip displaying muted monochrome media wordmarks centered across the grid."
    },
    {
      id: "clue-app-sec-05",
      index: "05",
      nameZh: "酒红隐私保护声明通栏",
      nameEn: "Crimson Data Privacy Band",
      selector: "<section>",
      bbox: "1440 × 440px (y: 1747px)",
      img: "/catalog/clue-app/sections/05-section.webp",
      noteZh: "深酒红（#A80014）满幅底色承载反白 GDPR 承诺文案与清晰锁形盾牌图示，对比度极为突出。",
      noteEn: "Full-bleed #A80014 block highlighting GDPR privacy commitments with bold white shield iconography."
    },
    {
      id: "clue-app-sec-06",
      index: "06",
      nameZh: "科研使命与浅蓝科普区块",
      nameEn: "Science Mission Showcase",
      selector: "<section>",
      bbox: "1440 × 583px (y: 2187px)",
      img: "/catalog/clue-app/sections/06-section.webp",
      noteZh: "清透 #EBF1FF 天蓝过渡带以扁平彩绘符号拆解女性健康科研合作进展。",
      noteEn: "Airy #EBF1FF blue tint introducing clinical research partnerships with clean geometric spot illustrations."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "43.5%"
    },
    {
      roleZh: "暖腮红辅助区块底",
      roleEn: "Warm Blush Surface",
      cssVar: "--brand-surface",
      hex: "#FAF6F4",
      share: "27.4%"
    },
    {
      roleZh: "清透薄荷绿模式卡底",
      roleEn: "Fresh Mint Mode Surface",
      cssVar: "--brand-mint",
      hex: "#E9F7F4",
      share: "14.0%"
    },
    {
      roleZh: "深酒红品牌权威主色",
      roleEn: "Deep Crimson Brand Primary",
      cssVar: "--brand-accent",
      hex: "#A80014",
      share: "7.6%"
    },
    {
      roleZh: "浅天蓝科研过渡底板",
      roleEn: "Soft Sky Research Band",
      cssVar: "--brand-elevated",
      hex: "#EBF1FF",
      share: "2.8%"
    },
    {
      roleZh: "朱红公告条与焦点钮",
      roleEn: "Vermilion Promo & CTA",
      cssVar: "--brand-vermilion",
      hex: "#E03336",
      share: "2.6%"
    },
    {
      roleZh: "深暖炭主正文墨色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--brand-ink",
      hex: "#333333",
      share: "1.4%"
    },
    {
      roleZh: "中性暖灰次级说明字",
      roleEn: "Muted Warm Gray Copy",
      cssVar: "--brand-muted",
      hex: "#5F5C58",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tt Commons",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1.0; letter-spacing: -0.02em; color: #A80014;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Tt Commons",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "600",
      lineHeight: "48px (1.09)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 600; line-height: 1.09; color: #A80014;"
    },
    {
      level: "H3 Plan Title",
      detectedFamily: "Tt Commons",
      freeAlternative: "DM Sans",
      size: "22px",
      weight: "700",
      lineHeight: "26px (1.18)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 22px; font-weight: 700; line-height: 1.18; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Tt Commons",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #3F3D3B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "酒红与朱红全圆角主按钮",
      targetEn: "Crimson Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg #A80014 · ink #FFFFFF",
      cssSnippet:
        "height: 44px; padding: 0 24px; border-radius: 9999px; background: #A80014; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "Free / Clue Plus 双档对比卡",
      targetEn: "Subscription Comparison Card",
      radius: "16px",
      border: "1.5px solid #E9E8E7",
      shadow: "none",
      extra: "background: #FFFFFF · highlighted card #A80014 border",
      cssSnippet:
        "background: #FFFFFF; border: 1.5px solid #A80014; border-radius: 16px; padding: 28px; box-shadow: none;"
    },
    {
      targetZh: "双层促销与白色导航栏",
      targetEn: "2-Tier Promo Header",
      radius: "0px",
      border: "1px solid #E9E8E7",
      shadow: "none",
      extra: "height: 147px (50px strip + 97px nav)",
      cssSnippet:
        "background: #FFFFFF; border-bottom: 1px solid #E9E8E7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深酒红核心主按钮（Get started）",
      targetEn: "Crimson Primary Pill",
      restBg: "#A80014",
      restBorder: "#A80014",
      restColor: "#FFFFFF",
      hoverBg: "#8A0010",
      hoverBorder: "#8A0010",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".clue-primary-btn { background: #A80014; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.clue-primary-btn:hover { background: #8A0010; }"
    },
    {
      targetZh: "白底细框次级按钮（Compare plans）",
      targetEn: "Soft Outline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#B2B0AE",
      restColor: "#333333",
      hoverBg: "#FAF6F4",
      hoverBorder: "#A80014",
      hoverColor: "#A80014",
      transition: "180ms ease",
      cssSnippet:
        ".clue-secondary-btn { background: #FFFFFF; color: #333333; border: 1px solid #B2B0AE; border-radius: 9999px; transition: all 180ms ease; }\n.clue-secondary-btn:hover { background: #FAF6F4; border-color: #A80014; color: #A80014; }"
    }
  ]
};
