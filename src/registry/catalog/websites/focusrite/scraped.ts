import type { CatalogScrapedData } from "@/core/design-md";

export const focusriteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1201px",
  pages: [
    {
      id: "home",
      titleZh: "音频首页",
      titleEn: "Home",
      path: "/",
      url: "https://focusrite.com/",
      desktopImg: "/catalog/focusrite/pages/home-desktop.jpg",
      mobileImg: "/catalog/focusrite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与黑底顶栏",
          nameEn: "Announcement Strip & Dark Header",
          layoutZh: "双层导航栏",
          layoutEn: "2-Tier Dark Nav",
          noteZh: "含顶部细公告条与 90px 黑底主导航，左侧金色 ff 徽标，中部产品线直达，右侧搜索与购物车图标。",
          noteEn: "Compact 90px dark header with announcement strip, gold ff mark, range navigation, search, and cart actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "黑棚红机身首屏横幅",
          nameEn: "Obsidian & Crimson Hero Banner",
          layoutZh: "全幅暗调主屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "纯黑影棚托起阳极氧化红 Scarlett 声卡阵列，左置 48px 白色粗体标题与白框直角按钮。",
          noteEn: "Pure #000000 stage spotlighting crimson Scarlett interfaces with 48px bold white headline and outlined button.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 8.38 },
            mobile: { topPct: 0.87, heightPct: 7.13 }
          }
        },
        {
          index: "03",
          nameZh: "促销与推荐单品轮播",
          nameEn: "Sale & Recommended Carousels",
          layoutZh: "四列白底商品",
          layoutEn: "4-Col Product Row",
          noteZh: "纯白画布横向排列四等列声卡商品卡与圆形翻页控件，无冗余边框以留白承托硬件质感。",
          noteEn: "Clean #FFFFFF canvas hosting four-column hardware cards with minimal pagination dots and generous whitespace.",
          bounds: {
            desktop: { topPct: 9.2, heightPct: 10.8 },
            mobile: { topPct: 8.0, heightPct: 10.2 }
          }
        },
        {
          index: "04",
          nameZh: "暗调品牌故事插页",
          nameEn: "Dark Editorial Story Interlude",
          layoutZh: "全幅摄影插页",
          layoutEn: "Full-Bleed Story",
          noteZh: "低照度录音棚人像与礼品包装摄影贯穿全宽，左侧白色短标题呼应音乐创作情绪。",
          noteEn: "Full-width moody studio photography pairing concise left-aligned display type with warm tungsten lighting.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 10.0 },
            mobile: { topPct: 18.2, heightPct: 4.8 }
          }
        },
        {
          index: "05",
          nameZh: "产品线矩阵与热销栏",
          nameEn: "Range Explorer & Popular Picks",
          layoutZh: "网格与传承块",
          layoutEn: "Range Grid + Bio",
          noteZh: "双行无框设备缩略图展示全系声卡家族，穿插 1985 年声学传承双栏图文与热销推荐。",
          noteEn: "Two-row hardware lineup explorer alternating with a 1985 heritage split feature and popular product rail.",
          bounds: {
            desktop: { topPct: 30.0, heightPct: 20.0 },
            mobile: { topPct: 23.0, heightPct: 20.5 }
          }
        },
        {
          index: "06",
          nameZh: "选型导购与双系特写",
          nameEn: "Finder Banner & Series Splits",
          layoutZh: "图文交替双栏",
          layoutEn: "Split Showcases",
          noteZh: "暗房选型导购横幅下接 Scarlett 与 Clarett+ 交替双栏大图特写，建立专业分级心智。",
          noteEn: "Dark interface-finder banner followed by alternating Scarlett and Clarett+ split photography modules.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 22.0 },
            mobile: { topPct: 43.5, heightPct: 19.0 }
          }
        },
        {
          index: "07",
          nameZh: "专业系列软件与专栏",
          nameEn: "Pro Ranges, Software & Articles",
          layoutZh: "三列卡片矩阵",
          layoutEn: "3-Col Card Grid",
          noteZh: "依次排布 ISA/RedNet 专业机架系列、配套插件软件三列卡片及音乐制作实战文章墙。",
          noteEn: "Stacked three-column grids for ISA/RedNet rack gear, bundled audio plugins, and educational articles.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 18.4 },
            mobile: { topPct: 62.5, heightPct: 19.7 }
          }
        },
        {
          index: "08",
          nameZh: "纯黑多列站脚矩阵",
          nameEn: "Obsidian Multi-Column Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Mega Footer",
          noteZh: "纯黑底色左侧放置邮件订阅表单，右侧五列清晰展开产品、支持、社区与地区币种切换。",
          noteEn: "Full #000000 footer pairing newsletter capture on the left with five link columns and region selectors.",
          bounds: {
            desktop: { topPct: 90.4, heightPct: 9.6 },
            mobile: { topPct: 82.2, heightPct: 17.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "focusrite-sec-01",
      index: "01",
      nameZh: "顶栏与公告条",
      nameEn: "Header & Announcement Strip",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/focusrite/sections/01-header.webp",
      noteZh: "90px 纯黑顶栏含顶部细公告条、金色 ff 周年徽标与横向产品线入口。",
      noteEn: "90px #000000 header with slim promo strip, gold ff emblem, and horizontal product links."
    },
    {
      id: "focusrite-sec-02",
      index: "02",
      nameZh: "暗房声卡首屏主视觉",
      nameEn: "Crimson Hardware Hero Stage",
      selector: "<article>",
      bbox: "1440 × 840px (y: 90px)",
      img: "/catalog/focusrite/sections/02-article.webp",
      noteZh: "纯黑影棚光影突出 Scarlett 标志性阳极红铝合金机身，搭配左对齐粗体白字。",
      noteEn: "Low-key black studio hero isolating crimson anodized Scarlett chassis beside left-aligned bold white type."
    },
    {
      id: "focusrite-sec-03",
      index: "03",
      nameZh: "白底促销商品陈列",
      nameEn: "Light-Canvas Sale Carousel",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4933px)",
      img: "/catalog/focusrite/sections/03-article.webp",
      noteZh: "从纯黑骤切纯白画布，以四等列高对比硬件抠图呈现 Holiday Sale 单品。",
      noteEn: "Stark switch from obsidian to #FFFFFF canvas showcasing four-column product cutouts."
    },
    {
      id: "focusrite-sec-04",
      index: "04",
      nameZh: "页脚分隔锚点条",
      nameEn: "Footer Transition Bar",
      selector: "<footer>",
      bbox: "1440 × 61px (y: 9863px)",
      img: "/catalog/focusrite/sections/04-footer.webp",
      noteZh: "高对比黑白过渡锚点区，明确隔开白底内容文章墙与纯黑页脚区域。",
      noteEn: "High-contrast monochrome boundary transitioning from the editorial articles into the dark footer."
    },
    {
      id: "focusrite-sec-05",
      index: "05",
      nameZh: "五列导航与订阅页脚",
      nameEn: "Newsletter & Sitemap Footer",
      selector: "<article>",
      bbox: "1440 × 718px (y: 9924px)",
      img: "/catalog/focusrite/sections/05-article.webp",
      noteZh: "暗底网格左侧内嵌精简订阅框，右侧分栏组织硬件分类、固件支持与社群入口。",
      noteEn: "Dark footer layout combining compact newsletter input with five crisp navigation columns."
    },
    {
      id: "focusrite-sec-06",
      index: "06",
      nameZh: "底部版权与支付徽章",
      nameEn: "Legal & Payment Strip",
      selector: "<article>",
      bbox: "1440 × 268px (y: 10642px)",
      img: "/catalog/focusrite/sections/06-article.webp",
      noteZh: "极暗底部收口行，整齐排列版权条款与主流支付通道小徽章。",
      noteEn: "Minimal bottom strip housing legal metadata and crisp monochrome/color payment badges."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白商品展示画布",
      roleEn: "Pure White Merch Canvas",
      cssVar: "--fr-canvas",
      hex: "#FFFFFF",
      share: "30.7%"
    },
    {
      roleZh: "暗房影棚主视觉黑",
      roleEn: "Obsidian Studio Black",
      cssVar: "--fr-obsidian",
      hex: "#000000",
      share: "67.8%"
    },
    {
      roleZh: "深炭灰正文与标题色",
      roleEn: "Charcoal UI Ink",
      cssVar: "--fr-ink",
      hex: "#1D1D20",
      share: "1.2%"
    },
    {
      roleZh: "浅灰商品卡片衬底",
      roleEn: "Soft Studio Surface",
      cssVar: "--fr-surface",
      hex: "#F5F5F7",
      share: "1.3%"
    },
    {
      roleZh: "铝合金中性边框灰",
      roleEn: "Brushed Hairline Border",
      cssVar: "--fr-border",
      hex: "#CECECE",
      share: "0.4%"
    },
    {
      roleZh: "Scarlett 标志阳极红",
      roleEn: "Scarlett Anodized Red",
      cssVar: "--fr-accent",
      hex: "#B51E23",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TT Norms Pro Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "62.4px (1.30)",
      tracking: "0.25px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.3; letter-spacing: 0.25px; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "TT Norms Pro Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "700",
      lineHeight: "40px (1.00)",
      tracking: "0.25px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 40px; font-weight: 700; line-height: 1.0; letter-spacing: 0.25px; color: #1D1D20;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "TT Norms Pro Bold",
      freeAlternative: "Inter",
      size: "33px",
      weight: "700",
      lineHeight: "42.9px (1.30)",
      tracking: "0.25px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 33px; font-weight: 700; line-height: 1.3; letter-spacing: 0.25px; color: #1D1D20;'
    },
    {
      level: "Body Copy",
      detectedFamily: "TT Norms Pro Regular",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "20.8px (1.30)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.3; color: #1D1D20;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主视觉黑底白框行动按钮",
      targetEn: "Hero Outlined Action Button",
      radius: "8px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 43px · padding: 0 20px",
      cssSnippet:
        "height: 43px; padding: 0 20px; border-radius: 8px; background: #000000; border: 1px solid #FFFFFF; color: #FFFFFF;"
    },
    {
      targetZh: "白底无框硬件商品卡容器",
      targetEn: "Borderless Hardware Card",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #F5F5F7 thumbnail stage",
      cssSnippet:
        "border-radius: 8px; background: #FFFFFF; padding: 0; border: none; box-shadow: none;"
    },
    {
      targetZh: "顶部单行黑底导航条",
      targetEn: "Obsidian Navigation Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 60px nav + 30px promo strip",
      cssSnippet:
        "height: 90px; background: #000000; color: #FFFFFF; border: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主视觉行动按钮（Shop now）",
      targetEn: "Hero Shop Now Button",
      restBg: "#000000",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#1D1D20",
      hoverBorder: "#CECECE",
      hoverColor: "#FFFFFF",
      transition: "opacity 300ms ease, color 300ms ease, border-color 300ms ease",
      cssSnippet:
        ".fr-btn { background: #000000; border: 1px solid #FFFFFF; color: #FFFFFF; transition: border-color 300ms ease, opacity 300ms ease; }\n.fr-btn:hover { background: #1D1D20; border-color: #CECECE; }"
    },
    {
      targetZh: "商品线卡片标题链接",
      targetEn: "Product Card Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#1D1D20",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#595960",
      transition: "color 220ms ease",
      cssSnippet:
        ".fr-card-link { color: #1D1D20; transition: color 220ms ease; }\n.fr-card-link:hover { color: #595960; }"
    }
  ]
};
