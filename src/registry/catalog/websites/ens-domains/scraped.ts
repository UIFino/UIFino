import type { CatalogScrapedData } from "@/core/design-md";

export const ensDomainsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ens.domains/",
      desktopImg: "/catalog/ens-domains/pages/home-desktop.webp",
      mobileImg: "/catalog/ens-domains/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简品牌顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "74px Topbar",
          noteZh: "透明贴合 #F6F6F6 纸感画布，左置 ENS 钻石徽标，右配紧凑路由入口。",
          noteEn: "Transparent top bar resting on the #F6F6F6 canvas with the ENS diamond mark and clean nav links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "衬线标题域名首屏",
          nameEn: "Editorial Hero Stage",
          layoutZh: "居中徽章阵",
          layoutEn: "Floating Badges",
          noteZh: "100px 轻字重 ABCMarist 衬线大标题居中，四周环绕彩色 .eth 真实域名徽章。",
          noteEn: "100px light ABCMarist serif headline surrounded by colorful .eth domain badges.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 12.47 },
            mobile: { topPct: 0.9, heightPct: 9.49 }
          }
        },
        {
          index: "03",
          nameZh: "核心价值叙事卡片",
          nameEn: "Why an ENS Name",
          layoutZh: "左文右图带",
          layoutEn: "Split Story",
          noteZh: "以天蓝重点色强调“告别复杂”，配合极简卡片阐述链上可读地址意义。",
          noteEn: "Contrasts legacy hex hashes against readable names with crisp #0080BC callout typography.",
          bounds: {
            desktop: { topPct: 13.57, heightPct: 15.87 },
            mobile: { topPct: 10.39, heightPct: 12.97 }
          }
        },
        {
          index: "04",
          nameZh: "域名实战示例展带",
          nameEn: "ENS Names in Action",
          layoutZh: "单行卡片流",
          layoutEn: "Example Cards",
          noteZh: "展示真实域名解析卡片，直观演示钱包、社交与去中心化站点映射。",
          noteEn: "Illustrates live ENS profiles across wallets, social handles, and decentralized websites.",
          bounds: {
            desktop: { topPct: 29.44, heightPct: 6.79 },
            mobile: { topPct: 23.36, heightPct: 10.92 }
          }
        },
        {
          index: "05",
          nameZh: "居中域名检索入口",
          nameEn: "Domain Search Band",
          layoutZh: "居中搜索框",
          layoutEn: "Search CTA",
          noteZh: "以 37M+ 注册规模数据引出干净的单行域名查重搜索栏。",
          noteEn: "Stats-backed headline leading into a minimalist full-width domain search input.",
          bounds: {
            desktop: { topPct: 36.23, heightPct: 8.84 },
            mobile: { topPct: 34.28, heightPct: 5.11 }
          }
        },
        {
          index: "06",
          nameZh: "集成徽标与彩块 Bento",
          nameEn: "Integrations & Bento",
          layoutZh: "粉彩网格带",
          layoutEn: "Pastel Bento",
          noteZh: "先铺开 575+ 集成徽标墙，再以粉红、鼠尾草绿与雾霾蓝卡片展开生态特性。",
          noteEn: "Pairs the 575+ partner logo grid with flat pastel editorial feature blocks.",
          bounds: {
            desktop: { topPct: 45.07, heightPct: 30.74 },
            mobile: { topPct: 39.39, heightPct: 27.97 }
          }
        },
        {
          index: "07",
          nameZh: "生态入口与开源宣言",
          nameEn: "Permissionless Grid",
          layoutZh: "多列入口卡",
          layoutEn: "Portal Grid",
          noteZh: "高对比亮色分类卡片引导开发者、机构与社群进入文档与治理。",
          noteEn: "Color-coded entry cards directing users into the ecosystem, docs, and governance.",
          bounds: {
            desktop: { topPct: 75.81, heightPct: 15.27 },
            mobile: { topPct: 67.36, heightPct: 18.9 }
          }
        },
        {
          index: "08",
          nameZh: "深海午夜蓝总页脚",
          nameEn: "Midnight Navy Footer",
          layoutZh: "多栏深底脚",
          layoutEn: "Navy Footer",
          noteZh: "从浅灰纸感画布稳稳落入 #011A25 深蓝底栏，收束全部文档与社群链接。",
          noteEn: "Grounds the airy editorial layout with a structured #011A25 deep navy directory footer.",
          bounds: {
            desktop: { topPct: 91.08, heightPct: 8.92 },
            mobile: { topPct: 86.26, heightPct: 13.74 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "域名网络主视觉首屏",
      nameEn: "ENS Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ens-domains/sections/01-header.webp",
      noteZh: "100px 轻字重衬线标题与漂浮的彩色 .eth 徽章在暖灰画布上拉开杂志张力。",
      noteEn: "100px light editorial serif headline framed by colorful floating .eth domain tags."
    },
    {
      id: "why-ens",
      index: "02",
      nameZh: "核心价值叙事卡片",
      nameEn: "Why an ENS Name",
      selector: "<section>",
      bbox: "1440 × 840px (y: 920px)",
      img: "/catalog/ens-domains/sections/02-section.webp",
      noteZh: "以极简蓝字副标和卡片清晰阐述链上命名层价值。",
      noteEn: "Minimalist value statement pairing #0080BC subheadings with spacious editorial breathing room."
    },
    {
      id: "in-action",
      index: "03",
      nameZh: "域名实战示例展带",
      nameEn: "ENS Names in Action",
      selector: "<section>",
      bbox: "1440 × 460px (y: 1996px)",
      img: "/catalog/ens-domains/sections/03-section.webp",
      noteZh: "横向展示典型链上身份卡片，突出多链解析场景。",
      noteEn: "Compact strip displaying real-world ENS naming cards across decentralized ecosystems."
    },
    {
      id: "search",
      index: "04",
      nameZh: "居中域名检索入口",
      nameEn: "Find Yours Search",
      selector: "<section>",
      bbox: "1440 × 599px (y: 2456px)",
      img: "/catalog/ens-domains/sections/04-section.webp",
      noteZh: "大片留白衬托居中大号数字与单行域名查询框。",
      noteEn: "Generous vertical margin framing the network scale stat and clean search input."
    },
    {
      id: "integrations",
      index: "05",
      nameZh: "生态集成徽标信任墙",
      nameEn: "575+ Integrations Wall",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3055px)",
      img: "/catalog/ens-domains/sections/05-section.webp",
      noteZh: "高密度但秩序井然地陈列钱包、交易所与基础设施伙伴徽标。",
      noteEn: "Ordered partner logo wall spanning wallets, exchanges, and Web3 infrastructure."
    },
    {
      id: "permissionless",
      index: "06",
      nameZh: "无许可彩色入口卡片",
      nameEn: "Permissionless Start Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5139px)",
      img: "/catalog/ens-domains/sections/06-section.webp",
      noteZh: "高饱和度品牌色卡清晰分流用户、开发者与协议治理受众。",
      noteEn: "Bold color-blocked cards routing users into the app, developer docs, and DAO."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖灰纸感主画布底色",
      roleEn: "Paper Gray Canvas",
      cssVar: "--brand-canvas",
      hex: "#F6F6F6",
      share: "34.8%"
    },
    {
      roleZh: "次级微暖灰区块底色",
      roleEn: "Secondary Warm Surface",
      cssVar: "--brand-surface",
      hex: "#EEEDED",
      share: "20.9%"
    },
    {
      roleZh: "柔粉编辑特性卡片底",
      roleEn: "Blush Pastel Card",
      cssVar: "--brand-blush",
      hex: "#F2C4DA",
      share: "9.1%"
    },
    {
      roleZh: "鼠尾草绿特性卡片底",
      roleEn: "Sage Pastel Card",
      cssVar: "--brand-sage",
      hex: "#C5DDCC",
      share: "8.9%"
    },
    {
      roleZh: "冰雾蓝特性卡片底色",
      roleEn: "Mist Blue Card",
      cssVar: "--brand-mist",
      hex: "#CEE1E8",
      share: "8.2%"
    },
    {
      roleZh: "深海午夜蓝主墨与脚",
      roleEn: "Midnight Navy Ink",
      cssVar: "--brand-ink",
      hex: "#011A25",
      share: "6.0%"
    },
    {
      roleZh: "品牌经典天蓝强调色",
      roleEn: "ENS Azure Accent",
      cssVar: "--brand-accent",
      hex: "#0082BB",
      share: "2.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABCMarist",
      freeAlternative: "Newsreader",
      size: "100px",
      weight: "350",
      lineHeight: "96px (0.96)",
      tracking: "-0.035em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 100px; font-weight: 400; line-height: 0.96; letter-spacing: -0.035em; color: #011A25;'
    },
    {
      level: "H2 Section",
      detectedFamily: "ABCMonumentGrotesk",
      freeAlternative: "Inter",
      size: "36px",
      weight: "500",
      lineHeight: "34.6px (0.96)",
      tracking: "-0.025em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 0.96; letter-spacing: -0.025em; color: #0080BC;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ABCMarist",
      freeAlternative: "Newsreader",
      size: "38px",
      weight: "350",
      lineHeight: "36.5px (0.96)",
      tracking: "-0.025em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 38px; font-weight: 400; line-height: 0.96; letter-spacing: -0.025em; color: #011A25;'
    },
    {
      level: "Body Copy",
      detectedFamily: "ABCMonumentGrotesk",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "24px (1.20)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 20px; line-height: 1.2; color: #595755;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "域名漂浮微圆角徽章",
      targetEn: "Floating Domain Tag",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 59px · bold contrast fill",
      cssSnippet: "height: 59px; padding: 0 20px; border-radius: 6px; background: #5A0024; color: #F6F6F6;"
    },
    {
      targetZh: "平坦粉彩编辑特征卡",
      targetEn: "Flat Pastel Card",
      radius: "10px",
      border: "1px solid rgba(1, 26, 37, 0.10)",
      shadow: "none",
      extra: "background: #C5DDCC / #F2C4DA / #CEE1E8",
      cssSnippet: "border-radius: 10px; border: 1px solid rgba(1, 26, 37, 0.10); background: #CEE1E8;"
    },
    {
      targetZh: "单行域名搜索输入框",
      targetEn: "Domain Search Input",
      radius: "6px",
      border: "1px solid #D8D6D4",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D8D6D4; border-radius: 6px; padding: 14px 18px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "ENS 天蓝主行动按钮",
      targetEn: "Azure Primary CTA",
      restBg: "#0082BB",
      restBorder: "#0082BB",
      restColor: "#FFFFFF",
      hoverBg: "#006999",
      hoverBorder: "#006999",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ens-cta { background: #0082BB; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.ens-cta:hover { background: #006999; }"
    },
    {
      targetZh: "深海蓝页脚文本链接",
      targetEn: "Footer Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#CEE1E8",
      hoverBg: "rgba(255, 255, 255, 0.08)",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ens-foot-link { color: #CEE1E8; transition: color 180ms ease; }\n.ens-foot-link:hover { color: #FFFFFF; }"
    }
  ]
};
