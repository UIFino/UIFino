import type { CatalogScrapedData } from "@/core/design-md";

export const elicitScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://elicit.com/",
      desktopImg: "/catalog/elicit/pages/home-desktop.jpg",
      mobileImg: "/catalog/elicit/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "象牙白毛玻璃学术顶栏",
          nameEn: "Ivory Translucent Header",
          layoutZh: "浅白学术栏",
          layoutEn: "Ivory Top Bar",
          noteZh: "实测高度 64px，浅象牙底（#FCFCF8）配深松青 Elicit 叠页标、五项下拉菜单与深松青圆角 Sign up 主钮。",
          noteEn: "Measured 64px ivory translucent bar pairing the pine-teal Elicit mark, 5 nav links, and a deep-teal Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.5 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "科研主标、图灵纹检索台与信任带",
          nameEn: "Research Hero & Trust Strip",
          layoutZh: "居中科研屏",
          layoutEn: "Turing-Grid Hero",
          noteZh: "64px Martina Plantijn 衬线大标与深松青 Try now 按钮下嵌薄荷图灵点阵底纹结构化论文表格，尾接 NASA/Stanford 等机构徽标。",
          noteEn: "64px Martina Plantijn serif title above a mint Turing-pattern structured evidence table and NASA/Stanford/Unilever trust strip.",
          bounds: {
            desktop: { topPct: 0.5, heightPct: 9.9 },
            mobile: { topPct: 0.4, heightPct: 6.8 }
          }
        },
        {
          index: "03",
          nameZh: "深松青横幅与六大科研工作流",
          nameEn: "Emerald Band & 6 Research Flows",
          layoutZh: "深幅接六章",
          layoutEn: "Emerald + 6 Flows",
          noteZh: "深松青（#083D44）图灵纹横幅引出 Research Agent、文献检索、综述报告、系统评价、文献库与 Routines 六大淡鼠尾草绿图示章。",
          noteEn: "Deep pine-teal (#083D44) Turing-pattern banner introducing 6 sage-tinted workflow diagrams from Research Agent to Systematic Review.",
          bounds: {
            desktop: { topPct: 10.4, heightPct: 42.1 },
            mobile: { topPct: 7.2, heightPct: 37.3 }
          }
        },
        {
          index: "04",
          nameZh: "六大科学行业垂类能力卡",
          nameEn: "6 Scientific Industry Verticals",
          layoutZh: "行业卡片流",
          layoutEn: "6 Industry Cards",
          noteZh: "清淡冷雾灰圆角横卡分列医药、高校、医疗器械、政策政府、消费品与工业软件六大科研场景及顶尖机构印证。",
          noteEn: "Soft cool-mist rounded cards detailing Pharma, Academia, Medtech, Policy, Consumer Goods, and Software R&D with partner marks.",
          bounds: {
            desktop: { topPct: 52.5, heightPct: 20.5 },
            mobile: { topPct: 44.5, heightPct: 25.5 }
          }
        },
        {
          index: "05",
          nameZh: "最新研究发布、案例与时代宣言",
          nameEn: "Releases, Cases & Manifesto",
          layoutZh: "动态接宣言",
          layoutEn: "News + Manifesto",
          noteZh: "四列插画更新卡下接 Formation Bio 量化案例与三栏衬线编辑宣言（This is an important moment in time）。",
          noteEn: "Four illustrated release cards followed by Formation Bio quantitative metrics and a 3-column serif editorial manifesto.",
          bounds: {
            desktop: { topPct: 73, heightPct: 14 },
            mobile: { topPct: 70, heightPct: 13.8 }
          }
        },
        {
          index: "06",
          nameZh: "深松青问答、黄绿收口与页脚",
          nameEn: "Emerald FAQ, CTA & Footer",
          layoutZh: "松青收口脚",
          layoutEn: "Emerald Footer",
          noteZh: "全幅沉入深松青（#083D44）展开常见问答、醒目黄绿（#D5F97A）免费试用按钮及四列科研导航页脚。",
          noteEn: "Full-bleed deep pine-teal (#083D44) finale combining hairline FAQs, a chartreuse (#D5F97A) CTA, and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 87, heightPct: 13 },
            mobile: { topPct: 83.8, heightPct: 16.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "elicit-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/elicit/sections/01-header.webp",
      nameZh: "象牙白学术极简顶栏",
      nameEn: "Ivory Academic Top Header",
      noteZh: "实测高度 64px，象牙纸底配深松青叠页标、五项清晰导航及深松青圆角 Sign up 按钮。",
      noteEn: "Measured 64px ivory top bar uniting the pine-teal mark, 5 nav menus, and compact Sign up button."
    },
    {
      id: "elicit-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 1260px (y: 64px)",
      img: "/catalog/elicit/sections/02-hero.webp",
      nameZh: "科研衬线首屏与论文证据提取台",
      nameEn: "Scientific Hero & Evidence Table",
      noteZh: "64px Martina Plantijn 衬线大标配薄荷图灵点阵底卡、口服 GLP-1 临床试验结构化对比表格及 NASA/Stanford 机构信任带。",
      noteEn: "64px Martina Plantijn serif hero over a mint Turing-dot evidence table of oral GLP-1 clinical trials and NASA/Stanford marks."
    },
    {
      id: "elicit-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 390px (y: 1324px)",
      img: "/catalog/elicit/sections/03-giants-banner.webp",
      nameZh: "深松青图灵纹学术宣言横幅",
      nameEn: "Deep Pine-Teal Turing Banner",
      noteZh: "深松青（#083D44）通栏以细腻珊瑚状图灵反应扩散纹饰衬托 Stand on the shoulders of giants 衬线宣言。",
      noteEn: "Full-width #083D44 pine-teal banner pairing biological Turing reaction-diffusion lines with crisp white serif copy."
    },
    {
      id: "elicit-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1170px (y: 1720px)",
      img: "/catalog/elicit/sections/04-research-agent.webp",
      nameZh: "鼠尾草绿 Research Agent 流程图",
      nameEn: "Sage-Tinted Research Agent Flow",
      noteZh: "荧光黄绿 FEATURES 胶囊引导左文右图布局，在柔鼠尾草绿（#F3F6E4）圆角面板内呈现科研代理七步推理链。",
      noteEn: "Chartreuse FEATURES badge leading a split diagram inside a soft sage (#F3F6E4) frame mapping the 7-step Research Agent pipeline."
    },
    {
      id: "elicit-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 1672px (y: 11180px)",
      img: "/catalog/elicit/sections/05-faq-footer.webp",
      nameZh: "深松青问答、黄绿主钮与页脚",
      nameEn: "Emerald FAQ, Chartreuse CTA & Foot",
      noteZh: "三阶深松青过渡串联细线 FAQ、荧光黄绿（#D5F97A 配深青字）Sign up 横幅与四列极简科研导航目录。",
      noteEn: "Three-tier pine-teal finale uniting hairline FAQ rows, a #D5F97A chartreuse Sign up button, and a 4-column footer."
    }
  ],
  measuredColors: [
    { roleZh: "温润象牙论文纸", roleEn: "Warm Ivory Parchment", cssVar: "--brand-canvas", hex: "#FCFCF8", share: "55.7%" },
    { roleZh: "深松青学术主色", roleEn: "Deep Pine Teal", cssVar: "--brand-accent", hex: "#083D44", share: "18.6%" },
    { roleZh: "淡鼠尾草绿卡底", roleEn: "Soft Sage Panel", cssVar: "--brand-sage", hex: "#F3F6E4", share: "11.4%" },
    { roleZh: "冷雾灰行业卡", roleEn: "Cool Mist Surface", cssVar: "--brand-surface", hex: "#F0F4F4", share: "8.9%" },
    { roleZh: "薄荷点阵底纹", roleEn: "Mint Turing Accent", cssVar: "--brand-mint", hex: "#BDF2E2", share: "3.6%" },
    { roleZh: "荧光黄绿高亮钮", roleEn: "Chartreuse Highlight", cssVar: "--brand-lime", hex: "#D5F97A", share: "1.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Martina Plantijn",
      freeAlternative: "Newsreader",
      size: "64px",
      weight: "400",
      lineHeight: "74px (1.16)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 64px; font-weight: 400; line-height: 1.16; letter-spacing: -0.02em; color: #083D44;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Martina Plantijn",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "400",
      lineHeight: "52px (1.18)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 44px; font-weight: 400; line-height: 1.18; letter-spacing: -0.02em; color: #083D44;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Martina Plantijn",
      freeAlternative: "Newsreader",
      size: "28px",
      weight: "400",
      lineHeight: "36px (1.29)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 28px; font-weight: 400; line-height: 1.29; letter-spacing: -0.01em; color: #083D44;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Special Gothic",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25px (1.56)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.56; color: #223E42;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "DM Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "17px (1.42)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "IBM Plex Mono", monospace; font-size: 12px; font-weight: 500; line-height: 1.42; letter-spacing: 0.06em; color: #083D44;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透象牙纸毛玻璃顶栏（64px）",
      targetEn: "Ivory Frosted Top Navigation",
      radius: "0px",
      border: "1px solid rgba(8, 61, 68, 0.08)",
      shadow: "none",
      extra: "height: 64px · backdrop-filter: blur(20px)",
      cssSnippet: "height: 64px; background: rgba(252, 252, 248, 0.92); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(8, 61, 68, 0.08);"
    },
    {
      targetZh: "深松青圆角科研主按钮（Try now）",
      targetEn: "Deep Pine Teal Primary CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px · bg: #083D44 · ink: #FCFCF8",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 8px; background: #083D44; color: #FCFCF8; font-weight: 500;"
    },
    {
      targetZh: "淡鼠尾草绿文献工作流卡片",
      targetEn: "Soft Sage Research Workflow Card",
      radius: "16px",
      border: "1px solid #DCE4E2",
      shadow: "none",
      extra: "padding: 32px · bg: #F3F6E4 on #FCFCF8",
      cssSnippet: "padding: 32px; border-radius: 16px; border: 1px solid #DCE4E2; background: #F3F6E4;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深松青主行动按钮",
      targetEn: "Deep Pine Primary CTA",
      restBg: "#083D44",
      restBorder: "#083D44",
      restColor: "#FCFCF8",
      hoverBg: "#0D525B",
      hoverBorder: "#0D525B",
      hoverColor: "#FCFCF8",
      transition: "160ms ease",
      cssSnippet: ".elicit-primary-btn { background: #083D44; color: #FCFCF8; border-radius: 8px; transition: background-color 160ms ease; }\n.elicit-primary-btn:hover { background: #0D525B; }"
    },
    {
      targetZh: "荧光黄绿辅助亮点按钮",
      targetEn: "Chartreuse Highlight Button",
      restBg: "#D5F97A",
      restBorder: "#D5F97A",
      restColor: "#083D44",
      hoverBg: "#C5EC64",
      hoverBorder: "#C5EC64",
      hoverColor: "#083D44",
      transition: "160ms ease",
      cssSnippet: ".elicit-lime-btn { background: #D5F97A; color: #083D44; border-radius: 8px; transition: background-color 160ms ease; }\n.elicit-lime-btn:hover { background: #C5EC64; }"
    }
  ]
};
