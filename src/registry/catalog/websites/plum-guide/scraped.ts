import type { CatalogScrapedData } from "@/core/design-md";

export const plumGuideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.plumguide.com/",
      desktopImg: "/catalog/plum-guide/pages/home-desktop.jpg",
      mobileImg: "/catalog/plum-guide/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮画报顶栏",
          nameEn: "Transparent Editorial Header",
          layoutZh: "居中标加右钮",
          layoutEn: "Centered Logo Bar",
          noteZh: "高度 68px，零背景遮挡直接叠浮在首屏晴空之上，居中饰以细衬线 PLUM GUIDE 标识，右侧收敛币种与账户胶囊。",
          noteEn: "68px height floating transparently over the hero sky with centered PLUM GUIDE wordmark and minimal currency/account pills.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.66 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "山景泳池首屏与金钮搜索栏",
          nameEn: "Villa Hero & Gold Search Bar",
          layoutZh: "满屏图加搜栏",
          layoutEn: "Full-Bleed Search",
          noteZh: "满幅山海泳池豪宅实拍托起 72px Domaine Display Narrow 细衬线标语、纯白四段搜索条配 #FDBB30 金黄检索钮，底缘衔接深蓝 IHG 联名横幅。",
          noteEn: "Full-bleed hillside pool villa framing a 72px serif headline, crisp white search bar with #FDBB30 gold button, and navy IHG banner.",
          bounds: {
            desktop: { topPct: 0.66, heightPct: 8.04 },
            mobile: { topPct: 0.63, heightPct: 7.97 }
          }
        },
        {
          index: "03",
          nameZh: "三列精选杂志报道图集",
          nameEn: "3-Column Editorial Press Grid",
          layoutZh: "三列方图卡",
          layoutEn: "3-Col Press Grid",
          noteZh: "暖米白 #F9F6F2 底板居中 64px 斜体混排章节标（No time for average stays.），下方三列实景豪宅摄影卡片配大写等宽眉题。",
          noteEn: "Warm #F9F6F2 alabaster canvas hosting a 64px mixed-italic serif heading above three square architectural feature cards.",
          bounds: {
            desktop: { topPct: 8.7, heightPct: 13.05 },
            mobile: { topPct: 8.6, heightPct: 10.51 }
          }
        },
        {
          index: "04",
          nameZh: "暖杏色 FT 金融时报联名卡",
          nameEn: "Apricot FT Partnership Card",
          layoutZh: "杏色左文右图",
          layoutEn: "Peach Promo Strip",
          noteZh: "柔和 #FFD8BC 暖杏色横幅容器左侧呈现合作文案与下划线纯文字链接，右侧平铺杂志样张视觉。",
          noteEn: "Soft #FFD8BC peach container pairing left partnership copy and underlined text link with right-hand editorial card mockups.",
          bounds: {
            desktop: { topPct: 21.75, heightPct: 4.47 },
            mobile: { topPct: 19.11, heightPct: 6.86 }
          }
        },
        {
          index: "05",
          nameZh: "行业大奖勋章与四列主题宅邸",
          nameEn: "Awards Strip & 4-Col Homes",
          layoutZh: "勋章加四列图",
          layoutEn: "Badges + 4-Col",
          noteZh: "居中排布 Tripadvisor 与 Condé Nast 圆形获奖勋章，下方四列高纵横比度假豪宅实拍卡片引导灵感浏览。",
          noteEn: "Centered Tripadvisor and Conde Nast circular award seals above a 4-column portrait villa inspiration row.",
          bounds: {
            desktop: { topPct: 26.22, heightPct: 11.55 },
            mobile: { topPct: 25.97, heightPct: 12.5 }
          }
        },
        {
          index: "06",
          nameZh: "满屏室内空间与芭莎引语",
          nameEn: "Harper's Bazaar Interior Quote",
          layoutZh: "满幅图压引语",
          layoutEn: "Full-Bleed Quote",
          noteZh: "全幅暖调餐厅建筑摄影叠加柔和暗角与纯白居中衬线媒评，营造高端旅宿画报停顿感。",
          noteEn: "Full-bleed architectural dining room photograph softly dimmed behind a centered white serif pull quote from Harper's Bazaar.",
          bounds: {
            desktop: { topPct: 37.77, heightPct: 10.31 },
            mobile: { topPct: 38.47, heightPct: 7.82 }
          }
        },
        {
          index: "07",
          nameZh: "四列严选目的地灵感画廊",
          nameEn: "Curated Destinations 4-Col Row",
          layoutZh: "四列场景画廊",
          layoutEn: "4-Col Gallery",
          noteZh: "暖米画布回归，以四张不同风格旅居实拍呈现宠物友好、英伦乡村、海景与洛杉矶主题合集。",
          noteEn: "Returns to #F9F6F2 alabaster with four editorial destination cards covering pet-friendly villas, British escapes, and coastal stays.",
          bounds: {
            desktop: { topPct: 48.08, heightPct: 9.56 },
            mobile: { topPct: 46.29, heightPct: 10.3 }
          }
        },
        {
          index: "08",
          nameZh: "无边泳池满幅纽约时报背书",
          nameEn: "NYT Full-Bleed Pool Endorsement",
          layoutZh: "满幅泳池引语",
          layoutEn: "Full-Bleed Quote",
          noteZh: "地平线海景无边泳池全幅铺底，居中叠加纯白衬线 High standards of service. 媒体评价。",
          noteEn: "Horizon infinity-pool backdrop framing The New York Times endorsement in understated centered white display serif.",
          bounds: {
            desktop: { topPct: 57.64, heightPct: 10.31 },
            mobile: { topPct: 56.59, heightPct: 7.82 }
          }
        },
        {
          index: "09",
          nameZh: "严选承诺三卡与住客口碑引语",
          nameEn: "Plum Guide Promise & Review",
          layoutZh: "三卡加评价栏",
          layoutEn: "3-Col + Review",
          noteZh: "三列图文详解专业验房师筛选机制与客服保障，下方留白区块单列展示 Trustpilot 五星长评。",
          noteEn: "Three-column editorial breakdown of home vetting and guest care followed by an airy Trustpilot review quote block.",
          bounds: {
            desktop: { topPct: 67.95, heightPct: 18.25 },
            mobile: { topPct: 64.41, heightPct: 19.09 }
          }
        },
        {
          index: "10",
          nameZh: "泳池订阅横幅与极简四列页脚",
          nameEn: "Poolside Newsletter & Footer",
          layoutZh: "订阅图加四列",
          layoutEn: "Banner + Footer",
          noteZh: "蓝绿泳池暗调横幅嵌入极简底线邮箱输入框，底端纯白四列站点地图与目的地折叠菜单干净收束。",
          noteEn: "Teal poolside newsletter strip with minimalist underline email input transitioning into a clean 4-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 86.2, heightPct: 13.8 },
            mobile: { topPct: 83.5, heightPct: 16.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "plum-guide-sec-01",
      index: "01",
      nameZh: "透明悬浮 PLUM GUIDE 顶栏",
      nameEn: "Transparent Floating Header",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/plum-guide/sections/01-header.webp",
      noteZh: "68px 无底色全透明顶栏，正中双行大字距衬线标，右侧圆胶囊切换币种与登录。",
      noteEn: "68px borderless transparent bar centering the stacked PLUM GUIDE serif wordmark over the hero sky."
    },
    {
      id: "plum-guide-sec-02",
      index: "02",
      nameZh: "山景泳池豪宅首屏与金黄搜索",
      nameEn: "Hillside Villa Hero & Search",
      selector: "<section>",
      bbox: "1440 × 840px (y: 68px)",
      img: "/catalog/plum-guide/sections/02-section.webp",
      noteZh: "72px 窄体衬线大标配纯白直角搜索框与 #FDBB30 金黄主钮，底部拼接深海蓝 IHG 品牌合作通栏。",
      noteEn: "72px narrow display serif above a crisp white search bar with #FDBB30 gold CTA and deep navy IHG strip."
    },
    {
      id: "plum-guide-sec-03",
      index: "03",
      nameZh: "暖杏色 FT 金融时报联名横幅",
      nameEn: "Peach FT Weekend Promo Band",
      selector: "<section>",
      bbox: "1440 × 459px (y: 2237px)",
      img: "/catalog/plum-guide/sections/03-section.webp",
      noteZh: "暖杏 #FFD8BC 色块在米白长卷中提供温和情绪停顿，右列精致叠放旅宿杂志图文卡。",
      noteEn: "Warm #FFD8BC apricot block breaking up the alabaster rhythm with clean editorial copy and card previews."
    },
    {
      id: "plum-guide-sec-04",
      index: "04",
      nameZh: "权威奖项勋章与四列精选豪宅",
      nameEn: "Awards & 4-Column Villa Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2696px)",
      img: "/catalog/plum-guide/sections/04-section.webp",
      noteZh: "黑白圆章与 Tripadvisor 绿章居中背书，下方四列零圆角摄影卡片突出建筑空间美学。",
      noteEn: "Centered circular award medallions perched above four sharp-cornered architectural villa photographs."
    },
    {
      id: "plum-guide-sec-05",
      index: "05",
      nameZh: "满屏建筑内饰与芭莎媒体引语",
      nameEn: "Full-Bleed Editorial Quote Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3884px)",
      img: "/catalog/plum-guide/sections/05-section.webp",
      noteZh: "全幅暖木餐厅实景图做沉浸画布，正中压印纯白纤细衬线体媒评，零多余装饰按钮。",
      noteEn: "Full-bleed warm interior photograph carrying a single centered white serif press quote with zero UI clutter."
    },
    {
      id: "plum-guide-sec-06",
      index: "06",
      nameZh: "四列严选目的地灵感画廊",
      nameEn: "Curated Destinations Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4944px)",
      img: "/catalog/plum-guide/sections/06-section.webp",
      noteZh: "斜体混排主标配四张风格迥异的实拍旅居场景卡片，底部用微字距大写标签与下划线外链收口。",
      noteEn: "Mixed-italic serif header above four sunlit travel collection cards finished with uppercase labels and subtle links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米白雪花石画布",
      roleEn: "Warm Alabaster Canvas",
      cssVar: "--brand-canvas",
      hex: "#F9F6F2",
      share: "70.2%"
    },
    {
      roleZh: "纯净白卡片与搜索条",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "12.2%"
    },
    {
      roleZh: "暖杏色合作横幅底",
      roleEn: "Warm Apricot Promo Band",
      cssVar: "--brand-apricot",
      hex: "#FFD8BC",
      share: "10.3%"
    },
    {
      roleZh: "浅暖灰胶囊控件底",
      roleEn: "Soft Neutral Pill Surface",
      cssVar: "--brand-elevated",
      hex: "#EEEEEE",
      share: "2.9%"
    },
    {
      roleZh: "画报深炭主墨色",
      roleEn: "Editorial Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#1D1D1D",
      share: "2.0%"
    },
    {
      roleZh: "中性石墨说明文字",
      roleEn: "Muted Graphite Copy",
      cssVar: "--brand-muted",
      hex: "#636366",
      share: "1.0%"
    },
    {
      roleZh: "品牌万寿菊金主钮",
      roleEn: "Marigold Gold Accent",
      cssVar: "--brand-accent",
      hex: "#FDBB30",
      share: "0.7%"
    },
    {
      roleZh: "深海青蓝联名底色",
      roleEn: "Deep Slate Navy Band",
      cssVar: "--brand-navy",
      hex: "#133443",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero Display",
      detectedFamily: "DomaineDisplayNarrow",
      freeAlternative: "Playfair Display",
      size: "72px",
      weight: "400",
      lineHeight: "80px (1.11)",
      tracking: "0.5px",
      cssSnippet:
        "font-family: \"Playfair Display\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1.11; letter-spacing: 0.007em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "DomaineDisplayNarrow",
      freeAlternative: "Playfair Display",
      size: "64px",
      weight: "400",
      lineHeight: "72px (1.12)",
      tracking: "0.5px",
      cssSnippet:
        "font-family: \"Playfair Display\", Georgia, serif; font-size: 64px; font-weight: 400; line-height: 1.12; color: #1D1D1D;"
    },
    {
      level: "Body & Search Copy",
      detectedFamily: "HalyardDisplay",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0.5px",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #1D1D1D;"
    },
    {
      level: "Uppercase Card Eyebrow",
      detectedFamily: "HalyardDisplay",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.08em",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "万寿菊金主检索按钮（Search）",
      targetEn: "Marigold Gold Search CTA",
      radius: "2px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · background: #FDBB30",
      cssSnippet:
        "height: 44px; padding: 0 28px; border-radius: 2px; background: #FDBB30; color: #1D1D1D; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "顶栏币种与菜单胶囊（EN£）",
      targetEn: "Header Currency Pill",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg #EEEEEE",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 32px; background: #EEEEEE; color: #000000; font-size: 14px;"
    },
    {
      targetZh: "零圆角建筑画报摄影卡",
      targetEn: "Sharp Editorial Villa Card",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "flush full-bleed photo · matte #F9F6F2 ground",
      cssSnippet:
        "border-radius: 0px; background: transparent; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "万寿菊金搜索主按钮（Search）",
      targetEn: "Marigold Search Button",
      restBg: "#FDBB30",
      restBorder: "#FDBB30",
      restColor: "#1D1D1D",
      hoverBg: "#E6A51E",
      hoverBorder: "#E6A51E",
      hoverColor: "#1D1D1D",
      transition: "150ms ease",
      cssSnippet:
        ".pg-search-btn { background: #FDBB30; color: #1D1D1D; border-radius: 2px; transition: background-color 150ms ease; }\n.pg-search-btn:hover { background: #E6A51E; }"
    },
    {
      targetZh: "顶栏浅灰币种胶囊（EN£）",
      targetEn: "Header Utility Pill",
      restBg: "#EEEEEE",
      restBorder: "#EEEEEE",
      restColor: "#000000",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".pg-header-pill { background: #EEEEEE; color: #000000; border-radius: 32px; transition: background-color 150ms ease; }\n.pg-header-pill:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "正文下划线探索链接（Explore）",
      targetEn: "Editorial Underline Link",
      restBg: "#F9F6F2",
      restBorder: "#F9F6F2",
      restColor: "#1D1D1D",
      hoverBg: "#F0EAE2",
      hoverBorder: "#E5DDD3",
      hoverColor: "#866010",
      transition: "150ms ease",
      cssSnippet:
        ".pg-editorial-link { color: #1D1D1D; text-decoration: underline; text-underline-offset: 4px; transition: color 150ms ease; }\n.pg-editorial-link:hover { color: #866010; }"
    }
  ]
};
