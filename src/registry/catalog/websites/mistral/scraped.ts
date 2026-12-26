import type { CatalogScrapedData } from "@/core/design-md";

export const mistralScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mistral.ai/",
      desktopImg: "/catalog/mistral/pages/home-desktop.webp",
      mobileImg: "/catalog/mistral/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "暖米白顶栏",
          layoutEn: "Cream Header",
          noteZh: "实测高度 60px，左置橙红 M 像素徽标、导航链接与直角黑底行动按钮。",
          noteEn: "Measured 60px header with pixel-orange emblem, navigation links, and crisp dark CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.93
            },
            mobile: {
              topPct: 0,
              heightPct: 0.82
            }
          }
        },
        {
          index: "02",
          nameZh: "核心首屏与视觉焦点",
          nameEn: "Primary Hero & Visual Anchor",
          layoutZh: "大标像素视觉",
          layoutEn: "Editorial Hero",
          noteZh: "暖米底板配左对齐主标题与阶梯像素火焰视觉焦点，奠定瑞士网格基调。",
          noteEn: "Establishes brand hierarchy with left-aligned display copy and pixel-flame artwork.",
          bounds: {
            desktop: {
              topPct: 0.93,
              heightPct: 26.07
            },
            mobile: {
              topPct: 0.82,
              heightPct: 25.18
            }
          }
        },
        {
          index: "03",
          nameZh: "核心能力展示与交互卡片",
          nameEn: "Core Capabilities & Interactive Cards",
          layoutZh: "方格能力区",
          layoutEn: "Swiss Grid Spec",
          noteZh: "通过 1px #E4E3DE 细线方格有序排布模型能力、Le Chat 与 API 特性模块。",
          noteEn: "Breaks down model families, Le Chat, and API tools in sharp 1px #E4E3DE grids.",
          bounds: {
            desktop: {
              topPct: 27,
              heightPct: 33
            },
            mobile: {
              topPct: 26,
              heightPct: 32
            }
          }
        },
        {
          index: "04",
          nameZh: "深度架构、生态集成与客户验证",
          nameEn: "Architecture, Ecosystem & Social Proof",
          layoutZh: "企业案例证言",
          layoutEn: "Proof Showcase",
          noteZh: "结合企业合作徽标、部署灵活性与开源基准数据巩固模型可信度。",
          noteEn: "Combines enterprise deployment proof, benchmark highlights, and ecosystem links.",
          bounds: {
            desktop: {
              topPct: 60,
              heightPct: 30.27
            },
            mobile: {
              topPct: 58,
              heightPct: 30
            }
          }
        },
        {
          index: "05",
          nameZh: "底部转化收口与多列目录页脚",
          nameEn: "Closing CTA & Multi-Column Footer",
          layoutZh: "三列像素页脚",
          layoutEn: "Pixel Sitemap",
          noteZh: "以简洁三列站点地图与橙色渐变夕阳像素猫插画横幅收束整页。",
          noteEn: "Closes cleanly with a 3-column sitemap and signature pixel sunset banner.",
          bounds: {
            desktop: {
              topPct: 90.27,
              heightPct: 9.73
            },
            mobile: {
              topPct: 88,
              heightPct: 12
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://mistral.ai/pricing",
      desktopImg: "/catalog/mistral/pages/pricing-desktop.webp",
      mobileImg: "/catalog/mistral/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "暖米白顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.05
            },
            mobile: {
              topPct: 0,
              heightPct: 0.65
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "四档订阅比对",
          layoutEn: "Vibe Plan Matrix",
          noteZh: "聚焦 Mistral Vibe 四档个人及团队订阅（Free / Pro $14.99 / Team $24.99 / Enterprise），下方配全功能勾选对照矩阵与折叠问答。",
          noteEn: "Showcases Mistral Vibe 4-tier subscriptions (Free, Pro $14.99, Team $24.99, Enterprise) above a full capability checkmark matrix and FAQ.",
          bounds: {
            desktop: {
              topPct: 1.05,
              heightPct: 88.45
            },
            mobile: {
              topPct: 0.65,
              heightPct: 88.35
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "三列像素页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 89.5,
              heightPct: 10.5
            },
            mobile: {
              topPct: 89,
              heightPct: 11
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/news",
      url: "https://mistral.ai/news",
      desktopImg: "/catalog/mistral/pages/changelog-desktop.webp",
      mobileImg: "/catalog/mistral/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "暖米白顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.83
            },
            mobile: {
              topPct: 0,
              heightPct: 0.86
            }
          }
        },
        {
          index: "02",
          nameZh: "技术博客主体内容区",
          nameEn: "Blog Main Content",
          layoutZh: "方格研究刊物",
          layoutEn: "News Feed Grid",
          noteZh: "分类标签筛选与像素插画研究文章卡片三列规整排布，承接分页切换。",
          noteEn: "Structured 3-column news grid pairing category filters and pixel-art research essays.",
          bounds: {
            desktop: {
              topPct: 1.83,
              heightPct: 79.82
            },
            mobile: {
              topPct: 0.86,
              heightPct: 86.14
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "三列像素页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 81.65,
              heightPct: 18.35
            },
            mobile: {
              topPct: 87,
              heightPct: 13
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://mistral.ai/customers",
      desktopImg: "/catalog/mistral/pages/docs-desktop.jpg",
      mobileImg: "/catalog/mistral/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "暖米白顶栏",
          layoutEn: "Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.47
            },
            mobile: {
              topPct: 0,
              heightPct: 0.62
            }
          }
        },
        {
          index: "02",
          nameZh: "客户案例主体内容区",
          nameEn: "Customers Main Content",
          layoutZh: "行业案例网格",
          layoutEn: "Customer Stories",
          noteZh: "以彩色品牌徽标卡片与行业筛选条展示 ASML、AXA、BMW、Airbus 等标杆合作案例。",
          noteEn: "Bold brand-tinted customer case grid showcasing ASML, AXA, Airbus, and BMW deployments.",
          bounds: {
            desktop: {
              topPct: 0.47,
              heightPct: 91.53
            },
            mobile: {
              topPct: 0.62,
              heightPct: 83.15
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "三列像素页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 92,
              heightPct: 8
            },
            mobile: {
              topPct: 83.77,
              heightPct: 16.23
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mistral-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/mistral/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 60px，暖米底配标志性橙红像素标、五项主导航与黑底行动钮。",
      noteEn: "Measured 60px top bar pairing the pixel-orange M mark with clean links and black CTA."
    },
    {
      id: "mistral-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/mistral/sections/02-hero.webp",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "高对比黑字标题搭配暖砂阶梯像素图形，确立轻量克制的工程化视觉调性。",
      noteEn: "Establishes brand identity above the fold with sharp headlines and stepped pixel visuals."
    },
    {
      id: "mistral-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 780px (y: 1250px)",
      img: "/catalog/mistral/sections/03-section.webp",
      nameZh: "主权控制十二业务标签网",
      nameEn: "Sovereign AI 12-Tag Matrix",
      noteZh: "暖米底配斜交网线连接 12 枚带像素图标的业务与数据权属标签，完整展现核心诉求。",
      noteEn: "Fine diagonal hairline mesh linking all 12 sovereign AI ownership tags with crisp pixel icons."
    },
    {
      id: "mistral-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2138px)",
      img: "/catalog/mistral/sections/04-section.webp",
      nameZh: "开源模型、Forge 定制与生态模块",
      nameEn: "Frontier Models & Forge Showcase",
      noteZh: "左侧四段章节标签引导右列图文格，清晰完整呈现大标题与像素徽章板，无首行文字裁切。",
      noteEn: "Left sticky navigation paired with pixel-art feature modules cleanly aligned from the headline down."
    },
    {
      id: "mistral-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/mistral/sections/05-pricing-tiers.webp",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "直角表格与高反差数字清晰展示 Mistral Vibe 四档订阅对比矩阵。",
      noteEn: "Sharp architectural pricing cards detailing Free, Pro, Team, and Enterprise subscriptions."
    },
    {
      id: "mistral-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 820px (y: 5604px)",
      img: "/catalog/mistral/sections/06-footer.webp",
      nameZh: "多列目录与像素日落黑猫页脚",
      nameEn: "Sitemap Footer & Pixel Cat Sunset",
      noteZh: "三列目录完整衔接底部黑色 M 像素标志、橘红渐变夕阳横幅与像素黑猫彩蛋。",
      noteEn: "3-column sitemap footer concluding with the bold pixel M mark, sunset horizon strip, and pixel cat."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米白主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFBF8",
      share: "85.5%"
    },
    {
      roleZh: "浅砂次级格栅底",
      roleEn: "Warm Sand Grid Surface",
      cssVar: "--brand-surface",
      hex: "#F5F4EF",
      share: "7.4%"
    },
    {
      roleZh: "深靛墨主字与暗带",
      roleEn: "Deep Indigo Ink & Dark Band",
      cssVar: "--brand-ink",
      hex: "#151524",
      share: "3.6%"
    },
    {
      roleZh: "像素朱橙主强调",
      roleEn: "Pixel Vermilion Accent",
      cssVar: "--brand-accent",
      hex: "#FF5229",
      share: "0.9%"
    },
    {
      roleZh: "像素亮琥珀色阶",
      roleEn: "Pixel Amber Step",
      cssVar: "--brand-amber",
      hex: "#FF8204",
      share: "0.8%"
    },
    {
      roleZh: "像素烈焰红色阶",
      roleEn: "Pixel Flame Red Step",
      cssVar: "--brand-red",
      hex: "#E51300",
      share: "0.6%"
    },
    {
      roleZh: "暖灰 1px 网格线",
      roleEn: "1px Warm Grid Hairline",
      cssVar: "--brand-border",
      hex: "#E4E3DE",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ALTMistral",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "500",
      lineHeight: "60px (1.07)",
      tracking: "-0.56px (-0.01em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.07; letter-spacing: -0.01em; color: #151524;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ALTMistral",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.4px (-0.01em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; letter-spacing: -0.01em; color: #151524;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "-0.4px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #585866;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19px (1.46)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.46; color: #151524;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏直角黑底主按钮（Start building）",
      targetEn: "Flush Sharp Black CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 60px · bg: #07070B · ink: #FBFBF8",
      cssSnippet: "height: 60px; padding: 0 20px; border-radius: 0px; background: #07070B; color: #FBFBF8;"
    },
    {
      targetZh: "1px 细线徽标与内容格",
      targetEn: "1px Hairline Grid Cell",
      radius: "0px",
      border: "1px solid #E4E3DE",
      shadow: "none",
      extra: "bg: #FBFBF8 · container: 1024px",
      cssSnippet: "border-radius: 0px; background: #FBFBF8; border: 1px solid #E4E3DE;"
    },
    {
      targetZh: "紧凑 60px 网格顶栏",
      targetEn: "60px Swiss Grid Navbar",
      radius: "0px",
      border: "1px solid #E4E3DE",
      shadow: "none",
      extra: "height: 60px · bg: #FBFBF8",
      cssSnippet: "height: 60px; background: #FBFBF8; border-bottom: 1px solid #E4E3DE;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏主按钮（Start building）",
      targetEn: "Top Bar Primary CTA",
      restBg: "#07070B",
      restBorder: "#07070B",
      restColor: "#FBFBF8",
      hoverBg: "#FF5229",
      hoverBorder: "#FF5229",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".mistral-cta { background: #07070B; color: #FBFBF8; transition: background-color 150ms ease; }\n.mistral-cta:hover { background: #FF5229; }"
    },
    {
      targetZh: "顶栏次级入口（Get in touch）",
      targetEn: "Top Bar Secondary CTA",
      restBg: "#FBFBF8",
      restBorder: "#E4E3DE",
      restColor: "#151524",
      hoverBg: "#F5F4EF",
      hoverBorder: "#151524",
      hoverColor: "#07070B",
      transition: "150ms ease",
      cssSnippet: ".mistral-sec { background: #FBFBF8; color: #151524; border-left: 1px solid #E4E3DE; transition: background-color 150ms ease; }\n.mistral-sec:hover { background: #F5F4EF; }"
    }
  ]
};
