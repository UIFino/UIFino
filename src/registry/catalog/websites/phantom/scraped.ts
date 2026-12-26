import type { CatalogScrapedData } from "@/core/design-md";

export const phantomScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1560px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://phantom.com/",
      desktopImg: "/catalog/phantom/pages/home-desktop.webp",
      mobileImg: "/catalog/phantom/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "薰衣草底白胶囊浮岛栏",
          nameEn: "Lavender Floating Pill Bar",
          layoutZh: "胶囊浮岛顶栏",
          layoutEn: "Floating Pill Bar",
          noteZh: "92px 薰衣草紫底板上悬浮居中 #FDFCFE 纯白胶囊菜单栏，左侧幽灵标志，右侧配 #AB9FF2 丁香紫下载钮。",
          noteEn: "92px #F5F2FF header floating a centered #FDFCFE pill nav between the Ghost wordmark and an #AB9FF2 Download pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.36 },
            mobile: { topPct: 0, heightPct: 1.32 }
          }
        },
        {
          index: "02",
          nameZh: "深黑圆角舞台与交易三卡",
          nameEn: "Dark Stage & Trading Cards",
          layoutZh: "黑卡配三列廊",
          layoutEn: "Dark Stage + 3-Col",
          noteZh: "#1C1C1C 大圆角首屏舞台承载 80px 暖白宣言，下接穿插幽灵图标的标题与闪兑、热门趋势、预测市场三列竖卡。",
          noteEn: "#1C1C1C rounded hero stage (80px #FFFDF8 display) above ghost-accented H2 and 3 portrait Trading & Prediction cards.",
          bounds: {
            desktop: { topPct: 1.36, heightPct: 30.84 },
            mobile: { topPct: 1.32, heightPct: 31.8 }
          }
        },
        {
          index: "03",
          nameZh: "收付款炫彩卡与深紫安全",
          nameEn: "Move Money & Plum Security",
          layoutZh: "三列配深紫带",
          layoutEn: "3-Col + Plum Band",
          noteZh: "晴空蓝余额、秒级转账与 Apple Pay 虚拟卡三列画廊后，切入 #3C315B 深梅紫通栏展示自托管与钓鱼拦截。",
          noteEn: "Sky-blue balance, P2P send, and Apple Pay card trio transitioning into a #3C315B deep-plum 3-card security band.",
          bounds: {
            desktop: { topPct: 32.2, heightPct: 34.84 },
            mobile: { topPct: 33.12, heightPct: 35.88 }
          }
        },
        {
          index: "04",
          nameZh: "丁香紫下载幕布与白页脚",
          nameEn: "Lilac Closing CTA & Footer",
          layoutZh: "紫幕配白底卡",
          layoutEn: "Lilac CTA + Footer",
          noteZh: "两千万用户背书的 #AB9FF2 丁香紫大号下载横幅与发卡合规说明，底部嵌入大圆角纯白订阅与四列导航卡。",
          noteEn: "#AB9FF2 lilac 20M-user download stage and card disclosures above a rounded #FFFFFF newsletter and 4-column footer.",
          bounds: {
            desktop: { topPct: 67.04, heightPct: 32.96 },
            mobile: { topPct: 69.0, heightPct: 31.0 }
          }
        }
      ]
    },
    {
      id: "learn",
      titleZh: "学堂资讯",
      titleEn: "Learn & Blog",
      path: "/learn",
      url: "https://phantom.com/learn",
      desktopImg: "/catalog/phantom/pages/learn-desktop.webp",
      mobileImg: "/catalog/phantom/pages/learn-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖白画布悬浮胶囊顶栏",
          nameEn: "Warm Cream Pill Topbar",
          layoutZh: "胶囊浮岛顶栏",
          layoutEn: "Floating Pill Bar",
          noteZh: "92px 暖白顶部区域延续居中胶囊菜单与丁香紫下载主按钮。",
          noteEn: "92px warm-ivory header preserving the centered pill menu and #AB9FF2 Download trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.57 },
            mobile: { topPct: 0, heightPct: 1.71 }
          }
        },
        {
          index: "02",
          nameZh: "官方动态与加密入门画廊",
          nameEn: "Blog & Crypto 101 Carousels",
          layoutZh: "双组三列卡廊",
          layoutEn: "Dual 3-Col Rows",
          noteZh: "嵌入幽灵徽标的博客动态与入门指南两组三列卡片，用明黄、丁香紫与电光蓝插画区分难度标签。",
          noteEn: "Two 3-card carousels (Phantom Blog & Crypto 101) pairing bold vector cover art with Beginner/Read metadata pills.",
          bounds: {
            desktop: { topPct: 1.57, heightPct: 43.88 },
            mobile: { topPct: 1.71, heightPct: 42.29 }
          }
        },
        {
          index: "03",
          nameZh: "新手实操与深黑开发者区",
          nameEn: "Wallet Guides & Dark Dev Row",
          layoutZh: "浅紫转深黑区",
          layoutEn: "Light + Dark Trio",
          noteZh: "钱包建账充值三列教程下方切换为 #1C1C1C 深炭黑通栏，集中陈列登录标准与安全漏洞复盘技术文章。",
          noteEn: "Wallet onboarding tutorials above a high-contrast #1C1C1C dark band featuring Sign-In Standards and security writeups.",
          bounds: {
            desktop: { topPct: 45.45, heightPct: 41.16 },
            mobile: { topPct: 44.0, heightPct: 38.5 }
          }
        },
        {
          index: "04",
          nameZh: "深炭黑圆角订阅与导航底",
          nameEn: "Dark Rounded Newsletter Foot",
          layoutZh: "深灰圆角页脚",
          layoutEn: "Dark Card Footer",
          noteZh: "延续深色模式基因，以深灰圆角大卡承载邮件订阅框、绿色运行状态灯与四列站点索引。",
          noteEn: "Dark-mode #242329 rounded footer card housing the email signup input, `Operational` status pill, and 4-column links.",
          bounds: {
            desktop: { topPct: 86.61, heightPct: 13.39 },
            mobile: { topPct: 82.5, heightPct: 17.5 }
          }
        }
      ]
    },
    {
      id: "security",
      titleZh: "安全中心",
      titleEn: "Security",
      path: "/security",
      url: "https://phantom.com/security",
      desktopImg: "/catalog/phantom/pages/security-desktop.webp",
      mobileImg: "/catalog/phantom/pages/security-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深梅紫底暗色胶囊顶栏",
          nameEn: "Deep Plum Dark-Pill Navbar",
          layoutZh: "暗紫浮岛顶栏",
          layoutEn: "Dark Plum Topbar",
          noteZh: "适配安全页深梅紫主调，居中胶囊栏切换为深紫黑半透明底配暖白字与浅紫下载钮。",
          noteEn: "92px #3C315B header adapting the floating pill bar to dark plum glass with #FFFDF8 links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.66 },
            mobile: { topPct: 0, heightPct: 1.75 }
          }
        },
        {
          index: "02",
          nameZh: "自托管三卡与反诈骗双机",
          nameEn: "Self-Custody & Anti-Scam",
          layoutZh: "三卡配双机区",
          layoutEn: "3-Col + 2-Phone",
          noteZh: "硬件钱包连接与交易预演三张粉彩卡下方，并列展示垃圾藏品一键销毁与开源黑名单钓鱼拦截真机界面。",
          noteEn: "Self-custody, transaction preview, and Ledger pastel cards above 2 dark phone mockups for spam burn and blocklists.",
          bounds: {
            desktop: { topPct: 1.66, heightPct: 48.04 },
            mobile: { topPct: 1.75, heightPct: 42.25 }
          }
        },
        {
          index: "03",
          nameZh: "零监控隐私赏金与审计卡",
          nameEn: "Zero-Tracking & Audit Trio",
          layoutZh: "三列深紫细框",
          layoutEn: "3-Col Plum Cards",
          noteZh: "不追踪身份声明、五万美元白帽漏洞赏金与第三方安全审计报告三张深紫细框卡片。",
          noteEn: "Three #2C2347 bordered cards covering zero PII tracking, $50,000 bug bounties, and independent security audits.",
          bounds: {
            desktop: { topPct: 49.7, heightPct: 22.4 },
            mobile: { topPct: 44.0, heightPct: 22.35 }
          }
        },
        {
          index: "04",
          nameZh: "全天候客服紫幕与白页脚",
          nameEn: "24/7 Support Stage & Footer",
          layoutZh: "紫幕配白页脚",
          layoutEn: "Support CTA + Foot",
          noteZh: "全天候在线客服丁香紫横幅搭配深梅紫对话胶囊，底部落入纯白圆角订阅页脚。",
          noteEn: "#AB9FF2 24/7 support banner with dark plum `Chat with us` pill above the rounded #FFFFFF footer.",
          bounds: {
            desktop: { topPct: 72.1, heightPct: 27.9 },
            mobile: { topPct: 66.35, heightPct: 33.65 }
          }
        }
      ]
    },
    {
      id: "download",
      titleZh: "多端下载",
      titleEn: "Download",
      path: "/download",
      url: "https://phantom.com/download",
      desktopImg: "/catalog/phantom/pages/download-desktop.webp",
      mobileImg: "/catalog/phantom/pages/download-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "薰衣草浅紫胶囊全局顶栏",
          nameEn: "Lavender Global Pill Navbar",
          layoutZh: "胶囊浮岛顶栏",
          layoutEn: "Floating Pill Bar",
          noteZh: "92px 浅紫画布顶栏与桌面插件宫格自然衔接。",
          noteEn: "92px #F5F2FF header opening directly onto the desktop browser extension matrix.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.63 },
            mobile: { topPct: 0, heightPct: 3.09 }
          }
        },
        {
          index: "02",
          nameZh: "桌面浏览器插件不对称格",
          nameEn: "Desktop Browser Bento Grid",
          layoutZh: "左三格配预览",
          layoutEn: "Icons + Extension",
          noteZh: "左列纯白大圆角方卡陈列 Chrome、Brave、Edge 浏览器图标，右列淡紫底座展示插件资产弹窗。",
          noteEn: "White 24px-radius tiles for Chrome, Brave, and Edge paired with a live browser toolbar extension preview.",
          bounds: {
            desktop: { topPct: 3.63, heightPct: 40.5 },
            mobile: { topPct: 3.09, heightPct: 39.23 }
          }
        },
        {
          index: "03",
          nameZh: "移动双商店卡与白底页脚",
          nameEn: "Mobile App Stores & Footer",
          layoutZh: "双店配白页脚",
          layoutEn: "iOS/Android + Foot",
          noteZh: "iOS 与 Android 应用商店白底卡片并列数字藏品手机界面，下方收束于纯白订阅与四列导航页脚。",
          noteEn: "iOS and Android store cards beside a mobile collectibles mockup, grounded by the rounded #FFFFFF footer.",
          bounds: {
            desktop: { topPct: 44.13, heightPct: 55.87 },
            mobile: { topPct: 42.32, heightPct: 57.68 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "phantom-sec-01",
      index: "01",
      nameZh: "幽灵标志与纯白浮岛胶囊栏",
      nameEn: "Ghost Mark & Floating White Pill Bar",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/phantom/sections/01-header.webp",
      noteZh: "#F5F2FF 薰衣草紫底板上悬浮居中 #FDFCFE 纯白圆角菜单，右侧配 52px 高丁香紫下载胶囊。",
      noteEn: "92px #F5F2FF topbar floating a #FDFCFE pill menu beside a circular search trigger and #AB9FF2 Download pill."
    },
    {
      id: "phantom-sec-02",
      index: "02",
      nameZh: "深炭黑大圆角彩带舞台首屏",
      nameEn: "Dark Rounded Ribbon Hero Stage",
      selector: "<section>",
      bbox: "1440 × 860px (y: 110px)",
      img: "/catalog/phantom/sections/02-section.webp",
      noteZh: "#1C1C1C 大圆角黑盒内流动多色几何彩带，中央排印 80px #FFFDF8 暖白大标题与淡紫下载主按钮。",
      noteEn: "28px-radius #1C1C1C dark stage framing an 80px #FFFDF8 headline and an #E2DFFE `Download Phantom` pill."
    },
    {
      id: "phantom-sec-03",
      index: "03",
      nameZh: "大众交易与预测市场三卡廊",
      nameEn: "Trading & Prediction 3-Card Carousel",
      selector: "<section>",
      bbox: "1440 × 920px (y: 976px)",
      img: "/catalog/phantom/sections/03-section.webp",
      noteZh: "穿插调皮幽灵图形的大标题下方，并列丁香紫闪兑、深黑热门雷达与浅灰绿预测市场三张竖卡。",
      noteEn: "Inline-ghost display heading above 3 portrait cards for instant SOL swaps, trending tokens, and prediction payouts."
    },
    {
      id: "phantom-sec-04",
      index: "04",
      nameZh: "晴空蓝与炫彩消费卡画廊",
      nameEn: "Move Money & Apple Pay Trio",
      selector: "<section>",
      bbox: "1440 × 875px (y: 2185px)",
      img: "/catalog/phantom/sections/04-section.webp",
      noteZh: "采用晴空蓝云朵、暮光紫转接与暖珊瑚渐变呈现统一资产余额、好友秒转与 Apple Pay 消费卡。",
      noteEn: "Candy-gradient 24px portrait cards showcasing unified $18,207 balance, instant P2P send, and Apple Pay/Visa spend."
    },
    {
      id: "phantom-sec-05",
      index: "05",
      nameZh: "深梅紫自托管与反欺诈带",
      nameEn: "Deep Plum Security & Scam Shield",
      selector: "<section>",
      bbox: "1440 × 1020px (y: 3285px)",
      img: "/catalog/phantom/sections/05-section.webp",
      noteZh: "#3C315B 深梅紫通栏衬托暖白、奶油黄与樱花粉三张卡片，高亮演示高危钓鱼合约红色预警窗。",
      noteEn: "#3C315B plum band contrasting #FFFDF8, #FFFFC4, and #FFDADC cards with a live red dApp scam warning sheet."
    },
    {
      id: "phantom-sec-06",
      index: "06",
      nameZh: "丁香紫收尾幕布与白底页脚",
      nameEn: "Lilac Closing Stage & White Footer",
      selector: "<footer>",
      bbox: "1440 × 1150px (y: 5636px)",
      img: "/catalog/phantom/sections/06-footer.webp",
      noteZh: "柔和丁香紫底承接合规批注，底部嵌入大圆角纯白卡片，内含大字号订阅框与四列站点链接。",
      noteEn: "#AB9FF2 lavender backdrop with card issuer disclosures above a 28px-radius #FFFFFF newsletter and 4-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "幽灵薰衣草紫全局画布",
      roleEn: "Ghost Lavender Global Canvas",
      cssVar: "--phantom-canvas",
      hex: "#F5F2FF",
      share: "74.1%"
    },
    {
      roleZh: "悬浮顶栏与页脚纯白卡",
      roleEn: "Floating Pill & Footer White",
      cssVar: "--phantom-surface",
      hex: "#FDFCFE",
      share: "8.2%"
    },
    {
      roleZh: "首屏舞台与高对比炭黑",
      roleEn: "Hero Stage & Ink Charcoal",
      cssVar: "--phantom-ink",
      hex: "#1C1C1C",
      share: "6.4%"
    },
    {
      roleZh: "安全专区与按钮深梅紫",
      roleEn: "Security Band & Button Plum",
      cssVar: "--phantom-plum",
      hex: "#3C315B",
      share: "5.8%"
    },
    {
      roleZh: "标志性丁香紫品牌强调",
      roleEn: "Signature Lilac Brand Accent",
      cssVar: "--phantom-accent",
      hex: "#AB9FF2",
      share: "3.4%"
    },
    {
      roleZh: "奶油黄与樱花粉业务卡",
      roleEn: "Butter & Blush Pastel Cards",
      cssVar: "--phantom-pastel",
      hex: "#FFFFC4",
      share: "2.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Phantom",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "400",
      lineHeight: "88px (1.10)",
      tracking: "-2px (-0.025em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1.1; letter-spacing: -0.025em; color: #FFFDF8;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Phantom",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "70px (1.09)",
      tracking: "-1.6px (-0.025em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.09; letter-spacing: -0.025em; color: #1C1C1C;'
    },
    {
      level: "Card Lead",
      detectedFamily: "Phantom",
      freeAlternative: "Inter",
      size: "28px",
      weight: "400",
      lineHeight: "34px (1.21)",
      tracking: "-0.015em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 28px; font-weight: 500; line-height: 1.21; letter-spacing: -0.015em; color: #1C1C1C;'
    },
    {
      level: "Ticker & Balance",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.43; color: #3C315B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "丁香紫全局下载主胶囊（Download）",
      targetEn: "Lilac Primary Download Pill",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 137px · height: 52px · #3C315B ink",
      cssSnippet:
        "height: 52px; padding: 0 28px; border-radius: 32px; background: #AB9FF2; color: #3C315B; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "浅雾紫次级探索胶囊（See more ↗）",
      targetEn: "Soft Mist-Lilac Secondary Pill",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 158px · height: 52px",
      cssSnippet:
        "height: 52px; padding: 0 26px; border-radius: 32px; background: #E2DFFE; color: #3C315B; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "多彩业务展示竖版大圆角卡片",
      targetEn: "Pastel Feature Portrait Card",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "aspect: ~3:4 · generous 32px inner padding",
      cssSnippet:
        "border-radius: 24px; padding: 32px; background: #FDFCFE; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "丁香紫主下载胶囊（Download）",
      targetEn: "Lilac 32px Download Pill",
      restBg: "#AB9FF2",
      restBorder: "transparent",
      restColor: "#3C315B",
      hoverBg: "#3C315B",
      hoverBorder: "transparent",
      hoverColor: "#FFFDF8",
      transition: "all 400ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet:
        ".phantom-btn-primary { background: #AB9FF2; color: #3C315B; border-radius: 32px; transition: all 400ms cubic-bezier(0.22,1,0.36,1); }\n.phantom-btn-primary:hover { background: #3C315B; color: #FFFDF8; transform: translateY(-2px); }"
    },
    {
      targetZh: "浅雾紫更多详情胶囊（See more ↗）",
      targetEn: "Soft Lilac See-More Pill",
      restBg: "#E2DFFE",
      restBorder: "transparent",
      restColor: "#3C315B",
      hoverBg: "#D4CEFC",
      hoverBorder: "transparent",
      hoverColor: "#1C1533",
      transition: "all 400ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet:
        ".phantom-btn-soft { background: #E2DFFE; color: #3C315B; border-radius: 32px; transition: all 400ms cubic-bezier(0.22,1,0.36,1); }\n.phantom-btn-soft:hover { background: #D4CEFC; transform: scale(1.02); }"
    },
    {
      targetZh: "悬浮白胶囊栏导航项（Explore / Support）",
      targetEn: "Floating Navbar Link Pill",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#3C315B",
      hoverBg: "#F5F2FF",
      hoverBorder: "transparent",
      hoverColor: "#1C1533",
      transition: "background-color 200ms ease",
      cssSnippet:
        ".phantom-nav-pill { color: #3C315B; border-radius: 999px; padding: 10px 18px; transition: background-color 200ms ease; }\n.phantom-nav-pill:hover { background: #F5F2FF; }"
    }
  ]
};
