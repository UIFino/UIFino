import type { CatalogScrapedData } from "@/core/design-md";

export const citizenmScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1140px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.citizenm.com/",
      desktopImg: "/catalog/citizenm/pages/home-desktop.webp",
      mobileImg: "/catalog/citizenm/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双层白底品牌导航栏",
          nameEn: "2-Tier White Brand Strip",
          layoutZh: "双层白顶栏",
          layoutEn: "Strip + Bar",
          noteZh: "合计高度 134px（移动 54px），上层左侧放置红黑 citizenM 标志、右侧排列语言与登录胶囊，下层简洁呈现 locations / faqs 子导航条。",
          noteEn: "134px desktop (54px mobile) white header pairing the bold red/black citizenM mark and Marriott Bonvoy badge above a slim utility sub-nav.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.12 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "波普摄影首屏与红钮搜房",
          nameEn: "Editorial Hero & Search Bar",
          layoutZh: "满幅图加搜条",
          layoutEn: "Hero + Search",
          noteZh: "充满设计感的红色行李箱大堂摄影托起 40px Chalet 白色主标与胶囊按钮，底缘跨界悬浮纯白日期筛选栏与高饱和朱红（#EB0033）find hotels 按钮。",
          noteEn: "Vibrant lobby photography under a 40px white Chalet headline and pill CTA, anchored by an overlapping white booking bar with a #EB0033 pill button.",
          bounds: {
            desktop: { topPct: 2.12, heightPct: 14.38 },
            mobile: { topPct: 0.69, heightPct: 10.81 }
          }
        },
        {
          index: "03",
          nameZh: "选项卡特色房型展示卡",
          nameEn: "Tabbed Room Experience Card",
          layoutZh: "五签切换卡",
          layoutEn: "Tabs + Split",
          noteZh: "居中大标配合 bedrooms / check-in / canteenM 等下划线选项卡，红底线指示当前项，下方以左图右文圆角卡片直观展示智能客房。",
          noteEn: "Centered heading above underlined tabs highlighted by a #EB0033 indicator and a split white card showcasing compact smart bedrooms.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 13 },
            mobile: { topPct: 11.5, heightPct: 10 }
          }
        },
        {
          index: "04",
          nameZh: "全球地标城市酒店画廊",
          nameEn: "Iconic Cities Hotel Carousel",
          layoutZh: "三列圆角图卡",
          layoutEn: "3-Col Carousel",
          noteZh: "三列高纵横比圆角酒店摄影卡展示巴黎、都柏林、鹿特丹等门店，底部压暗渐层承接国别眉标与白字店名。",
          noteEn: "Three portrait photographic hotel cards (Paris, Dublin, Rotterdam) with crisp bottom gradient scrims and rounded navigation dots.",
          bounds: {
            desktop: { topPct: 29.5, heightPct: 13.5 },
            mobile: { topPct: 21.5, heightPct: 10.5 }
          }
        },
        {
          index: "05",
          nameZh: "品牌故事与四个 M 核心理念",
          nameEn: "Brand Story & The Four M's",
          layoutZh: "交替图文卡",
          layoutEn: "Split + 4-Col",
          noteZh: "以极简黑白排版交替呈现移动公民宣言、XL 大床实景与四列设计亮点（locations / rooms / living / food）。",
          noteEn: "Minimal black-and-white storytelling pairing mobile citizen portraits, XL bed photography, and the 4-column Four M's grid.",
          bounds: {
            desktop: { topPct: 43, heightPct: 31 },
            mobile: { topPct: 32, heightPct: 24 }
          }
        },
        {
          index: "06",
          nameZh: "Marriott Bonvoy 联名权益区",
          nameEn: "Marriott Bonvoy Loyalty Band",
          layoutZh: "双栏加徽标阵",
          layoutEn: "Split + Logos",
          noteZh: "介绍加入万豪旅享家后的积分与会员福利，底部整齐陈列集团旗下酒店品牌单色标识矩阵。",
          noteEn: "Highlights Marriott Bonvoy membership benefits above a clean monochrome portfolio matrix of partner hotel brands.",
          bounds: {
            desktop: { topPct: 74, heightPct: 17.04 },
            mobile: { topPct: 56, heightPct: 28.37 }
          }
        },
        {
          index: "07",
          nameZh: "深炭黑四栏站点页脚",
          nameEn: "Charcoal 4-Column Footer",
          layoutZh: "暗底四列脚",
          layoutEn: "Dark Footer",
          noteZh: "高度 566px，#1C1C1C 深炭黑底板收束公司、合作、帮助、条款四组精简纯文字链接与社交图标。",
          noteEn: "566px #1C1C1C dark footer organizing company, partner, help, and legal links with clean muted typography.",
          bounds: {
            desktop: { topPct: 91.04, heightPct: 8.96 },
            mobile: { topPct: 84.37, heightPct: 15.63 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "citizenm-sec-01",
      index: "01",
      nameZh: "双层白顶栏与波普大堂首屏",
      nameEn: "Header & Pop-Art Lobby Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/citizenm/sections/01-hero.webp",
      noteZh: "白底红黑标志双层顶栏紧贴充满现代艺术陈设的酒店大堂摄影，40px 粗体白标与纯白胶囊按钮清爽醒目。",
      noteEn: "Two-tier crisp white header meeting art-filled lobby photography topped by a bold 40px white headline and pill CTA."
    },
    {
      id: "citizenm-sec-02",
      index: "02",
      nameZh: "五签切换智能客房演示卡",
      nameEn: "Tabbed Smart Room Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/citizenm/sections/02-editorial.webp",
      noteZh: "以 #EB0033 红底线标记当前选项卡，下方圆角卡片左实拍右白底文案清晰介绍紧凑智能客房体验。",
      noteEn: "Crimson #EB0033 active tab underline above a crisp split white card highlighting compact XL-bed smart rooms."
    },
    {
      id: "citizenm-sec-03",
      index: "03",
      nameZh: "三列地标城市酒店画廊",
      nameEn: "Iconic Cities Hotel Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1940px)",
      img: "/catalog/citizenm/sections/03-cities.webp",
      noteZh: "高纵横比圆角酒店摄影展示巴黎、都柏林与鹿特丹设计空间，底部暗角承载白色城市与店名。",
      noteEn: "Portrait rounded hotel cards across Paris, Dublin, and Rotterdam with legible white typography on soft scrims."
    },
    {
      id: "citizenm-sec-04",
      index: "04",
      nameZh: "深炭黑多栏品牌页脚",
      nameEn: "Charcoal Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 566px (y: 5748px)",
      img: "/catalog/citizenm/sections/04-footer.webp",
      noteZh: "566px #1C1C1C 深炭黑底板收束四栏简洁站点地图与地区索引。",
      noteEn: "566px matte #1C1C1C footer hosting 4 clean sitemap columns and destination directory links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "72.3%"
    },
    {
      roleZh: "深炭黑页脚与主墨色",
      roleEn: "Charcoal Footer & Ink",
      cssVar: "--brand-ink",
      hex: "#1C1C1C",
      share: "24.8%"
    },
    {
      roleZh: "浅灰雾辅助区块底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#F4F4F4",
      share: "2.0%"
    },
    {
      roleZh: "波普猩红品牌强调色",
      roleEn: "citizenM Pop Crimson",
      cssVar: "--brand-accent",
      hex: "#EB0033",
      share: "0.5%"
    },
    {
      roleZh: "中性石墨说明文字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#595959",
      share: "0.4%"
    }
  ].concat([
    {
      roleZh: "极浅灰分割线色",
      roleEn: "Hairline Rule Border",
      cssVar: "--brand-border",
      hex: "#E2E2E2",
      share: "0.1%"
    }
  ]),
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ChaletNewYorkNineteenSixty",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "700",
      lineHeight: "44px (1.10)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ChaletNewYorkNineteenSixty",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "36px (1.12)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.12; color: #1C1C1C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ChaletNewYorkNineteenSixty",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "猩红全圆角搜房主按钮（find hotels）",
      targetEn: "Crimson Pill Search CTA",
      radius: "52px",
      border: "none",
      shadow: "none",
      extra: "height: 52px · padding: 0 24px · bg #EB0033",
      cssSnippet:
        "height: 52px; padding: 0 24px; border-radius: 52px; background: #EB0033; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "选项卡客房演示圆角卡",
      targetEn: "Split Room Showcase Card",
      radius: "16px",
      border: "1px solid #E2E2E2",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.06)",
      extra: "background: #FFFFFF · active tab #EB0033",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2E2E2; border-radius: 16px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);"
    },
    {
      targetZh: "顶栏细框登录胶囊（Sign In Or Join）",
      targetEn: "Outline Header Auth Pill",
      radius: "9999px",
      border: "1px solid #1C1C1C",
      shadow: "none",
      extra: "height: 36px · bg #FFFFFF · ink #1C1C1C",
      cssSnippet:
        "height: 36px; padding: 0 16px; border-radius: 9999px; border: 1px solid #1C1C1C; background: #FFFFFF; color: #1C1C1C; font-size: 13px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "猩红搜索主按钮（find hotels）",
      targetEn: "Crimson Search CTA",
      restBg: "#EB0033",
      restBorder: "#EB0033",
      restColor: "#FFFFFF",
      hoverBg: "#C8002B",
      hoverBorder: "#C8002B",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in-out",
      cssSnippet:
        ".cm-hotel-btn { background: #EB0033; color: #FFFFFF; border-radius: 52px; transition: background-color 200ms ease-in-out; }\n.cm-hotel-btn:hover { background: #C8002B; }"
    },
    {
      targetZh: "白底黑框登录胶囊按钮",
      targetEn: "Header Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#1C1C1C",
      restColor: "#1C1C1C",
      hoverBg: "#1C1C1C",
      hoverBorder: "#1C1C1C",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".cm-auth-pill { background: #FFFFFF; color: #1C1C1C; border: 1px solid #1C1C1C; border-radius: 9999px; transition: all 180ms ease; }\n.cm-auth-pill:hover { background: #1C1C1C; color: #FFFFFF; }"
    }
  ]
};
