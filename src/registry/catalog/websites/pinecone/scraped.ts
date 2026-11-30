import type { CatalogScrapedData } from "@/core/design-md";

export const pineconeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pinecone.io/",
      desktopImg: "/catalog/pinecone/pages/home-desktop.jpg",
      mobileImg: "/catalog/pinecone/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "宝蓝发版通告与 74px 细线工程顶栏",
          nameEn: "Cobalt Launch Bar & 74px Hairline Engineering Navbar",
          layoutZh: "33px 宝蓝通告 + 74px 细线格子顶栏 + 0px 宝蓝主按钮",
          layoutEn: "33px Cobalt Strip + 74px Grid Navbar + 0px Cobalt CTA",
          noteZh: "顶部 #002BFF 高饱和电光宝蓝发布条下接 74px 建筑细线顶栏，右侧搜索、明暗切换、Contact、Log in 与 0px 直角 Start for free 按钮以 1px 细线严丝合缝拼接。",
          noteEn: "#002BFF electric-cobalt release strip above a 74px grid navbar where search, theme toggle, Contact, Log in, and the 0px Start for free button lock flush along 1px hairlines.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.34
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "角色切换开关、点阵矢量螺旋与十字角标首屏",
          nameEn: "Experience Toggle, Dot-Matrix Spiral & Crosshair Hero",
          layoutZh: "Builder/Leader 切换 + 左 44px 宝蓝高亮标 + 右点阵矢量螺旋",
          layoutEn: "Role Switcher + Left 44px Blue-Accent Hero + Right Dot Spiral",
          noteZh: "#FBFBFC 工程图纸微白底上置 Builder / Business Leader 切换器，左侧 44px GT Planar 700 主标以 #002BFF 点亮 knowledge，两个 0px 直角按钮四角精刻微十字标尺，右侧配蓝色点阵旋转箭头几何雕塑。",
          noteEn: "#FBFBFC drafting canvas with Builder/Business Leader toggle, 44px GT Planar 700 headline highlighting knowledge in #002BFF, 0px crosshair-cornered CTAs, and a cobalt dot-matrix arrow spiral.",
          bounds: {
            desktop: {
              topPct: 1.34,
              heightPct: 10.72
            },
            mobile: {
              topPct: 0.87,
              heightPct: 12.13
            }
          }
        },
        {
          index: "03",
          nameZh: "微方格客户墙与统一 API 接入引导区",
          nameEn: "Dot-Grid Customer Strip & Single-API Quickstart",
          layoutZh: "细网格企业标志带 + One API Key 交互代码卡",
          layoutEn: "Micro-Grid Logo Bar + One-API Code Block",
          noteZh: "细密微点格承托 Adobe、Workday、Microsoft、OpenAI 与 Cohere 标志，紧接单一 API Key 接入检索、写入与重排演示。",
          noteEn: "Micro-grid customer row featuring Adobe, Microsoft, OpenAI, and Cohere leading directly into the unified search/upsert/rerank API block.",
          bounds: {
            desktop: {
              topPct: 12.06,
              heightPct: 17.96
            },
            mobile: {
              topPct: 13,
              heightPct: 18
            }
          }
        },
        {
          index: "04",
          nameZh: "任意规模性价比基准与智能体知识引擎段",
          nameEn: "Scale Cost-Performance & Agent Knowledge Engine",
          layoutZh: "双列基准图 + 索引可视化控制台",
          layoutEn: "Benchmark Visuals + Live Index Console",
          noteZh: "用极简宝蓝折线与暗炭控制台视图展示十亿级向量检索延迟与实时索引可观测能力。",
          noteEn: "Combines crisp cobalt benchmarks and dark-accent index previews demonstrating billion-scale retrieval speed and visibility.",
          bounds: {
            desktop: {
              topPct: 30.02,
              heightPct: 31.99
            },
            mobile: {
              topPct: 31,
              heightPct: 31
            }
          }
        },
        {
          index: "05",
          nameZh: "检索原理图解、企业安全与精密页脚",
          nameEn: "How Pinecone Works, Enterprise Trust & Grid Footer",
          layoutZh: "三步架构图 + 合规声明 + 细线多栏页脚",
          layoutEn: "Architecture Diagram + Security + Hairline Footer",
          noteZh: "以清晰制图语言拆解混合检索与企业数据治理，收束至全站开发者页脚。",
          noteEn: "Explains hybrid retrieval architecture and enterprise governance above the hairline sitemap footer.",
          bounds: {
            desktop: {
              topPct: 62.01,
              heightPct: 37.99
            },
            mobile: {
              topPct: 62,
              heightPct: 38
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.pinecone.io/pricing/",
      desktopImg: "/catalog/pinecone/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/pinecone/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.97
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "无服务器向量定价首屏",
          nameEn: "Serverless Vector Pricing Hero",
          layoutZh: "74px 细线顶栏 + 居中定价标题",
          layoutEn: "74px Grid Navbar + Pricing Hero",
          noteZh: "延续 0px 直角与 #002BFF 宝蓝美学，直观切入 Starter / Standard / Enterprise 档位。",
          noteEn: "Maintains 0px geometry and #002BFF cobalt cues introducing Starter, Standard, and Enterprise plans.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 6
            },
            mobile: {
              topPct: 0.87,
              heightPct: 7.13
            }
          }
        },
        {
          index: "03",
          nameZh: "套餐对照表、读写单元算价与页脚",
          nameEn: "Tier Comparison Matrix, RRU/WRU Rates & Footer",
          layoutZh: "0px 细线矩阵表 + 算价说明 + 页脚",
          layoutEn: "0px Bordered Matrix + Unit Pricing + Footer",
          noteZh: "透明公开存储、读写请求单元及专属云部署配置，底部收束全站链接。",
          noteEn: "Details storage, read/write unit rates, and dedicated cloud compliance above the sitemap footer.",
          bounds: {
            desktop: {
              topPct: 6.97,
              heightPct: 93.03
            },
            mobile: {
              topPct: 8,
              heightPct: 92
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pinecone-sec-01",
      index: "01",
      nameZh: "电光宝蓝点阵螺旋与十字角标按钮首屏",
      nameEn: "Electric-Cobalt Dot Spiral & Crosshair-Corner Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/pinecone/sections/hero.jpg",
      noteZh: "#FBFBFC 工程图纸画布配 0px 直角十字角标按钮、Builder/Leader 角色开关及高辨识度 #002BFF 宝蓝点阵矢量箭头雕塑。",
      noteEn: "#FBFBFC drafting canvas with 0px crosshair-ticked buttons, Builder/Leader toggle, and iconic #002BFF dot-matrix arrow spiral."
    },
    {
      id: "pinecone-sec-02",
      index: "02",
      nameZh: "统一 API 接入与规模性价比模块",
      nameEn: "Single-API Quickstart & Cost-Performance Band",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1479px)",
      img: "/catalog/pinecone/sections/features.jpg",
      noteZh: "通过深炭 #1C1917 终端标签与锐利宝蓝标注清晰呈现搜索、写入与重排一体化 API。",
      noteEn: "Pairs #1C1917 dark terminal tabs with crisp #002BFF callouts for unified search, upsert, and rerank."
    },
    {
      id: "pinecone-sec-03",
      index: "03",
      nameZh: "索引可观测控制台与检索原理图解",
      nameEn: "Index Visibility Console & Retrieval Architecture",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3186px)",
      img: "/catalog/pinecone/sections/showcase.jpg",
      noteZh: "纯白精密制图格内展示向量空间索引状态与低延迟检索链路。",
      noteEn: "Showcases live index visibility and vector retrieval architecture inside precision hairline frames."
    },
    {
      id: "pinecone-sec-04",
      index: "04",
      nameZh: "精密工程格栅多栏页脚",
      nameEn: "Precision Drafting Grid Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 5029px)",
      img: "/catalog/pinecone/sections/footer.jpg",
      noteZh: "延续全站 1px #E7E5E4 建筑网格收束产品、文档、合规与企业联系入口。",
      noteEn: "Closes the site along continuous 1px #E7E5E4 hairlines linking products, docs, security, and enterprise support."
    }
  ],
  measuredColors: [
    {
      roleZh: "极浅工程纸主画布",
      roleEn: "Engineering Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFBFC",
      share: "54.0%"
    },
    {
      roleZh: "纯白卡片与顶栏底",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "24.5%"
    },
    {
      roleZh: "电光宝蓝品牌核心色",
      roleEn: "Electric Cobalt Primary",
      cssVar: "--brand-accent",
      hex: "#002BFF",
      share: "7.8%"
    },
    {
      roleZh: "深炭黑终端与主标墨",
      roleEn: "Obsidian Ink & Terminal",
      cssVar: "--brand-ink",
      hex: "#1C1917",
      share: "5.2%"
    },
    {
      roleZh: "冷雾灰次级区块面",
      roleEn: "Cool Fog Surface",
      cssVar: "--brand-elevated",
      hex: "#F8FAFC",
      share: "3.5%"
    },
    {
      roleZh: "深石板灰说明正文",
      roleEn: "Slate Body Ink",
      cssVar: "--brand-muted",
      hex: "#4B5563",
      share: "2.4%"
    },
    {
      roleZh: "暖灰 1px 建筑格线",
      roleEn: "1px Drafting Grid Border",
      cssVar: "--brand-border",
      hex: "#E7E5E4",
      share: "1.8%"
    },
    {
      roleZh: "实时在线翠绿指示点",
      roleEn: "Live Status Emerald",
      cssVar: "--brand-emerald",
      hex: "#22C55E",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "gtPlanar",
      freeAlternative: "Space Grotesk",
      size: "44px",
      weight: "700",
      lineHeight: "50px (1.14)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.14; letter-spacing: -0.88px; color: #1C1917;"
    },
    {
      level: "H2 Section",
      detectedFamily: "gtPlanar",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "700",
      lineHeight: "40px (1.25)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25; color: #1C1917;"
    },
    {
      level: "Body Copy",
      detectedFamily: "gtPlanar",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4B5563;"
    },
    {
      level: "Kicker & Mono Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #002BFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 十字角标宝蓝主按钮（Start building / Start for free）",
      targetEn: "0px Crosshair-Ticked Cobalt Primary CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #002BFF · color: #FFFFFF · crisp L-shaped corner ticks",
      cssSnippet: "padding: 12px 24px; border-radius: 0px; background: #002BFF; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "0px 细灰框次级按钮（Get a demo）",
      targetEn: "0px Hairline Secondary CTA",
      radius: "0px",
      border: "1px solid #E7E5E4",
      shadow: "none",
      extra: "background: #FFFFFF · color: #1C1917 · corner registration ticks",
      cssSnippet: "padding: 12px 24px; border-radius: 0px; background: #FFFFFF; border: 1px solid #E7E5E4; color: #1C1917;"
    },
    {
      targetZh: "74px 无缝拼接建筑网格顶栏",
      targetEn: "74px Flush-Joined Drafting Navbar",
      radius: "0px",
      border: "1px solid #E7E5E4",
      shadow: "none",
      extra: "height: 74px · vertical 1px dividers between utility buttons",
      cssSnippet: "height: 74px; background: #FFFFFF; border-bottom: 1px solid #E7E5E4;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "0px 电光宝蓝主按钮",
      targetEn: "0px Electric Cobalt Primary CTA",
      restBg: "#002BFF",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0021CC",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "140ms ease",
      cssSnippet: ".pc-btn-primary { background: #002BFF; color: #FFFFFF; border-radius: 0px; transition: background-color 140ms ease; }\n.pc-btn-primary:hover { background: #0021CC; }"
    },
    {
      targetZh: "0px 白底角标次级按钮",
      targetEn: "0px White Corner-Ticked Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E7E5E4",
      restColor: "#1C1917",
      hoverBg: "#F8FAFC",
      hoverBorder: "#002BFF",
      hoverColor: "#002BFF",
      transition: "140ms ease",
      cssSnippet: ".pc-btn-ghost { background: #FFFFFF; border: 1px solid #E7E5E4; color: #1C1917; border-radius: 0px; transition: all 140ms ease; }\n.pc-btn-ghost:hover { background: #F8FAFC; border-color: #002BFF; color: #002BFF; }"
    }
  ]
};
