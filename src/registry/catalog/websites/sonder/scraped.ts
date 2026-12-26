import type { CatalogScrapedData } from "@/core/design-md";

export const sonderScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.sonder.com/",
      desktopImg: "/catalog/sonder/pages/home-desktop.jpg",
      mobileImg: "/catalog/sonder/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃暖米导航栏",
          nameEn: "Blur Linen Brand Navbar",
          layoutZh: "单行暖顶栏",
          layoutEn: "Blur Bar",
          noteZh: "高度 93px（移动 75px），#F4EFE6 暖米毛玻璃底配 8% 透明度深蓝细边，左侧展示衬线 Sonder 标，右侧收敛币种与城市跳转。",
          noteEn: "93px desktop (75px mobile) blur(10px) header on #F4EFE6 linen with 1px navy hairline, serif wordmark, and currency/city utilities.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "杂志衬线双栏首屏",
          nameEn: "Editorial Serif Split Hero",
          layoutZh: "左文右实拍",
          layoutEn: "2-Col Hero",
          noteZh: "左栏 58px Prata 古典衬线主标题混排斜体情绪词配预订入口，右栏阳光卧室实景营造温润精品酒店质感。",
          noteEn: "Left 58px Prata serif headline with italic emphasis beside sunlit apartment-hotel photography and restrained booking link.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 7.99 },
            mobile: { topPct: 0.94, heightPct: 7.53 }
          }
        },
        {
          index: "03",
          nameZh: "单行品牌背书徽标横条",
          nameEn: "Editorial Press Logo Strip",
          layoutZh: "单行徽标条",
          layoutEn: "Logo Strip",
          noteZh: "高度 81px，浅沙色带居中陈列合作媒体与旅行杂志单色标识。",
          noteEn: "81px subtle neutral band displaying monochrome travel press and hospitality badges.",
          bounds: {
            desktop: { topPct: 9.08, heightPct: 0.95 },
            mobile: { topPct: 8.47, heightPct: 0.72 }
          }
        },
        {
          index: "04",
          nameZh: "周末精品公寓房源画廊",
          nameEn: "Weekend Stays Property Grid",
          layoutZh: "四列房源卡",
          layoutEn: "4-Col Cards",
          noteZh: "两排高质感城市门店卡片带城市标签切换、价格区间与深海军蓝（#14213D）查看按钮，呈现清晰选房层级。",
          noteEn: "Multi-row boutique property cards with city filter pills, nightly rates, and #14213D deep-navy action buttons.",
          bounds: {
            desktop: { topPct: 10.03, heightPct: 16.07 },
            mobile: { topPct: 9.19, heightPct: 9.91 }
          }
        },
        {
          index: "05",
          nameZh: "地段体验与品质标准分栏",
          nameEn: "Neighborhood & Standards Band",
          layoutZh: "图文交替阵",
          layoutEn: "Split + List",
          noteZh: "暖米底交替呈现街区步行实景、精炼品质承诺三列清单及多城市特色门店拼贴图。",
          noteEn: "Alternates walkable neighborhood photography with a structured standards checklist and curated city grid.",
          bounds: {
            desktop: { topPct: 26.1, heightPct: 22.9 },
            mobile: { topPct: 19.1, heightPct: 24.35 }
          }
        },
        {
          index: "06",
          nameZh: "深海蓝旅行场景与杂志故事",
          nameEn: "Curated Trips & Journal Grid",
          layoutZh: "深蓝加三卡",
          layoutEn: "Dark + 3-Col",
          noteZh: "全幅 #14213D 深海军蓝手风琴带切换商旅、家庭与长住场景，随后回归暖米展示三列城市杂志故事。",
          noteEn: "Full-bleed #14213D navy band covering curated travel styles followed by a 3-column editorial journal row.",
          bounds: {
            desktop: { topPct: 49, heightPct: 28 },
            mobile: { topPct: 43.45, heightPct: 29.55 }
          }
        },
        {
          index: "07",
          nameZh: "常见问题、订阅与深蓝页脚",
          nameEn: "FAQ, Newsletter & Navy Footer",
          layoutZh: "问答加蓝脚",
          layoutEn: "FAQ + Footer",
          noteZh: "细线分隔 FAQ 与极简邮件订阅框承接底部 #14213D 深海军蓝多栏站点地图与版权信息。",
          noteEn: "Hairline FAQ list and minimal email signup band anchored by the #14213D navy multi-column footer.",
          bounds: {
            desktop: { topPct: 77, heightPct: 23 },
            mobile: { topPct: 73, heightPct: 27 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sonder-sec-01",
      index: "01",
      nameZh: "毛玻璃暖米品牌顶栏",
      nameEn: "Warm Linen Glass Header",
      selector: "<header>",
      bbox: "1440 × 93px (y: 0px)",
      img: "/catalog/sonder/sections/01-header.webp",
      noteZh: "实测 blur(10px) saturate(1.4) 暖米顶栏配 8% 深蓝细底边与简洁城市/币种入口。",
      noteEn: "Measured blur(10px) warm #F4EFE6 header with 1px 8%-navy bottom rule and minimal utilities."
    },
    {
      id: "sonder-sec-02",
      index: "02",
      nameZh: "Prata 衬线双栏阳光首屏",
      nameEn: "Prata Serif Split Hero",
      selector: "<section>",
      bbox: "1440 × 680px (y: 93px)",
      img: "/catalog/sonder/sections/02-section.webp",
      noteZh: "58px 古典衬线配深海军蓝（#14213D）主墨色与暖光室内实景，呈现宁静松弛的旅宿美学。",
      noteEn: "58px Prata serif headline in deep #14213D navy beside sunlit boutique hotel photography."
    },
    {
      id: "sonder-sec-03",
      index: "03",
      nameZh: "旅行媒体单色背书细带",
      nameEn: "Travel Press Logo Strip",
      selector: "<section>",
      bbox: "1440 × 81px (y: 773px)",
      img: "/catalog/sonder/sections/03-div.webp",
      noteZh: "81px 紧凑横条居中排列旅行与设计杂志单色徽标。",
      noteEn: "81px understated monochrome press band bridging hero and property showcase."
    },
    {
      id: "sonder-sec-04",
      index: "04",
      nameZh: "城市房源标题与筛选胶囊",
      nameEn: "Property Heading & City Tabs",
      selector: "<section>",
      bbox: "1440 × 248px (y: 854px)",
      img: "/catalog/sonder/sections/04-section.webp",
      noteZh: "52px Prata 标题配 #14213D 实心选中城市胶囊按钮，层次温润鲜明。",
      noteEn: "52px Prata heading framed above crisp #14213D active city selector pills."
    },
    {
      id: "sonder-sec-05",
      index: "05",
      nameZh: "精品公寓卡片第一行",
      nameEn: "Featured Stays Grid Row 1",
      selector: "<article>",
      bbox: "1440 × 516px (y: 1102px)",
      img: "/catalog/sonder/sections/05-article.webp",
      noteZh: "纯白房源卡配极简 8% 透明度细边框与 4:3 高清客房实拍。",
      noteEn: "Clean white property cards bounded by subtle hairlines and bright architectural interiors."
    },
    {
      id: "sonder-sec-06",
      index: "06",
      nameZh: "精品公寓卡片第二行",
      nameEn: "Featured Stays Grid Row 2",
      selector: "<article>",
      bbox: "1440 × 604px (y: 1618px)",
      img: "/catalog/sonder/sections/06-article.webp",
      noteZh: "延续统一卡片网格、清晰每晚参考价与克制无阴影排版。",
      noteEn: "Consistent property card rhythm showing neighborhood context, pricing, and quiet flat borders."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖亚麻全局主画布",
      roleEn: "Warm Linen Canvas",
      cssVar: "--brand-canvas",
      hex: "#F4EFE6",
      share: "67.4%"
    },
    {
      roleZh: "纯净白房源卡片面",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "12.4%"
    },
    {
      roleZh: "奶油白次级高光面",
      roleEn: "Ivory Cream Elevated",
      cssVar: "--brand-elevated",
      hex: "#FBF8F2",
      share: "11.1%"
    },
    {
      roleZh: "浅沙米分割过渡底",
      roleEn: "Warm Sand Tint",
      cssVar: "--brand-border",
      hex: "#ECE5D7",
      share: "4.9%"
    },
    {
      roleZh: "深海军蓝主墨与强调",
      roleEn: "Deep Navy Brand Ink",
      cssVar: "--brand-ink",
      hex: "#14213D",
      share: "2.4%"
    },
    {
      roleZh: "石板灰辅助说明文字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#475569",
      share: "1.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Prata",
      freeAlternative: "Playfair Display",
      size: "57.6px",
      weight: "400",
      lineHeight: "58.8px (1.02)",
      tracking: "-0.86px (-0.015em)",
      cssSnippet:
        "font-family: \"Playfair Display\", Georgia, serif; font-size: 58px; font-weight: 400; line-height: 1.02; letter-spacing: -0.015em; color: #14213D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Prata",
      freeAlternative: "Playfair Display",
      size: "51.8px",
      weight: "400",
      lineHeight: "53.9px (1.04)",
      tracking: "-0.78px (-0.015em)",
      cssSnippet:
        "font-family: \"Playfair Display\", Georgia, serif; font-size: 52px; font-weight: 400; line-height: 1.04; letter-spacing: -0.015em; color: #14213D;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "21px",
      weight: "500",
      lineHeight: "27.3px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 21px; font-weight: 500; line-height: 1.3; color: #14213D;"
    },
    {
      level: "Body & Filter",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.5; color: #14213D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海军蓝城市筛选胶囊（New York）",
      targetEn: "Deep Navy City Filter Pill",
      radius: "8px",
      border: "1px solid #14213D",
      shadow: "none",
      extra: "height: 34px · padding: 0 18px · bg #14213D",
      cssSnippet:
        "height: 34px; padding: 0 18px; border-radius: 8px; background: #14213D; color: #FBF8F2; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "纯白细框房源展示卡片",
      targetEn: "Hairline Property Stay Card",
      radius: "10px",
      border: "1px solid rgba(20, 33, 61, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF · crisp architectural photo",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(20,33,61,0.08); border-radius: 10px; overflow: hidden; box-shadow: none;"
    },
    {
      targetZh: "暖米毛玻璃吸顶导航栏",
      targetEn: "Linen Backdrop-Blur Header",
      radius: "0px",
      border: "1px solid rgba(20, 33, 61, 0.08)",
      shadow: "none",
      extra: "backdrop-filter: blur(10px) · height: 93px",
      cssSnippet:
        "height: 93px; background: rgba(244,239,230,0.88); backdrop-filter: saturate(1.4) blur(10px); border-bottom: 1px solid rgba(20,33,61,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海军蓝主按钮（New York / View stay）",
      targetEn: "Deep Navy Action Button",
      restBg: "#14213D",
      restBorder: "#14213D",
      restColor: "#FBF8F2",
      hoverBg: "#22345C",
      hoverBorder: "#22345C",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".sonder-btn { background: #14213D; color: #FBF8F2; border-radius: 8px; transition: background-color 180ms ease; }\n.sonder-btn:hover { background: #22345C; }"
    },
    {
      targetZh: "暖米底未选中城市筛选按钮",
      targetEn: "Linen Outline Filter Button",
      restBg: "#F4EFE6",
      restBorder: "#D6DEE9",
      restColor: "#14213D",
      hoverBg: "#FFFFFF",
      hoverBorder: "#14213D",
      hoverColor: "#14213D",
      transition: "160ms ease",
      cssSnippet:
        ".sonder-chip { background: #F4EFE6; color: #14213D; border: 1px solid rgba(20,33,61,0.14); border-radius: 8px; transition: all 160ms ease; }\n.sonder-chip:hover { background: #FFFFFF; border-color: #14213D; }"
    }
  ]
};
