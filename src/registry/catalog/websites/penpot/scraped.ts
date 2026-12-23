import type { CatalogScrapedData } from "@/core/design-md";

export const penpotScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "帮助中心",
      titleEn: "Help center",
      path: "/",
      url: "https://help.penpot.app/",
      desktopImg: "/catalog/penpot/pages/home-desktop.jpg",
      mobileImg: "/catalog/penpot/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌操作条",
          nameEn: "Brand action strip",
          layoutZh: "两端对齐",
          layoutEn: "Action strip",
          noteZh: "深底放 Penpot 字标与独立的试用按钮。",
          noteEn: "The dark brand strip pairs its mark with a single mint product action.",
          bounds: { desktop: { topPct: 0.0, heightPct: 2.56 }, mobile: { topPct: 0.0, heightPct: 1.6071 } }
        },
        {
          index: "02",
          nameZh: "主题与搜索",
          nameEn: "Topics and search",
          layoutZh: "主题检索",
          layoutEn: "Topic controls",
          noteZh: "帮助主题与搜索共用白色区域；手机多行排列。",
          noteEn: "Help sections and search share a white control area that wraps on phones.",
          bounds: { desktop: { topPct: 2.56, heightPct: 2.496 }, mobile: { topPct: 1.6071, heightPct: 3.1338 } }
        },
        {
          index: "03",
          nameZh: "帮助中心标题",
          nameEn: "Help center heading",
          layoutZh: "标题留白",
          layoutEn: "Opening title",
          noteZh: "标题独占一行，用它与分类卡片间的空白建立层次。",
          noteEn: "The heading stands on its own above the first category row.",
          bounds: { desktop: { topPct: 5.056, heightPct: 7.296 }, mobile: { topPct: 4.7409, heightPct: 3.0735 } }
        },
        {
          index: "04",
          nameZh: "图解分类",
          nameEn: "Illustrated topics",
          layoutZh: "双列卡片",
          layoutEn: "Topic grid",
          noteZh: "桌面三行展示六类帮助主题，手机按阅读顺序堆叠并减少插画。",
          noteEn: "Six categories form three rows on desktop and a text-first stack on mobile.",
          bounds: { desktop: { topPct: 12.352, heightPct: 23.552 }, mobile: { topPct: 7.8144, heightPct: 29.0478 } }
        },
        {
          index: "05",
          nameZh: "源码协作入口",
          nameEn: "Open-source contribution",
          layoutZh: "通栏入口",
          layoutEn: "Full-width link",
          noteZh: "独立的 GitHub 横幅将项目协作与查阅手册区分开。",
          noteEn: "A single wide GitHub band separates contribution from reading.",
          bounds: { desktop: { topPct: 35.904, heightPct: 8.896 }, mobile: { topPct: 36.8622, heightPct: 6.589 } }
        },
        {
          index: "06",
          nameZh: "联系支持",
          nameEn: "Contact support",
          layoutZh: "居中图文",
          layoutEn: "Contact block",
          noteZh: "联系插画居中，下面是邮箱和社区入口。",
          noteEn: "A centered illustration leads into email and community support.",
          bounds: { desktop: { topPct: 44.8, heightPct: 16.704 }, mobile: { topPct: 43.4512, heightPct: 9.7228 } }
        },
        {
          index: "07",
          nameZh: "文档贡献",
          nameEn: "Document contributions",
          layoutZh: "双项链接",
          layoutEn: "Edit and report",
          noteZh: "编辑本页与反馈问题使用独立的轻量文字链接。",
          noteEn: "Two quiet text links invite edits to this page or an issue report.",
          bounds: { desktop: { topPct: 61.504, heightPct: 3.904 }, mobile: { topPct: 53.174, heightPct: 3.2141 } }
        },
        {
          index: "08",
          nameZh: "整站页脚",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Grouped index",
          noteZh: "深底分列产品、资源与法律链接，以署名和社交入口收尾。",
          noteEn: "Group product, resource and legal links on dark before attribution and social links.",
          bounds: { desktop: { topPct: 65.408, heightPct: 34.592 }, mobile: { topPct: 56.3881, heightPct: 43.6119 } }
        }
      ]
    },
    {
      id: "guide",
      titleZh: "用户指南",
      titleEn: "Penpot User Guide",
      path: "/user-guide/",
      url: "https://help.penpot.app/user-guide/",
      desktopImg: "/catalog/penpot/pages/guide-desktop.jpg",
      mobileImg: "/catalog/penpot/pages/guide-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌操作条",
          nameEn: "Brand action strip",
          layoutZh: "两端对齐",
          layoutEn: "Action strip",
          noteZh: "深底放 Penpot 字标与独立的试用按钮。",
          noteEn: "The dark brand strip pairs its mark with a single mint product action.",
          bounds: { desktop: { topPct: 0.0, heightPct: 2.2936 }, mobile: { topPct: 0.0, heightPct: 1.3991 } }
        },
        {
          index: "02",
          nameZh: "主题与搜索",
          nameEn: "Topics and search",
          layoutZh: "主题检索",
          layoutEn: "Topic controls",
          noteZh: "帮助主题与搜索共用白色区域；手机多行排列。",
          noteEn: "Help sections and search share a white control area that wraps on phones.",
          bounds: { desktop: { topPct: 2.2936, heightPct: 2.2362 }, mobile: { topPct: 1.3991, heightPct: 2.7282 } }
        },
        {
          index: "03",
          nameZh: "指南入口与导语",
          nameEn: "Guide entry",
          layoutZh: "章节导语",
          layoutEn: "Guide opening",
          noteZh: "桌面并列章节树和独角兽插画、标题、简介；手机将章节收进折叠入口。",
          noteEn: "A chapter tree sits beside the illustrated guide opening; on mobile the chapter list becomes a disclosure.",
          bounds: { desktop: { topPct: 4.5298, heightPct: 21.0723 }, mobile: { topPct: 4.1273, heightPct: 13.9909 } }
        },
        {
          index: "04",
          nameZh: "更新提示",
          nameEn: "Documentation notice",
          layoutZh: "浅色提示",
          layoutEn: "Status note",
          noteZh: "淡薄荷色提示说明文档会更新，并将读者引向精选主题。",
          noteEn: "A pale mint notice sets expectations for updates before the featured topics.",
          bounds: { desktop: { topPct: 25.6021, heightPct: 6.7947 }, mobile: { topPct: 18.1182, heightPct: 5.9287 } }
        },
        {
          index: "05",
          nameZh: "八个设计主题",
          nameEn: "Featured design workflows",
          layoutZh: "主题卡片",
          layoutEn: "Workflow grid",
          noteZh: "用两列短说明整理图层、布局、组件、变体等主题，窄屏变成单列。",
          noteEn: "Short cards cover eight design workflows in two columns or one on a phone.",
          bounds: { desktop: { topPct: 32.3968, heightPct: 33.1135 }, mobile: { topPct: 24.0469, heightPct: 35.1871 } }
        },
        {
          index: "06",
          nameZh: "文档贡献",
          nameEn: "Document contributions",
          layoutZh: "双项链接",
          layoutEn: "Edit and report",
          noteZh: "编辑本页与反馈问题使用独立的轻量文字链接。",
          noteEn: "Two quiet text links invite edits to this page or an issue report.",
          bounds: { desktop: { topPct: 65.5103, heightPct: 3.4977 }, mobile: { topPct: 59.234, heightPct: 2.7982 } }
        },
        {
          index: "07",
          nameZh: "整站页脚",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Grouped index",
          noteZh: "深底分列产品、资源与法律链接，以署名和社交入口收尾。",
          noteEn: "Group product, resource and legal links on dark before attribution and social links.",
          bounds: { desktop: { topPct: 69.008, heightPct: 30.992 }, mobile: { topPct: 62.0322, heightPct: 37.9678 } }
        }
      ]
    }
  ],
  sections: [
    {
      id: "brand",
      index: "01",
      nameZh: "品牌操作条",
      nameEn: "Brand action strip",
      selector: ".preheader",
      bbox: "1440 × 80px @ y=0px",
      img: "/catalog/penpot/sections/01-brand.jpg",
      noteZh: "字标与薄荷色试用按钮在深底上分列两端。",
      noteEn: "The mark and mint trial CTA sit at opposite ends."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "帮助检索与标题",
      nameEn: "Help controls and title",
      selector: "header + main .main-title",
      bbox: "1440 × 306px @ y=80px",
      img: "/catalog/penpot/sections/02-opening.jpg",
      noteZh: "白底工具区引出大号帮助中心标题。",
      noteEn: "White topic controls introduce the large help title."
    },
    {
      id: "topics",
      index: "03",
      nameZh: "图解专题卡片",
      nameEn: "Illustrated topic cards",
      selector: ".help-sections > .illus",
      bbox: "1440 × 672px @ y=386px",
      img: "/catalog/penpot/sections/03-topics.jpg",
      noteZh: "六类帮助按双列三行排在同一宽度内。",
      noteEn: "Six help topics sit in three rows of two."
    },
    {
      id: "contact",
      index: "04",
      nameZh: "居中联系支持",
      nameEn: "Contact support",
      selector: ".contact-block",
      bbox: "1440 × 378px @ y=1400px",
      img: "/catalog/penpot/sections/04-contact.jpg",
      noteZh: "窄线条插画、联系标题和支持链接垂直排列。",
      noteEn: "A line illustration, title and support links share one axis."
    },
    {
      id: "foot",
      index: "05",
      nameZh: "页脚分类索引",
      nameEn: "Footer categories",
      selector: "footer .footer-block",
      bbox: "1440 × 554px @ y=2044px",
      img: "/catalog/penpot/sections/05-foot.jpg",
      noteZh: "深色页脚用紧凑列距容纳不同产品与资源入口。",
      noteEn: "The dark footer organizes product and resource destinations into compact columns."
    }
  ],
  measuredColors: [
    { roleZh: "文档画布", roleEn: "Canvas", cssVar: "--white", hex: "#FFFFFF", share: "Computed root CSS variable" },
    { roleZh: "品牌深底", roleEn: "Brand strip", cssVar: "--graydark", hex: "#1F1F1F", share: "Computed root CSS variable" },
    {
      roleZh: "正文墨色",
      roleEn: "Body ink",
      cssVar: "--color-gray-dark",
      hex: "#1C2022",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "卡片细边",
      roleEn: "Card border",
      cssVar: "--color-gray-medium",
      hex: "#DDE3E9",
      share: "Computed root CSS variable"
    },
    { roleZh: "操作薄荷绿", roleEn: "Mint CTA", cssVar: "--primary", hex: "#31EFB8", share: "Computed root CSS variable" },
    { roleZh: "帮助提示底", roleEn: "Notice tint", cssVar: "--advice", hex: "#DAFFFB", share: "Computed root CSS variable" },
    {
      roleZh: "强调链接",
      roleEn: "Accent link",
      cssVar: "--primarydark",
      hex: "#00AF7D",
      share: "Computed root CSS variable"
    }
  ],
  measuredTypography: [
    {
      level: "Help title",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "72px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 72px/normal \"Work Sans\", sans-serif;"
    },
    {
      level: "Topic heading",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "32px",
      weight: "700",
      lineHeight: "38.4px",
      tracking: "normal",
      cssSnippet: "font: 700 32px/38.4px \"Work Sans\", sans-serif;"
    },
    {
      level: "Topic description",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/25.6px \"Work Sans\", sans-serif;"
    },
    {
      level: "Guide introduction",
      detectedFamily: "Work Sans",
      freeAlternative: "Work Sans",
      size: "20px",
      weight: "400",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font: 400 20px/32px \"Work Sans\", sans-serif;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "帮助专题卡",
      targetEn: "Help topic card",
      radius: "8px",
      border: "1px solid rgb(221, 227, 233)",
      shadow: "none",
      extra: "At 1440px: 602 × 192 CSS px; padding: 0px 0px 0px 192px.",
      cssSnippet: "border-radius: 8px; padding: 0px 0px 0px 192px;"
    },
    {
      targetZh: "搜索框",
      targetEn: "Search input",
      radius: "8px",
      border: "1px solid rgb(221, 227, 233)",
      shadow: "none",
      extra: "At 1440px: 128 × 40 CSS px; padding: 8px 32px 8px 12px.",
      cssSnippet: "border-radius: 8px; padding: 8px 32px 8px 12px;"
    },
    {
      targetZh: "文档提示",
      targetEn: "Guide note",
      radius: "4px",
      border: "0px none rgb(28, 32, 34)",
      shadow: "none",
      extra: "At 1440px: 672 × 141 CSS px; padding: 32px.",
      cssSnippet: "border-radius: 4px; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "帮助中心字标",
      targetEn: "Help-center wordmark",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(31, 31, 31)",
      restColor: "rgb(31, 31, 31)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: "header a:hover { color: rgb(0, 0, 0); }"
    },
    {
      targetZh: "帮助专题链接",
      targetEn: "Topic link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(31, 31, 31)",
      restColor: "rgb(31, 31, 31)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: ".help-sections a:hover { color: rgb(0, 0, 0); }"
    },
    {
      targetZh: "页脚品牌入口",
      targetEn: "Footer brand link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(0, 175, 125)",
      restColor: "rgb(0, 175, 125)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: "footer a:hover { color: rgb(0, 0, 0); }"
    }
  ]
};
