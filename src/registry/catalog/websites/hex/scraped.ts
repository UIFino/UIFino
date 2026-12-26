import type { CatalogScrapedData } from "@/core/design-md";

export const hexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1368px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hex.tech/",
      desktopImg: "/catalog/hex/pages/home-desktop.jpg",
      mobileImg: "/catalog/hex/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与顶栏导航",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Navbar",
          noteZh: "高度 115px，顶部细长公告条衔接左侧块状 HEX 徽标、主导航与右侧试用按钮。",
          noteEn: "115px two-tier bar combining an editorial announcement ticker with the blocky HEX wordmark and navigation links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "宽体首屏与客户标志带",
          nameEn: "Extended Hero & Customer Logos",
          layoutZh: "居中大字带",
          layoutEn: "Centered + Logos",
          noteZh: "74px PP Formula SemiExtended 700 宽体标题配微粉纸感画布（#FFFCFC），底部横排单色企业数据团队徽标。",
          noteEn: "74px PP Formula SemiExtended 700 headline on #FFFCFC ivory paper above a monochrome enterprise logo strip.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 9.43 },
            mobile: { topPct: 0.64, heightPct: 7.36 }
          }
        },
        {
          index: "03",
          nameZh: "智能体分析与多面板工作台",
          nameEn: "Agentic Analytics & BI Stage",
          layoutZh: "居中多面板",
          layoutEn: "Multi-Pane Stage",
          noteZh: "以细线方格网格串联对话式 AI 问答、实时图表画布与交互式表格，凸显人机协同分析范式。",
          noteEn: "Hairline architectural grid framing conversational AI prompts, live data charts, and interactive BI tables.",
          bounds: {
            desktop: { topPct: 10.5, heightPct: 24.69 },
            mobile: { topPct: 8.0, heightPct: 23.15 }
          }
        },
        {
          index: "04",
          nameZh: "零代码与笔记本协同演播窗",
          nameEn: "Notebook & Agent Execution View",
          layoutZh: "左右分屏窗",
          layoutEn: "Split Canvas",
          noteZh: "左侧展示 Q3 企划看板与指标表，右侧以玫瑰粉描边高亮零代码自然语言追问工作流。",
          noteEn: "Split view pairing an interactive Q3 launch notebook on the left with rose-accented no-code agent threads.",
          bounds: {
            desktop: { topPct: 35.19, heightPct: 5.3 },
            mobile: { topPct: 31.15, heightPct: 3.34 }
          }
        },
        {
          index: "05",
          nameZh: "多模型兼容与企业权限双卡",
          nameEn: "Any Model & Enterprise Trust Cards",
          layoutZh: "双列细线卡",
          layoutEn: "2-Col Trust Grid",
          noteZh: "两张等宽细线建筑卡片呈现多数据源/多 LLM 接入以及 SOC2 与企业级细粒度权限管控。",
          noteEn: "2-column hairline cards detailing multi-warehouse/multi-LLM flexibility and enterprise permission governance.",
          bounds: {
            desktop: { topPct: 40.49, heightPct: 10.71 },
            mobile: { topPct: 34.49, heightPct: 11.66 }
          }
        },
        {
          index: "06",
          nameZh: "业务场景清单与数据团队证言",
          nameEn: "Use Cases & Data Team Stories",
          layoutZh: "列表加证言",
          layoutEn: "Cases + Stories",
          noteZh: "左侧大字锚定 Use Cases 索引，右侧配合分项案例与来自顶尖数据团队的真实客户证言网格。",
          noteEn: "Sticky left use-case heading paired with concrete BI workflow cards and customer testimonials.",
          bounds: {
            desktop: { topPct: 51.2, heightPct: 18.8 },
            mobile: { topPct: 46.15, heightPct: 24.85 }
          }
        },
        {
          index: "07",
          nameZh: "全栈数据生态集成与常见问答",
          nameEn: "Data Stack Integrations & FAQ",
          layoutZh: "生态格加问答",
          layoutEn: "Grid + FAQ",
          noteZh: "展示 Snowflake、Databricks、BigQuery、dbt 等现代数据栈连接拓扑，底部衔接精炼手风琴问答。",
          noteEn: "Modern data stack ecosystem hub (Snowflake, Databricks, dbt, BigQuery) leading into a clean accordion FAQ.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 24.56 },
            mobile: { topPct: 71.0, heightPct: 22.68 }
          }
        },
        {
          index: "08",
          nameZh: "五栏目录页脚与巨型水印标",
          nameEn: "5-Col Sitemap & HEX Watermark",
          layoutZh: "五列加水印",
          layoutEn: "5-Col + Wordmark",
          noteZh: "纸感浅底页脚按产品、资源、公司等五栏排布，最底部以超大号浅灰 HEX 建筑字标收尾。",
          noteEn: "Editorial 5-column sitemap on #FFFCFC paper anchored by an oversized architectural HEX wordmark.",
          bounds: {
            desktop: { topPct: 94.56, heightPct: 5.44 },
            mobile: { topPct: 93.68, heightPct: 6.32 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://hex.tech/pricing/",
      desktopImg: "/catalog/hex/pages/pricing-desktop.webp",
      mobileImg: "/catalog/hex/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫公告条与顶栏导航",
          nameEn: "Dark Announcement & Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Navbar",
          noteZh: "高度 115px，定价频道切换至深李紫画布（#14141C），玫瑰粉 HEX 字标与极细分割线保持清晰辨识度。",
          noteEn: "115px dark plum (#14141C) announcement strip and header featuring the blush-rose (#F5C0C0) HEX wordmark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.07 },
            mobile: { topPct: 0, heightPct: 3.02 }
          }
        },
        {
          index: "02",
          nameZh: "四档深紫细线定价卡",
          nameEn: "4-Tier Dark Plum Pricing Cards",
          layoutZh: "四列细线卡",
          layoutEn: "4-Col Tier Grid",
          noteZh: "Community、Professional、Team、Enterprise 四列并置，主推档以玫瑰粉顶线与等宽价目数字强化层级。",
          noteEn: "4 dark plum pricing cards (Community, Professional, Team, Enterprise) accented by rose hairline borders and monospace prices.",
          bounds: {
            desktop: { topPct: 2.07, heightPct: 24.93 },
            mobile: { topPct: 3.02, heightPct: 48.98 }
          }
        },
        {
          index: "03",
          nameZh: "功能对比矩阵与常见问题",
          nameEn: "Feature Matrix & FAQ Accordion",
          layoutZh: "对照表加问答",
          layoutEn: "Matrix + FAQ",
          noteZh: "桌面端平铺完整分组功能对照矩阵并衔接手风琴 FAQ，移动端自动折叠明细表格直达问答区。",
          noteEn: "Desktop full grouped feature comparison matrix + FAQ; mobile streamlines directly into expandable FAQ items.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 62.5 },
            mobile: { topPct: 52.0, heightPct: 19.5 }
          }
        },
        {
          index: "04",
          nameZh: "深紫站点目录与巨字页脚",
          nameEn: "Dark Plum Sitemap Footer",
          layoutZh: "五列加水印",
          layoutEn: "5-Col + Wordmark",
          noteZh: "延续深李紫底色与低饱和灰紫链接文字，底部保留微透 HEX 巨幅字标压脚。",
          noteEn: "Dark plum multi-column footer with muted lavender-gray links and oversized subtle HEX wordmark.",
          bounds: {
            desktop: { topPct: 89.5, heightPct: 10.5 },
            mobile: { topPct: 71.5, heightPct: 28.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hex-sec-01",
      index: "01",
      nameZh: "双层公告与建筑顶栏",
      nameEn: "Announcement Ticker & Header",
      selector: "<header>",
      bbox: "1440 × 115px (y: 0px)",
      img: "/catalog/hex/sections/01-header.webp",
      noteZh: "顶部细线新闻公告条叠放于极简透明主导航之上，居中分布产品菜单与高对比主操作按钮。",
      noteEn: "Compact editorial announcement bar layered above a transparent navigation row on #FFFCFC paper."
    },
    {
      id: "hex-sec-02",
      index: "02",
      nameZh: "宽体首屏与数据团队徽标带",
      nameEn: "Extended Headline & Logo Bar",
      selector: "<main> header",
      bbox: "1440 × 840px (y: 115px)",
      img: "/catalog/hex/sections/02-header.webp",
      noteZh: "74px PP Formula SemiExtended 宽体字搭配微粉白画布与 10px 等宽大写信任标签及单色客户徽标。",
      noteEn: "74px semi-extended geometric display title paired with 10px tracked Cinetype Mono caption and monochrome logos."
    },
    {
      id: "hex-sec-03",
      index: "03",
      nameZh: "交互式数据笔记本与零代码对话",
      nameEn: "Notebook & No-Code Split Stage",
      selector: "<section> header",
      bbox: "1440 × 572px (y: 3798px)",
      img: "/catalog/hex/sections/03-header.webp",
      noteZh: "精细 1px 边框勾勒 Q3 发布仪表盘与右侧自然语言分析提示框，展现数据团队协同场景。",
      noteEn: "Crisp 1px bordered Q3 launch readiness notebook paired with conversational natural-language analytics cues."
    },
    {
      id: "hex-sec-04",
      index: "04",
      nameZh: "多模型兼容与安全治理双栏卡",
      nameEn: "Any AI & Enterprise Security Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4370px)",
      img: "/catalog/hex/sections/04-article.webp",
      noteZh: "28px 粗体小标题配柔和冷灰拓扑节点图，左右对称诠释开放数据生态与企业安全背书。",
      noteEn: "Balanced 2-column enterprise cards with 28px bold PP Formula headings and restrained technical diagrams."
    },
    {
      id: "hex-sec-05",
      index: "05",
      nameZh: "场景目录双栏叙事区",
      nameEn: "Use Cases Editorial Split",
      selector: "<div>",
      bbox: "1440 × 840px (y: 5525px)",
      img: "/catalog/hex/sections/06-div.webp",
      noteZh: "左窄右宽编辑网格结构，左侧保留清晰大号章节标，右侧以横线分隔逐条列出分析工作流场景。",
      noteEn: "Asymmetric editorial split pairing a sticky left section headline with horizontal-ruled BI use cases."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润象牙纸画布",
      roleEn: "Warm Ivory Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFCFC",
      share: "89.7%"
    },
    {
      roleZh: "纯净卡片白底",
      roleEn: "Pure Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "5.0%"
    },
    {
      roleZh: "深李紫暗色画布",
      roleEn: "Deep Plum Dark Canvas",
      cssVar: "--brand-dark-canvas",
      hex: "#14141C",
      share: "4.4%"
    },
    {
      roleZh: "柔和浅灰紫面板",
      roleEn: "Soft Mauve Elevated Panel",
      cssVar: "--brand-elevated",
      hex: "#F0EDEE",
      share: "0.6%"
    },
    {
      roleZh: "深茄紫正文墨色",
      roleEn: "Deep Eggplant Body Ink",
      cssVar: "--brand-ink-body",
      hex: "#31263B",
      share: "0.1%"
    },
    {
      roleZh: "灰紫辅助说明字",
      roleEn: "Muted Plum Secondary Text",
      cssVar: "--brand-muted",
      hex: "#43394C",
      share: "0.1%"
    },
    {
      roleZh: "极细建筑网格边线",
      roleEn: "Architectural Hairline Rule",
      cssVar: "--brand-border",
      hex: "#DBD7DA",
      share: "0.05%"
    },
    {
      roleZh: "标志性腮红玫瑰粉",
      roleEn: "Signature Blush Rose Accent",
      cssVar: "--brand-rose",
      hex: "#F5C0C0",
      share: "0.05%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PP Formula SemiExtended",
      freeAlternative: "Space Grotesk",
      size: "74px",
      weight: "700",
      lineHeight: "88.8px (1.20)",
      tracking: "-1.85px (-0.025em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 74px; font-weight: 700; line-height: 1.2; letter-spacing: -0.025em; color: #14141C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "PP Formula",
      freeAlternative: "Space Grotesk",
      size: "28px",
      weight: "800",
      lineHeight: "36.4px (1.30)",
      tracking: "-0.7px (-0.025em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.3; letter-spacing: -0.025em; color: #14141C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Cinetype",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #31263B;"
    },
    {
      level: "Mono Eyebrow",
      detectedFamily: "Cinetype Mono",
      freeAlternative: "JetBrains Mono",
      size: "10px",
      weight: "400",
      lineHeight: "12px (1.20)",
      tracking: "0.833px (0.08em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 10px; line-height: 1.2; letter-spacing: 0.08em; text-transform: uppercase; color: #43394C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "结构细线分析卡片与生态格",
      targetEn: "Hairline Editorial Grid Card",
      radius: "4px",
      border: "1px solid #DBD7DA",
      shadow: "none",
      extra: "background: #FFFFFF · margin guide lines",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DBD7DA; border-radius: 4px;"
    },
    {
      targetZh: "深茄紫操作按钮与模型芯片",
      targetEn: "Plum Action & Model Chip",
      radius: "8px",
      border: "1px solid rgba(3, 3, 4, 0.16)",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 8px; background: #14141C; color: #FFFCFC; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "深李紫定价套餐卡",
      targetEn: "Dark Plum Pricing Tier Card",
      radius: "4px",
      border: "1px solid #363344",
      shadow: "none",
      extra: "background: #1C1B24 · top accent #F5C0C0",
      cssSnippet: "background: #1C1B24; border: 1px solid #363344; border-top: 2px solid #F5C0C0; border-radius: 4px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深李紫主行动按钮（Get Started）",
      targetEn: "Plum Primary CTA",
      restBg: "#14141C",
      restBorder: "#14141C",
      restColor: "#FFFCFC",
      hoverBg: "#31263B",
      hoverBorder: "#31263B",
      hoverColor: "#F5C0C0",
      transition: "160ms ease-out",
      cssSnippet: ".hex-cta { background: #14141C; color: #FFFCFC; border-radius: 8px; transition: background-color 160ms ease-out, color 160ms ease-out; }\n.hex-cta:hover { background: #31263B; color: #F5C0C0; }"
    },
    {
      targetZh: "定价页暗色玫瑰描边按钮",
      targetEn: "Dark Pricing Rose-Border CTA",
      restBg: "#1C1B24",
      restBorder: "#F5C0C0",
      restColor: "#F5C0C0",
      hoverBg: "#F5C0C0",
      hoverBorder: "#F5C0C0",
      hoverColor: "#14141C",
      transition: "160ms ease-out",
      cssSnippet: ".hex-dark-cta { background: #1C1B24; border: 1px solid #F5C0C0; color: #F5C0C0; border-radius: 4px; transition: all 160ms ease-out; }\n.hex-dark-cta:hover { background: #F5C0C0; color: #14141C; }"
    }
  ]
};
