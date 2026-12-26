import type { CatalogScrapedData } from "@/core/design-md";

export const metamaskScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1377px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://metamask.io/",
      desktopImg: "/catalog/metamask/pages/home-desktop.webp",
      mobileImg: "/catalog/metamask/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮顶栏与下载钮",
          nameEn: "Floating Navbar & CTA",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "98px 干净白底顶栏左置 MetaMask 字标，中段展开产品导航，右置纯黑胶囊下载按钮。",
          noteEn: "98px clean white bar balancing the wordmark, primary nav links, and pill download CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "紧窄大字主屏与钱包卡",
          nameEn: "Condensed Hero & Wallet Card",
          layoutZh: "左右分栏首屏",
          layoutEn: "2-Col Hero Split",
          noteZh: "左侧 180px 极窄大标题搭配简洁文案，右侧嵌入高对比暗调资产卡与紫橙光带。",
          noteEn: "180px condensed headline paired with a dark portfolio card framed by violet-orange glow.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 11.93 },
            mobile: { topPct: 0.78, heightPct: 11.42 }
          }
        },
        {
          index: "03",
          nameZh: "社交交易与狐狸插画",
          nameEn: "Social Trading Showcase",
          layoutZh: "居中双卡展示",
          layoutEn: "Paired Media",
          noteZh: "以立体狐狸头像与柔和紫绿底色卡片演绎多人跟单与社交交易体验。",
          noteEn: "Playful 3D fox avatars over soft lavender and mint tiles highlighting social trading.",
          bounds: {
            desktop: { topPct: 13.2, heightPct: 13.3 },
            mobile: { topPct: 12.2, heightPct: 8.8 }
          }
        },
        {
          index: "04",
          nameZh: "多元资产交易卡片行",
          nameEn: "Ways to Trade Card Row",
          layoutZh: "四列彩色卡片",
          layoutEn: "4-Col Trade Cards",
          noteZh: "四张鲜明配色卡片并排呈现永续合约、预测市场、代币化美股与链上闪兑。",
          noteEn: "Four distinct high-contrast cards spanning perps, predictions, tokenized stocks, and swaps.",
          bounds: {
            desktop: { topPct: 26.5, heightPct: 12.0 },
            mobile: { topPct: 21.0, heightPct: 8.5 }
          }
        },
        {
          index: "05",
          nameZh: "收益生活图与三项奖励",
          nameEn: "Earn Banner & Rewards",
          layoutZh: "大图加三卡片",
          layoutEn: "Banner + 3 Cards",
          noteZh: "大幅暖色人像横幅下承接年化收益、消费返现与交易积分三张明快功能卡。",
          noteEn: "Warm editorial banner anchored by three crisp cards for yield, cashback, and points.",
          bounds: {
            desktop: { topPct: 38.5, heightPct: 14.0 },
            mobile: { topPct: 29.5, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑专业交易区与指标",
          nameEn: "Dark Pro Trading Band",
          layoutZh: "暗底图文指标",
          layoutEn: "Dark Pro Section",
          noteZh: "切换至深邃 #0A0A0A 暗色幕布，借金属钻石视觉与 320+ 交易对数字凸显专业度。",
          noteEn: "Sharp shift to #0A0A0A obsidian pairing metallic visuals with stark 320+ scale counters.",
          bounds: {
            desktop: { topPct: 52.5, heightPct: 12.0 },
            mobile: { topPct: 49.0, heightPct: 11.5 }
          }
        },
        {
          index: "07",
          nameZh: "安全保障三列与用户口碑",
          nameEn: "Security Specs & Ratings",
          layoutZh: "三列图文数据",
          layoutEn: "3-Col Proof Grid",
          noteZh: "白底三列依次陈列自托管密钥、交易护盾与全天候客服，下方辅以评分与亿级用户数据。",
          noteEn: "Clean white band covering self-custody, shield protection, and 24/7 support above user metrics.",
          bounds: {
            desktop: { topPct: 64.5, heightPct: 12.5 },
            mobile: { topPct: 60.5, heightPct: 17.5 }
          }
        },
        {
          index: "08",
          nameZh: "蓝橙撞色收口转化横幅",
          nameEn: "Editorial CTA Banner",
          layoutZh: "双色撞色横幅",
          layoutEn: "Split CTA Banner",
          noteZh: "电光蓝与品牌炽橙 #FA4B00 强撞色横幅配合紧凑大标题强势收口下载转化。",
          noteEn: "High-energy cobalt and #FA4B00 orange split banner driving final wallet download intent.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 9.0 },
            mobile: { topPct: 78.0, heightPct: 9.0 }
          }
        },
        {
          index: "09",
          nameZh: "免责声明与多列站点页脚",
          nameEn: "Disclaimers & Mega Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "规范排布风险提示脚注、MetaMask 字标、多列产品与支持导航及版权信息。",
          noteEn: "Structured legal notes preceding the clean multi-column MetaMask directory and socials.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "metamask-sec-01",
      index: "01",
      nameZh: "顶栏导航与胶囊下载钮",
      nameEn: "Floating Header Bar",
      selector: "<header>",
      bbox: "1440 × 98px (y: 0px)",
      img: "/catalog/metamask/sections/01-header.webp",
      noteZh: "干净 98px 顶栏整合字标、简洁下拉导航与圆角胶囊主按钮。",
      noteEn: "Crisp 98px header aligning the wordmark, clean dropdown nav, and pill download trigger."
    },
    {
      id: "metamask-sec-02",
      index: "02",
      nameZh: "紧窄大字主屏与钱包卡",
      nameEn: "Hero Headline & Wallet",
      selector: "<section>",
      bbox: "1440 × 822px (y: 98px)",
      img: "/catalog/metamask/sections/02-hero.webp",
      noteZh: "纯白底衬托超紧字距 180px 标题，与右侧暗调移动资产卡形成强烈明暗对撞。",
      noteEn: "Stark white stage sets a tight 180px display headline opposite the dark wallet preview card."
    },
    {
      id: "metamask-sec-03",
      index: "03",
      nameZh: "四列多元资产交易卡片",
      nameEn: "Ways to Trade Grid",
      selector: "<section>",
      bbox: "1440 × 860px (y: 2040px)",
      img: "/catalog/metamask/sections/03-trade-cards.webp",
      noteZh: "四张鲜亮插画卡片清晰拆分合约、预测、美股代币与闪兑四条核心业务线。",
      noteEn: "Four vivid illustrated tiles cleanly organize perps, predictions, stocks, and swaps."
    },
    {
      id: "metamask-sec-04",
      index: "04",
      nameZh: "暗底专业交易模块",
      nameEn: "Dark Pro Trading Band",
      selector: "<section>",
      bbox: "1440 × 900px (y: 4040px)",
      img: "/catalog/metamask/sections/04-pro-dark.webp",
      noteZh: "独立纯黑节奏切片与冷冽数据指标瞬间拉开零售与专业交易层级。",
      noteEn: "Deep #0A0A0A contrast band elevating pro trading credibility with crisp numeric metrics."
    },
    {
      id: "metamask-sec-05",
      index: "05",
      nameZh: "蓝橙撞色收口横幅",
      nameEn: "Cobalt & Orange CTA",
      selector: "<section>",
      bbox: "1440 × 760px (y: 5920px)",
      img: "/catalog/metamask/sections/05-cta-banner.webp",
      noteZh: "大胆撞色区块结合品牌 #FA4B00 橙色打造极具记忆点的末屏号召。",
      noteEn: "Bold cobalt and #FA4B00 split artwork anchoring a memorable final download callout."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--mm-canvas",
      hex: "#FFFFFF",
      share: "39.1%"
    },
    {
      roleZh: "浅灰卡片分区底色",
      roleEn: "Soft Neutral Surface",
      cssVar: "--mm-surface",
      hex: "#F5F5F5",
      share: "45.6%"
    },
    {
      roleZh: "深墨黑标题与暗底区",
      roleEn: "Obsidian Ink & Band",
      cssVar: "--mm-ink",
      hex: "#0A0A0A",
      share: "14.0%"
    },
    {
      roleZh: "招牌炽橙品牌强调色",
      roleEn: "Fox Flame Orange",
      cssVar: "--mm-orange",
      hex: "#FA4B00",
      share: "0.5%"
    },
    {
      roleZh: "柔和浅杏辅助暖色",
      roleEn: "Warm Apricot Tint",
      cssVar: "--mm-apricot",
      hex: "#FFC0A5",
      share: "0.4%"
    },
    {
      roleZh: "雾蓝细描边与分区底",
      roleEn: "Ice Blue Hairline",
      cssVar: "--mm-border",
      hex: "#E9EDF6",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GrotzecCondensedLatin",
      freeAlternative: "Archivo",
      size: "180px",
      weight: "400",
      lineHeight: "147.6px (0.82)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 180px; font-weight: 700; line-height: 0.82; letter-spacing: -0.02em; color: #0A0A0A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "GrotzecCondensedLatin",
      freeAlternative: "Archivo",
      size: "64px",
      weight: "400",
      lineHeight: "51.2px (0.80)",
      tracking: "-0.03em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 64px; font-weight: 700; line-height: 0.80; letter-spacing: -0.03em; color: #0A0A0A;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GrotzecCondensedLatin",
      freeAlternative: "Archivo",
      size: "27px",
      weight: "700",
      lineHeight: "21.1px (0.78)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 27px; font-weight: 700; line-height: 0.78; letter-spacing: -0.02em; color: #0A0A0A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #393D46;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主下载钮",
      targetEn: "Pill Download CTA",
      radius: "100px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · #0A0A0A fill",
      cssSnippet:
        "height: 42px; padding: 0 22px; border-radius: 100px; background: #0A0A0A; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "交易功能彩色圆角卡",
      targetEn: "Trade Feature Card",
      radius: "20px",
      border: "1px solid #E9EDF6",
      shadow: "none",
      extra: "clean flat elevation",
      cssSnippet:
        "padding: 24px; border-radius: 20px; background: #F5F5F5; border: 1px solid #E9EDF6; box-shadow: none;"
    },
    {
      targetZh: "暗底专业数据面板",
      targetEn: "Dark Pro Metric Band",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "background: #0A0A0A",
      cssSnippet:
        "border-radius: 24px; background: #0A0A0A; color: #FFFFFF; padding: 48px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主下载钮",
      targetEn: "Primary Pill CTA",
      restBg: "#0A0A0A",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#FA4B00",
      hoverBorder: "transparent",
      hoverColor: "#0A0A0A",
      transition: "background-color 150ms cubic-bezier(0.39, 0.575, 0.565, 1), color 150ms ease",
      cssSnippet:
        ".mm-cta { background: #0A0A0A; color: #FFFFFF; border-radius: 100px; transition: background-color 150ms ease, color 150ms ease; }\n.mm-cta:hover { background: #FA4B00; color: #0A0A0A; }"
    },
    {
      targetZh: "浅灰功能卡片底色",
      targetEn: "Neutral Feature Card",
      restBg: "#F5F5F5",
      restBorder: "#E9EDF6",
      restColor: "#0A0A0A",
      hoverBg: "#FFFFFF",
      hoverBorder: "#CCCCCC",
      hoverColor: "#0A0A0A",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".mm-card { background: #F5F5F5; border: 1px solid #E9EDF6; border-radius: 20px; }\n.mm-card:hover { background: #FFFFFF; border-color: #CCCCCC; }"
    }
  ]
};
