import type { CatalogScrapedData } from "@/core/design-md";

export const zipHqScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ziphq.com/",
      desktopImg: "/catalog/zip-hq/pages/home-desktop.jpg",
      mobileImg: "/catalog/zip-hq/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨皇室紫单行顶栏",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 顶部结构整合通告条与 Zip 白色字标导航栏，右侧克制放置登录与演示按钮。",
          noteEn: "72px dark-indigo navigation header carrying the Zip wordmark left, menus center, and crisp actions right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "电紫采购首屏与工作台",
          nameEn: "Electric Indigo Hero Stage",
          layoutZh: "大字加界面",
          layoutEn: "Hero + App Mock",
          noteZh: "高饱和皇室紫（#2F15C9）全幅托底 68px 紧凑白色大标题，嵌套白底采购流程卡片与 Gartner 背书条。",
          noteEn: "Full-bleed electric indigo (#2F15C9) hero behind a tight 68px white headline and crisp intake-to-pay UI.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 13.85 },
            mobile: { topPct: 0.58, heightPct: 13.42 }
          }
        },
        {
          index: "03",
          nameZh: "编排工作流与标杆案例",
          nameEn: "Orchestration & OpenAI Case",
          layoutZh: "模块加证言",
          layoutEn: "Flows + Case",
          noteZh: "纯净白画布展示从申请到支付全链路卡片、OpenAI 客户实证及百亿级平台指标数字。",
          noteEn: "Clean white bands detailing intake-to-pay orchestration, OpenAI customer proof, and tabular KPI scale.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 37.5 },
            mobile: { topPct: 14.0, heightPct: 38.0 }
          }
        },
        {
          index: "04",
          nameZh: "统一平台与投资回报展板",
          nameEn: "Platform & ROI Telemetry",
          layoutZh: "大字指标墙",
          layoutEn: "KPI + Stories",
          noteZh: "暖灰（#F4F3F2）与冰蓝（#E2ECFF）浅底交替呈现 386% ROI 大号统计数字、行业报告与审计安全模块。",
          noteEn: "Warm stone (#F4F3F2) and ice-blue (#E2ECFF) bands highlighting 386% ROI figures, reports, and audit readiness.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 34.0 },
            mobile: { topPct: 52.0, heightPct: 32.0 }
          }
        },
        {
          index: "05",
          nameZh: "纯黑五列站点地图页脚",
          nameEn: "Pitch-Black 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "高对比纯黑底板配清晰五列白色目录索引与醒目 Zip 品牌字标收尾。",
          noteEn: "Stark black footer closing with a disciplined 5-column directory and bold white Zip wordmark.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zip-hq-sec-01",
      index: "01",
      nameZh: "皇室电紫采购首屏带",
      nameEn: "Electric Indigo Hero Band",
      selector: "<section>",
      bbox: "1440 × 446px (y: 0px)",
      img: "/catalog/zip-hq/sections/01-section.webp",
      noteZh: "标志性 #2F15C9 电紫底面配 68px 白色紧排大标题与极简 5px 圆角按钮。",
      noteEn: "Signature #2F15C9 indigo canvas framing 68px white typography and sharp 5px actions."
    },
    {
      id: "zip-hq-sec-02",
      index: "02",
      nameZh: "客户徽标墙与权威报告",
      nameEn: "Logo Wall & Gartner Callout",
      selector: "<div>",
      bbox: "1440 × 840px (y: 446px)",
      img: "/catalog/zip-hq/sections/02-div.webp",
      noteZh: "纯白底面等距陈列 OpenAI、Uber、Anthropic 等企业标志并突出 2026 Gartner 领导者背书。",
      noteEn: "Clean white band displaying monochrome enterprise logos and Gartner® leadership callout."
    },
    {
      id: "zip-hq-sec-03",
      index: "03",
      nameZh: "申请到付款全链路编排",
      nameEn: "Intake-to-Pay Flow Grid",
      selector: "<section>",
      bbox: "1440 × 1547px (y: 1601px)",
      img: "/catalog/zip-hq/sections/03-orchestration.webp",
      noteZh: "暖石浅灰（#F4F3F2）模块卡片分层呈现采购审批、开票与供应商风控界面。",
      noteEn: "Warm stone (#F4F3F2) tiles visualizing intake, approvals, invoicing, and vendor risk."
    },
    {
      id: "zip-hq-sec-04",
      index: "04",
      nameZh: "客户证言与百亿指标板",
      nameEn: "Customer Proof & KPI Scale",
      selector: "<section>",
      bbox: "1440 × 1547px (y: 3756px)",
      img: "/catalog/zip-hq/sections/04-metrics.webp",
      noteZh: "大号电紫等宽感数值直观展现 $10.5B 节约与万亿级管理支出规模。",
      noteEn: "High-impact indigo metrics quantifying $10.5B savings and $1T managed spend."
    },
    {
      id: "zip-hq-sec-05",
      index: "05",
      nameZh: "纯黑五列导航目录页脚",
      nameEn: "Dark 5-Column Brand Footer",
      selector: "<footer>",
      bbox: "1440 × 1547px (y: 9501px)",
      img: "/catalog/zip-hq/sections/05-footer.webp",
      noteZh: "纯黑底色形成强劲视觉收口，五列目录与白色品牌标保持极高辨识度。",
      noteEn: "High-contrast black footer anchoring sitemap navigation and the white Zip lockup."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "86.8%" },
    { roleZh: "暖石浅灰模块底", roleEn: "Warm Stone Surface", cssVar: "--brand-surface", hex: "#F4F3F2", share: "11.3%" },
    { roleZh: "淡冰蓝过渡横带", roleEn: "Ice-Blue Soft Wash", cssVar: "--brand-ice", hex: "#E2ECFF", share: "1.4%" },
    { roleZh: "石墨深灰正文色", roleEn: "Deep Charcoal Ink", cssVar: "--brand-ink", hex: "#272326", share: "0.2%" },
    { roleZh: "皇室电紫品牌主色", roleEn: "Electric Indigo Accent", cssVar: "--brand-accent", hex: "#2F15C9", share: "0.2%" },
    { roleZh: "中灰辅助说明文字", roleEn: "Neutral Muted Gray", cssVar: "--brand-muted", hex: "#595857", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Riformall",
      freeAlternative: "Plus Jakarta Sans",
      size: "68px",
      weight: "500",
      lineHeight: "71.4px (1.05)",
      tracking: "-2.04px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 68px; font-weight: 500; line-height: 1.05; letter-spacing: -0.03em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Riformall",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "42px (1.17)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.17; letter-spacing: -0.02em; color: #272326;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Riformall",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "500",
      lineHeight: "32px (1.33)",
      tracking: "-0.48px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.33; letter-spacing: -0.02em; color: #2F15C9;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Riformall",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "-0.18px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; color: #272326;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电紫直角微圆按钮",
      targetEn: "Indigo Primary Button",
      radius: "5px",
      border: "1px solid #2F15C9",
      shadow: "none",
      extra: "height: 48px · padding: 0 20px · bg: #2F15C9",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 5px; background: #2F15C9; border: 1px solid #2F15C9; color: #FFFFFF;"
    },
    {
      targetZh: "暖石浅灰功能卡片",
      targetEn: "Warm Stone Tile",
      radius: "8px",
      border: "1px solid #E5E3E1",
      shadow: "none",
      extra: "bg: #F4F3F2 / #FFFFFF",
      cssSnippet: "background: #F4F3F2; border: 1px solid #E5E3E1; border-radius: 8px;"
    },
    {
      targetZh: "冰蓝报表强调横带",
      targetEn: "Ice-Blue Promo Strip",
      radius: "8px",
      border: "1px solid #2F15C9",
      shadow: "none",
      extra: "bg: #E2ECFF · color: #272326",
      cssSnippet: "background: #E2ECFF; border: 1px solid #2F15C9; border-radius: 8px; color: #272326;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇室电紫主按钮",
      targetEn: "Indigo Primary CTA",
      restBg: "#2F15C9",
      restBorder: "#2F15C9",
      restColor: "#FFFFFF",
      hoverBg: "#230EA0",
      hoverBorder: "#230EA0",
      hoverColor: "#FFFFFF",
      transition: "300ms ease",
      cssSnippet: ".zip-btn { background: #2F15C9; color: #FFFFFF; border-radius: 5px; transition: background-color 300ms ease; }\n.zip-btn:hover { background: #230EA0; }"
    },
    {
      targetZh: "线框次级导航按钮",
      targetEn: "Outline Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#2F15C9",
      restColor: "#2F15C9",
      hoverBg: "#E2ECFF",
      hoverBorder: "#2F15C9",
      hoverColor: "#230EA0",
      transition: "250ms ease",
      cssSnippet: ".zip-outline { background: #FFFFFF; border: 1px solid #2F15C9; color: #2F15C9; border-radius: 5px; transition: all 250ms ease; }\n.zip-outline:hover { background: #E2ECFF; color: #230EA0; }"
    }
  ]
};
