import type { CatalogScrapedData } from "@/core/design-md";

export const itsNiceThatScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.itsnicethat.com/",
      desktopImg: "/catalog/its-nice-that/pages/home-desktop.jpg",
      mobileImg: "/catalog/its-nice-that/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖杏公告条与纯白报头",
          nameEn: "Apricot Strip & White Masthead",
          layoutZh: "双层导航栏",
          layoutEn: "2-Tier Header",
          noteZh: "顶部 #FFEDD1 暖杏色横排四家子品牌入口，下方纯白报头居中展示 It's Nice That 标志与简洁汉堡菜单。",
          noteEn: "Warm #FFEDD1 apricot sister-brand strip sits above the pure-white centered It's Nice That masthead and menu icon.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.26 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "年度回顾封面与精选流",
          nameEn: "Cover Feature & Nice Feed",
          layoutZh: "居中大封面",
          layoutEn: "Cover Hero",
          noteZh: "年度艺术封面居中亮相，下方接续白底 The Nice Feed 创意快讯瀑布。",
          noteEn: "Lead editorial cover illustration leading directly into The Nice Feed story grid.",
          bounds: {
            desktop: { topPct: 1.26, heightPct: 20.74 },
            mobile: { topPct: 0.48, heightPct: 19.52 }
          }
        },
        {
          index: "03",
          nameZh: "淡紫粉彩插画专题章",
          nameEn: "Pastel Creative Chapters",
          layoutZh: "撞色满幅带",
          layoutEn: "Pastel Bands",
          noteZh: "交替铺陈淡紫、浅绿与粉红全幅底色，呈列前沿平面设计与插画专访。",
          noteEn: "Alternating lilac, mint, and blush editorial chapters showcasing graphic design and art.",
          bounds: {
            desktop: { topPct: 22, heightPct: 41 },
            mobile: { topPct: 20, heightPct: 44 }
          }
        },
        {
          index: "04",
          nameZh: "暖杏专题与精选故事区",
          nameEn: "Apricot Curated Stories",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Stories",
          noteZh: "标志性 #FFEDD1 暖杏底板与纯白图文矩阵收束下半页内容。",
          noteEn: "Signature #FFEDD1 apricot accent band paired with crisp editorial photography cards.",
          bounds: {
            desktop: { topPct: 63, heightPct: 30.56 },
            mobile: { topPct: 64, heightPct: 29.03 }
          }
        },
        {
          index: "05",
          nameZh: "深炭多栏杂志页脚",
          nameEn: "Dark Magazine Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "深灰黑底色整齐归档栏目、活动、订阅及品牌信息。",
          noteEn: "Grounded charcoal footer organizing magazine verticals, events, and newsletter links.",
          bounds: {
            desktop: { topPct: 93.56, heightPct: 6.44 },
            mobile: { topPct: 93.03, heightPct: 6.97 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "深度专题",
      titleEn: "Features",
      path: "/features",
      url: "https://www.itsnicethat.com/features",
      desktopImg: "/catalog/its-nice-that/pages/features-desktop.webp",
      mobileImg: "/catalog/its-nice-that/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "频道报头导航栏",
          nameEn: "Channel Masthead Bar",
          layoutZh: "双层导航栏",
          layoutEn: "2-Tier Header",
          noteZh: "保持与首页一致的暖杏子品牌条与纯白报头导航结构。",
          noteEn: "Consistent apricot sister-brand strip and white masthead linking core magazine channels.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.4 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "专题网格与长文卡片流",
          nameEn: "Features Editorial Grid",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Archive",
          noteZh: "干净留白白底按时间排列深度专访、插画与摄影报道。",
          noteEn: "Clean white archive grid displaying long-form creative interviews and essays.",
          bounds: {
            desktop: { topPct: 2.4, heightPct: 78.21 },
            mobile: { topPct: 1.0, heightPct: 86.17 }
          }
        },
        {
          index: "03",
          nameZh: "订阅横幅与深炭页脚",
          nameEn: "Newsletter & Dark Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "亮黄点缀订阅卡片平滑接入深炭全站目录。",
          noteEn: "Warm newsletter prompt anchoring into the dark charcoal sitemap footer.",
          bounds: {
            desktop: { topPct: 80.61, heightPct: 19.39 },
            mobile: { topPct: 87.17, heightPct: 12.83 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "int-sec-01",
      index: "01",
      nameZh: "暖杏公告条与纯白报头",
      nameEn: "Apricot Strip & White Masthead",
      selector: "<header>",
      bbox: "1440 × 155px (y: 0px)",
      img: "/catalog/its-nice-that/sections/01-header.webp",
      noteZh: "#FFEDD1 暖杏子品牌导航条搭配纯净白底 It's Nice That 报头。",
      noteEn: "Warm #FFEDD1 apricot sister-brand strip paired with the crisp white It's Nice That masthead."
    },
    {
      id: "int-sec-02",
      index: "02",
      nameZh: "年度回顾艺术封面",
      nameEn: "Review of the Year Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 380px)",
      img: "/catalog/its-nice-that/sections/02-article.webp",
      noteZh: "居中大比例定制插画封面配简约无衬线标题与导语。",
      noteEn: "Centered custom cover illustration paired with a crisp editorial title."
    },
    {
      id: "int-sec-03",
      index: "03",
      nameZh: "淡紫创意快讯画廊",
      nameEn: "The Nice Feed Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2600px)",
      img: "/catalog/its-nice-that/sections/04-nice-feed.webp",
      noteZh: "高辨识度字体与鲜明色块穿插呈现全球最新视觉文化事件。",
      noteEn: "Expressive typography and vivid visual cards curating global design culture."
    },
    {
      id: "int-sec-04",
      index: "04",
      nameZh: "粉彩撞色专题横幅",
      nameEn: "Pastel Feature Chapter",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5400px)",
      img: "/catalog/its-nice-that/sections/05-pastels.webp",
      noteZh: "柔粉与天青色块赋予页面强烈翻阅乐趣与青春活力。",
      noteEn: "Blush pink and pastel washes energizing mid-page editorial storytelling."
    },
    {
      id: "int-sec-05",
      index: "05",
      nameZh: "暖杏色精选文章区",
      nameEn: "Apricot Featured Stories",
      selector: "<section>",
      bbox: "1440 × 820px (y: 7800px)",
      img: "/catalog/its-nice-that/sections/06-featured.webp",
      noteZh: "精致方形裁切作品配温暖杏色与纯白底板层次分明。",
      noteEn: "Sharp square editorial thumbnails balanced against warm neutral spacing."
    },
    {
      id: "int-sec-06",
      index: "06",
      nameZh: "深炭多栏杂志页脚",
      nameEn: "Charcoal Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 790px (y: 11483px)",
      img: "/catalog/its-nice-that/sections/03-footer.webp",
      noteZh: "沉稳深炭底板整齐承载刊物栏目、法律与订阅链接。",
      noteEn: "Steady charcoal footer framing magazine channels, events, and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净纸白主画布",
      roleEn: "Pure White Editorial Canvas",
      cssVar: "--int-canvas",
      hex: "#FFFFFF",
      share: "64%"
    },
    {
      roleZh: "暖杏频道高亮底",
      roleEn: "Warm Apricot Highlight",
      cssVar: "--int-apricot",
      hex: "#FFEDD1",
      share: "9%"
    },
    {
      roleZh: "深炭页脚底色",
      roleEn: "Charcoal Footer Surface",
      cssVar: "--int-charcoal",
      hex: "#2B2B2B",
      share: "12%"
    },
    {
      roleZh: "电紫品牌强调色",
      roleEn: "Electric Violet Accent",
      cssVar: "--int-violet",
      hex: "#6219FF",
      share: "1.5%"
    },
    {
      roleZh: "墨黑正文阅读色",
      roleEn: "Editorial Ink Black",
      cssVar: "--int-ink",
      hex: "#141414",
      share: "2%"
    },
    {
      roleZh: "柔和浅暖分割线",
      roleEn: "Warm Hairline Divider",
      cssVar: "--int-border",
      hex: "#DEDAD4",
      share: "1%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "LabilVariable",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "400",
      lineHeight: "48px (1.20)",
      tracking: "1px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 40px; font-weight: 400; line-height: 1.2; letter-spacing: 1px; color: #2B2B2B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Labil",
      freeAlternative: "Space Grotesk",
      size: "13px",
      weight: "500",
      lineHeight: "18.2px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 13px; font-weight: 500; line-height: 1.4; color: #2B2B2B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Bradford",
      freeAlternative: "Newsreader",
      size: "17px",
      weight: "400",
      lineHeight: "25px (1.47)",
      tracking: "0.09px",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 17px; font-weight: 400; line-height: 1.47; letter-spacing: 0.09px; color: #141414;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖杏频道方形标签（Events）",
      targetEn: "Warm Apricot Channel Tile",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 64px · background: #FFEDD1",
      cssSnippet:
        "height: 64px; padding: 0 12.5px; border-radius: 0px; background: #FFEDD1; color: #2B2B2B;"
    },
    {
      targetZh: "锐角插画报道卡片",
      targetEn: "Sharp 0px Art Story Card",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "border-radius: 0px; background: #FFFFFF; box-shadow: none;"
    },
    {
      targetZh: "纯白杂志报头容器栏",
      targetEn: "White Masthead Container",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #FFFFFF · color: #141414",
      cssSnippet:
        "background: #FFFFFF; color: #141414; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖杏频道标签按钮",
      targetEn: "Warm Apricot Nav Tile",
      restBg: "#FFEDD1",
      restBorder: "transparent",
      restColor: "#2B2B2B",
      hoverBg: "#2B2B2B",
      hoverBorder: "transparent",
      hoverColor: "#FFEDD1",
      transition: "160ms ease",
      cssSnippet:
        ".int-tile { background: #FFEDD1; color: #2B2B2B; border-radius: 0px; transition: all 160ms ease; }\n.int-tile:hover { background: #2B2B2B; color: #FFEDD1; }"
    },
    {
      targetZh: "电紫强调文字链接",
      targetEn: "Electric Violet Accent Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#6219FF",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#2B2B2B",
      transition: "150ms ease",
      cssSnippet:
        ".int-link { color: #6219FF; transition: color 150ms ease; }\n.int-link:hover { color: #2B2B2B; }"
    }
  ]
};
