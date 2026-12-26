import type { CatalogScrapedData } from "@/core/design-md";

export const zoteroScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1202px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.zotero.org/",
      desktopImg: "/catalog/zotero/pages/home-desktop.webp",
      mobileImg: "/catalog/zotero/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简学术顶栏",
          nameEn: "Clean Research Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 96px（移动 147px 含导航换行），纯白底板左置 Zotero 字标，右配蓝色（#0069E0）存储升级按钮。",
          noteEn: "96px desktop (147px mobile stacked) #FFFFFF bar carrying the Zotero wordmark left and a compact #0069E0 utility button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.83 },
            mobile: { topPct: 0, heightPct: 2.35 }
          }
        },
        {
          index: "02",
          nameZh: "深石板英雄区与客户端截图",
          nameEn: "Slate Hero & Desktop Preview",
          layoutZh: "深底加图景",
          layoutEn: "Hero + App UI",
          noteZh: "60px 纤细 Avenir 主标压于深灰蓝（#2C3038）舞台，搭配绯红（#CC2936）下载按钮与完整文献管理桌面应用窗口。",
          noteEn: "Light-weight 60px grotesque hero over #2C3038 slate paired with a #CC2936 Download button and desktop library window.",
          bounds: {
            desktop: { topPct: 1.83, heightPct: 27.11 },
            mobile: { topPct: 2.35, heightPct: 18.01 }
          }
        },
        {
          index: "03",
          nameZh: "六步科研工作流交替展",
          nameEn: "Research Workflow Rows",
          layoutZh: "交替双栏流",
          layoutEn: "Alternating Splits",
          noteZh: "纯净白底清晰拆解一键采集、分类整理、引用排版、云端同步、团队协作与开源隐私六大核心优势。",
          noteEn: "Alternating crisp white rows walking through Collect, Organize, Cite, Sync, Collaborate, and Open-Source Trust.",
          bounds: {
            desktop: { topPct: 28.94, heightPct: 60.76 },
            mobile: { topPct: 20.36, heightPct: 62.73 }
          }
        },
        {
          index: "04",
          nameZh: "尾屏下载与开源版权页脚",
          nameEn: "Download Band & Dark Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "绯红下载引导平滑衔接深炭黑多栏开源项目导航与 Digital Scholar 版权声明。",
          noteEn: "Final crimson Download strip anchored by a calm dark multi-column open-source sitemap footer.",
          bounds: {
            desktop: { topPct: 89.7, heightPct: 10.3 },
            mobile: { topPct: 83.09, heightPct: 16.91 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zt-sec-01",
      index: "01",
      nameZh: "纯白轻量工具导航栏",
      nameEn: "Minimal White Top Bar",
      selector: "<header>",
      bbox: "1440 × 96px (y: 0px)",
      img: "/catalog/zotero/sections/01-header.webp",
      noteZh: "96px 干净白底整齐排列文档、论坛、插件与蓝色账号入口。",
      noteEn: "96px calm white navigation bar housing docs, forums, plugins, and the #0069E0 upgrade action."
    },
    {
      id: "zt-sec-02",
      index: "02",
      nameZh: "深石板个人科研助手首屏",
      nameEn: "Slate Research Hero",
      selector: "<section>",
      bbox: "1440 × 580px (y: 96px)",
      img: "/catalog/zotero/sections/02-section.webp",
      noteZh: "60px 纤细白字与醒目 #CC2936 绯红下载按钮极具经典开源工具辨识度。",
      noteEn: "Airy 60px light white display paired with the unmistakable #CC2936 Download button."
    },
    {
      id: "zt-sec-03",
      index: "03",
      nameZh: "桌面文献管理窗口特写",
      nameEn: "Desktop App Window Preview",
      selector: "<section>",
      bbox: "1440 × 839px (y: 676px)",
      img: "/catalog/zotero/sections/03-section.webp",
      noteZh: "完整展示高信息密度的真实文献树、标签栏与 PDF 阅读界面。",
      noteEn: "Crisp full-resolution screenshot highlighting collections, metadata, and PDF annotations."
    },
    {
      id: "zt-sec-04",
      index: "04",
      nameZh: "一键采集功能图文分栏",
      nameEn: "Collect With a Click Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1515px)",
      img: "/catalog/zotero/sections/04-section.webp",
      noteZh: "大留白白底突出简洁插画与精准说明，零营销冗余。",
      noteEn: "Generous open whitespace spotlighting crisp prose and practical browser-extension imagery."
    },
    {
      id: "zt-sec-05",
      index: "05",
      nameZh: "选型对比轻提示横幅",
      nameEn: "Guidance Link Strip",
      selector: "<section>",
      bbox: "1440 × 178px (y: 4696px)",
      img: "/catalog/zotero/sections/05-section.webp",
      noteZh: "轻量化细线文字引导帮助新学者快速选定适用版本。",
      noteEn: "Quiet horizontal helper band guiding researchers toward the right workflow."
    },
    {
      id: "zt-sec-06",
      index: "06",
      nameZh: "底部绯红下载行动条",
      nameEn: "Closing Download Strip",
      selector: "<section>",
      bbox: "1440 × 145px (y: 4874px)",
      img: "/catalog/zotero/sections/06-section.webp",
      noteZh: "精简一行收尾标语配清晰绯红按钮完成转化闭环。",
      noteEn: "Crisp single-row callout pairing friendly display type with the final #CC2936 button."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白阅读主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--zt-canvas",
      hex: "#FFFFFF",
      share: "82.7%"
    },
    {
      roleZh: "深石板首屏与页脚",
      roleEn: "Slate Hero Surface",
      cssVar: "--zt-slate",
      hex: "#2C3038",
      share: "17.0%"
    },
    {
      roleZh: "标志绯红下载主色",
      roleEn: "Zotero Crimson Accent",
      cssVar: "--zt-red",
      hex: "#CC2936",
      share: "0.5%"
    },
    {
      roleZh: "学术亮蓝辅助按钮",
      roleEn: "Utility Cobalt Blue",
      cssVar: "--zt-blue",
      hex: "#0069E0",
      share: "0.5%"
    },
    {
      roleZh: "深炭灰正文主墨色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--zt-ink",
      hex: "#222222",
      share: "0.5%"
    },
    {
      roleZh: "浅灰极简分割边框",
      roleEn: "Soft Hairline Border",
      cssVar: "--zt-border",
      hex: "#E6E6E6",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "AvenirNextLTPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "300",
      lineHeight: "66px (1.10)",
      tracking: "-0.035em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 300; line-height: 1.1; letter-spacing: -0.035em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "AvenirNextLTPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "300",
      lineHeight: "44px (1.10)",
      tracking: "-0.035em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 300; line-height: 1.1; letter-spacing: -0.035em; color: #222222;"
    },
    {
      level: "Body Copy",
      detectedFamily: "AvenirNextLTPro",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "36px (1.50)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.5; color: #595F6A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "绯红主下载实心按钮",
      targetEn: "Crimson Download Button",
      radius: "4px",
      border: "1px solid #CC2936",
      shadow: "none",
      extra: "bg: #CC2936 · ink: #FFFFFF",
      cssSnippet: "background: #CC2936; color: #FFFFFF; border: 1px solid #CC2936; border-radius: 4px; padding: 12px 28px; font-weight: 600;"
    },
    {
      targetZh: "蓝色顶部工具升级按钮",
      targetEn: "Blue Utility Button",
      radius: "3px",
      border: "1px solid #0069E0",
      shadow: "none",
      extra: "height: 32px · bg: #0069E0 · ink: #FFFFFF",
      cssSnippet: "background: #0069E0; color: #FFFFFF; border: 1px solid #0069E0; border-radius: 3px; height: 32px; padding: 0 12px;"
    },
    {
      targetZh: "经典白底桌面应用截图框",
      targetEn: "App Screenshot Container",
      radius: "6px",
      border: "1px solid #E6E6E6",
      shadow: "0 12px 36px rgba(44, 48, 56, 0.14)",
      extra: "max-w: 1202px · clean bevel",
      cssSnippet: "border-radius: 6px; border: 1px solid #E6E6E6; box-shadow: 0 12px 36px rgba(44,48,56,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "绯红主下载按钮（Download）",
      targetEn: "Crimson Download CTA",
      restBg: "#CC2936",
      restBorder: "#CC2936",
      restColor: "#FFFFFF",
      hoverBg: "#A8202B",
      hoverBorder: "#A8202B",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-in-out",
      cssSnippet: ".zt-btn { background: #CC2936; color: #FFFFFF; border-radius: 4px; transition: background 150ms ease; }\n.zt-btn:hover { background: #A8202B; }"
    },
    {
      targetZh: "蓝色存储升级按钮",
      targetEn: "Blue Utility Link Button",
      restBg: "#0069E0",
      restBorder: "#0069E0",
      restColor: "#FFFFFF",
      hoverBg: "#0053B3",
      hoverBorder: "#0053B3",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-in-out",
      cssSnippet: ".zt-util { background: #0069E0; color: #FFFFFF; border-radius: 3px; transition: background 150ms ease; }\n.zt-util:hover { background: #0053B3; }"
    }
  ]
};
