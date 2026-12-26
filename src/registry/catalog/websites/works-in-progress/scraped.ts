import type { CatalogScrapedData } from "@/core/design-md";

export const worksInProgressScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1472px",
  pages: [
    {
      id: "home",
      titleZh: "期刊门户",
      titleEn: "Magazine Home",
      path: "/",
      url: "https://worksinprogress.co/",
      desktopImg: "/catalog/works-in-progress/pages/home-desktop.webp",
      mobileImg: "/catalog/works-in-progress/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "人像徽标与黑框报头栏",
          nameEn: "Portrait Mark & Ruled Bar",
          layoutZh: "双层细线报头",
          layoutEn: "2-Tier Ruled Bar",
          noteZh: "112px 暖米纸双层报头，上层置手绘肖像标志与汉堡钮，下层以 1px 黑墨格切分专题下拉与黑底订阅格。",
          noteEn: "112px #FFF7F4 two-tier masthead pairing the portrait logo above a 1px #000000 ruled strip and solid black `Subscribe` cell.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.74 },
            mobile: { topPct: 0, heightPct: 3.51 }
          }
        },
        {
          index: "02",
          nameZh: "绯红拼贴首屏与纸鹤栏",
          nameEn: "Crimson Collage & Inbox",
          layoutZh: "拼贴画配订阅",
          layoutEn: "Collage + Signup",
          noteZh: "博物志果蔬档案拼贴画左下角叠盖 #E20A39 绯红色块标题，紧接纸飞机插画与芥末黄按钮的邮件订阅横带。",
          noteEn: "Botanical folder collage with an #E20A39 crimson title block above a paper-plane newsletter strip (#F4D06F CTA).",
          bounds: {
            desktop: { topPct: 3.74, heightPct: 33.01 },
            mobile: { topPct: 3.51, heightPct: 34.34 }
          }
        },
        {
          index: "03",
          nameZh: "古建大图与纸刊征订卡",
          nameEn: "Lahore Plate & Print Pitch",
          layoutZh: "大图配征订卡",
          layoutEn: "Plate + Print Box",
          noteZh: "巴基斯坦传统拱门摄影题签下方，左列陈列三册叠影与芥末黄订阅钮，右列排印八篇精选长文目录。",
          noteEn: "Lahore architectural feature plate followed by a 2-column print subscription pitch (`$100` mustard CTA + 8-essay TOC).",
          bounds: {
            desktop: { topPct: 36.75, heightPct: 40.88 },
            mobile: { topPct: 37.85, heightPct: 33.39 }
          }
        },
        {
          index: "04",
          nameZh: "归档双入口与墨线页脚",
          nameEn: "Archive Callouts & Footer",
          layoutZh: "双框配墨线底",
          layoutEn: "2-Box + Colophon",
          noteZh: "双列 1px 细黑框归档与影片入口下方，自然衔接手绘纸飞机 Stay in the Loop 订阅条与双栏编辑部邮箱墨线页脚。",
          noteEn: "2-column ruled `View all issues / films` boxes above the `Stay in the Loop` bar and `worksinprogress@stripe.com` footer.",
          bounds: {
            desktop: { topPct: 77.63, heightPct: 22.37 },
            mobile: { topPct: 71.24, heightPct: 28.76 }
          }
        }
      ]
    },
    {
      id: "archive",
      titleZh: "往期归档",
      titleEn: "Issue Archive",
      path: "/archive/",
      url: "https://worksinprogress.co/archive/",
      desktopImg: "/catalog/works-in-progress/pages/archive-desktop.webp",
      mobileImg: "/catalog/works-in-progress/pages/archive-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "细黑线归档面包屑报头",
          nameEn: "Ruled Archive Masthead",
          layoutZh: "双层细线报头",
          layoutEn: "2-Tier Ruled Bar",
          noteZh: "115px 报头左下格标注 `Archive` 当前位置，右侧保持黑框订阅入口。",
          noteEn: "115px ruled masthead labeling `Archive` in monospace beside `Newsletter`, `Stockists`, and `Subscribe` cells.",
          bounds: {
            desktop: { topPct: 0, heightPct: 7.84 },
            mobile: { topPct: 0, heightPct: 1.03 }
          }
        },
        {
          index: "02",
          nameZh: "竖排期号全彩画册长廊",
          nameEn: "Vertical-Spine Issue Strip",
          layoutZh: "竖标封面画廊",
          layoutEn: "Vertical Spine Row",
          noteZh: "每期左侧竖排 `Issue 26`、`Issue 25` 衬线大字色带，搭配大幅插画与底部三列作者名录。",
          noteEn: "Horizontal gallery of tall issue cards featuring rotated `Issue 26`/`25` spine bands, cover art, and 3-column contributor lists.",
          bounds: {
            desktop: { topPct: 7.84, heightPct: 59.16 },
            mobile: { topPct: 1.03, heightPct: 90.97 }
          }
        },
        {
          index: "03",
          nameZh: "纸鹤邮件框与墨线页脚",
          nameEn: "Paper-Plane Loop & Footer",
          layoutZh: "订阅带配墨线",
          layoutEn: "Signup + Colophon",
          noteZh: "手绘纸飞机订阅条下方以 1px 横线分隔编辑部与纸刊客服邮箱。",
          noteEn: "Hand-drawn paper-plane signup bar above a clean 1px-ruled contact and colophon footer.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 33.0 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    },
    {
      id: "print",
      titleZh: "纸刊订阅",
      titleEn: "Print Edition",
      path: "/print/",
      url: "https://worksinprogress.co/print/",
      desktopImg: "/catalog/works-in-progress/pages/print-desktop.webp",
      mobileImg: "/catalog/works-in-progress/pages/print-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简肖像与菜单白底栏",
          nameEn: "Minimal Portrait Topbar",
          layoutZh: "极简双端顶栏",
          layoutEn: "Minimal Topbar",
          noteZh: "64px 精简顶栏突出居中杂志刊头与三册扇形实体刊物封面。",
          noteEn: "64px minimal header ceding visual focus to the centered all-caps serif masthead.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.08 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "三册扇形实拍与地区定价",
          nameEn: "3-Issue Fan & Region Tiers",
          layoutZh: "扇形刊配双格",
          layoutEn: "3-Book Fan + 2x2",
          noteZh: "扇形摊开三期精印纸刊，下方并列美英芥末黄定价框与全年六期、线下沙龙四宫格权益。",
          noteEn: "Fanned 3-issue print display above `$100`/`£75` mustard region buttons and a 2x2 subscriber-perks grid.",
          bounds: {
            desktop: { topPct: 1.08, heightPct: 23.63 },
            mobile: { topPct: 0.94, heightPct: 24.19 }
          }
        },
        {
          index: "03",
          nameZh: "内页跨页实拍与名人证言",
          nameEn: "Open Spreads & Reader Proof",
          layoutZh: "书影配口碑卡",
          layoutEn: "Spreads + Quotes",
          noteZh: "展示顶尖研究机构读者群、全彩统计图跨页实拍，以及科技与学界名人的真实推荐语卡片。",
          noteEn: "Open magazine spread photography and institution list followed by reader endorsements (Patrick Collison, Paul Graham, Steven Pinker).",
          bounds: {
            desktop: { topPct: 24.71, heightPct: 33.29 },
            mobile: { topPct: 25.13, heightPct: 31.87 }
          }
        },
        {
          index: "04",
          nameZh: "十七道横线问答与页脚",
          nameEn: "17-Row Print FAQ & Footer",
          layoutZh: "单列细线问答",
          layoutEn: "1-Col Ruled FAQ",
          noteZh: "二次呼应划线阅读宣言与地区订阅钮，下接十七道细线加号发货问答与纸飞机页脚。",
          noteEn: "`You used to underline things` callout and 17-row `+` shipping FAQ accordion above the ruled footer.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 42.0 },
            mobile: { topPct: 57.0, heightPct: 43.0 }
          }
        }
      ]
    },
    {
      id: "essay",
      titleZh: "深度长文",
      titleEn: "Longform Essay",
      path: "/issue/the-invention-of-supermarket/",
      url: "https://worksinprogress.co/issue/the-invention-of-supermarket/",
      desktopImg: "/catalog/works-in-progress/pages/essay-desktop.webp",
      mobileImg: "/catalog/works-in-progress/pages/essay-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文章专题面包屑墨线栏",
          nameEn: "Topic Breadcrumb Masthead",
          layoutZh: "双层细线报头",
          layoutEn: "2-Tier Ruled Bar",
          noteZh: "115px 报头左下显示当前文章短题 `Supermarkets`，右侧并列订阅入口。",
          noteEn: "115px ruled header displaying `Supermarkets` on the left rail opposite `Newsletter` and `Subscribe`.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.94 },
            mobile: { topPct: 0, heightPct: 1.21 }
          }
        },
        {
          index: "02",
          nameZh: "满幅档案拼贴与引题区",
          nameEn: "Full-Bleed Plate & Standfirst",
          layoutZh: "通栏画配引题",
          layoutEn: "Plate + Standfirst",
          noteZh: "通栏博物志果蔬档案拼贴画下方，以三道 1px 黑横线分层排印作者、大字号衬线标题、分享图标与阅读时长。",
          noteEn: "Full-bleed botanical collage above a triple-ruled editorial header (author, serif H1, `6 Mins` badge, and standfirst).",
          bounds: {
            desktop: { topPct: 1.94, heightPct: 22.27 },
            mobile: { topPct: 1.21, heightPct: 8.02 }
          }
        },
        {
          index: "03",
          nameZh: "不对称留白长文与引文框",
          nameEn: "Asymmetric Essay & Translate",
          layoutZh: "窄栏文配旁注",
          layoutEn: "640px Prose + Rail",
          noteZh: "居中偏右的舒适衬线正文列，右侧悬挂多语言翻译选择器，文中穿插黑框邮件卡片与竖线缩进历史引文。",
          noteEn: "Generously margined serif essay column flanked by a right-rail `Translate` selector, inline newsletter box, and ruled blockquotes.",
          bounds: {
            desktop: { topPct: 24.21, heightPct: 60.79 },
            mobile: { topPct: 9.23, heightPct: 78.77 }
          }
        },
        {
          index: "04",
          nameZh: "手绘尾花三联推荐与页脚",
          nameEn: "Portrait Fleuron & 3-Up",
          layoutZh: "尾花配三联卡",
          layoutEn: "Fleuron + 3-Col",
          noteZh: "文末以手绘人物尾花收束，附纸刊征订横卡、三列同类推荐文章框与墨线页脚。",
          noteEn: "Engraved portrait fleuron and print promo box above a 3-column `Similar pieces` ruled grid and footer.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wip-sec-01",
      index: "01",
      nameZh: "手绘肖像标志与单像素墨线栏",
      nameEn: "Engraved Portrait & 1px Ruled Navbar",
      selector: "<header>",
      bbox: "1440 × 112px (y: 0px)",
      img: "/catalog/works-in-progress/sections/01-header.webp",
      noteZh: "#FFF7F4 书纸底双层顶栏，下层用 1px 纯黑竖线精确切分专题下拉、书店名录与纯黑订阅钮。",
      noteEn: "112px #FFF7F4 masthead pairing the Viktor Zhdanov portrait logo with 1px-ruled monospace navigation cells."
    },
    {
      id: "wip-sec-02",
      index: "02",
      nameZh: "博物志果蔬拼贴与绯红题签首屏",
      nameEn: "Botanical Collage & Crimson Title Block",
      selector: "<section>",
      bbox: "1440 × 980px (y: 112px)",
      img: "/catalog/works-in-progress/sections/02-section.webp",
      noteZh: "燕麦绿底托起多层种子图谱与红夹子实物拼贴，左下角嵌入 #E20A39 绯红衬线标题签与纸飞机订阅栏。",
      noteEn: "Tactile botanical specimen collage anchored by an #E20A39 crimson headline card above the paper-plane signup bar."
    },
    {
      id: "wip-sec-03",
      index: "03",
      nameZh: "古建筑摄影与青瓷绿题签大图",
      nameEn: "Architectural Plate & Celadon Callout",
      selector: "<section>",
      bbox: "1440 × 940px (y: 1120px)",
      img: "/catalog/works-in-progress/sections/03-section.webp",
      noteZh: "晴空下巴基斯坦传统清真寺拱门摄影，左下叠盖 #CEE0DC 青瓷绿细线分割题签。",
      noteEn: "Full-width Lahore architectural photograph paired with a #CEE0DC celadon-tinted 1px-ruled essay card."
    },
    {
      id: "wip-sec-04",
      index: "04",
      nameZh: "纸刊征订横卡与芥末黄生物专题",
      nameEn: "Print Pitch & Mustard Biotech Feature",
      selector: "<section>",
      bbox: "1440 × 920px (y: 2100px)",
      img: "/catalog/works-in-progress/sections/04-section.webp",
      noteZh: "上栏左列纸刊叠影配 `$100` 芥末黄按钮、右列八篇精选目录，下栏切入薄荷青与橙红拼贴插画。",
      noteEn: "2-column print subscription pitch (`$100` mustard CTA + 8-essay TOC) above a mint-and-vermilion biotech collage."
    },
    {
      id: "wip-sec-05",
      index: "05",
      nameZh: "牡丹金鱼期号封面与双列文格",
      nameEn: "Issue 26 Cover & 2-Column Ruled Grid",
      selector: "<section>",
      bbox: "1440 × 940px (y: 4950px)",
      img: "/catalog/works-in-progress/sections/05-section.webp",
      noteZh: "左栏整幅《Issue 26》牡丹金鱼版画配芥末黄导读底，右栏双列细黑框文章摘要卡。",
      noteEn: "Split issue showcase pairing ornate Issue 26 botanical-goldfish artwork with 2-column 1px-bordered article cards."
    },
    {
      id: "wip-sec-06",
      index: "06",
      nameZh: "归档双框纸鹤栏与墨线页脚",
      nameEn: "Archive Links, Loop Bar & Footer",
      selector: "<footer>",
      bbox: "1440 × 688px (y: 2387px)",
      img: "/catalog/works-in-progress/sections/06-footer.webp",
      noteZh: "双列黑框全期归档与纪录片入口下方，衔接手绘纸飞机 Stay in the Loop 订阅带与双栏编辑部邮箱墨线页脚。",
      noteEn: "Dual 1px-ruled archive/film callouts above the paper-plane `Stay in the Loop` bar and `worksinprogress@stripe.com` colophon footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "温暖书纸浅米全局画布",
      roleEn: "Warm Newsprint Cream Canvas",
      cssVar: "--wip-canvas",
      hex: "#FFF7F4",
      share: "77.6%"
    },
    {
      roleZh: "专题色块古典群青蓝",
      roleEn: "Feature Block Ultramarine",
      cssVar: "--wip-cobalt",
      hex: "#363B8F",
      share: "9.1%"
    },
    {
      roleZh: "订阅按钮与期号芥末黄",
      roleEn: "Mustard Issue & CTA Fill",
      cssVar: "--wip-mustard",
      hex: "#F4D06F",
      share: "5.1%"
    },
    {
      roleZh: "重磅头条绯红题签底",
      roleEn: "Lead Essay Crimson Block",
      cssVar: "--wip-crimson",
      hex: "#E20A39",
      share: "4.1%"
    },
    {
      roleZh: "建筑专题柔和青瓷绿",
      roleEn: "Architectural Celadon Wash",
      cssVar: "--wip-celadon",
      hex: "#CEE0DC",
      share: "2.6%"
    },
    {
      roleZh: "纯黑墨线与正文主墨色",
      roleEn: "1px Rule & Editorial Ink",
      cssVar: "--wip-ink",
      hex: "#000000",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "Essay H1",
      detectedFamily: "Signifier",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "56px (1.17)",
      tracking: "-0.72px (-0.015em)",
      cssSnippet:
        'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 500; line-height: 1.17; letter-spacing: -0.015em; color: #000000;'
    },
    {
      level: "Card Title H2",
      detectedFamily: "Signifier",
      freeAlternative: "Newsreader",
      size: "28px",
      weight: "500",
      lineHeight: "34px (1.21)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Newsreader", Georgia, serif; font-size: 28px; font-weight: 500; line-height: 1.21; color: #000000;'
    },
    {
      level: "Longform Body",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Source Serif 4",
      size: "19px",
      weight: "400",
      lineHeight: "30px (1.58)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Source Serif 4", Georgia, serif; font-size: 19px; font-weight: 400; line-height: 1.58; color: #141414;'
    },
    {
      level: "Byline & Rules",
      detectedFamily: "GT America Mono Light",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.2px (1.48)",
      tracking: "0.01em",
      cssSnippet:
        'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.48; color: #141414;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "报头纯黑直角订阅钮（Subscribe）",
      targetEn: "Sharp 0px Black Subscribe Cell",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "width: 104px · height: 28px · #FFF7F4 mono ink",
      cssSnippet:
        "height: 28px; padding: 0 16px; border-radius: 0px; background: #000000; color: #FFF7F4; font-size: 14px;"
    },
    {
      targetZh: "黑框芥末黄直角提交钮（Sign up）",
      targetEn: "Mustard 1px-Ruled Submit CTA",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "width: 91px · height: 36px · #000000 ink",
      cssSnippet:
        "height: 36px; padding: 0 18px; border-radius: 0px; background: #F4D06F; border: 1px solid #000000; color: #000000; font-size: 15px;"
    },
    {
      targetZh: "单像素黑墨细线文章摘要方卡",
      targetEn: "1px Hairline-Ruled Article Card",
      radius: "0px",
      border: "1px solid #141414",
      shadow: "none",
      extra: "background: #FFFFFF / #FFF7F4 · zero rounding",
      cssSnippet:
        "border-radius: 0px; background: #FFFFFF; border: 1px solid #141414; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "芥末黄黑框订阅按钮（Sign up / Subscribe）",
      targetEn: "Mustard 0px Ruled Button",
      restBg: "#F4D06F",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FFF7F4",
      transition: "background 150ms ease-in-out, color 150ms ease-in-out",
      cssSnippet:
        ".wip-btn-mustard { background: #F4D06F; border: 1px solid #000000; color: #000000; border-radius: 0px; transition: all 150ms ease-in-out; }\n.wip-btn-mustard:hover { background: #000000; color: #FFF7F4; }"
    },
    {
      targetZh: "顶栏纯黑直角订阅格（Subscribe）",
      targetEn: "Masthead Black Subscribe Cell",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFF7F4",
      hoverBg: "#E20A39",
      hoverBorder: "#000000",
      hoverColor: "#FFFFFF",
      transition: "background 150ms ease-in-out",
      cssSnippet:
        ".wip-nav-sub { background: #000000; color: #FFF7F4; transition: background 150ms ease-in-out; }\n.wip-nav-sub:hover { background: #E20A39; }"
    },
    {
      targetZh: "期号直角透明框标签（Spotlight Issue 26）",
      targetEn: "0px Outlined Issue Badge",
      restBg: "transparent",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FFF7F4",
      transition: "all 150ms ease-in-out",
      cssSnippet:
        ".wip-issue-tag { border: 1px solid #000000; color: #000000; border-radius: 0px; transition: all 150ms ease-in-out; }\n.wip-issue-tag:hover { background: #000000; color: #FFF7F4; }"
    }
  ]
};
