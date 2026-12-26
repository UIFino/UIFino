import type { CatalogScrapedData } from "@/core/design-md";

export const porterRunScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1328px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://porter.run/",
      desktopImg: "/catalog/porter-run/pages/home-desktop.webp",
      mobileImg: "/catalog/porter-run/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告与顶部导航",
          nameEn: "Banner & Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "亮黄公告条衔接直角像素风导航，左侧品牌黄底黑字块，右侧纯黑行动键。",
          noteEn: "Signal-yellow banner above pixel-styled navbar with black sharp CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.7 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "架构首屏与像素图",
          nameEn: "Blueprint Hero",
          layoutZh: "居中大排版",
          layoutEn: "Centered Type",
          noteZh: "76px 宽体标题居中置于浅青像素云图上方，下方嵌入真实控制台预览窗。",
          noteEn: "76px wide headline over cyan pixel-cloud art and live dashboard frame.",
          bounds: {
            desktop: { topPct: 1.7, heightPct: 27.6 },
            mobile: { topPct: 1.4, heightPct: 22.2 }
          }
        },
        {
          index: "03",
          nameZh: "客户信任矩阵带",
          nameEn: "Trust & Workloads",
          layoutZh: "双栏网格",
          layoutEn: "2-Col Grid",
          noteZh: "深浅像素纹卡片展示高安全标准客户与三类核心工作负载场景。",
          noteEn: "Pixel-textured cards showcase high-stakes logos and core workloads.",
          bounds: {
            desktop: { topPct: 29.3, heightPct: 15.7 },
            mobile: { topPct: 23.6, heightPct: 20.4 }
          }
        },
        {
          index: "04",
          nameZh: "冰青部署与黄底引述",
          nameEn: "Deploy & Quote",
          layoutZh: "色带堆叠",
          layoutEn: "Color Slabs",
          noteZh: "冰青云部署区块无缝衔接高对比亮黄客户证言大色块。",
          noteEn: "Ice-cyan deploy slab stacks flush against signal-yellow testimonial block.",
          bounds: {
            desktop: { topPct: 45, heightPct: 24 },
            mobile: { topPct: 44, heightPct: 23 }
          }
        },
        {
          index: "05",
          nameZh: "基础设施优势带",
          nameEn: "Infra Confidence",
          layoutZh: "图文分栏",
          layoutEn: "Split Feature",
          noteZh: "黄黑等轴测立体块配特性说明，下方收束至证明背书转化区。",
          noteEn: "Yellow-black isometric graphic beside feature rows and closing CTA.",
          bounds: {
            desktop: { topPct: 69, heightPct: 26 },
            mobile: { topPct: 67, heightPct: 29 }
          }
        },
        {
          index: "06",
          nameZh: "极简品牌页脚",
          nameEn: "Site Footer",
          layoutZh: "单行多列",
          layoutEn: "Compact Grid",
          noteZh: "纯白直角底栏左放亮黄黑字标，右侧整齐排列文档与社交链接。",
          noteEn: "Crisp white footer with yellow-black mark and compact link columns.",
          bounds: {
            desktop: { topPct: 95, heightPct: 5 },
            mobile: { topPct: 96, heightPct: 4 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价与计算器",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://porter.run/pricing",
      desktopImg: "/catalog/porter-run/pages/pricing-desktop.webp",
      mobileImg: "/catalog/porter-run/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持一致的像素标志与纯黑直角登录入口。",
          noteEn: "Consistent pixel wordmark with sharp black action button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.2 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "定价首屏与装饰",
          nameEn: "Pricing Hero",
          layoutZh: "左右非对称",
          layoutEn: "Asym Split",
          noteZh: "左置清晰定价主标，右配亮黄与纯黑像素点阵几何饰块。",
          noteEn: "Left-aligned headline balanced by yellow-black pixel motif on right.",
          bounds: {
            desktop: { topPct: 2.2, heightPct: 16.8 },
            mobile: { topPct: 1.4, heightPct: 11.6 }
          }
        },
        {
          index: "03",
          nameZh: "三栏价格阶梯",
          nameEn: "Tier Matrix",
          layoutZh: "三列等高",
          layoutEn: "3-Col Equal",
          noteZh: "冰青、浅灰与亮白区分方案层级，大号等宽数字凸显单价。",
          noteEn: "Cyan, slate, and white slabs distinguish tiers with bold unit prices.",
          bounds: {
            desktop: { topPct: 19, heightPct: 24 },
            mobile: { topPct: 13, heightPct: 34 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑成本计算器",
          nameEn: "Cost Calculator",
          layoutZh: "深色滑块卡",
          layoutEn: "Dark Calc Panel",
          noteZh: "纯黑直角计算器嵌亮蓝与亮白调节滑块，实时对比部署成本。",
          noteEn: "Pitch-black sharp panel hosts blue slider tracks for cost estimation.",
          bounds: {
            desktop: { topPct: 43, heightPct: 21 },
            mobile: { topPct: 47, heightPct: 21 }
          }
        },
        {
          index: "05",
          nameZh: "常见问答与收束",
          nameEn: "FAQ & CTA",
          layoutZh: "手风琴列表",
          layoutEn: "Accordion Stack",
          noteZh: "极简横线分隔的问答折叠列表衔接底部行动召唤带。",
          noteEn: "Hairline-separated FAQ rows lead directly into bottom signup band.",
          bounds: {
            desktop: { topPct: 64, heightPct: 29 },
            mobile: { topPct: 68, heightPct: 26 }
          }
        },
        {
          index: "06",
          nameZh: "极简品牌页脚",
          nameEn: "Site Footer",
          layoutZh: "单行多列",
          layoutEn: "Compact Grid",
          noteZh: "沿用首页直角精简多列导航与版权声明。",
          noteEn: "Matches home footer with sharp multi-column navigation and copyright.",
          bounds: {
            desktop: { topPct: 93, heightPct: 7 },
            mobile: { topPct: 94, heightPct: 6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "announcement",
      index: "01",
      nameZh: "亮黄公告顶条",
      nameEn: "Announcement Bar",
      selector: "<div>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/porter-run/sections/01-div.webp",
      noteZh: "高饱和信号黄通栏搭配纯黑等宽链接，瞬间建立强工业识别。",
      noteEn: "Full-bleed signal-yellow strip with crisp black monospace announcement."
    },
    {
      id: "header",
      index: "02",
      nameZh: "主导航栏",
      nameEn: "Header Bar",
      selector: "<header>",
      bbox: "1440 × 260px (y: 48px)",
      img: "/catalog/porter-run/sections/02-header.webp",
      noteZh: "黄底黑字 Porter 像素徽标搭配纯黑直角主按钮。",
      noteEn: "Yellow-black pixel wordmark balanced by sharp black action button."
    },
    {
      id: "hero",
      index: "03",
      nameZh: "主视觉与控制台",
      nameEn: "Hero & Dashboard",
      selector: "<div>",
      bbox: "1440 × 840px (y: 308px)",
      img: "/catalog/porter-run/sections/03-div.webp",
      noteZh: "居宽体大标题下方无缝承接像素云纹理与产品控制台界面。",
      noteEn: "Wide display title flows directly into pixel cloud art and live console."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "底部索引栏",
      nameEn: "Site Footer",
      selector: "<footer>",
      bbox: "1440 × 227px (y: 5293px)",
      img: "/catalog/porter-run/sections/04-footer.webp",
      noteZh: "克制干净的白色直角页脚收束核心文档与品牌标志。",
      noteEn: "Minimal white zero-radius footer anchors documentation and wordmark."
    }
  ],
  measuredColors: [
    { roleZh: "纯白主画布", roleEn: "Canvas", cssVar: "--bg-canvas", hex: "#FFFFFF", share: "34.9%" },
    { roleZh: "冷灰功能表层", roleEn: "Surface", cssVar: "--bg-surface", hex: "#F4F5F6", share: "18.9%" },
    { roleZh: "浅雾辅助底色", roleEn: "Elevated Mist", cssVar: "--bg-elevated", hex: "#FAFCFD", share: "15.9%" },
    { roleZh: "冰青云部署带", roleEn: "Ice Cyan Slab", cssVar: "--bg-cyan", hex: "#BFF9F3", share: "12.4%" },
    { roleZh: "信号亮黄强调", roleEn: "Signal Yellow", cssVar: "--accent-yellow", hex: "#FFEA4B", share: "5.0%" },
    { roleZh: "纯黑文字与线框", roleEn: "Primary Ink", cssVar: "--text-ink", hex: "#000000", share: "—" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Riforma LL Extended",
      freeAlternative: "Space Grotesk",
      size: "76px",
      weight: "500",
      lineHeight: "72px",
      tracking: "-1.52px",
      cssSnippet: "font: 500 76px/0.95 'Space Grotesk', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Riforma LL Extended",
      freeAlternative: "Space Grotesk",
      size: "43px",
      weight: "500",
      lineHeight: "45.05px",
      tracking: "-0.43px",
      cssSnippet: "font: 500 43px/1.05 'Space Grotesk', sans-serif; letter-spacing: -0.01em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Riforma LL Extended",
      freeAlternative: "Space Grotesk",
      size: "24px",
      weight: "500",
      lineHeight: "28px",
      tracking: "-0.12px",
      cssSnippet: "font: 500 24px/1.17 'Space Grotesk', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Riforma Mono LL Extended",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/1.43 'JetBrains Mono', monospace;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Riforma Mono LL Extended",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/1.43 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航栏",
      targetEn: "Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 92px",
      cssSnippet: "height: 92px; background: transparent;"
    },
    {
      targetZh: "纯黑直角主按钮",
      targetEn: "Primary Button",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 36px, pad: 0 14px",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 0; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "阶梯定价卡片",
      targetEn: "Pricing Card",
      radius: "0px",
      border: "1px solid #CACACA",
      shadow: "none",
      cssSnippet: "border-radius: 0; border: 1px solid #CACACA; background: #F4F5F6;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑直角主按钮",
      targetEn: "Primary Button",
      restBg: "#000000",
      restBorder: "1px solid #000000",
      restColor: "#FFFFFF",
      hoverBg: "#FFEA4B",
      hoverBorder: "1px solid #000000",
      hoverColor: "#000000",
      transition: "all 0.2s ease",
      cssSnippet: "transition: all 0.2s ease; &:hover { background: #FFEA4B; color: #000000; }"
    },
    {
      targetZh: "线框次级按钮",
      targetEn: "Outline Button",
      restBg: "transparent",
      restBorder: "1px solid #000000",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "1px solid #000000",
      hoverColor: "#FFFFFF",
      transition: "all 0.2s ease",
      cssSnippet: "transition: all 0.2s ease; &:hover { background: #000000; color: #FFFFFF; }"
    }
  ]
};
