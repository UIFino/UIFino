import type { CatalogScrapedData } from "@/core/design-md";

export const cosmosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.cosmos.so/",
      desktopImg: "/catalog/cosmos/pages/home-desktop.webp",
      mobileImg: "/catalog/cosmos/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明画廊对称顶栏",
          nameEn: "Transparent Gallery Navbar",
          layoutZh: "左链中标右钮",
          layoutEn: "Symmetric Header",
          noteZh: "实测高度 80px，左侧八点花环徽标与三项静谧导航（Explore / Sequence / Shop），中央置 COSMOS 字标，右侧配纯黑全胶囊 Sign up。",
          noteEn: "80px height pairing the 8-dot rosette and 3 quiet links left, COSMOS wordmark center, and black Sign up pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.13 },
            mobile: { topPct: 0, heightPct: 2.4 }
          }
        },
        {
          index: "02",
          nameZh: "微倾散落图卡与胶囊搜索首屏",
          nameEn: "Floating Orbit Hero & Pill Search",
          layoutZh: "漂浮图加胶囊",
          layoutEn: "Orbit + Pill",
          noteZh: "纯白画布中央以 72px 紧字距标题配全圆角色轮搜索框与纯黑主钮，四周漂浮微倾斜灵感摄影小卡。",
          noteEn: "Centers 72px Cosmos Oracle type, color-wheel pill search, and black CTA orbited by tilted inspiration tiles.",
          bounds: {
            desktop: { topPct: 2.13, heightPct: 24.87 },
            mobile: { topPct: 2.4, heightPct: 24.6 }
          }
        },
        {
          index: "03",
          nameZh: "暖灰画廊功能卡与先锋时尚品牌列",
          nameEn: "Warm Gallery Cards & Fashion Roster",
          layoutZh: "暖灰卡加字列",
          layoutEn: "Cards + Type List",
          noteZh: "在无边框 #F5F4F2 暖灰圆角卡中展示按色检索与 AI 过滤，下方以超大粗体名录罗列 Courrèges、6397、Repetto 等品牌。",
          noteEn: "Frameless #F5F4F2 cards showcasing color search and AI filters above a monumental fashion brand roster.",
          bounds: {
            desktop: { topPct: 27, heightPct: 40 },
            mobile: { topPct: 27, heightPct: 43 }
          }
        },
        {
          index: "04",
          nameZh: "策展人收藏集与全球创意机构背书",
          nameEn: "Curator Clusters & Creative Logos",
          layoutZh: "策展卡加标带",
          layoutEn: "Curators + Logos",
          noteZh: "展示真实策展人头像与三联灵感卡（Follow 胶囊），下方陈列 Nike、Aēsop、Apple、Spotify 极淡单色徽标。",
          noteEn: "Highlights real curator moodboard clusters with Follow pills above subtle Nike, Aēsop, Apple, and Spotify marks.",
          bounds: {
            desktop: { topPct: 67, heightPct: 19 },
            mobile: { topPct: 70, heightPct: 14 }
          }
        },
        {
          index: "05",
          nameZh: "极简发现宣言与单行留白页脚",
          nameEn: "Minimalist Closing CTA & Quiet Footer",
          layoutZh: "宣言加极简脚",
          layoutEn: "Closing + Footer",
          noteZh: "以 Discover what's next 大字与纯黑胶囊收束，底部贴边单行排布版权与 Connect / More 轻量链接。",
          noteEn: "Closes with oversized Discover what's next copy, black pill CTA, and a quiet single-baseline footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "灵感探索",
      titleEn: "Explore",
      path: "/explore",
      url: "https://www.cosmos.so/explore",
      desktopImg: "/catalog/cosmos/pages/pricing-desktop.webp",
      mobileImg: "/catalog/cosmos/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "内嵌胶囊搜索的画廊顶栏",
          nameEn: "Search-Embedded Gallery Navbar",
          layoutZh: "左链中搜右钮",
          layoutEn: "Nav + Pill Search",
          noteZh: "实测高度 80px，子页顶栏中央直接嵌入全圆角视觉搜索胶囊与色轮按钮。",
          noteEn: "80px height embedding the full-pill visual & color-wheel search bar directly in the center.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.99 },
            mobile: { topPct: 0, heightPct: 1.44 }
          }
        },
        {
          index: "02",
          nameZh: "五列高密度策展瀑布与主题聚类",
          nameEn: "5-Column Curated Masonry & Clusters",
          layoutZh: "五列摄影画墙",
          layoutEn: "5-Col Photo Grid",
          noteZh: "大圆角无边框实拍卡片按工业设计、建筑光影、时装廓形与平面排版规整铺展，零多余社交计数器干扰。",
          noteEn: "Borderless rounded photography tiles spanning industrial design, architecture, fashion, and graphic print.",
          bounds: {
            desktop: { topPct: 1.99, heightPct: 88.01 },
            mobile: { topPct: 1.44, heightPct: 85.56 }
          }
        },
        {
          index: "03",
          nameZh: "注册收口与极简贴边页脚",
          nameEn: "Signup Prompt & Baseline Footer",
          layoutZh: "引导加单行脚",
          layoutEn: "Prompt + Footer",
          noteZh: "底部回归纯白留白与单行版权链接收口。",
          noteEn: "Returns to calm gallery whitespace and a single-row copyright footer.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "文化周刊",
      titleEn: "Sequence",
      path: "/sequence",
      url: "https://www.cosmos.so/sequence",
      desktopImg: "/catalog/cosmos/pages/changelog-desktop.webp",
      mobileImg: "/catalog/cosmos/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明画廊对称顶栏",
          nameEn: "Transparent Gallery Navbar",
          layoutZh: "左链中标右钮",
          layoutEn: "Symmetric Header",
          noteZh: "实测高度 80px，突出 Sequence 文化杂志频道激活态。",
          noteEn: "80px height highlighting the active Sequence editorial tab.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.94 },
            mobile: { topPct: 0, heightPct: 1.97 }
          }
        },
        {
          index: "02",
          nameZh: "SEQUENCE* 杂志刊头与本周焦点",
          nameEn: "SEQUENCE* Masthead & Weekly Feature",
          layoutZh: "刊头加焦点卡",
          layoutEn: "Masthead + Lead",
          noteZh: "巨型 SEQUENCE* 刊头配几何裁切肖像拼贴，下方以鼠尾草绿大卡呈现 Naomi Sharon 专访与器物美学。",
          noteEn: "Monumental SEQUENCE* masthead beside geometric portrait crops, above a sage-green Naomi Sharon feature card.",
          bounds: {
            desktop: { topPct: 1.94, heightPct: 31.06 },
            mobile: { topPct: 1.97, heightPct: 33.03 }
          }
        },
        {
          index: "03",
          nameZh: "深度人物访谈、审美研究与器物志",
          nameEn: "Interviews, Aesthetic Studies & Objects",
          layoutZh: "双栏访谈四列",
          layoutEn: "2-Col + 4-Col Zine",
          noteZh: "分设双栏人物专访（Tal Silberstein / Marcus Milione）、三叠卡审美研究与四列 Object Love 单品特写。",
          noteEn: " Editorial shelves alternating 2-column creator interviews, 3-up stacked studies, and 4-column Object Love cards.",
          bounds: {
            desktop: { topPct: 33, heightPct: 53 },
            mobile: { topPct: 35, heightPct: 49 }
          }
        },
        {
          index: "04",
          nameZh: "400 万读者订阅号召与单行页脚",
          nameEn: "4M Readers Subscribe CTA & Footer",
          layoutZh: "订阅加单行脚",
          layoutEn: "Subscribe + Footer",
          noteZh: "居中展示 Sequence is read by 4 million creatives every week 与纯黑胶囊按钮，底部单行极简收束。",
          noteEn: "Centers the 4-million-readers callout and black Get the app pill above the quiet baseline footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cosmos-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/cosmos/sections/01-header.webp",
      nameZh: "八点花环透明对称顶栏",
      nameEn: "Rosette Symmetric Gallery Header",
      noteZh: "实测高度 80px，左置八圆点花环与三枚轻链接，居中置全大写 COSMOS 字标，右置纯黑胶囊 Sign up。",
      noteEn: "Measured 80px transparent header balancing the 8-dot rosette left, COSMOS wordmark center, and black pill right."
    },
    {
      id: "cosmos-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/cosmos/sections/02-hero.webp",
      nameZh: "漂浮藏品阵列与色轮胶囊搜索首屏",
      nameEn: "Floating Artifacts Hero & Pill Search",
      noteZh: "微倾斜散落的灯具与建筑摄影环绕 72px 紧字距标题，中央悬浮带彩虹色轮的纯白搜索胶囊。",
      noteEn: "Tilted photography tiles orbit a 72px headline, color-wheel pill search bar, and stark #0B0B0B CTA."
    },
    {
      id: "cosmos-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1020px)",
      img: "/catalog/cosmos/sections/03-section.webp",
      nameZh: "暖灰画廊特性卡（按色探索与隐藏 AI）",
      nameEn: "Warm-Stone Feature Cards (Color & AI Filter)",
      noteZh: "三张无边框 #F5F4F2 16px 圆角卡片平静展示 #C36B9C 色值搜图、灵感聚类与一键隐藏 AI 图像开关。",
      noteEn: "Borderless #F5F4F2 16px cards demonstrating hex color search, moodboard organization, and Hide AI toggle."
    },
    {
      id: "cosmos-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2320px)",
      img: "/catalog/cosmos/sections/04-section.webp",
      nameZh: "策展人三联收藏卡与全球创意团队背书",
      nameEn: "Curator Moodboard Cards & Studio Logos",
      noteZh: "五张圆角策展人收藏卡（含 Follow 胶囊）整排铺开，下方衔接 Nike、Aēsop、Apple、Pentagram、LOEWE 单色徽标。",
      noteEn: "Five rounded curator moodboard cards with Follow pills above monochrome Nike, Aēsop, Apple, and LOEWE marks."
    },
    {
      id: "cosmos-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/cosmos/sections/05-pricing-tiers.webp",
      nameZh: "Explore 五列美术馆级灵感瀑布墙",
      nameEn: "Explore 5-Column Gallery Masonry",
      noteZh: "高密度圆角摄影卡片零边框排布于纯白底面，让每件家具、建筑与出版物摄影自己说话。",
      noteEn: "Frameless rounded photography grid on pure #FFFFFF letting industrial design and editorial art breathe."
    },
    {
      id: "cosmos-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 480px (y: 3271px)",
      img: "/catalog/cosmos/sections/06-footer.webp",
      nameZh: "极简大字收尾与贴边单行页脚",
      nameEn: "Oversized Closing Headline & Baseline Footer",
      noteZh: "72px Discover what's next 标题配纯黑胶囊按钮，底边仅留单行 COSMOS © 2026 与轻量社媒链接。",
      noteEn: "72px Discover what's next callout above a whisper-quiet single-baseline copyright and social strip."
    }
  ],
  measuredColors: [
    {
      roleZh: "美术馆纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "78.0%"
    },
    {
      roleZh: "暖灰策展卡片面",
      roleEn: "Warm Gallery Card",
      cssVar: "--brand-surface",
      hex: "#F5F4F2",
      share: "14.5%"
    },
    {
      roleZh: "纯黑主钮与标题墨",
      roleEn: "Obsidian Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#0B0B0B",
      share: "4.5%"
    },
    {
      roleZh: "暖石次级说明灰",
      roleEn: "Warm Stone Muted",
      cssVar: "--brand-muted",
      hex: "#716E6B",
      share: "1.8%"
    },
    {
      roleZh: "浅暖灰搜索框细边",
      roleEn: "Soft Search Hairline",
      cssVar: "--brand-border",
      hex: "#E6E4DF",
      share: "0.9%"
    },
    {
      roleZh: "暖灰浮层悬停面",
      roleEn: "Elevated Stone Hover",
      cssVar: "--brand-elevated",
      hex: "#ECEAE6",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-2.88px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; letter-spacing: -2.88px; color: #0B0B0B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-2.88px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; letter-spacing: -2.88px; color: #0B0B0B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "500",
      lineHeight: "29.9px (1.15)",
      tracking: "-1.04px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 26px; font-weight: 500; line-height: 1.15; letter-spacing: -1.04px; color: #0B0B0B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #716E6B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主注册钮（Join Cosmos for free）",
      targetEn: "Obsidian Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "width: 213px · height: 56px · bg: #0B0B0B · ink: #FFFFFF",
      cssSnippet: "height: 56px; padding: 0 28px; border-radius: 9999px; background: #0B0B0B; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "居中胶囊探索搜索栏",
      targetEn: "Centered Pill Search Bar",
      radius: "9999px",
      border: "1px solid #E6E4DF",
      shadow: "0 6px 24px rgba(0,0,0,0.05)",
      extra: "bg: #FFFFFF · color-wheel search button",
      cssSnippet: "height: 52px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E6E4DF; box-shadow: 0 6px 24px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "暖灰画廊特性大卡（Search by color / Hide AI）",
      targetEn: "Warm Stone Feature Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #F5F4F2 · borderless",
      cssSnippet: "border-radius: 16px; background: #F5F4F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主按钮",
      targetEn: "Obsidian Pill Primary CTA",
      restBg: "#0B0B0B",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cosmos-cta { background: #0B0B0B; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms cubic-bezier(0.4,0,0.2,1); }\n.cosmos-cta:hover { background: #262626; }"
    },
    {
      targetZh: "顶栏 Log in 轻按钮",
      targetEn: "Header Ghost Log In",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#716E6B",
      hoverBg: "#F5F4F2",
      hoverBorder: "transparent",
      hoverColor: "#0B0B0B",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cosmos-ghost { color: #716E6B; border-radius: 9999px; }\n.cosmos-ghost:hover { background: #F5F4F2; color: #0B0B0B; }"
    }
  ]
};
