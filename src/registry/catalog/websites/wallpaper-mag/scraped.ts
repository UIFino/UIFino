import type { CatalogScrapedData } from "@/core/design-md";

export const wallpaperMagScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wallpaper.com/",
      desktopImg: "/catalog/wallpaper-mag/pages/home-desktop.jpg",
      mobileImg: "/catalog/wallpaper-mag/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白杂志报头顶栏",
          nameEn: "Minimal Print Masthead",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "紧凑白底报头居中托起经典 Wallpaper* 星号字标与频道链接。",
          noteEn: "Compact white masthead bar framing the iconic Wallpaper* lockup and vertical links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "建筑头条画幅与推荐",
          nameEn: "Lead Architecture Hero",
          layoutZh: "大图配辅列",
          layoutEn: "Hero Feature",
          noteZh: "全宽建筑摄影领衔首页焦点，下方紧接简洁图文摘要与赞助横幅。",
          noteEn: "Wide architectural hero plate paired with crisp editorial deck copy and lead thumbnails.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 20.1 },
            mobile: { topPct: 1.05, heightPct: 17.95 }
          }
        },
        {
          index: "03",
          nameZh: "最新资讯与编辑精选流",
          nameEn: "Latest News & Editor Picks",
          layoutZh: "四列资讯格",
          layoutEn: "4-Col Stories",
          noteZh: "细线划分 Latest News 与 Editor's Picks 多列专题卡片网格。",
          noteEn: "Hairline-ruled multi-column story grids covering Latest News and Editor's Picks.",
          bounds: {
            desktop: { topPct: 21, heightPct: 28 },
            mobile: { topPct: 19, heightPct: 28 }
          }
        },
        {
          index: "04",
          nameZh: "设计室内腕表时尚频道",
          nameEn: "Design, Watches & Fashion",
          layoutZh: "分章杂志格",
          layoutEn: "Sectioned Grid",
          noteZh: "逐章呈现 Design & Interiors、Watches & Jewellery、Fashion & Beauty 与 Travel 深度报道。",
          noteEn: "Vertical magazine chapters indexing interiors, watches, fashion, and global travel stories.",
          bounds: {
            desktop: { topPct: 49, heightPct: 43.5 },
            mobile: { topPct: 47, heightPct: 45 }
          }
        },
        {
          index: "05",
          nameZh: "深石墨全幅杂志页脚",
          nameEn: "Obsidian Magazine Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "整块 #18181B 深灰黑页脚搭配白色 Wallpaper* 字标与版权目录。",
          noteEn: "Deep #18181B obsidian footer framing the white Wallpaper* wordmark and global imprint links.",
          bounds: {
            desktop: { topPct: 92.5, heightPct: 7.5 },
            mobile: { topPct: 92, heightPct: 8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wm-sec-01",
      index: "01",
      nameZh: "杂志报头与建筑头条",
      nameEn: "Masthead & Architecture Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/wallpaper-mag/sections/01-section.webp",
      noteZh: "极净纯白报头衔接高清建筑泳池摄影，呈现顶级纸媒视野。",
      noteEn: "Gallery-white masthead flowing directly into wide-format architectural photography."
    },
    {
      id: "wm-sec-02",
      index: "02",
      nameZh: "最新资讯四列网格",
      nameEn: "Latest News 4-Col Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2280px)",
      img: "/catalog/wallpaper-mag/sections/02-latest.webp",
      noteZh: "1px 浅灰分隔线整齐组织最新设计资讯与摄影缩略图。",
      noteEn: "Crisp hairline dividers aligning latest design stories and square thumbnails."
    },
    {
      id: "wm-sec-03",
      index: "03",
      nameZh: "编辑精选与专题导读",
      nameEn: "Editor's Picks Showcase",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3700px)",
      img: "/catalog/wallpaper-mag/sections/03-editors.webp",
      noteZh: "衬线栏目头配合均衡留白突显精选长文与文化评论。",
      noteEn: "Serif chapter headings and generous whitespace spotlighting curated feature essays."
    },
    {
      id: "wm-sec-04",
      index: "04",
      nameZh: "设计与室内频道展墙",
      nameEn: "Design & Interiors Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5300px)",
      img: "/catalog/wallpaper-mag/sections/04-design.webp",
      noteZh: "大比例高清室内设计摄影以 0px 直切边缘整齐排列。",
      noteEn: "Sharp 0px rectangular frames showcasing international interior and object design."
    },
    {
      id: "wm-sec-05",
      index: "05",
      nameZh: "深石墨全幅杂志页脚",
      nameEn: "Obsidian Print Footer",
      selector: "<footer>",
      bbox: "1440 × 796px (y: 9900px)",
      img: "/catalog/wallpaper-mag/sections/05-footer.webp",
      noteZh: "#18181B 深灰黑页脚稳重收尾，呈现白色星标与版权链接。",
      noteEn: "Grounded #18181B footer featuring the white asterisk lockup and imprint directory."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--wm-canvas",
      hex: "#FFFFFF",
      share: "85.8%"
    },
    {
      roleZh: "深石墨页脚底色",
      roleEn: "Obsidian Footer Surface",
      cssVar: "--wm-obsidian",
      hex: "#18181B",
      share: "12.9%"
    },
    {
      roleZh: "炭灰主文字颜色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--wm-ink",
      hex: "#333333",
      share: "1.2%"
    },
    {
      roleZh: "暖灰次级说明字",
      roleEn: "Neutral Muted Gray",
      cssVar: "--wm-muted",
      hex: "#555555",
      share: "0.5%"
    },
    {
      roleZh: "印刷细线边框色",
      roleEn: "Print Hairline Rule",
      cssVar: "--wm-border",
      hex: "#CCCCCC",
      share: "0.6%"
    },
    {
      roleZh: "浅雾时间戳文字",
      roleEn: "Muted Caption Ink",
      cssVar: "--wm-caption",
      hex: "#999999",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Palatino",
      freeAlternative: "Newsreader",
      size: "28px",
      weight: "700",
      lineHeight: "26px (0.93)",
      tracking: "0.6px",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 28px; font-weight: 700; line-height: 1.05; letter-spacing: 0.6px; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Arial",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "30px (1.67)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.67; color: #000000;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "11px",
      weight: "500",
      lineHeight: "15.4px (1.40)",
      tracking: "0.08em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: #555555;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "锐角印刷摄影图框",
      targetEn: "Sharp 0px Editorial Photo",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "aspect-ratio: 3/2 · object-fit: cover",
      cssSnippet:
        "border-radius: 0px; width: 100%; aspect-ratio: 3 / 2; object-fit: cover;"
    },
    {
      targetZh: "印刷水平频道分割线",
      targetEn: "Horizontal Print Hairline",
      radius: "0px",
      border: "1px solid #CCCCCC",
      shadow: "none",
      extra: "border-bottom: 1px solid #CCCCCC",
      cssSnippet:
        "border-bottom: 1px solid #CCCCCC; padding-bottom: 12px; margin-bottom: 24px;"
    },
    {
      targetZh: "深石墨杂志订阅按钮",
      targetEn: "Obsidian Subscribe CTA",
      radius: "0px",
      border: "1px solid #18181B",
      shadow: "none",
      extra: "background: #18181B · color: #FFFFFF",
      cssSnippet:
        "background: #18181B; color: #FFFFFF; border-radius: 0px; padding: 10px 20px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深石墨订阅主按钮",
      targetEn: "Obsidian Subscribe Button",
      restBg: "#18181B",
      restBorder: "#18181B",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".wm-sub { background: #18181B; color: #FFFFFF; border-radius: 0px; transition: background-color 180ms ease; }\n.wm-sub:hover { background: #333333; }"
    },
    {
      targetZh: "文章标题细线悬停态",
      targetEn: "Article Headline Hover Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#18181B",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#555555",
      transition: "160ms ease",
      cssSnippet:
        ".wm-link { color: #18181B; transition: color 160ms ease; }\n.wm-link:hover { color: #555555; text-decoration: underline; }"
    }
  ]
};
