import type { CatalogScrapedData } from "@/core/design-md";

export const nothingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nothing.tech/",
      desktopImg: "/catalog/nothing/pages/home-desktop.jpg",
      mobileImg: "/catalog/nothing/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "点阵三段顶栏",
          layoutEn: "Dot Header",
          noteZh: "实测高度 95px，#FFC700 醒目公告条与 Ndot 点阵风悬浮白框导航条清晰排列核心产品线。",
          noteEn: "Measured 95px top bar combining an amber announcement bar with the monochrome floating menu pill.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.9
            },
            mobile: {
              topPct: 0,
              heightPct: 0.85
            }
          }
        },
        {
          index: "02",
          nameZh: "核心首屏与视觉焦点",
          nameEn: "Primary Hero & Visual Anchor",
          layoutZh: "微距黑底首屏",
          layoutEn: "Hardware Hero",
          noteZh: "以超近距离工业美学透明耳机/硬件棚拍配合左下锐利编辑衬线大标题与矩形白钮确立全站节奏。",
          noteEn: "Macro transparent-hardware studio photography anchored by crisp serif headlines and sharp rectangular buttons.",
          bounds: {
            desktop: {
              topPct: 0.9,
              heightPct: 16.1
            },
            mobile: {
              topPct: 0.85,
              heightPct: 16.15
            }
          }
        },
        {
          index: "03",
          nameZh: "核心能力展示与交互卡片",
          nameEn: "Core Capabilities & Interactive Cards",
          layoutZh: "冷灰货架网格",
          layoutEn: "Product Shelf",
          noteZh: "Shop by category 四列纯灰方块（#EAEAEA）规整陈列音频与手机品类并交替纯黑硬照段。",
          noteEn: "Neutral #EAEAEA product shelves showcasing audio, phones, and watches between #000000 campaign bands.",
          bounds: {
            desktop: {
              topPct: 17,
              heightPct: 40
            },
            mobile: {
              topPct: 17,
              heightPct: 38
            }
          }
        },
        {
          index: "04",
          nameZh: "深度架构、生态集成与客户验证",
          nameEn: "Architecture, Ecosystem & Social Proof",
          layoutZh: "联名声学段",
          layoutEn: "Brand Stories",
          noteZh: "交替穿插联名故事摄影、CMF Speaker 系列双栏阵列与为什么选择官网信任保障条。",
          noteEn: "Alternates editorial artist photography, dual CMF Speaker showcases, and warranty trust icons.",
          bounds: {
            desktop: {
              topPct: 57,
              heightPct: 33.08
            },
            mobile: {
              topPct: 55,
              heightPct: 31
            }
          }
        },
        {
          index: "05",
          nameZh: "底部转化收口与多列目录页脚",
          nameEn: "Closing CTA & Multi-Column Footer",
          layoutZh: "点阵黑页脚",
          layoutEn: "Dark Footer",
          noteZh: "黑底白框电子报订阅模块直接下接居中大字号链接索引与站点地区选择条。",
          noteEn: "Subscribes via a crisp dark input block above oversized uppercase footer links and store switcher.",
          bounds: {
            desktop: {
              topPct: 90.08,
              heightPct: 9.92
            },
            mobile: {
              topPct: 86,
              heightPct: 14
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nothing-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 99px (y: 0px)",
      img: "/catalog/nothing/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 95px，警示黄横幅下挂精简矩形白底导航条。",
      noteEn: "Measured 95px top bar pairing the announcement ribbon and floating dot-matrix menu."
    },
    {
      id: "nothing-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 979px (y: 95px)",
      img: "/catalog/nothing/sections/02-hero.webp",
      nameZh: "透明耳机首屏与微距工业舞台",
      nameEn: "Hero Headline & Hardware Stage",
      noteZh: "透明声学结构特写搭配左侧 NType82 衬线标题与 SHOP NOW 矩形钮。",
      noteEn: "Macro studio photography of transparent Headphone (1) paired with sharp editorial typography."
    },
    {
      id: "nothing-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 760px (y: 896px)",
      img: "/catalog/nothing/sections/03-section.webp",
      nameZh: "冷灰四列硬件货架与品类直达",
      nameEn: "Shop by Category Industrial Shelf",
      noteZh: "4 个平铺 #EAEAEA 冷灰正方形瓷砖零投影直接托起高频产品俯拍图。",
      noteEn: "Flat #EAEAEA square retail tiles presenting core hardware categories without SaaS shadows."
    },
    {
      id: "nothing-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1800px)",
      img: "/catalog/nothing/sections/04-section.webp",
      nameZh: "纯黑 Ear (note) 金属侧键特写区",
      nameEn: "Black-Canvas Macro Detail Band",
      noteZh: "高反差纯黑背景下聚焦 TALK 实体按键与精细铝合金倒角，制造视觉节奏切换。",
      noteEn: "Sharp #000000 editorial contrast spotlighting machined Talk button hardware details."
    },
    {
      id: "nothing-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 860px (y: 2999px)",
      img: "/catalog/nothing/sections/05-pricing-tiers.webp",
      nameZh: "非对称硬件组合陈列画廊",
      nameEn: "Asymmetric Hardware Showcase",
      noteZh: "打破单调等宽排列，使用高低错落的灰色画框突出旗舰头戴、手机与真无线产品。",
      noteEn: "Asymmetric #EAEAEA gallery grid contrasting flagship audio and phone silhouettes."
    },
    {
      id: "nothing-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 1050px (y: 9538px)",
      img: "/catalog/nothing/sections/06-footer.webp",
      nameZh: "点阵邮件订阅与黑底目录页脚",
      nameEn: "Newsletter & Dark Brand Footer",
      noteZh: "黑底黄钮邮件订阅块无缝衔接居中大字号链接列表与地区切换菜单。",
      noteEn: "Black canvas pairing the amber newsletter CTA with bold stacked footer links."
    }
  ],
  measuredColors: [
    {
      roleZh: "品类货架区与整体浅色主画布",
      roleEn: "Industrial Shelf Gray",
      cssVar: "--brand-c1",
      hex: "#F4F4F4",
      share: "48.7%"
    },
    {
      roleZh: "硬件金属纹理与次级说明文字",
      roleEn: "Graphite Steel",
      cssVar: "--brand-c2",
      hex: "#595A5A",
      share: "21.5%"
    },
    {
      roleZh: "首屏与预约等待段纯黑高对比底板",
      roleEn: "Macro Studio Black",
      cssVar: "--brand-c3",
      hex: "#000000",
      share: "20.3%"
    },
    {
      roleZh: "顶部悬浮导航条底色与细框分隔线",
      roleEn: "Machined Border Gray",
      cssVar: "--brand-c4",
      hex: "#D8D9D9",
      share: "8.3%"
    },
    {
      roleZh: "衬线标题、导航文案与按钮文字",
      roleEn: "Pure Ink Black",
      cssVar: "--brand-c5",
      hex: "#040404",
      share: "0.2%"
    },
    {
      roleZh: "顶部促销公告条与硬件高亮焦点",
      roleEn: "Industrial Signal Yellow",
      cssVar: "--brand-c6",
      hex: "#FFC700",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 48px; font-weight: 400; line-height: 48px; letter-spacing: 0px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 48px; font-weight: 400; line-height: 48px; letter-spacing: 0px; color: #040404;"
    },
    {
      level: "H3 Product Card",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "24px",
      weight: "400",
      lineHeight: "26.4px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 24px; font-weight: 400; line-height: 26.4px; letter-spacing: 0px; color: #040404;"
    },
    {
      level: "Dot-Matrix Eyebrow",
      detectedFamily: "Ndot-Bold",
      freeAlternative: "Space Mono",
      size: "20px",
      weight: "500",
      lineHeight: "20px",
      tracking: "0.04em",
      cssSnippet: "font-family: \"Space Mono\", sans-serif; font-size: 20px; font-weight: 500; line-height: 20px; letter-spacing: 0.04em; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部居中悬浮工业灰导航条配警示黄细公告条",
      targetEn: "Floating Top Nav",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "95px combined top zone · centered gray nav strip + yellow bar",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 95px combined top zone · centered gray nav strip + yellow bar */"
    },
    {
      targetZh: "40px 高度、4px 微圆角纯白硬朗矩形主钮",
      targetEn: "Machined CTA Button",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "114px × 40px · bg #FFFFFF · text #040404 · radius 4px",
      cssSnippet: "border-radius: 4px; border: 1px solid transparent; /* 114px × 40px · bg #FFFFFF · text #040404 · radius 4px */"
    },
    {
      targetZh: "四列等宽冷灰产品货架配左下角下划线等宽品类链接",
      targetEn: "4-Col Category Shelf",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "4-column equal product tiles · flat cool gray fill · mono link",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 4-column equal product tiles · flat cool gray fill · mono link */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停微暗至工业浅灰并推动右侧细箭头轻移",
      targetEn: "SHOP NOW Button",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#040404",
      hoverBg: "#EAEAEA",
      hoverBorder: "transparent",
      hoverColor: "#040404",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".nothing-interactive { background: #FFFFFF; border-color: transparent; color: #040404; transition: all 180ms ease; }\n.nothing-interactive:hover { background: #EAEAEA; border-color: transparent; color: #040404; }"
    },
    {
      targetZh: "悬停产品图轻幅微放大，保持工业棚拍干净边界",
      targetEn: "Category Tile",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#111827",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".nothing-interactive { background: transparent; border-color: transparent; color: #111827; transition: all 180ms ease; }\n.nothing-interactive:hover { background: transparent; border-color: transparent; color: #111827; }"
    }
  ]
};
