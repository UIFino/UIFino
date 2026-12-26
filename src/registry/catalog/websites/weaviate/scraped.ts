import type { CatalogScrapedData } from "@/core/design-md";

export const weaviateScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://weaviate.io/",
      desktopImg: "/catalog/weaviate/pages/home-desktop.webp",
      mobileImg: "/catalog/weaviate/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫通告条与 80px 暗黑页眉组合",
          nameEn: "Deep Indigo Release Strip & Dark Masthead",
          layoutZh: "深紫蓝通告条 + 80px 墨黑顶栏 + 翠绿行动键",
          layoutEn: "Indigo Banner + 80px Obsidian Header + Mint CTA",
          noteZh: "顶部深靛蓝通告条发布 Weaviate 1.40 更新，下方 #090B10 墨黑顶栏搭配翠绿立体几何标识与 8px 圆角 #6BE38C 亮绿 Try now 主行动键。",
          noteEn: "Deep indigo release banner above the #090B10 obsidian header carrying the geometric green mark and 8px #6BE38C Try now button.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.04
            },
            mobile: {
              topPct: 0,
              heightPct: 1.22
            }
          }
        },
        {
          index: "02",
          nameZh: "3D 晶格衬线首屏与 AI 数据库能力全景",
          nameEn: "3D Wireframe Serif Hero & AI Platform Panorama",
          layoutZh: "圆角 3D 晶格首屏卡 + 客户标带 + 代码特性流",
          layoutEn: "Rounded 3D Mesh Hero Card + Logos + Code Modules",
          noteZh: "核心首屏将 68px Fields Display 强对比粗衬线标题置入深蓝翠绿 3D 网格细胞艺术画布内，配纯白与暗玻双按钮，向下串联 Booking.com / Bosch 客户墙、混合向量检索代码演示与开源部署模块。",
          noteEn: "Frames a 68px Fields Display bold serif headline over a 3D wireframe emerald-cobalt artwork card, flowing into customer logos, hybrid search code demos, and deployment cards.",
          bounds: {
            desktop: {
              topPct: 2.04,
              heightPct: 86.45
            },
            mobile: {
              topPct: 1.22,
              heightPct: 76.85
            }
          }
        },
        {
          index: "03",
          nameZh: "暗黑多栏开发者社区页脚",
          nameEn: "Dark Multi-Column Developer Footer",
          layoutZh: "高 733px 墨黑底板 + 五栏链接 + 社群入口",
          layoutEn: "733px Obsidian Footer + 5-Col Sitemap",
          noteZh: "收束向量数据库产品线、开源社区、企业安全合规与全球开发者支持通道。",
          noteEn: "733px obsidian footer indexing products, open-source community, compliance docs, and developer channels.",
          bounds: {
            desktop: {
              topPct: 88.49,
              heightPct: 11.51
            },
            mobile: {
              topPct: 78.07,
              heightPct: 21.93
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
      url: "https://weaviate.io/pricing",
      desktopImg: "/catalog/weaviate/pages/pricing-desktop.webp",
      mobileImg: "/catalog/weaviate/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 112px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~112px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.21
            },
            mobile: {
              topPct: 0,
              heightPct: 0.46
            }
          }
        },
        {
          index: "02",
          nameZh: "Weaviate Cloud 定价首屏",
          nameEn: "Masthead & Weaviate Cloud Pricing Hero",
          layoutZh: "通告顶栏 + 衬线定价标题",
          layoutEn: "Header + Serif Pricing Hero",
          noteZh: "承接墨黑主画布与翠绿亮色体系，快速切入 Serverless 与 Enterprise 云档位选择。",
          noteEn: "Carries the obsidian canvas and emerald accents into Serverless and Enterprise cloud tier selection.",
          bounds: {
            desktop: {
              topPct: 1.21,
              heightPct: 4.94
            },
            mobile: {
              topPct: 0.46,
              heightPct: 3.16
            }
          }
        },
        {
          index: "03",
          nameZh: "免费沙盒、弹性云与嵌入模型计价卡",
          nameEn: "Free Sandbox, Serverless & Embeddings Pricing",
          layoutZh: "多列暗黑卡片 + 向量维度算价器",
          layoutEn: "Dark Tier Cards + Embeddings Pricing Block",
          noteZh: "清晰呈现 Free 沙盒、Serverless 按向量维度计费以及 Weaviate Embeddings 托管推理价格。",
          noteEn: "Details Free sandbox, Serverless dimension-based billing, and managed Weaviate Embeddings pricing.",
          bounds: {
            desktop: {
              topPct: 6.15,
              heightPct: 60.01
            },
            mobile: {
              topPct: 3.62,
              heightPct: 29.43
            }
          }
        },
        {
          index: "04",
          nameZh: "SOC 2 合规背书与全局页脚",
          nameEn: "SOC 2 Compliance Proof & Global Footer",
          layoutZh: "安全认证徽章带 + 733px 墨黑页脚",
          layoutEn: "Security Certifications + Obsidian Footer",
          noteZh: "突出 SOC 2 Type II、HIPAA 与私有云 VPC 部署保障并收束至页脚。",
          noteEn: "Highlights SOC 2 Type II, HIPAA, and BYOC VPC security above the obsidian footer.",
          bounds: {
            desktop: {
              topPct: 66.16,
              heightPct: 33.84
            },
            mobile: {
              topPct: 33.05,
              heightPct: 66.95
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "weaviate-sec-01",
      index: "01",
      nameZh: "深紫通告条与 80px 墨黑翠绿顶栏",
      nameEn: "Indigo Release Strip & Obsidian Header",
      selector: "<header>",
      bbox: "1440 × 130px (y: 0px)",
      img: "/catalog/weaviate/sections/01-header.webp",
      noteZh: "深蓝紫发布条与 #090B10 墨黑顶栏上下衔接，右侧 8px 圆角 #6BE38C 亮翠绿 Try now 成为全栏视觉焦点。",
      noteEn: "Deep indigo announcement strip stacked over the #090B10 header with a high-contrast #6BE38C emerald Try now CTA."
    },
    {
      id: "weaviate-sec-02",
      index: "02",
      nameZh: "3D 晶格生物网格与粗衬线首屏画幅",
      nameEn: "3D Organic Wireframe & Bold Serif Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 130px)",
      img: "/catalog/weaviate/sections/02-article.webp",
      noteZh: "1320px 宽圆角主视觉画框融合黄绿与钴蓝 3D 线框球体、68px Fields Display 粗衬线标题及纯白/暗玻双行动按钮。",
      noteEn: "1320px rounded hero frame uniting yellow-emerald and cobalt 3D wireframe forms, 68px Fields Display serif display type, and dual CTAs."
    },
    {
      id: "weaviate-sec-03",
      index: "03",
      nameZh: "墨黑全站开发者导航页脚",
      nameEn: "Obsidian Developer Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 733px (y: 5635px)",
      img: "/catalog/weaviate/sections/03-footer.webp",
      noteZh: "深黑底板有序排布向量引擎文档、开源资源、案例中心与企业法务链接。",
      noteEn: "Dark obsidian sitemap indexing vector database docs, open-source tooling, and enterprise legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "墨黑夜空主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#090B10",
      share: "48.0%"
    },
    {
      roleZh: "深炭黑卡片表面",
      roleEn: "Deep Charcoal Surface",
      cssVar: "--brand-surface",
      hex: "#12151C",
      share: "18.5%"
    },
    {
      roleZh: "深海钴蓝晶格基底",
      roleEn: "Deep Cobalt Mesh Base",
      cssVar: "--brand-cobalt",
      hex: "#14276B",
      share: "11.0%"
    },
    {
      roleZh: "电光翠绿主行动色",
      roleEn: "Electric Emerald Primary",
      cssVar: "--brand-accent",
      hex: "#6BE38C",
      share: "8.2%"
    },
    {
      roleZh: "冰白高对比主标题",
      roleEn: "Crisp Ice-White Ink",
      cssVar: "--brand-ink",
      hex: "#F5F7FA",
      share: "6.4%"
    },
    {
      roleZh: "冰蓝次级章节文字",
      roleEn: "Ice-Blue Secondary Ink",
      cssVar: "--brand-secondary",
      hex: "#DDEBF2",
      share: "4.1%"
    },
    {
      roleZh: "雾蓝说明与代码注脚",
      roleEn: "Mist Slate Muted Ink",
      cssVar: "--brand-muted",
      hex: "#B9C8DE",
      share: "2.3%"
    },
    {
      roleZh: "暗靛蓝边框与通告底",
      roleEn: "Deep Indigo Accent Strip",
      cssVar: "--brand-indigo",
      hex: "#1E1D59",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero (Serif)",
      detectedFamily: "Fields Display",
      freeAlternative: "Fraunces",
      size: "68px",
      weight: "600",
      lineHeight: "85px (1.25)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 68px; font-weight: 600; line-height: 1.25; letter-spacing: -2.04px; color: #F5F7FA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "700",
      lineHeight: "50px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.25; color: #DDEBF2;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "700",
      lineHeight: "25px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 700; line-height: 1.25; color: #ECF4F8;"
    },
    {
      level: "Code & SDK Snippet",
      detectedFamily: "SFMono-Regular",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #D6DEEB;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翠绿 8px 顶栏主按钮（Try now）",
      targetEn: "Emerald 8px Header Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 43px · padding: 10px 20px · background: #6BE38C",
      cssSnippet: "height: 43px; padding: 10px 20px; border-radius: 8px; background: #6BE38C; color: #081012; font-weight: 600;"
    },
    {
      targetZh: "3D 晶格圆角主视觉画框",
      targetEn: "Rounded 3D Wireframe Hero Container",
      radius: "20px",
      border: "1px solid rgba(255,255,255,0.12)",
      shadow: "none",
      extra: "max-width: 1320px · framed dark artwork container",
      cssSnippet: "max-width: 1320px; margin: 0 auto; border-radius: 20px; border: 1px solid rgba(255,255,255,0.12); overflow: hidden;"
    },
    {
      targetZh: "80px 墨黑极简导航栏",
      targetEn: "80px Obsidian Top Header",
      radius: "0px",
      border: "1px solid rgba(255,255,255,0.08)",
      shadow: "none",
      extra: "height: 80px · background: #090B10",
      cssSnippet: "height: 80px; background: #090B10; border-bottom: 1px solid rgba(255,255,255,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿主行动按钮（Try now）",
      targetEn: "Emerald Primary CTA",
      restBg: "#6BE38C",
      restBorder: "transparent",
      restColor: "#081012",
      hoverBg: "#85F0A1",
      hoverBorder: "transparent",
      hoverColor: "#081012",
      transition: "180ms ease",
      cssSnippet: ".wv-btn-emerald { background: #6BE38C; color: #081012; border-radius: 8px; transition: background-color 180ms ease; }\n.wv-btn-emerald:hover { background: #85F0A1; }"
    },
    {
      targetZh: "首屏纯白主按钮（Start building）",
      targetEn: "Hero Pure White Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#081012",
      hoverBg: "#ECF4F8",
      hoverBorder: "transparent",
      hoverColor: "#081012",
      transition: "180ms ease",
      cssSnippet: ".wv-btn-white { background: #FFFFFF; color: #081012; border-radius: 8px; transition: background-color 180ms ease; }\n.wv-btn-white:hover { background: #ECF4F8; }"
    }
  ]
};
