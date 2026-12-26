import type { CatalogScrapedData } from "@/core/design-md";

export const onxmapsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "900px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.onxmaps.com/",
      desktopImg: "/catalog/onxmaps/pages/home-desktop.webp",
      mobileImg: "/catalog/onxmaps/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑地形图双栏首屏",
          nameEn: "Dark Terrain Map Hero",
          layoutZh: "暗底左文右图",
          layoutEn: "Dark Split Hero",
          noteZh: "顶部黑条产品矩阵与主导航合一，下方在深炭黑（#111111）画布左侧列出四大户外分支标识（Hunt/Offroad/Backcountry/Fish），右侧叠放高饱和离线地形手机界面。",
          noteEn: "Combined sub-brand switcher bar and dark #111111 hero framing four pursuit links left beside a crisp offline topographic app mockup right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 12.52 },
            mobile: { topPct: 0, heightPct: 5.5 }
          }
        },
        {
          index: "02",
          nameZh: "户外活动分类切换卡",
          nameEn: "Powering Pursuits Tabs",
          layoutZh: "标签加图文卡",
          layoutEn: "Tabs + Card",
          noteZh: "在 #F4F4F4 浅灰白底上通过红色下划线水平标签切换 7 大场景，主体卡片并置越野实拍与醒目橙色/黑色双按钮。",
          noteEn: "#F4F4F4 band offering a 7-tab pursuit bar paired with rugged off-road photography and crisp dual Learn More / Buy CTAs.",
          bounds: {
            desktop: { topPct: 12.52, heightPct: 9.46 },
            mobile: { topPct: 5.5, heightPct: 12.5 }
          }
        },
        {
          index: "03",
          nameZh: "暗林环保公益宣言带",
          nameEn: "Protect Adventure Banner",
          layoutZh: "左徽章右实景",
          layoutEn: "Mission Banner",
          noteZh: "深林绿灰遮罩叠置白色公益盾徽与土地保护使命文案，右侧呈现真实志愿者修路作业场景。",
          noteEn: "Dark forested banner combining the white conservation shield mark and land-access mission copy beside trail stewardship photography.",
          bounds: {
            desktop: { topPct: 21.98, heightPct: 9.98 },
            mobile: { topPct: 18.0, heightPct: 7.3 }
          }
        },
        {
          index: "04",
          nameZh: "最新资讯五列竖卡墙",
          nameEn: "The Latest Editorial Strip",
          layoutZh: "五列竖图卡",
          layoutEn: "5-Col Stories",
          noteZh: "无多余边框的 5 列满幅竖图资讯卡配合底部深色渐变与清晰粗体白字标题，快速导流户外更新报道。",
          noteEn: "Five borderless vertical editorial cards layered with bottom dark scrims and bold white headlines covering product and field news.",
          bounds: {
            desktop: { topPct: 31.96, heightPct: 10.66 },
            mobile: { topPct: 25.3, heightPct: 23.5 }
          }
        },
        {
          index: "05",
          nameZh: "暗调实时支持横幅",
          nameEn: "Support When You Need It",
          layoutZh: "居中暗横幅",
          layoutEn: "Centered Banner",
          noteZh: "暗化户外用户实拍铺底，居中排布高对比 900 字重白字标题与 Search / Get Help 双操作钮。",
          noteEn: "Darkened field portrait backdrop supporting centered bold white support copy and dual search/help CTAs.",
          bounds: {
            desktop: { topPct: 42.62, heightPct: 8.79 },
            mobile: { topPct: 48.8, heightPct: 5.5 }
          }
        },
        {
          index: "06",
          nameZh: "用户评价图文交替长卷",
          nameEn: "onX Reviews Zigzag",
          layoutZh: "交替图文评",
          layoutEn: "Review Zigzag",
          noteZh: "按 Hunt、Backcountry、Offroad、Fish 四条产品线分别以橙/蓝/绿语义主色按钮呈现真人故事与实景应用界面。",
          noteEn: "Alternating testimonial bands color-coded per product line (orange, blue, amber, green) pairing real user quotes with phone UI.",
          bounds: {
            desktop: { topPct: 51.41, heightPct: 43.76 },
            mobile: { topPct: 54.3, heightPct: 40.54 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑多栏生态页脚",
          nameEn: "Obsidian Ecosystem Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #111111 深炭黑底板收拢公司、商业合作、四款 App 链接、社媒矩阵与隐私版权信息。",
          noteEn: "Full-bleed #111111 footer organizing company links, business solutions, app downloads, social icons, and privacy terms.",
          bounds: {
            desktop: { topPct: 95.17, heightPct: 4.83 },
            mobile: { topPct: 94.84, heightPct: 5.16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "onxmaps-sec-01",
      index: "01",
      nameZh: "暗黑地形图首屏与产品矩阵",
      nameEn: "Dark Map Hero & App Matrix",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/onxmaps/sections/01-div.webp",
      noteZh: "顶部产品切换黑条衔接粗粝户外首屏，右侧卫星等高线图界视觉冲击极强。",
      noteEn: "Dual-tier dark utility header and bold outdoor hero anchored by a vivid offline topographic map mockup."
    },
    {
      id: "onxmaps-sec-02",
      index: "02",
      nameZh: "户外场景标签与越野推荐卡",
      nameEn: "Pursuit Tabs & Offroad Card",
      selector: "<section>",
      bbox: "1440 × 635px (y: 840px)",
      img: "/catalog/onxmaps/sections/02-pursuits.webp",
      noteZh: "浅灰画布高亮 7 类户外标签，配合 5px 硬朗圆角黑/橙双按钮清晰引导下载。",
      noteEn: "Light-gray band pairing 7 activity tabs with off-road photography and crisp 5px-radius dual action buttons."
    },
    {
      id: "onxmaps-sec-03",
      index: "03",
      nameZh: "土地保护与公益行动横幅",
      nameEn: "Conservation Mission Banner",
      selector: "<section>",
      bbox: "1440 × 625px (y: 1520px)",
      img: "/catalog/onxmaps/sections/03-protect.webp",
      noteZh: "深墨绿摄影叠层凸显白色盾牌徽标与 2025 影响力报告入口。",
      noteEn: "Deep forested banner pairing the conservation shield icon with stark white report CTAs."
    },
    {
      id: "onxmaps-sec-04",
      index: "04",
      nameZh: "五列竖幅户外资讯报道栏",
      nameEn: "5-Col Outdoor Stories Grid",
      selector: "<section>",
      bbox: "1440 × 695px (y: 2165px)",
      img: "/catalog/onxmaps/sections/04-latest.webp",
      noteZh: "5 张无框纪实摄影竖卡以底部黑遮罩确保粗体白字在任意画面下锐利可读。",
      noteEn: "Borderless five-column editorial photography strip using dark bottom scrims for bold white headlines."
    },
    {
      id: "onxmaps-sec-05",
      index: "05",
      nameZh: "分线语义色用户评价卡片",
      nameEn: "Color-Coded Review Showcase",
      selector: "<section>",
      bbox: "1440 × 745px (y: 3510px)",
      img: "/catalog/onxmaps/sections/05-reviews.webp",
      noteZh: "以橙红（#FF3300）对应 Hunt 线，左实景地图手机、右真实引言打造高信任度评价块。",
      noteEn: "Pairs a crisp field-tested phone map screen with Hunt orange (#FF3300) semantic accents and real quotes."
    },
    {
      id: "onxmaps-sec-06",
      index: "06",
      nameZh: "深炭黑多栏生态底部页脚",
      nameEn: "Dark Ecosystem Footer",
      selector: "<footer>",
      bbox: "1440 × 324px (y: 6387px)",
      img: "/catalog/onxmaps/sections/06-footer.webp",
      noteZh: "紧凑 324px 黑底网格完整收拢四款户外应用、商家合作及合规入口。",
      noteEn: "Compact 324px dark footer organizing company links, app ecosystem, social channels, and legal policies."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白内容主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas-light",
      hex: "#FFFFFF",
      share: "32.5%"
    },
    {
      roleZh: "深炭黑首屏与页脚底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#111111",
      share: "19.4%"
    },
    {
      roleZh: "石墨黑主按钮与边框",
      roleEn: "Graphite Surface",
      cssVar: "--brand-surface",
      hex: "#222222",
      share: "18.7%"
    },
    {
      roleZh: "浅灰雾场景切换底色",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-mist",
      hex: "#F4F4F4",
      share: "18.6%"
    },
    {
      roleZh: "Backcountry 蓝语义色",
      roleEn: "Backcountry Blue",
      cssVar: "--brand-blue",
      hex: "#087AFF",
      share: "1.1%"
    },
    {
      roleZh: "Offroad 琥珀橙主色",
      roleEn: "Offroad Amber",
      cssVar: "--brand-amber",
      hex: "#FF9F0E",
      share: "1.1%"
    },
    {
      roleZh: "Hunt 信号橙红主色",
      roleEn: "Hunt Signal Orange",
      cssVar: "--brand-orange",
      hex: "#FF3300",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Atlas Grotesk Web",
      freeAlternative: "Archivo",
      size: "40px",
      weight: "900",
      lineHeight: "48px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 40px; font-weight: 900; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Atlas Grotesk Web",
      freeAlternative: "Archivo",
      size: "32px",
      weight: "900",
      lineHeight: "38.4px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 32px; font-weight: 900; line-height: 1.2; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Atlas Grotesk Web",
      freeAlternative: "Archivo",
      size: "24px",
      weight: "900",
      lineHeight: "28.8px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 24px; font-weight: 900; line-height: 1.2; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "19.2px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 12px; font-weight: 400; line-height: 1.6; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "硬朗石墨黑双描边按钮",
      targetEn: "Rugged Graphite Button",
      radius: "5px",
      border: "2px solid #222222",
      shadow: "none",
      extra: "height: 47px · padding: 0 24px · bg #222222",
      cssSnippet:
        "height: 47px; padding: 0 24px; border-radius: 5px; background: #222222; color: #FFFFFF; border: 2px solid #222222; transition: background-color 0.25s ease-in-out;"
    },
    {
      targetZh: "五列无框纪实竖图卡",
      targetEn: "Borderless Story Card",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "bottom dark scrim gradient · white bold title",
      cssSnippet:
        "border-radius: 4px; overflow: hidden; border: none; box-shadow: none;"
    },
    {
      targetZh: "单色产品线边框标识",
      targetEn: "Product-Line Accent Rule",
      radius: "0px",
      border: "2px solid #FF9F0E",
      shadow: "none",
      extra: "semantic hue per app (#FF3300 / #FF9F0E / #087AFF)",
      cssSnippet:
        "border-bottom: 2px solid #FF9F0E; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "石墨黑主操作按钮",
      targetEn: "Graphite Primary CTA",
      restBg: "#222222",
      restBorder: "#222222",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FFFFFF",
      transition: "250ms ease-in-out",
      cssSnippet:
        ".onx-btn { background: #222222; color: #FFFFFF; border: 2px solid #222222; border-radius: 5px; transition: background-color 250ms ease-in-out; }\n.onx-btn:hover { background: #000000; border-color: #000000; }"
    },
    {
      targetZh: "越野琥珀橙语义主钮",
      targetEn: "Offroad Amber Action",
      restBg: "#FF9F0E",
      restBorder: "#FF9F0E",
      restColor: "#111111",
      hoverBg: "#FFB542",
      hoverBorder: "#FFB542",
      hoverColor: "#111111",
      transition: "200ms ease",
      cssSnippet:
        ".onx-amber { background: #FF9F0E; color: #111111; border-radius: 5px; transition: background-color 200ms ease; }\n.onx-amber:hover { background: #FFB542; }"
    }
  ]
};
