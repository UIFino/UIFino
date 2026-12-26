import type { CatalogScrapedData } from "@/core/design-md";

export const stripePressScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "书目展厅",
      titleEn: "Catalog Home",
      path: "/",
      url: "https://press.stripe.com/",
      desktopImg: "/catalog/stripe-press/pages/home-desktop.webp",
      mobileImg: "/catalog/stripe-press/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑暗房方括号索引栏",
          nameEn: "Pitch-Black Bracket Topbar",
          layoutZh: "暗房方括顶栏",
          layoutEn: "Bracket Topbar",
          noteZh: "64px #000000 纯黑顶栏配 1px 象牙白底线，左侧无衬线大写厂牌名，右侧排印促销通知与 `[ CART 0 ]` 等宽标记。",
          noteEn: "64px #000000 topbar with 1px ivory rule, pairing `STRIPE PRESS` with `[ CART 0 ]` monospace colophon triggers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 0.89 }
          }
        },
        {
          index: "02",
          nameZh: "书名横带与四部油画新书",
          nameEn: "Serif Strip & 4 3D Books",
          layoutZh: "书名带配展柜",
          layoutEn: "Title + 4 Books",
          noteZh: "修长衬线体书名横带下方，四部三维精装新书分别悬浮于高山松林、大理石纹、雪山草图与岩壁油画画幅中央。",
          noteEn: "53px `Cardinal Fruit` serif title strip above 4 3D clothbound monoliths set against archival landscape paintings.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 45.38 },
            mobile: { topPct: 0.89, heightPct: 47.68 }
          }
        },
        {
          index: "03",
          nameZh: "全馆站立立体书脊排架",
          nameEn: "Standing 3D Spine Shelf",
          layoutZh: "立体书脊排架",
          layoutEn: "3D Spine Shelf",
          noteZh: "以真实出版社书架尺度一字立起十余部精装书脊，烫金纹样、布面肌理与高矮开本差异一目了然。",
          noteEn: "Architectural standing bookshelf displaying foil-stamped cloth spines, trim heights, and selected angled front covers.",
          bounds: {
            desktop: { topPct: 46.28, heightPct: 17.93 },
            mobile: { topPct: 48.57, heightPct: 17.7 }
          }
        },
        {
          index: "04",
          nameZh: "多媒体纪录片与宣言页脚",
          nameEn: "Multimedia & Essay Footer",
          layoutZh: "影集配宣言底",
          layoutEn: "Films + Colophon",
          noteZh: "铁匠纪录短片等横向影像画廊配 `+ More info +` 细线胶囊，底部以大字号衬线体出版宣言与订阅框收尾。",
          noteEn: "Documentary & digital-book showcase with `+ More info +` outline pills above a serif mission statement and footer.",
          bounds: {
            desktop: { topPct: 64.21, heightPct: 35.79 },
            mobile: { topPct: 66.27, heightPct: 33.73 }
          }
        }
      ]
    },
    {
      id: "nomad",
      titleZh: "游牧书简",
      titleEn: "Nomad Letters",
      path: "/book/nomad-letters",
      url: "https://press.stripe.com/",
      desktopImg: "/catalog/stripe-press/pages/nomad-desktop.webp",
      mobileImg: "/catalog/stripe-press/pages/nomad-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖杏纸底书名与返回顶栏",
          nameEn: "Warm Apricot Book Topbar",
          layoutZh: "浅底方括顶栏",
          layoutEn: "Light Book Topbar",
          noteZh: "随书封色调切换为暖杏米纸背景，右侧增设 `← [ESC] TO HOME` 等宽返回键。",
          noteEn: "64px book-tinted header adding a crisp `← [ESC] TO HOME` monospace return control.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.8 },
            mobile: { topPct: 0, heightPct: 1.45 }
          }
        },
        {
          index: "02",
          nameZh: "左立体书封与右装帧导读",
          nameEn: "3D Volume & Editorial Split",
          layoutZh: "左书右文分栏",
          layoutEn: "3D Book + Essay",
          noteZh: "左栏暖粉晨雾烘托墨绿烫金精装书，右栏以细横线分隔作者署名、长篇内容提要、定价表与 `+ Open zine +` 胶囊。",
          noteEn: "2-column split pairing the olive-and-gold 3D hardcover over blush mist with ruled synopsis, $40 pricing, and zine pill.",
          bounds: {
            desktop: { topPct: 1.8, heightPct: 45.4 },
            mobile: { topPct: 1.45, heightPct: 41.55 }
          }
        },
        {
          index: "03",
          nameZh: "冰蓝底双栏名家书评语录",
          nameEn: "Ice-Blue 2x2 Praise Grid",
          layoutZh: "双栏书评语录",
          layoutEn: "2x2 Praise Quotes",
          noteZh: "画布平滑过渡至清冷冰蓝，以醒目双引号与虚线横尺排印四位投资家与作家的深度推荐语。",
          noteEn: "Atmospheric gradient shifting to cool ice-blue for a 2x2 dotted-rule grid of investor and author endorsements.",
          bounds: {
            desktop: { topPct: 47.2, heightPct: 26.5 },
            mobile: { topPct: 43.0, heightPct: 27.0 }
          }
        },
        {
          index: "04",
          nameZh: "印张纸克重版权页与实拍",
          nameEn: "Archival Colophon & Photos",
          layoutZh: "工艺参数配图",
          layoutEn: "Colophon + 5 Shots",
          noteZh: "详列开本尺寸、80g 象牙纸、锁线装订与烫黑金箔参数，右侧配石板台面五张实物书影缩略图。",
          noteEn: "Detailed `[ COLOPHON ]` table (trim size, 80gsm Arena Bulk Ivory, Smythe sewn, foil) beside 5 studio book photographs.",
          bounds: {
            desktop: { topPct: 73.7, heightPct: 26.3 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    },
    {
      id: "built",
      titleZh: "增长之道",
      titleEn: "Built to Grow",
      path: "/book/built-to-grow",
      url: "https://press.stripe.com/",
      desktopImg: "/catalog/stripe-press/pages/built-desktop.webp",
      mobileImg: "/catalog/stripe-press/pages/built-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深黛紫书卷天头眉标带",
          nameEn: "Dark-Plum Monograph Header",
          layoutZh: "深紫细线天头",
          layoutEn: "Plum Top Margin",
          noteZh: "64px #211F26 深黛紫天头分隔带与 1px 象牙白细线，开启第二册专著装帧空间。",
          noteEn: "64px #211F26 top margin rule opening the *Built to Grow* monograph spread.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.49 },
            mobile: { topPct: 0, heightPct: 1.18 }
          }
        },
        {
          index: "02",
          nameZh: "深黛紫大理石纹双栏导读",
          nameEn: "Dark-Plum Marbled Split",
          layoutZh: "左画幅右提要",
          layoutEn: "Marbled 3D + Copy",
          noteZh: "#211F26 深黛紫画布上，左侧油彩画框托起孔雀纹理封面，右侧以象牙白衬线与细横线排印购买渠道与作者履历。",
          noteEn: "#211F26 dark-plum monograph pairing the peacock-marbled 3D volume with ruled ivory synopsis and author biography.",
          bounds: {
            desktop: { topPct: 1.49, heightPct: 42.71 },
            mobile: { topPct: 1.18, heightPct: 46.82 }
          }
        },
        {
          index: "03",
          nameZh: "五位科技领袖双栏赞誉录",
          nameEn: "5-Leader Editorial Praise",
          layoutZh: "双栏虚线书评",
          layoutEn: "2-Col Praise Grid",
          noteZh: "以古典弯引号与全大写等宽头衔呈现 Box、Sequoia、Vanta 等五位创始人与合伙人的书评。",
          noteEn: "Two-column `[ PRAISE ]` ledger setting 5 founder endorsements above uppercase monospace titles.",
          bounds: {
            desktop: { topPct: 44.2, heightPct: 31.3 },
            mobile: { topPct: 48.0, heightPct: 32.0 }
          }
        },
        {
          index: "04",
          nameZh: "专色油墨装帧参数与实拍",
          nameEn: "PMS Ink Colophon & Gallery",
          layoutZh: "装帧表配书影",
          layoutEn: "Specs + 5 Thumbs",
          noteZh: "逐条列出 PMS 深蓝专色墨、白线锁线与四色 UV 印刷工艺，右侧展示五角度实体精装书特写。",
          noteEn: "Craft colophon listing PMS Dark Blue ink, white binding thread, and 4c LED UV printing beside 5 physical specimen shots.",
          bounds: {
            desktop: { topPct: 75.5, heightPct: 24.5 },
            mobile: { topPct: 80.0, heightPct: 20.0 }
          }
        }
      ]
    },
    {
      id: "faq",
      titleZh: "读者问答",
      titleEn: "FAQ",
      path: "/faq",
      url: "https://press.stripe.com/faq",
      desktopImg: "/catalog/stripe-press/pages/faq-desktop.webp",
      mobileImg: "/catalog/stripe-press/pages/faq-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简方括号返回顶栏",
          nameEn: "Minimal Black Return Bar",
          layoutZh: "单行黑底顶栏",
          layoutEn: "Black Return Bar",
          noteZh: "64px 纯黑顶栏左侧置返回箭头与厂牌标识，右侧保留购物车计数。",
          noteEn: "64px #000000 topbar pairing `STRIPE PRESS` and `← RETURN TO HOME` with `[ CART 0 ]`.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.79 },
            mobile: { topPct: 0, heightPct: 1.45 }
          }
        },
        {
          index: "02",
          nameZh: "五大方括号章节平铺问答",
          nameEn: "5 Bracketed Open FAQ Blocks",
          layoutZh: "单栏平铺问答",
          layoutEn: "Open Ruled Ledger",
          noteZh: "居中阅读栏以 `[ SHIPPING ]`、`[ ORDERS ]`、`[ BULK ORDERS ]` 等五组等宽眉标平铺全部物流与大宗采购解答。",
          noteEn: "Centered editorial column organizing global shipping, returns, subscriptions, and bulk orders under `[ BRACKETED ]` headers.",
          bounds: {
            desktop: { topPct: 1.79, heightPct: 70.49 },
            mobile: { topPct: 1.45, heightPct: 74.92 }
          }
        },
        {
          index: "03",
          nameZh: "出版理念宣言与订阅页脚",
          nameEn: "Mission Statement & Footer",
          layoutZh: "衬线宣言页脚",
          layoutEn: "Serif Essay Foot",
          noteZh: "大号衬线体阐述 Stripe 出版初衷，配 `jcr@jcrlicklider.com` 致敬占位符订阅框与极简条款链接。",
          noteEn: "Large `Cardinal Fruit` mission paragraph above the `jcr@jcrlicklider.com` email input, `+ Submit +` pill, and legal links.",
          bounds: {
            desktop: { topPct: 72.28, heightPct: 27.72 },
            mobile: { topPct: 76.37, heightPct: 23.63 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "stripe-press-sec-01",
      index: "01",
      nameZh: "方括号等宽索引纯黑顶栏",
      nameEn: "Bracketed Monospace Black Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/stripe-press/sections/01-header.webp",
      noteZh: "#000000 底板配 1px 象牙白细横线，所有辅助入口统一采用全大写等宽方括号语法。",
      noteEn: "64px #000000 header divided by a 1px #F7F7EF hairline with `[ NEW & FEATURED RELEASES ]` and `[ CART 0 ]`."
    },
    {
      id: "stripe-press-sec-02",
      index: "02",
      nameZh: "高山松林油画与游牧书简展柜",
      nameEn: "Alpine Oil Backdrop & Nomad Letters",
      selector: "<section>",
      bbox: "1440 × 940px (y: 64px)",
      img: "/catalog/stripe-press/sections/02-section.webp",
      noteZh: "53px 高对比衬线书名横带下方，墨绿烫金精装书悬浮在古典高山松林油画中央，底栏附 `OPEN BOOK [+]`。",
      noteEn: "53px `Cardinal Fruit` title ribbon above the 3D *Nomad Letters* hardcover framed by an alpine oil landscape."
    },
    {
      id: "stripe-press-sec-03",
      index: "03",
      nameZh: "孔雀石纹环衬立体精装书画幅",
      nameEn: "Marbled Foil Hardcover Vitrine",
      selector: "<section>",
      bbox: "1440 × 940px (y: 1020px)",
      img: "/catalog/stripe-press/sections/03-section.webp",
      noteZh: "狂野厚涂风景肌理之上陈列孔雀羽毛大理石纹书封，纯粹依靠书籍装帧质感撑满整屏。",
      noteEn: "Full-bleed painterly canvas showcasing the marbled teal-and-ochre *Built to Grow* clothbound edition."
    },
    {
      id: "stripe-press-sec-04",
      index: "04",
      nameZh: "博物馆级全书目立体书脊排架",
      nameEn: "Architectural Standing Spine Shelf",
      selector: "<section.ContentSection>",
      bbox: "1440 × 940px (y: 3320px)",
      img: "/catalog/stripe-press/sections/04-section.webp",
      noteZh: "十余册不同开本与布面色泽的历年馆藏并肩竖立，中央抽出精选书目斜向展示封面。",
      noteEn: "Interactive 3D standing shelf lining up clothbound spines in olive, ochre, cobalt, and crimson with angled feature pulls."
    },
    {
      id: "stripe-press-sec-05",
      index: "05",
      nameZh: "铁匠纪录片与多媒体出版画廊",
      nameEn: "Multimedia Documentary & Podcast Row",
      selector: "<section.ContentSection>",
      bbox: "1440 × 1120px (y: 4556px)",
      img: "/catalog/stripe-press/sections/05-section.webp",
      noteZh: "64px `Multimedia:` 衬线大标引领《Tacit》锻刀匠人纪录短片与播客卡片，配 1px 象牙白 `+ More info +` 胶囊。",
      noteEn: "`[ FILMS, DIGITAL BOOKS, AND PODCASTS ]` kicker and serif display header above documentary stills and `+ More info +` pills."
    },
    {
      id: "stripe-press-sec-06",
      index: "06",
      nameZh: "高对比衬线出版宣言与极简底",
      nameEn: "Serif Mission Manifesto & Colophon Foot",
      selector: "<footer>",
      bbox: "1440 × 998px (y: 6098px)",
      img: "/catalog/stripe-press/sections/06-footer.webp",
      noteZh: "大字号 `#F7F7EF` 衬线段落阐释思想传播理念，下方以致敬互联网先驱的邮箱占位符与 `+ Submit +` 收束。",
      noteEn: "Editorial serif manifesto on `#000000` followed by the `jcr@jcrlicklider.com` newsletter line and `+ Submit +` pill."
    }
  ],
  measuredColors: [
    {
      roleZh: "博物馆暗房纯黑展柜底",
      roleEn: "Museum Vitrine Pitch Black",
      cssVar: "--press-canvas",
      hex: "#000000",
      share: "82.5%"
    },
    {
      roleZh: "典藏象牙书纸白墨色",
      roleEn: "Archival Book-Paper Ivory",
      cssVar: "--press-ink",
      hex: "#F7F7EF",
      share: "8.4%"
    },
    {
      roleZh: "专著内页深黛紫装帧底",
      roleEn: "Monograph Deep Plum Ground",
      cssVar: "--press-plum",
      hex: "#211F26",
      share: "4.2%"
    },
    {
      roleZh: "游牧书简暖杏纸渐变底",
      roleEn: "Nomad Apricot Paper Wash",
      cssVar: "--press-apricot",
      hex: "#F5E6CF",
      share: "2.6%"
    },
    {
      roleZh: "暗房细分隔线暖炭灰",
      roleEn: "Subtle Hairline Rule Gray",
      cssVar: "--press-border",
      hex: "#2E2E2B",
      share: "1.5%"
    },
    {
      roleZh: "次级批注与眉标亚麻灰",
      roleEn: "Colophon Muted Linen Gray",
      cssVar: "--press-muted",
      hex: "#9E9E95",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "Book Display",
      detectedFamily: "Cardinal Fruit",
      freeAlternative: "Instrument Serif",
      size: "52.6px",
      weight: "400",
      lineHeight: "57.9px (1.10)",
      tracking: "-1.58px (-0.03em)",
      cssSnippet:
        'font-family: "Instrument Serif", Georgia, serif; font-size: 53px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #F7F7EF;'
    },
    {
      level: "Manifesto Lead",
      detectedFamily: "Cardinal Fruit",
      freeAlternative: "Instrument Serif",
      size: "36px",
      weight: "400",
      lineHeight: "43px (1.19)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Instrument Serif", Georgia, serif; font-size: 36px; font-weight: 400; line-height: 1.19; letter-spacing: -0.02em; color: #F7F7EF;'
    },
    {
      level: "Editorial Body",
      detectedFamily: "Suisse",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "21px (1.40)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", "Helvetica Neue", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.4; color: #F7F7EF;'
    },
    {
      level: "Bracket Colophon",
      detectedFamily: "Suisse Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "400",
      lineHeight: "16px (1.45)",
      tracking: "0.06em",
      cssSnippet:
        'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 11px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.06em; color: #F7F7EF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "象牙白单像素细线胶囊（+ More info +）",
      targetEn: "Ivory Hairline Pill Trigger",
      radius: "999px",
      border: "1px solid #F7F7EF",
      shadow: "none",
      extra: "width: 153px · height: 42px · transparent fill",
      cssSnippet:
        "height: 42px; padding: 0 22px; border-radius: 999px; background: transparent; border: 1px solid #F7F7EF; color: #F7F7EF; font-size: 16px;"
    },
    {
      targetZh: "内阴影细框提交胶囊（+ Submit +）",
      targetEn: "Inset-Ring Submit Pill",
      radius: "40px",
      border: "none",
      shadow: "rgb(247, 247, 239) 0px 0px 0px 0.8px inset",
      extra: "width: 109px · height: 37px",
      cssSnippet:
        "height: 37px; padding: 0 18px; border-radius: 40px; background: transparent; box-shadow: inset 0 0 0 1px #F7F7EF; color: #F7F7EF; font-size: 15px;"
    },
    {
      targetZh: "零圆角博物馆级油画展框画幅",
      targetEn: "Sharp 0px Gallery Book Frame",
      radius: "0px",
      border: "1px solid rgba(247, 247, 239, 0.16)",
      shadow: "none",
      extra: "crisp architectural corners · zero SaaS rounding",
      cssSnippet:
        "border-radius: 0px; background: #000000; border-top: 1px solid rgba(247, 247, 239, 0.18);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "象牙白细线胶囊按钮（+ More info + / + Submit +）",
      targetEn: "Ivory Hairline Pill (+ More info +)",
      restBg: "transparent",
      restBorder: "#F7F7EF",
      restColor: "#F7F7EF",
      hoverBg: "#F7F7EF",
      hoverBorder: "#F7F7EF",
      hoverColor: "#000000",
      transition: "background 200ms ease, color 200ms ease",
      cssSnippet:
        ".press-pill { background: transparent; border: 1px solid #F7F7EF; color: #F7F7EF; border-radius: 999px; transition: background 200ms ease, color 200ms ease; }\n.press-pill:hover { background: #F7F7EF; color: #000000; }"
    },
    {
      targetZh: "方括号等宽交互指令（OPEN BOOK [+]）",
      targetEn: "Bracketed Monospace Trigger",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#F7F7EF",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#9E9E95",
      transition: "opacity 150ms ease",
      cssSnippet:
        ".press-bracket-cmd { color: #F7F7EF; font-family: \"IBM Plex Mono\", monospace; font-size: 11px; transition: opacity 150ms ease; }\n.press-bracket-cmd:hover { opacity: 0.65; }"
    },
    {
      targetZh: "衬线书名横带切换项（Nomad Letters / Built to Grow）",
      targetEn: "Serif Title Ribbon Item",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#9E9E95",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#F7F7EF",
      transition: "color 200ms ease",
      cssSnippet:
        ".press-ribbon-title { color: #9E9E95; font-family: \"Instrument Serif\", serif; transition: color 200ms ease; }\n.press-ribbon-title:hover { color: #F7F7EF; }"
    }
  ]
};
