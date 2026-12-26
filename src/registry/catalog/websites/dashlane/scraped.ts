import type { CatalogScrapedData } from "@/core/design-md";

export const dashlaneScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.dashlane.com/",
      desktopImg: "/catalog/dashlane/pages/home-desktop.webp",
      mobileImg: "/catalog/dashlane/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与暗色导航栏",
          nameEn: "Banner & Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部淡紫通告条与 #200F0A 深棕黑导航栏构成约 112px 头部，左侧六条纹品牌标，右侧配置登录与浅紫蓝主按钮。",
          noteEn: "Periwinkle promo banner above the #200F0A dark espresso navbar (~112px) with the 6-bar mark left and Contact Sales right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 1.46 }
          }
        },
        {
          index: "02",
          nameZh: "轻字重首屏与行业报告横幅",
          nameEn: "Light-Type Hero & GigaOm Band",
          layoutZh: "左文右景加带",
          layoutEn: "Split Hero + Card",
          noteZh: "72px Saans 300 轻字重大标题配 #858DF9 紫蓝方形按钮，下方紧接渐变紫蓝 GigaOm 领袖报告横幅与客户单色标。",
          noteEn: "72px 300-weight Saans headline with #858DF9 4px-radius CTA above the GigaOm Leader showcase banner and client logos.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 16.9 },
            mobile: { topPct: 1.46, heightPct: 14.04 }
          }
        },
        {
          index: "03",
          nameZh: "三列大号安全效能指标带",
          nameEn: "3-Col Security Metrics Band",
          layoutZh: "三列大指标",
          layoutEn: "3-Col Big Stats",
          noteZh: "深棕黑底板上以冰青细横线分隔 85%、79% 与 10% 三组超轻字重大号统计数字，直击凭证泄露防护收益。",
          noteEn: "Full-width #200F0A band displaying oversized light-weight 85%, 79%, and 10% breach-prevention stats with ice-cyan rules.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 8.0 },
            mobile: { topPct: 15.5, heightPct: 10.5 }
          }
        },
        {
          index: "04",
          nameZh: "浏览器防护与加密库功能舞台",
          nameEn: "Browser Risk & Vault Stage",
          layoutZh: "暗紫双栏叠",
          layoutEn: "Plum Split Stage",
          noteZh: "交替以 #2B2538 暗梅紫卡片与实景摄影展示浏览器级凭证拦截、全员加密保险库及 Dashlane Omnix 韧性监控。",
          noteEn: "Alternating #2B2538 muted plum cards and editorial imagery highlighting browser protection, encrypted vault, and Omnix.",
          bounds: {
            desktop: { topPct: 26.5, heightPct: 34.0 },
            mobile: { topPct: 26.0, heightPct: 38.0 }
          }
        },
        {
          index: "05",
          nameZh: "安全领袖证言与合规转化带",
          nameEn: "Security Leaders & Closing CTA",
          layoutZh: "评语加徽章",
          layoutEn: "Quotes & Badges",
          noteZh: "汇总企业安全负责人证言卡、SOC 2 与 ISO 27001 细线认证图标阵，以及紫蓝光晕衬底的底部预约演示横幅。",
          noteEn: "Enterprise CISO testimonials, hairline SOC 2 and ISO 27001 compliance badges, and a glowing dark closing CTA banner.",
          bounds: {
            desktop: { topPct: 60.5, heightPct: 26.64 },
            mobile: { topPct: 64.0, heightPct: 23.54 }
          }
        },
        {
          index: "06",
          nameZh: "深棕黑五栏建筑页脚",
          nameEn: "Deep Espresso 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "收束于 #200F0A 纯净深棕黑底板，上方细线分隔五列暖灰导航目录，底部保留应用商店入口与法务声明。",
          noteEn: "Grounded #200F0A espresso footer organizing five warm-muted sitemap columns above app badges and legal links.",
          bounds: {
            desktop: { topPct: 87.14, heightPct: 12.86 },
            mobile: { topPct: 87.54, heightPct: 12.46 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.dashlane.com/pricing",
      desktopImg: "/catalog/dashlane/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dashlane/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与暗色导航栏",
          nameEn: "Banner & Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "跨页保持统一的深棕黑导航结构，桌面端含通告条约 114px，移动端收紧至清爽 72px 顶栏。",
          noteEn: "Consistent dark espresso global navigation (~114px desktop with promo strip, compact 72px mobile bar).",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.5 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与三档方案卡片",
          nameEn: "Plans & 3-Tier Cards",
          layoutZh: "三列方案卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "居中展示 Plans and pricing 轻字重大标题，三列等宽卡对比 Starter $4、Business $5 与亮紫蓝渐变 Omnix 旗舰档。",
          noteEn: "Centered light-weight heading over Starter ($4), Business ($5), and a highlighted periwinkle-violet Omnix Custom card.",
          bounds: {
            desktop: { topPct: 1.5, heightPct: 14.0 },
            mobile: { topPct: 0.85, heightPct: 25.15 }
          }
        },
        {
          index: "03",
          nameZh: "企业凭证安全全量对账矩阵",
          nameEn: "Organization Feature Matrix",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "深棕黑背景上以 1px 暖棕细横线与冰青圆点分组对齐密钥管理、风险探测、集成与 SSO 等全量企业能力。",
          noteEn: "Hairline-divided 4-column comparison table using #A2F6F5 ice-cyan markers across credential, risk, and SSO groups.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 49.0 },
            mobile: { topPct: 26.0, heightPct: 37.5 }
          }
        },
        {
          index: "04",
          nameZh: "客户口碑评语与定价问答区",
          nameEn: "Customer Quotes & Pricing FAQs",
          layoutZh: "评语加问答",
          layoutEn: "Quotes + FAQ List",
          noteZh: "上排暗梅紫背景客户案例卡，下排左右双栏式可折叠 Pricing FAQs 解答席位计费与迁移疑问。",
          noteEn: "Elevated plum testimonial row leading into a two-column split Pricing FAQs accordion block.",
          bounds: {
            desktop: { topPct: 64.5, heightPct: 23.7 },
            mobile: { topPct: 63.5, heightPct: 25.67 }
          }
        },
        {
          index: "05",
          nameZh: "深棕黑五栏建筑页脚",
          nameEn: "Deep Espresso 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "与首页完全同源的 #200F0A 深棕黑五栏目录页脚，维持全站暗调统一性。",
          noteEn: "Shared #200F0A five-column espresso footer maintaining visual continuity across marketing routes.",
          bounds: {
            desktop: { topPct: 88.2, heightPct: 11.8 },
            mobile: { topPct: 89.17, heightPct: 10.83 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dashlane-sec-01",
      index: "01",
      nameZh: "通告条与深棕黑头部区域",
      nameEn: "Promo Strip & Espresso Header",
      selector: "<header>",
      bbox: "1440 × 204px (y: 0px)",
      img: "/catalog/dashlane/sections/01-header.webp",
      noteZh: "实测完整 <header> 容器高 204px，含顶部淡紫通告条、#200F0A 深棕黑导航条与下方首屏呼吸留白。",
      noteEn: "Measured 204px <header> region encompassing the top promo bar, #200F0A dark navbar, and top hero breathing space."
    },
    {
      id: "dashlane-sec-02",
      index: "02",
      nameZh: "轻字重首屏与 GigaOm 领袖横幅",
      nameEn: "Light-Weight Hero & GigaOm Banner",
      selector: "<article>",
      bbox: "1440 × 840px (y: 204px)",
      img: "/catalog/dashlane/sections/02-article.webp",
      noteZh: "72px 300 轻字重 Saans 暖白主标题搭 4px 锐利紫蓝主按钮，下方接炫紫渐变行业报告条与单色客户标志。",
      noteEn: "72px light-weight Saans headline with sharp 4px #858DF9 CTA above the purple GigaOm Leader strip and client logos."
    },
    {
      id: "dashlane-sec-03",
      index: "03",
      nameZh: "深棕黑五栏站点地图页脚",
      nameEn: "Deep Espresso 5-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6087px)",
      img: "/catalog/dashlane/sections/03-footer.webp",
      noteZh: "纯 #200F0A 暖黑基底以 1px #4D3F3B 暖棕细线切分五列目录，克制呈现品牌徽标与全平台合规入口。",
      noteEn: "Pure #200F0A warm-black canvas divided by subtle #4D3F3B rules into five balanced navigation columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "深棕黑主画布底色",
      roleEn: "Espresso-Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#200F0A",
      share: "82.4%"
    },
    {
      roleZh: "暗梅紫功能卡片底",
      roleEn: "Muted Plum Surface",
      cssVar: "--brand-surface",
      hex: "#2B2538",
      share: "7.8%"
    },
    {
      roleZh: "紫蓝主行动按钮色",
      roleEn: "Periwinkle Accent CTA",
      cssVar: "--brand-accent",
      hex: "#858DF9",
      share: "2.4%"
    },
    {
      roleZh: "深紫罗兰渐变卡底",
      roleEn: "Violet Highlight Surface",
      cssVar: "--brand-violet",
      hex: "#6C74DF",
      share: "2.1%"
    },
    {
      roleZh: "暖白主标题与正文",
      roleEn: "Warm Ivory Primary Ink",
      cssVar: "--brand-ink",
      hex: "#FCFAF9",
      share: "1.9%"
    },
    {
      roleZh: "暖棕灰细边框",
      roleEn: "Warm Espresso Border",
      cssVar: "--brand-border",
      hex: "#4D3F3B",
      share: "1.5%"
    },
    {
      roleZh: "暖石辅助文字色",
      roleEn: "Warm Muted Copy",
      cssVar: "--brand-muted",
      hex: "#A69F9D",
      share: "1.1%"
    },
    {
      roleZh: "冰青色眉标与细线",
      roleEn: "Ice Cyan Accent Rule",
      cssVar: "--brand-cyan",
      hex: "#A2F6F5",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Saans",
      freeAlternative: "DM Sans",
      size: "72px",
      weight: "300",
      lineHeight: "79.2px (1.10)",
      tracking: "0.72px (+0.01em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 300; line-height: 1.1; letter-spacing: 0.01em; color: #FCFAF9;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Saans",
      freeAlternative: "DM Sans",
      size: "56px",
      weight: "300",
      lineHeight: "61.6px (1.10)",
      tracking: "0.56px (+0.01em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 300; line-height: 1.1; letter-spacing: 0.01em; color: #FCFAF9;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Saans",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "300",
      lineHeight: "27px (1.50)",
      tracking: "0.36px (+0.02em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 300; line-height: 1.5; letter-spacing: 0.02em; color: #FCFAF9;"
    },
    {
      level: "Metrics & Telemetry",
      detectedFamily: "Saans",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0.04em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.43; font-variant-numeric: tabular-nums; color: #A2F6F5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "紫蓝锐利主按钮（Contact Sales）",
      targetEn: "Sharp Periwinkle Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 16px · bg: #858DF9 · fg: #1D0E09",
      cssSnippet: "height: 42px; padding: 0 16px; border-radius: 4px; background: #858DF9; color: #1D0E09; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暗梅紫功能与证言卡片",
      targetEn: "Muted Plum Feature Card",
      radius: "8px",
      border: "1px solid #4D3F3B",
      shadow: "none",
      extra: "background: #2B2538",
      cssSnippet: "background: #2B2538; border: 1px solid #4D3F3B; border-radius: 8px;"
    },
    {
      targetZh: "冰青色 1px 指标分隔线与标签",
      targetEn: "Ice-Cyan Hairline Divider",
      radius: "4px",
      border: "1px solid #A2F6F5",
      shadow: "none",
      extra: "high-contrast telemetry accent on #200F0A",
      cssSnippet: "border: 1px solid #A2F6F5; border-radius: 4px; color: #A2F6F5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "紫蓝实心主按钮（Contact Sales）",
      targetEn: "Primary Periwinkle CTA",
      restBg: "#858DF9",
      restBorder: "#858DF9",
      restColor: "#1D0E09",
      hoverBg: "#9BA2FB",
      hoverBorder: "#9BA2FB",
      hoverColor: "#1D0E09",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".dl-btn-primary { background: #858DF9; color: #1D0E09; border-radius: 4px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.dl-btn-primary:hover { background: #9BA2FB; }"
    },
    {
      targetZh: "冰青细边透明次级按钮（Start Free Trial）",
      targetEn: "Ice-Cyan Outlined Button",
      restBg: "#200F0A",
      restBorder: "#A2F6F5",
      restColor: "#FCFAF9",
      hoverBg: "#2B2538",
      hoverBorder: "#A2F6F5",
      hoverColor: "#A2F6F5",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".dl-btn-ghost { background: #200F0A; border: 1px solid #A2F6F5; color: #FCFAF9; border-radius: 4px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.dl-btn-ghost:hover { background: #2B2538; color: #A2F6F5; }"
    },
    {
      targetZh: "暗梅紫定价与能力模块卡",
      targetEn: "Dark Plum Pricing Card",
      restBg: "#2B2538",
      restBorder: "#4D3F3B",
      restColor: "#FCFAF9",
      hoverBg: "#34283A",
      hoverBorder: "#858DF9",
      hoverColor: "#FCFAF9",
      transition: "180ms ease",
      cssSnippet: ".dl-card { background: #2B2538; border: 1px solid #4D3F3B; border-radius: 8px; transition: all 180ms ease; }\n.dl-card:hover { background: #34283A; border-color: #858DF9; }"
    }
  ]
};
