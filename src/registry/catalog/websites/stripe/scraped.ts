import type { CatalogScrapedData } from "@/core/design-md";

export const stripeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1266px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://stripe.com/",
      desktopImg: "/catalog/stripe/pages/home-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段式顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 76px，左侧品牌标与主导航，右侧白底 Sign in 配 4px 电光蓝紫 Contact sales。",
          noteEn: "Measured 76px navigation bar with brand mark, menus, and 4px blurple CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.49 },
            mobile: { topPct: 0, heightPct: 0.35 }
          }
        },
        {
          index: "02",
          nameZh: "彩虹丝带首屏与标杆客户墙",
          nameEn: "Silk Ribbon Hero & Logo Grid",
          layoutZh: "左标题右彩带",
          layoutEn: "Ribbon Hero + Grid",
          noteZh: "实时全球 GDP 计数器领衔 48px Söhne 300 轻字重主标题与 4px 双行动钮，下方衔接 1px #E5EDF5 网格分割的 15 枚客户标。",
          noteEn: "Live GDP ticker above light-300 Söhne display copy, 4px CTAs, silk rainbow ribbon, and a 5×3 hairline logo grid.",
          bounds: {
            desktop: { topPct: 0.49, heightPct: 7.71 },
            mobile: { topPct: 0.35, heightPct: 6.65 }
          }
        },
        {
          index: "03",
          nameZh: "模块化支付计费便当卡矩阵",
          nameEn: "Modular Payments & Billing Bento",
          layoutZh: "多列便当卡片",
          layoutEn: "Modular Bento",
          noteZh: "以纯白与冰灰细框卡片拆解全球收单、按量计费、嵌入式金融与稳定币结算实景界面。",
          noteEn: "Crisp hairline bento cards showcasing Checkout UI, usage-based billing meters, Connect, and stablecoin flows.",
          bounds: {
            desktop: { topPct: 8.2, heightPct: 24.3 },
            mobile: { topPct: 7, heightPct: 25 }
          }
        },
        {
          index: "04",
          nameZh: "深夜蓝全球商业规模与企业案例",
          nameEn: "Global Scale Band & Enterprise Stories",
          layoutZh: "暗带加案例流",
          layoutEn: "Navy Band + Cases",
          noteZh: "以 #0D1738 深夜蓝四列核心指标带形成强节奏反差，随后展开 Toyota、MLB、Nikkei 等大型企业落地实证。",
          noteEn: "Midnight-navy #0D1738 global telemetry band transitioning into Toyota, MLB, and Nikkei enterprise case studies.",
          bounds: {
            desktop: { topPct: 32.5, heightPct: 40.5 },
            mobile: { topPct: 32, heightPct: 39 }
          }
        },
        {
          index: "05",
          nameZh: "开发者架构暗带与多列建筑页脚",
          nameEn: "Developer Stack & Architectural Footer",
          layoutZh: "开发者加页脚",
          layoutEn: "Dev Band + Footer",
          noteZh: "第二段深夜蓝区块呈现 API 吞吐量与 SDK 集成矩阵，收尾衔接年度信卡片与四列精细网格页脚。",
          noteEn: "Developer API throughput and integration paths followed by Annual Letter highlights and 4-column grid footer.",
          bounds: {
            desktop: { topPct: 73, heightPct: 27 },
            mobile: { topPct: 71, heightPct: 29 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://stripe.com/pricing",
      desktopImg: "/catalog/stripe/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段式顶栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 76px，跨页面保持一致导航结构与 4px 电光蓝紫操作入口。",
          noteEn: "Measured 76px global header consistent across subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.44 },
            mobile: { topPct: 0, heightPct: 0.32 }
          }
        },
        {
          index: "02",
          nameZh: "双模费率首屏与八项内置能力",
          nameEn: "Dual Rate Hero & Included Grid",
          layoutZh: "双卡加八宫格",
          layoutEn: "2-Card + 8-Grid",
          noteZh: "左白底 Standard（2.9% + 30¢）与右深夜蓝 Custom 企业卡并置，下方两排四列单色图标罗列开箱即用能力。",
          noteEn: "White Standard rate card paired with dark navy Custom card above a 2×4 included-features grid.",
          bounds: {
            desktop: { topPct: 0.44, heightPct: 7.56 },
            mobile: { topPct: 0.32, heightPct: 9.68 }
          }
        },
        {
          index: "03",
          nameZh: "全产品线左目录分域费率表",
          nameEn: "Full Platform Rate Directory",
          layoutZh: "左目录右费率",
          layoutEn: "Sidebar + Rates",
          noteZh: "左侧产品域索引，右侧逐卡列明全球支付、Terminal、Connect、Billing、Tax 与 Radar 精细单价。",
          noteEn: "Left category rail paired with granular rate cards across Global Payments, Connect, Billing, Tax, and Radar.",
          bounds: {
            desktop: { topPct: 8, heightPct: 74 },
            mobile: { topPct: 10, heightPct: 75 }
          }
        },
        {
          index: "04",
          nameZh: "企业回报实证、问答与页脚",
          nameEn: "Enterprise ROI, FAQ & Footer",
          layoutZh: "实证问答页脚",
          layoutEn: "ROI + FAQ + Footer",
          noteZh: "串联企业定制评估器、Amazon 案例、折叠问答与全站标准四列网格页脚。",
          noteEn: "Enterprise package builder, Amazon proof, collapsible FAQs, and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://stripe.com/blog",
      desktopImg: "/catalog/stripe/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段式顶栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 76px，衔接 Blog 频道副导航条。",
          noteEn: "Measured 76px global header paired with Blog sub-navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "置顶峰会专题与深夜蓝精选文章流",
          nameEn: "Featured Post, Recent Highlights & Feed",
          layoutZh: "置顶加精选流",
          layoutEn: "Hero + Highlights",
          noteZh: "彩带衬托双栏置顶白卡与 5 枚深夜蓝 Recent highlights 精选卡，下方展开工程与产品深度长文。",
          noteEn: "Silk-ribbon featured card and 5 dark-navy Recent highlights cards followed by engineering stories.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 76.35 },
            mobile: { topPct: 0.52, heightPct: 75.48 }
          }
        },
        {
          index: "03",
          nameZh: "博客邮件订阅与四列网格页脚",
          nameEn: "Newsletter Banner & Sitemap Footer",
          layoutZh: "订阅条加页脚",
          layoutEn: "Subscribe + Footer",
          noteZh: "提供简洁邮箱订阅条与招聘反馈入口，底部收口至标准四列建筑网格页脚。",
          noteEn: "Blog subscription strip and hiring callout flowing into the 4-column architectural footer.",
          bounds: {
            desktop: { topPct: 77, heightPct: 23 },
            mobile: { topPct: 76, heightPct: 24 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://stripe.com/customers",
      desktopImg: "/catalog/stripe/pages/docs-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段式顶栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 76px，下方紧接 Customers 频道二级导航。",
          noteEn: "Measured 76px global header above the Customers sub-bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.79 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "客户故事拼贴首屏与量化指标",
          nameEn: "Customer Collage Hero & Metrics",
          layoutZh: "左标题右拼贴",
          layoutEn: "Hero + Collage",
          noteZh: "左侧主标题配右侧多行业故事竖卡拼贴，下方以四等列数字与八枚品牌标验证商业成效。",
          noteEn: "Split headline beside vertical story cards, anchored by 4 impact metrics and an 8-logo grid.",
          bounds: {
            desktop: { topPct: 0.79, heightPct: 20.21 },
            mobile: { topPct: 0.62, heightPct: 21.38 }
          }
        },
        {
          index: "03",
          nameZh: "按规模与场景切换案例矩阵",
          nameEn: "Segmented Case Study Showcases",
          layoutZh: "标签切换矩阵",
          layoutEn: "Tabbed Showcases",
          noteZh: "按企业规模、联合共创与行业场景分段展示 Lyft、Kickstarter、Instacart 等高饱和视觉卡片。",
          noteEn: "Segmented enterprise, co-innovation, and marketplace bento showcases featuring Lyft and Instacart.",
          bounds: {
            desktop: { topPct: 21, heightPct: 65 },
            mobile: { topPct: 22, heightPct: 62 }
          }
        },
        {
          index: "04",
          nameZh: "收尾转化条与四列网格页脚",
          nameEn: "Closing CTA & Sitemap Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "双列辅助入口与蓝紫主按钮收束转化，底部回归统一四列站点地图。",
          noteEn: "Dual quicklinks and blurple Start now CTA above the 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "stripe-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 76px (y: 36px)",
      img: "/catalog/stripe/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 76px，清晰组织品牌标识、主导航菜单与 4px 电光蓝紫核心转化按钮。",
      noteEn: "Measured 76px top bar organizing logo mark, navigation links, and 4px blurple CTA."
    },
    {
      id: "stripe-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 112px)",
      img: "/catalog/stripe/sections/02-hero.webp",
      nameZh: "丝带首屏与客户徽标墙",
      nameEn: "Silk Ribbon Hero & Logo Grid",
      noteZh: "首屏以实时 GDP 计数器、48px 轻字重标题、右翼丝绸彩带与 5×3 细线网格客户标确立金融气场。",
      noteEn: "Establishes brand identity with live GDP counter, light-300 headline, silk ribbon, and 5×3 logo grid."
    },
    {
      id: "stripe-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1120px)",
      img: "/catalog/stripe/sections/03-section.webp",
      nameZh: "全球收单与计费模型便当格",
      nameEn: "Payments & Billing Bento Cards",
      noteZh: "通过双列细框大卡片展示移动端收银与按 Token 用量计费的真实高精度界面。",
      noteEn: "Pairs real mobile/web Checkout UI with token usage-based billing telemetry cards."
    },
    {
      id: "stripe-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5080px)",
      img: "/catalog/stripe/sections/04-section.webp",
      nameZh: "深夜蓝全球商业规模暗带",
      nameEn: "Midnight-Navy Global Scale Band",
      noteZh: "以 #0D1738 深夜蓝底板配发光地球经纬线，醒目陈列 135+ 货币、$1.9T 交易额与 99.999% 可用性。",
      noteEn: "Midnight-navy #0D1738 band highlighting 135+ currencies, $1.9T volume, and 99.999% uptime."
    },
    {
      id: "stripe-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 76px)",
      img: "/catalog/stripe/sections/05-pricing-tiers.webp",
      nameZh: "双模费率卡片与内置能力",
      nameEn: "Standard vs Custom Pricing Hero",
      noteZh: "透明对比按笔 2.9% + 30¢ 标准费率白卡与企业级定制暗卡，维持全站一致的 4px 锐利几何规范。",
      noteEn: "Contrasts transparent 2.9% + 30¢ Standard card against midnight-navy Custom enterprise pricing."
    },
    {
      id: "stripe-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 14789px)",
      img: "/catalog/stripe/sections/06-footer.webp",
      nameZh: "四列精密网格建筑页脚",
      nameEn: "4-Column Architectural Grid Footer",
      noteZh: "在 1266px 纵向 1px #E5EDF5 网格参考线内规整排布全产品目录、开发者入口与区域切换。",
      noteEn: "Aligns comprehensive product and developer directories strictly along 1px #E5EDF5 vertical gridlines."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "56.8%"
    },
    {
      roleZh: "冰灰蓝卡片表面",
      roleEn: "Ice Slate Surface",
      cssVar: "--brand-surface",
      hex: "#F8FAFD",
      share: "17.0%"
    },
    {
      roleZh: "1px 建筑参考网格线",
      roleEn: "Architectural Gridline",
      cssVar: "--brand-border",
      hex: "#E5EDF5",
      share: "12.8%"
    },
    {
      roleZh: "深夜蓝开发者暗带",
      roleEn: "Midnight Navy Band",
      cssVar: "--brand-navy",
      hex: "#0D1738",
      share: "10.1%"
    },
    {
      roleZh: "电光蓝紫主按钮色",
      roleEn: "Electric Blurple CTA",
      cssVar: "--brand-accent",
      hex: "#533AFD",
      share: "2.3%"
    },
    {
      roleZh: "深海蓝主墨色",
      roleEn: "Deep Navy Ink",
      cssVar: "--brand-ink",
      hex: "#061B31",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "48px",
      weight: "300",
      lineHeight: "55.2px (1.15)",
      tracking: "-0.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 300; line-height: 1.15; letter-spacing: -0.96px; color: #061B31;"
    },
    {
      level: "H2 Section",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "56px",
      weight: "300",
      lineHeight: "57.68px (1.03)",
      tracking: "-1.4px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 300; line-height: 1.03; letter-spacing: -1.4px; color: #061B31;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "32px",
      weight: "300",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.64px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 32px; font-weight: 300; line-height: 1.1; letter-spacing: -0.64px; color: #061B31;"
    },
    {
      level: "Body Copy",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "20px",
      weight: "300",
      lineHeight: "28px (1.40)",
      tracking: "-0.2px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 300; line-height: 1.4; letter-spacing: -0.2px; color: #50617A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝紫 4px 主按钮（Get started）",
      targetEn: "4px Electric Blurple CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "width: 148px · height: 48px · bg: #533AFD",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 4px; background: #533AFD; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "白底淡紫框次级钮（Sign up with Google）",
      targetEn: "Lavender-Bordered Secondary CTA",
      radius: "4px",
      border: "1px solid #B9B9F9",
      shadow: "none",
      extra: "width: 218px · height: 48px · bg: #FFFFFF",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 4px; background: #FFFFFF; color: #533AFD; border: 1px solid #B9B9F9;"
    },
    {
      targetZh: "1266px 建筑参考线框容器",
      targetEn: "1266px Structural Grid Container",
      radius: "0px",
      border: "1px solid #E5EDF5",
      shadow: "none",
      extra: "max-width: 1266px · bg: #FFFFFF",
      cssSnippet: "max-width: 1266px; margin: 0 auto; border-inline: 1px solid #E5EDF5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝紫主按钮（Get started）",
      targetEn: "Blurple Primary CTA",
      restBg: "#533AFD",
      restBorder: "#533AFD",
      restColor: "#FFFFFF",
      hoverBg: "#4127E8",
      hoverBorder: "#4127E8",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.25, 1, 0.5, 1)",
      cssSnippet: ".stripe-cta { background: #533AFD; color: #FFFFFF; border-radius: 4px; transition: background-color 300ms cubic-bezier(0.25,1,0.5,1); }\n.stripe-cta:hover { background: #4127E8; }"
    },
    {
      targetZh: "导航 Contact sales 按钮",
      targetEn: "Nav Contact Sales CTA",
      restBg: "#533AFD",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#362BAA",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "240ms cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      cssSnippet: ".stripe-nav-cta { background: #533AFD; color: #FFFFFF; border-radius: 4px; }\n.stripe-nav-cta:hover { background: #362BAA; }"
    }
  ]
};
