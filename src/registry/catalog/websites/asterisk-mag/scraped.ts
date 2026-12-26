import type { CatalogScrapedData } from "@/core/design-md";

export const asteriskMagScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1020px",
  pages: [
    {
      id: "home",
      titleZh: "杂志首页",
      titleEn: "Home",
      path: "/",
      url: "https://asteriskmag.com/",
      desktopImg: "/catalog/asterisk-mag/pages/home-desktop.webp",
      mobileImg: "/catalog/asterisk-mag/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简汉堡与报头顶栏",
          nameEn: "Minimal Editorial Masthead",
          layoutZh: "极简报头栏",
          layoutEn: "Editorial Masthead",
          noteZh: "实测高度 86px，左上细线三横抽屉按钮与右上覆盆子红底粗黑小写 asterisk 报头形成非对称平衡。",
          noteEn: "Measured 86px minimalist masthead balancing a hairline left menu icon against the bold lowercase asterisk wordmark over raspberry pink.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.62 },
            mobile: { topPct: 0, heightPct: 2.02 }
          }
        },
        {
          index: "02",
          nameZh: "博物画卷与覆盆子红刊期首屏",
          nameEn: "Botanical Split Cover Hero",
          layoutZh: "左画右色块",
          layoutEn: "Art + Color Rail",
          noteZh: "左 70% 满幅古典睡莲植物版画，右 30% 饱和覆盆子粉（#EF4E76）承载第 16 期 Flourishing 导语与纸刊订阅框。",
          noteEn: "70/30 asymmetric split pairing vintage botanical lotus artwork with a saturated raspberry (#EF4E76) issue manifesto and print Subscribe box.",
          bounds: {
            desktop: { topPct: 2.62, heightPct: 23.38 },
            mobile: { topPct: 2.02, heightPct: 29.48 }
          }
        },
        {
          index: "03",
          nameZh: "混排字族当期文章目录流",
          nameEn: "Mixed-Typeface Essay TOC",
          layoutZh: "单栏目录流",
          layoutEn: "Single-Col TOC",
          noteZh: "温润象牙纸底（#FAF8F0）左偏窄栏交替以粗黑无衬、斜体人文衬线与直立衬线排布十篇深度文章与访谈。",
          noteEn: "Off-center narrow reading column on warm ivory paper (#FAF8F0) alternating bold grotesque, italic serif, and roman titles across 10 essays.",
          bounds: {
            desktop: { topPct: 26, heightPct: 47 },
            mobile: { topPct: 31.5, heightPct: 42 }
          }
        },
        {
          index: "04",
          nameZh: "天空蓝预告订阅与待发篇目",
          nameEn: "Coming Soon & Newsletter",
          layoutZh: "预告订阅流",
          layoutEn: "Preview + Signup",
          noteZh: "切换清澈天空蓝（#2D90CF）墨色呈现 Coming Soon 细线邮件订阅框与四篇半透明预告文章。",
          noteEn: "Shifts cleanly into sky-blue (#2D90CF) ink for the hairline newsletter signup box and 4 translucent upcoming titles.",
          bounds: {
            desktop: { topPct: 73, heightPct: 27 },
            mobile: { topPct: 73.5, heightPct: 26.5 }
          }
        }
      ]
    },
    {
      id: "issues",
      titleZh: "往期档案",
      titleEn: "Issues Archive",
      path: "/issues",
      url: "https://asteriskmag.com/issues",
      desktopImg: "/catalog/asterisk-mag/pages/issues-desktop.webp",
      mobileImg: "/catalog/asterisk-mag/pages/issues-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简汉堡与报头顶栏",
          nameEn: "Minimal Editorial Masthead",
          layoutZh: "极简报头栏",
          layoutEn: "Editorial Masthead",
          noteZh: "实测高度 86px，极简左抽屉与右报头引导进入历期书架。",
          noteEn: "Measured 86px minimal masthead opening the full quarterly archive.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.45 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "十六期撞色封面书架网格",
          nameEn: "16-Issue Color-Blocked Grid",
          layoutZh: "三列期刊架",
          layoutEn: "3-Col Issue Shelf",
          noteZh: "三列规整排布从第 16 期至创刊号的全部纸质封面，每期独享高纯度色头（粉红、暖橙、荧光绿、钴蓝、明黄）与艺术插画。",
          noteEn: "Three-column shelf displaying all 16 print covers from Flourishing to Inaugural, each crowned by a bold unique masthead hue.",
          bounds: {
            desktop: { topPct: 1.45, heightPct: 86.55 },
            mobile: { topPct: 0.47, heightPct: 97.03 }
          }
        },
        {
          index: "03",
          nameZh: "纸刊订阅与极简版权页脚",
          nameEn: "Print CTA & Colophon Footer",
          layoutZh: "订阅简页脚",
          layoutEn: "Colophon Footer",
          noteZh: "暖灰底端承接极简商店、书店与非营利出版版权栏。",
          noteEn: "Warm-gray footer carrying minimal shop, stockist, and nonprofit colophon links.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 97.5, heightPct: 2.5 }
          }
        }
      ]
    },
    {
      id: "about",
      titleZh: "关于期刊",
      titleEn: "About",
      path: "/about",
      url: "https://asteriskmag.com/about",
      desktopImg: "/catalog/asterisk-mag/pages/about-desktop.webp",
      mobileImg: "/catalog/asterisk-mag/pages/about-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简汉堡与报头顶栏",
          nameEn: "Minimal Editorial Masthead",
          layoutZh: "极简报头栏",
          layoutEn: "Editorial Masthead",
          noteZh: "实测高度 86px，极简导航栏过渡至经典单栏长文版心。",
          noteEn: "Measured 86px masthead above the classic narrow reading column.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.42 },
            mobile: { topPct: 0, heightPct: 1.39 }
          }
        },
        {
          index: "02",
          nameZh: "创刊宣言与编辑部 FAQ",
          nameEn: "Manifesto & Editorial FAQ",
          layoutZh: "窄栏长文流",
          layoutEn: "Narrow Essay Col",
          noteZh: "严守 60 字符最佳阅读行宽，以温润 Noe Text 衬线长文叙述办刊理念并解答投稿、纸刊发行与非营利资助问题。",
          noteEn: "Strict ~60-character measure in warm Noe Text serif detailing the editorial ethos, pitch guidelines, and nonprofit funding.",
          bounds: {
            desktop: { topPct: 2.42, heightPct: 51.58 },
            mobile: { topPct: 1.39, heightPct: 59.61 }
          }
        },
        {
          index: "03",
          nameZh: "纸刊卡片、编委名单与通讯订阅",
          nameEn: "Print Box, Masthead & Signup",
          layoutZh: "编委接订阅",
          layoutEn: "Masthead + Box",
          noteZh: "冰蓝平铺纸刊框下方以双栏排布编委与设计团队名单，尾接同色冰蓝新闻通讯订阅卡片。",
          noteEn: "Flat sky-blue print box above a 2-column editorial masthead and matching newsletter card.",
          bounds: {
            desktop: { topPct: 54, heightPct: 38 },
            mobile: { topPct: 61, heightPct: 33.5 }
          }
        },
        {
          index: "04",
          nameZh: "非营利出版声明页脚",
          nameEn: "Nonprofit Imprint Footer",
          layoutZh: "单栏版权脚",
          layoutEn: "Imprint Footer",
          noteZh: "极简单栏列明 Obelus 501(c)(3) 非营利属性及商店、书店与版权链接。",
          noteEn: "Minimalist single-column colophon listing Obelus 501(c)(3) status and shop/stockist links.",
          bounds: {
            desktop: { topPct: 92, heightPct: 8 },
            mobile: { topPct: 94.5, heightPct: 5.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "asterisk-mag-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 86px (y: 0px)",
      img: "/catalog/asterisk-mag/sections/01-header.webp",
      nameZh: "非对称极简报头顶栏",
      nameEn: "Asymmetric Editorial Masthead",
      noteZh: "实测高度 86px，极细抽屉菜单线与右上粗黑小写 asterisk 报头在画卷与粉红底块之上构成高辨识杂志门面。",
      noteEn: "Measured 86px minimalist masthead pairing a delicate left drawer icon with the bold lowercase asterisk wordmark."
    },
    {
      id: "asterisk-mag-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 855px (y: 0px)",
      img: "/catalog/asterisk-mag/sections/02-hero-split.webp",
      nameZh: "植物版画与覆盆子红当期封面",
      nameEn: "Botanical Print & Raspberry Rail",
      noteZh: "古典睡莲博物画与饱和覆盆子粉（#EF4E76）右栏拼接，内置刊期切换箭头、导语与直角细框 Subscribe 按钮。",
      noteEn: "70/30 split uniting a vintage lotus plate with a #EF4E76 raspberry column holding issue controls, deck copy, and Subscribe button."
    },
    {
      id: "asterisk-mag-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 1100px (y: 880px)",
      img: "/catalog/asterisk-mag/sections/03-toc-essays.webp",
      nameZh: "多字族律动文章目录栏",
      nameEn: "Mixed-Typeface Editorial TOC",
      noteZh: "温暖象牙纸底（#FAF8F0）零分隔线、零配图，仅靠粗黑 Atlas Grotesk 与斜体/正体 Noe Text 节奏区分篇目。",
      noteEn: "Borderless warm ivory paper (#FAF8F0) TOC differentiating essays purely through alternating grotesque bold and serif italic styles."
    },
    {
      id: "asterisk-mag-sec-04",
      index: "04",
      selector: "<footer>",
      bbox: "1440 × 891px (y: 2390px)",
      img: "/catalog/asterisk-mag/sections/04-coming-soon.webp",
      nameZh: "天空蓝通讯框与待发预告章",
      nameEn: "Sky-Blue Coming Soon Band",
      noteZh: "全块切换至清朗天空蓝（#2D90CF）墨色与直角细框邮箱输入框，下方渐淡呈现四篇即将上线的新作。",
      noteEn: "Switches cleanly to sky-blue (#2D90CF) ink for the crisp hairline newsletter signup and faded upcoming essay list."
    }
  ],
  measuredColors: [
    { roleZh: "温润象牙纸画布", roleEn: "Warm Ivory Paper", cssVar: "--brand-canvas", hex: "#FAF8F0", share: "74.3%" },
    { roleZh: "覆盆子红刊期块", roleEn: "Raspberry Issue Block", cssVar: "--brand-raspberry", hex: "#EF4E76", share: "14.5%" },
    { roleZh: "天空蓝编辑焦色", roleEn: "Editorial Sky Blue", cssVar: "--brand-accent", hex: "#2D90CF", share: "7.8%" },
    { roleZh: "纯黑铅字主墨", roleEn: "Letterpress Black Ink", cssVar: "--brand-ink", hex: "#000000", share: "2.4%" },
    { roleZh: "浅天蓝卡片底", roleEn: "Pale Blue Box Tint", cssVar: "--brand-surface", hex: "#A8D5EE", share: "0.7%" },
    { roleZh: "暖灰注脚次字", roleEn: "Warm Charcoal Muted", cssVar: "--brand-muted", hex: "#4E4C46", share: "0.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "Inter",
      size: "36px",
      weight: "900",
      lineHeight: "40px (1.11)",
      tracking: "-0.03em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 36px; font-weight: 900; line-height: 1.11; letter-spacing: -0.03em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Noe Text",
      freeAlternative: "Newsreader",
      size: "28px",
      weight: "700",
      lineHeight: "34px (1.21)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 28px; font-weight: 700; line-height: 1.21; letter-spacing: -0.01em; color: #000000;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Noe Text",
      freeAlternative: "Newsreader",
      size: "20px",
      weight: "600",
      lineHeight: "26px (1.30)",
      tracking: "0em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 20px; font-weight: 600; line-height: 1.3; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Noe Text",
      freeAlternative: "Newsreader",
      size: "17px",
      weight: "400",
      lineHeight: "26px (1.53)",
      tracking: "0em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 17px; font-weight: 400; line-height: 1.53; color: #1A1917;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "700",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 700; line-height: 1.33; letter-spacing: 0.06em; color: #2D90CF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "无框透明刊头顶栏（86px）",
      targetEn: "Borderless Masthead Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 86px · bg: transparent over #FAF8F0",
      cssSnippet: "height: 86px; background: transparent; border-bottom: none;"
    },
    {
      targetZh: "纯黑 1px 描边直角订阅按钮",
      targetEn: "1px Black-Bordered Subscribe Box",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px · print-inspired rule",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 0px; border: 1px solid #000000; background: transparent; color: #000000;"
    },
    {
      targetZh: "浅天蓝直角编辑编者按卡片",
      targetEn: "Pale Sky Editorial Callout Box",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "padding: 24px · bg: #A8D5EE · flat litho print block",
      cssSnippet: "padding: 24px; border-radius: 0px; border: none; background: #A8D5EE;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "直角黑框订阅按钮",
      targetEn: "Black-Bordered Subscribe CTA",
      restBg: "transparent",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FAF8F0",
      transition: "150ms ease",
      cssSnippet: ".asterisk-sub-btn { background: transparent; color: #000000; border: 1px solid #000000; border-radius: 0px; transition: background-color 150ms ease, color 150ms ease; }\n.asterisk-sub-btn:hover { background: #000000; color: #FAF8F0; }"
    },
    {
      targetZh: "目录文章标题链接",
      targetEn: "Table-of-Contents Essay Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#2D90CF",
      transition: "120ms ease",
      cssSnippet: ".asterisk-toc-link { color: #000000; transition: color 120ms ease; }\n.asterisk-toc-link:hover { color: #2D90CF; }"
    }
  ]
};
