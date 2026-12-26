import type { CatalogScrapedData } from "@/core/design-md";

export const letsEncryptScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "安全首页",
      titleEn: "Home",
      path: "/",
      url: "https://letsencrypt.org/",
      desktopImg: "/catalog/lets-encrypt/pages/home-desktop.webp",
      mobileImg: "/catalog/lets-encrypt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "白底挂锁标志顶栏",
          nameEn: "Clean Trust-Navy Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "105px 纯白顶栏，左置经典日芒挂锁标识，中部排布文档、捐赠与博客链接，右置高饱和琥珀黄捐赠按钮。",
          noteEn: "105px crisp white header pairing the sunburst padlock logo, concise navigation, and amber Donate button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.71 },
            mobile: { topPct: 0, heightPct: 1.07 }
          }
        },
        {
          index: "02",
          nameZh: "信任蓝主视觉捐赠屏",
          nameEn: "Trust-Navy Mission Hero",
          layoutZh: "深蓝双栏主屏",
          layoutEn: "Navy Split Hero",
          noteZh: "全宽 #003A70 信任深蓝背景上叠加 60px 粗体白字使命宣言，右侧嵌合年度筹款说明与琥珀按钮。",
          noteEn: "Full-bleed #003A70 navy stage framing 60px bold white mission copy and a high-contrast fundraising panel.",
          bounds: {
            desktop: { topPct: 1.71, heightPct: 9.15 },
            mobile: { topPct: 1.07, heightPct: 7.17 }
          }
        },
        {
          index: "03",
          nameZh: "安全行动快捷横条",
          nameEn: "Action Callout Strip",
          layoutZh: "深蓝快捷横条",
          layoutEn: "CTA Strip Band",
          noteZh: "紧凑深蓝引导条串联 Let's Encrypt 公益网络安全计划与探索入口。",
          noteEn: "Compact strip inviting visitors to explore ISRG's broader web security initiatives.",
          bounds: {
            desktop: { topPct: 10.86, heightPct: 1.49 },
            mobile: { topPct: 8.24, heightPct: 2.24 }
          }
        },
        {
          index: "04",
          nameZh: "官方博客精选三列卡",
          nameEn: "From Our Blog Grid",
          layoutZh: "三列白底卡片",
          layoutEn: "3-Col Blog Row",
          noteZh: "1px #E5E7EB 细描边三等列卡片呈现执行董事致辞与证书体系技术演进公告。",
          noteEn: "Three hairline-bordered white cards highlighting leadership letters and certificate authority updates.",
          bounds: {
            desktop: { topPct: 12.35, heightPct: 8.88 },
            mobile: { topPct: 10.48, heightPct: 11.51 }
          }
        },
        {
          index: "05",
          nameZh: "免费证书接入引导块",
          nameEn: "Getting Started Guide Band",
          layoutZh: "浅底双栏步骤",
          layoutEn: "2-Col Quickstart",
          noteZh: "#F9FAFB 浅灰画布左右分栏对比 Shell 访问与无终端托管用户的 TLS 证书接入路径。",
          noteEn: "Split #F9FAFB section separating ACME shell installation from managed hosting setup paths.",
          bounds: {
            desktop: { topPct: 21.23, heightPct: 10.92 },
            mobile: { topPct: 21.99, heightPct: 11.52 }
          }
        },
        {
          index: "06",
          nameZh: "公益影响与赞助双栏",
          nameEn: "Global Impact Duo",
          layoutZh: "双列影响卡片",
          layoutEn: "2-Col Impact",
          noteZh: "以清晰文字说明个人捐赠与企业赞助如何支撑超过七亿域名的免费 HTTPS 加密。",
          noteEn: "Dual narrative columns detailing grassroots donations and corporate sponsorships sustaining free TLS.",
          bounds: {
            desktop: { topPct: 32.15, heightPct: 8.12 },
            mobile: { topPct: 33.51, heightPct: 9.55 }
          }
        },
        {
          index: "07",
          nameZh: "全球证书签发增长图",
          nameEn: "Certificate Growth Chart",
          layoutZh: "居中数据图表",
          layoutEn: "Centered Chart",
          noteZh: "高对比折线统计图直观呈现十年间全球 HTTPS 加密普及率与活跃证书总量跃迁。",
          noteEn: "Clean line chart illustrating a decade of exponential global TLS certificate adoption.",
          bounds: {
            desktop: { topPct: 40.27, heightPct: 9.49 },
            mobile: { topPct: 43.06, heightPct: 5.94 }
          }
        },
        {
          index: "08",
          nameZh: "赞助机构墙与深蓝页脚",
          nameEn: "Sponsors Wall & ISRG Footer",
          layoutZh: "标志墙加页脚",
          layoutEn: "Sponsors + Footer",
          noteZh: "依次呈现 Prossimo/Divvi Up 姊妹项目、分级企业赞助标志墙与深灰 ISRG 机构页脚。",
          noteEn: "Stacks sister projects, tiered sponsor logos (Chrome, AWS, Mozilla, IBM), and the ISRG footer.",
          bounds: {
            desktop: { topPct: 49.76, heightPct: 50.24 },
            mobile: { topPct: 49.0, heightPct: 51.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://letsencrypt.org/docs/",
      desktopImg: "/catalog/lets-encrypt/pages/docs-desktop.webp",
      mobileImg: "/catalog/lets-encrypt/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "白底挂锁标志顶栏",
          nameEn: "Clean Trust-Navy Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页一致的 105px 顶栏，保持跨页导航稳定性。",
          noteEn: "Consistent 105px navigation bar preserving effortless cross-page orientation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.38 },
            mobile: { topPct: 0, heightPct: 3.14 }
          }
        },
        {
          index: "02",
          nameZh: "深蓝文档横幅标题栏",
          nameEn: "Navy Documentation Banner",
          layoutZh: "深蓝标题横幅",
          layoutEn: "Navy Title Band",
          noteZh: "简洁紧凑的 #003A70 横幅明确当前处于官方技术文档目录。",
          noteEn: "Compact #003A70 banner anchoring the official Documentation directory title.",
          bounds: {
            desktop: { topPct: 4.38, heightPct: 4.41 },
            mobile: { topPct: 3.14, heightPct: 3.43 }
          }
        },
        {
          index: "03",
          nameZh: "分组文档索引链接列表",
          nameEn: "Structured Docs Directory",
          layoutZh: "单栏分组目录",
          layoutEn: "Grouped Index",
          noteZh: "按概览、订阅者指南、高级配置与客户端开发四大组清晰陈列链接目录。",
          noteEn: "Hierarchical single-column link list covering Overview, Subscriber, Advanced, and Client guides.",
          bounds: {
            desktop: { topPct: 8.79, heightPct: 61.0 },
            mobile: { topPct: 6.57, heightPct: 52.85 }
          }
        },
        {
          index: "04",
          nameZh: "ISRG 组织信息与页脚",
          nameEn: "ISRG Attribution Footer",
          layoutZh: "浅底组织页脚",
          layoutEn: "Org Footer",
          noteZh: "底部详列母机构 ISRG 公益声明、通讯地址、邮件订阅与法务链接。",
          noteEn: "Structured footer presenting ISRG nonprofit details, mailing list input, and legal links.",
          bounds: {
            desktop: { topPct: 69.79, heightPct: 30.21 },
            mobile: { topPct: 59.42, heightPct: 40.58 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lets-encrypt-sec-01",
      index: "01",
      nameZh: "白底挂锁标志顶栏",
      nameEn: "Trust-Navy Brand Header",
      selector: "<header>",
      bbox: "1440 × 105px (y: 0px)",
      img: "/catalog/lets-encrypt/sections/01-header.webp",
      noteZh: "105px 白底顶栏突出经典挂锁日芒标志与右侧 #FFA300 琥珀黄捐赠按钮。",
      noteEn: "105px clean white header pairing the padlock emblem with the #FFA300 amber Donate button."
    },
    {
      id: "lets-encrypt-sec-02",
      index: "02",
      nameZh: "信任蓝主视觉宣言屏",
      nameEn: "Trust-Navy Hero Stage",
      selector: "<div>",
      bbox: "1440 × 563px (y: 105px)",
      img: "/catalog/lets-encrypt/sections/02-div.webp",
      noteZh: "深邃 #003A70 信任蓝底承托高对比粗体白字使命宣言。",
      noteEn: "Authoritative #003A70 navy hero pairing crisp white bold headlines with security mission copy."
    },
    {
      id: "lets-encrypt-sec-03",
      index: "03",
      nameZh: "安全公益探索横条",
      nameEn: "Explore Initiatives Strip",
      selector: "<div>",
      bbox: "1440 × 92px (y: 668px)",
      img: "/catalog/lets-encrypt/sections/03-div.webp",
      noteZh: "极简横条串联探索更多公益安全项目的直达入口。",
      noteEn: "Compact strip surfacing quick navigation into additional web security programs."
    },
    {
      id: "lets-encrypt-sec-04",
      index: "04",
      nameZh: "官方博客精选三列",
      nameEn: "From Our Blog Trio",
      selector: "<div>",
      bbox: "1440 × 546px (y: 760px)",
      img: "/catalog/lets-encrypt/sections/04-div.webp",
      noteZh: "三等列白底卡片使用 1px 浅灰描边，清晰展现最新发布公告与日期。",
      noteEn: "Three crisp hairline-bordered white cards displaying recent blog updates and dates."
    },
    {
      id: "lets-encrypt-sec-05",
      index: "05",
      nameZh: "快速接入双栏引导区",
      nameEn: "Getting Started Split",
      selector: "<div>",
      bbox: "1440 × 672px (y: 1306px)",
      img: "/catalog/lets-encrypt/sections/05-div.webp",
      noteZh: "浅灰画布分列命令行与无终端托管两大部署入口，指引明确。",
      noteEn: "Soft #F9FAFB split card clearly separating CLI Certbot users from managed-hosting flows."
    },
    {
      id: "lets-encrypt-sec-06",
      index: "06",
      nameZh: "全球影响力双列区",
      nameEn: "Global Impact Section",
      selector: "<section>",
      bbox: "1440 × 500px (y: 1978px)",
      img: "/catalog/lets-encrypt/sections/06-section.webp",
      noteZh: "对比呈现个人支持与企业赞助两大公益动力，配合高对比深蓝链接。",
      noteEn: "Two-column nonprofit impact story supported by clear navy action triggers."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主要画布背景",
      roleEn: "Pure White Canvas",
      cssVar: "--le-canvas",
      hex: "#FFFFFF",
      share: "49.3%"
    },
    {
      roleZh: "浅灰衬底区块背景色",
      roleEn: "Soft Cool Surface",
      cssVar: "--le-surface",
      hex: "#F9FAFB",
      share: "36.4%"
    },
    {
      roleZh: "招牌信任深海蓝主色",
      roleEn: "Institutional Trust Navy",
      cssVar: "--le-navy",
      hex: "#003A70",
      share: "9.6%"
    },
    {
      roleZh: "日芒挂锁琥珀黄点缀",
      roleEn: "Sunburst Amber Accent",
      cssVar: "--le-amber",
      hex: "#FFA300",
      share: "0.9%"
    },
    {
      roleZh: "深石板灰正文字体色",
      roleEn: "Slate Charcoal Ink",
      cssVar: "--le-ink",
      hex: "#1E2939",
      share: "2.1%"
    },
    {
      roleZh: "极细中性灰描边边框",
      roleEn: "Neutral Hairline Border",
      cssVar: "--le-border",
      hex: "#E5E7EB",
      share: "1.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "63px (1.05)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 60px; font-weight: 700; line-height: 1.05; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; color: #003A70;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "20px",
      weight: "700",
      lineHeight: "28px (1.40)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 20px; font-weight: 700; line-height: 1.4; color: #101828;'
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #364153;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀黄深蓝描边捐赠按钮",
      targetEn: "Amber Donate CTA Button",
      radius: "6px",
      border: "1px solid #003A70",
      shadow: "none",
      extra: "height: 42px · #003A70 ink",
      cssSnippet:
        "height: 42px; padding: 0 16px; border-radius: 6px; background: #FFA300; color: #003A70; border: 1px solid #003A70; font-weight: 600;"
    },
    {
      targetZh: "白底发丝框博客卡片",
      targetEn: "Hairline Blog Card",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "padding: 24px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: none;"
    },
    {
      targetZh: "深海蓝横幅主舞台",
      targetEn: "Trust-Navy Hero Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #003A70",
      cssSnippet: "background: #003A70; color: #FFFFFF; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄捐赠主按钮（Donate Now）",
      targetEn: "Primary Amber Donate Button",
      restBg: "#FFA300",
      restBorder: "#003A70",
      restColor: "#003A70",
      hoverBg: "#FFB52E",
      hoverBorder: "#003A70",
      hoverColor: "#002A52",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".le-btn { background: #FFA300; color: #003A70; border: 1px solid #003A70; transition: all 150ms ease; }\n.le-btn:hover { background: #FFB52E; }"
    },
    {
      targetZh: "博客卡片与导航深蓝链接",
      targetEn: "Trust-Navy Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#003A70",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#0055A5",
      transition: "color 150ms ease",
      cssSnippet:
        ".le-link { color: #003A70; transition: color 150ms ease; }\n.le-link:hover { color: #0055A5; }"
    }
  ]
};
