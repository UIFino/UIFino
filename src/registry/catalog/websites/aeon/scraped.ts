import type { CatalogScrapedData } from "@/core/design-md";

export const aeonScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "杂志首页",
      titleEn: "Home",
      path: "/",
      url: "https://aeon.co/",
      desktopImg: "/catalog/aeon/pages/home-desktop.webp",
      mobileImg: "/catalog/aeon/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "洋红刊头与导航条",
          nameEn: "Magenta Masthead Bar",
          layoutZh: "双行刊头栏",
          layoutEn: "Masthead Bar",
          noteZh: "居中醒目的洋红品红（#930B51）Aeon 徽标搭配极简左右栏目入口，形成经典人文期刊刊头气质。",
          noteEn: "Centered magenta (#930B51) Aeon wordmark framed by sparse editorial navigation and sister-publication links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.85 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "全幅纪实摄影头条封面",
          nameEn: "Full-Bleed Essay Hero",
          layoutZh: "全幅画幅头",
          layoutEn: "Full-Bleed Art",
          noteZh: "高分辨率纪实照片直接铺满首屏，叠加 72px 白色高对比衬线标题与简短摘要导语。",
          noteEn: "Full-width editorial photography topped by a sharp 72px white serif headline and concise essay deck.",
          bounds: {
            desktop: { topPct: 1.85, heightPct: 10.9 },
            mobile: { topPct: 0.7, heightPct: 3.18 }
          }
        },
        {
          index: "03",
          nameZh: "三栏文章矩阵与热门专题",
          nameEn: "Essay Grid & Popular Essays",
          layoutZh: "三列杂志墙",
          layoutEn: "3-Col Magazine",
          noteZh: "纯白纸面上以零圆角纪实配图与高雅宝石色栏目条（绯红 / 青绿 / 藏蓝 / 赭金）节奏排布长文、短片与月度热读。",
          noteEn: "Zero-radius photography tiles organized in balanced 3-column print rows across jewel-toned category markers (#9C110D / #035A6D / #0C796E / #C16E15).",
          bounds: {
            desktop: { topPct: 12.75, heightPct: 79.72 },
            mobile: { topPct: 3.88, heightPct: 90.43 }
          }
        },
        {
          index: "04",
          nameZh: "邮件订阅与期刊多栏页脚",
          nameEn: "Newsletter & Editorial Footer",
          layoutZh: "订阅加页脚",
          layoutEn: "Form + Footer",
          noteZh: "纯白底细线分隔的邮件简报订阅区与完整主题索引页脚平稳收束整期杂志。",
          noteEn: "Hairline-separated newsletter signup bar and neat multi-column topic sitemap anchoring the issue.",
          bounds: {
            desktop: { topPct: 92.47, heightPct: 7.53 },
            mobile: { topPct: 94.31, heightPct: 5.69 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "aeon-sec-01",
      index: "01",
      nameZh: "洋红经典人文刊头",
      nameEn: "Magenta Editorial Masthead",
      selector: "<section>",
      bbox: "1440 × 126px (y: 0px)",
      img: "/catalog/aeon/sections/01-header.webp",
      noteZh: "纯净白底托起高饱和洋红（#930B51）经典刊名，顶部轻量工具栏克制留白。",
      noteEn: "Pure white masthead staging the unmistakable magenta (#930B51) wordmark beneath compact utility links."
    },
    {
      id: "aeon-sec-02",
      index: "02",
      nameZh: "全幅纪实摄影封面头条",
      nameEn: "Full-Bleed Essay Cover",
      selector: "<div>",
      bbox: "1440 × 634px (y: 126px)",
      img: "/catalog/aeon/sections/02-div.webp",
      noteZh: "72px 白色衬线主标直接压于饱满摄影暗部，张力堪比国际纸质月刊。",
      noteEn: "72px white serif display overlaid cleanly onto atmospheric photography evokes flagship print monthlies."
    },
    {
      id: "aeon-sec-03",
      index: "03",
      nameZh: "首屏三列深度文章网格",
      nameEn: "Primary 3-Col Essay Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 760px)",
      img: "/catalog/aeon/sections/03-div.webp",
      noteZh: "锐利零圆角图片卡片辅以细微宝石色分类标签，建立秩序分明的阅读目录。",
      noteEn: "Sharp 0px image cards tagged with jewel-toned section labels frame long-form ideas journalism."
    },
    {
      id: "aeon-sec-04",
      index: "04",
      nameZh: "本月热门精选专题带",
      nameEn: "Popular This Month Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2680px)",
      img: "/catalog/aeon/sections/03b-popular.webp",
      noteZh: "细横线分隔的精选阅读排行，保持杂志翻页般的清爽留白与图注比例。",
      noteEn: "Hairline-ruled curated roundup balancing rich editorial imagery with crisp sans-serif captions."
    },
    {
      id: "aeon-sec-05",
      index: "05",
      nameZh: "期刊订阅与完整主题页脚",
      nameEn: "Newsletter & Issue Footer",
      selector: "<footer>",
      bbox: "1440 × 449px (y: 5512px)",
      img: "/catalog/aeon/sections/04-footer.webp",
      noteZh: "极简直角订阅输入与 #930B51 强调按钮自然融入清爽白底多栏页脚。",
      noteEn: "Sharp newsletter form with a magenta accent button seated cleanly inside the white sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白杂志纸主画布",
      roleEn: "Pure Magazine White",
      cssVar: "--aeon-canvas",
      hex: "#FFFFFF",
      share: "27.6%"
    },
    {
      roleZh: "深绯红栏目主题色",
      roleEn: "Crimson Essay Tag",
      cssVar: "--aeon-crimson",
      hex: "#9C110D",
      share: "25.1%"
    },
    {
      roleZh: "经典洋红刊头主色",
      roleEn: "Magenta Brand Accent",
      cssVar: "--aeon-magenta",
      hex: "#930B51",
      share: "16.8%"
    },
    {
      roleZh: "深海青科学栏目色",
      roleEn: "Deep Teal Category",
      cssVar: "--aeon-teal",
      hex: "#035A6D",
      share: "16.6%"
    },
    {
      roleZh: "翠玉绿生态栏目色",
      roleEn: "Emerald Topic Accent",
      cssVar: "--aeon-green",
      hex: "#0C796E",
      share: "8.3%"
    },
    {
      roleZh: "赭石金文化栏目色",
      roleEn: "Ochre Gold Category",
      cssVar: "--aeon-ochre",
      hex: "#C16E15",
      share: "5.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeon Serif Symbol",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "600",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 600; line-height: 1.0; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "sansFont",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #111111;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "monoFont",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.1em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; letter-spacing: 0.1em; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角文章摄影图框",
      targetEn: "Sharp Essay Image Tile",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-w: 1200px · crisp print grid",
      cssSnippet: "border-radius: 0; overflow: hidden; background: #FFFFFF;"
    },
    {
      targetZh: "极简直角更多按钮",
      targetEn: "Flat Square MORE Button",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · bg: #ECECEC · ink: #595959",
      cssSnippet: "background: #ECECEC; color: #595959; height: 36px; padding: 0 24px; border-radius: 0;"
    },
    {
      targetZh: "洋红期刊订阅主按钮",
      targetEn: "Magenta Subscribe CTA",
      radius: "0px",
      border: "1px solid #930B51",
      shadow: "none",
      extra: "bg: #930B51 · ink: #FFFFFF",
      cssSnippet: "background: #930B51; color: #FFFFFF; border: 1px solid #930B51; border-radius: 0; padding: 10px 20px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "洋红订阅行动按钮",
      targetEn: "Magenta Subscribe Button",
      restBg: "#930B51",
      restBorder: "#930B51",
      restColor: "#FFFFFF",
      hoverBg: "#70083D",
      hoverBorder: "#70083D",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".aeon-btn { background: #930B51; color: #FFFFFF; border-radius: 0; transition: background 200ms ease; }\n.aeon-btn:hover { background: #70083D; }"
    },
    {
      targetZh: "浅灰扁平更多按钮（MORE）",
      targetEn: "Neutral MORE Button",
      restBg: "#ECECEC",
      restBorder: "#ECECEC",
      restColor: "#595959",
      hoverBg: "#111111",
      hoverBorder: "#111111",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".aeon-more { background: #ECECEC; color: #595959; border-radius: 0; transition: all 200ms ease; }\n.aeon-more:hover { background: #111111; color: #FFFFFF; }"
    }
  ]
};
