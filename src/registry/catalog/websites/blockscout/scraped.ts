import type { CatalogScrapedData } from "@/core/design-md";

export const blockscoutScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "浏览器首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.blockscout.com/",
      desktopImg: "/catalog/blockscout/pages/home-desktop.jpg",
      mobileImg: "/catalog/blockscout/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与洁白顶栏",
          nameEn: "Announcement & Clean Header",
          layoutZh: "双层浅底顶栏",
          layoutEn: "2-Tier Light Nav",
          noteZh: "120px 纯白顶栏包含顶部浅紫公告条、Blockscout 标识与精简开发者导航入口。",
          noteEn: "120px clean header pairing a slim lavender announcement bar with the Blockscout mark and nav links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.36 },
            mobile: { topPct: 0, heightPct: 1.97 }
          }
        },
        {
          index: "02",
          nameZh: "多链检索首屏与链徽标",
          nameEn: "Multichain Search Hero",
          layoutZh: "居中搜索主屏",
          layoutEn: "Search Hero Band",
          noteZh: "醒目 83px Poppins 粗体双色标题下嵌合全域多链搜索框与数十枚彩色公链圆形图标矩阵。",
          noteEn: "Bold 83px two-tone Poppins headline crowning a unified multichain search bar and chain-icon matrix.",
          bounds: {
            desktop: { topPct: 1.36, heightPct: 15.14 },
            mobile: { topPct: 1.97, heightPct: 12.03 }
          }
        },
        {
          index: "03",
          nameZh: "开发者 API 与定制部署",
          nameEn: "Pro API & Branded Explorer",
          layoutZh: "双栏浅紫卡片",
          layoutEn: "2-Col Feature Duo",
          noteZh: "淡紫 #ECE8FF 与浅灰卡片对比呈现 Pro API 接口与一键定制链浏览器服务。",
          noteEn: "Soft lavender #ECE8FF callouts spotlighting Pro API keys and rapid branded explorer launches.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 11.5 },
            mobile: { topPct: 14.0, heightPct: 12.0 }
          }
        },
        {
          index: "04",
          nameZh: "元数据合约与转账洞察",
          nameEn: "Metadata, Contracts & Txns",
          layoutZh: "交替界面展示",
          layoutEn: "Alternating UI",
          noteZh: "清晰交替展示富元数据、智能合约验证、代币流转分析与实时交易详情卡片截图。",
          noteEn: "Alternating panels featuring rich metadata, verified contracts, token transfers, and transaction views.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 22.0 },
            mobile: { topPct: 26.0, heightPct: 22.0 }
          }
        },
        {
          index: "05",
          nameZh: "NFT 画廊域名与应用墙",
          nameEn: "NFT Gallery, ENS & DApps",
          layoutZh: "拼贴加数据卡",
          layoutEn: "NFT + DApp Grid",
          noteZh: "满宽多彩 NFT 头像墙下接 ENS 检索、观察列表、生态 DApp 徽标网格与链上统计图表。",
          noteEn: "Full-bleed colorful NFT strip above ENS lookup, watchlist, DApp ecosystem tiles, and network charts.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 28.0 },
            mobile: { topPct: 48.0, heightPct: 26.0 }
          }
        },
        {
          index: "06",
          nameZh: "常见问答折叠手风琴",
          nameEn: "Questions & Answers",
          layoutZh: "单栏问答列表",
          layoutEn: "Clean FAQ List",
          noteZh: "浅灰细线规整排布十余项开源浏览器架构、多链支持与开发者接入常见问题。",
          noteEn: "Clean hairline-ruled FAQ addressing multichain coverage, open-source audits, and explorer APIs.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 17.76 },
            mobile: { topPct: 74.0, heightPct: 15.55 }
          }
        },
        {
          index: "07",
          nameZh: "简洁浅底多列页脚",
          nameEn: "Compact Light Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Light Footer",
          noteZh: "白底清爽收束 Blockscout 品牌简介、产品生态链接、社区图标与开源版权信息。",
          noteEn: "Minimal white footer wrapping Blockscout overview, ecosystem routes, and open-source copyright.",
          bounds: {
            desktop: { topPct: 95.76, heightPct: 4.24 },
            mobile: { topPct: 89.55, heightPct: 10.45 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "blockscout-sec-01",
      index: "01",
      nameZh: "公告条与简洁顶栏",
      nameEn: "Strip & Brand Header",
      selector: "<header>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/blockscout/sections/01-header.webp",
      noteZh: "120px 白底顶栏集成顶部细公告条与清爽单行导航。",
      noteEn: "120px light header pairing a slim announcement strip with clean single-line navigation."
    },
    {
      id: "blockscout-sec-02",
      index: "02",
      nameZh: "多链搜索首屏与链图标",
      nameEn: "Multichain Search Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 120px)",
      img: "/catalog/blockscout/sections/02-div.webp",
      noteZh: "高辨识度 #5353D3 靛蓝双色大标配合居中搜索框与彩色公链图标阵。",
      noteEn: "Signature #5353D3 indigo two-tone headline centered above the search bar and chain logos."
    },
    {
      id: "blockscout-sec-03",
      index: "03",
      nameZh: "简洁白底站脚区",
      nameEn: "Clean Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 373px (y: 8433px)",
      img: "/catalog/blockscout/sections/03-footer.webp",
      noteZh: "紧凑白底多列链接索引与版权声明，呼吸感舒适。",
      noteEn: "Compact multi-column light footer balancing links and open-source brand credits."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主背景画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bs-canvas",
      hex: "#FFFFFF",
      share: "90.5%"
    },
    {
      roleZh: "柔和淡紫卡片衬底",
      roleEn: "Soft Lavender Surface",
      cssVar: "--bs-surface",
      hex: "#ECE8FF",
      share: "5.9%"
    },
    {
      roleZh: "标志电光靛蓝主色",
      roleEn: "Explorer Indigo Accent",
      cssVar: "--bs-accent",
      hex: "#5353D3",
      share: "0.9%"
    },
    {
      roleZh: "深炭黑正文字体墨色",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--bs-ink",
      hex: "#2F2E3D",
      share: "1.8%"
    },
    {
      roleZh: "午夜蓝深色强调块",
      roleEn: "Midnight Slate Dark",
      cssVar: "--bs-navy",
      hex: "#1C2335",
      share: "0.5%"
    },
    {
      roleZh: "浅冷灰发丝描边线",
      roleEn: "Neutral Hairline Border",
      cssVar: "--bs-border",
      hex: "#E6E8EC",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "83px",
      weight: "700",
      lineHeight: "120px (1.45)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: #2F2E3D;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "76px",
      weight: "700",
      lineHeight: "110px (1.45)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 56px; font-weight: 700; line-height: 1.15; color: #5353D3;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.5; color: #2F2E3D;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "多链统一检索输入框",
      targetEn: "Multichain Search Input",
      radius: "12px",
      border: "1px solid #151618",
      shadow: "none",
      extra: "height: 56px · centered hero bar",
      cssSnippet:
        "height: 56px; padding: 0 20px; border-radius: 12px; background: #FFFFFF; border: 1px solid #151618;"
    },
    {
      targetZh: "淡紫高亮产品功能卡",
      targetEn: "Lavender Feature Card",
      radius: "16px",
      border: "1px solid #E6E8EC",
      shadow: "none",
      extra: "background: #ECE8FF",
      cssSnippet:
        "padding: 28px; border-radius: 16px; background: #ECE8FF; border: 1px solid #E6E8EC;"
    },
    {
      targetZh: "靛蓝主操作圆角按钮",
      targetEn: "Indigo Primary Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · #FFFFFF ink",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 8px; background: #5353D3; color: #FFFFFF; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "靛蓝主行动按钮",
      targetEn: "Primary Indigo Button",
      restBg: "#5353D3",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#4242BA",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".bs-btn { background: #5353D3; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.bs-btn:hover { background: #4242BA; }"
    },
    {
      targetZh: "多链徽标筛选图标",
      targetEn: "Chain Filter Icon",
      restBg: "#FFFFFF",
      restBorder: "#E6E8EC",
      restColor: "#2F2E3D",
      hoverBg: "#ECE8FF",
      hoverBorder: "#5353D3",
      hoverColor: "#5353D3",
      transition: "all 180ms ease",
      cssSnippet:
        ".bs-chain-chip { background: #FFFFFF; border: 1px solid #E6E8EC; border-radius: 999px; }\n.bs-chain-chip:hover { background: #ECE8FF; border-color: #5353D3; }"
    }
  ]
};
