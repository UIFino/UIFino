import type { CatalogScrapedData } from "@/core/design-md";

export const transitAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://transitapp.com/",
      desktopImg: "/catalog/transit-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/transit-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮品牌顶栏",
          nameEn: "Floating Brand Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高约 72px，左置 Transit 绿底波形标与字标，中列产品、机构与博客导航，右置下载入口。",
          noteEn: "Measured ~72px bar with the Transit squiggle wordmark on the left, clean centered links, and language picker on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "天蓝城市插画首屏",
          nameEn: "Sky City Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "高对比深松绿（#12452B）72px 粗体主标配翡翠绿胶囊下载钮，下方手绘公交骑行城市街景横幅铺展。",
          noteEn: "Deep pine (#12452B) 72px ExtraBold headline and emerald pill download CTA framed above an illustrated car-free cityscape.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 8.48 },
            mobile: { topPct: 0.52, heightPct: 5.98 }
          }
        },
        {
          index: "03",
          nameZh: "深翠绿实时公交大卡",
          nameEn: "Emerald Live Transit Card",
          layoutZh: "左右分栏卡",
          layoutEn: "Split Feature",
          noteZh: "饱和深绿（#1B6539）大圆角画布左列大字卖点，右列高饱和线路徽标与实时到站倒计时手机界面。",
          noteEn: "Saturated forest-green (#1B6539) rounded panel pairing crisp white display copy with vivid route-badge countdown screens.",
          bounds: {
            desktop: { topPct: 9.2, heightPct: 10.3 },
            mobile: { topPct: 6.5, heightPct: 21.5 }
          }
        },
        {
          index: "04",
          nameZh: "明黄社区众包板块",
          nameEn: "Sunny Crowdsource Band",
          layoutZh: "全幅色块卡",
          layoutEn: "Color Block Band",
          noteZh: "明亮黄底圆角区块展示 GO 众包导航与乘客头像徽章，下方衔接暖橙公交机构合作大卡。",
          noteEn: "Warm yellow rounded card highlighting GO crowdsourced tracking and rider avatars, stepping into an orange agency partner block.",
          bounds: {
            desktop: { topPct: 19.5, heightPct: 17.5 },
            mobile: { topPct: 28, heightPct: 11.5 }
          }
        },
        {
          index: "05",
          nameZh: "紫粉城市口号与证言",
          nameEn: "City Carousel & Reviews",
          layoutZh: "图文流排布",
          layoutEn: "Story & Grid",
          noteZh: "紫红（#A800B0）城市轮播与星级用户评价横列呈现，衔接 220+ 公交机构合作徽标墙与数据背书。",
          noteEn: "Magenta (#A800B0) city showcase and star-rating testimonials flowing into the 220+ transit agency partner logo matrix.",
          bounds: {
            desktop: { topPct: 37, heightPct: 34 },
            mobile: { topPct: 39.5, heightPct: 35.5 }
          }
        },
        {
          index: "06",
          nameZh: "愿景插画与媒体报道",
          nameEn: "Vision & Press Cards",
          layoutZh: "图文接三列",
          layoutEn: "Split + Press",
          noteZh: "温暖杏白底（#FDF5F2）展示无车城市愿景摄影与媒体评论卡片，底部以双平台下载大标收束。",
          noteEn: "Soft blush canvas (#FDF5F2) pairing editorial city photography, press review cards, and dual store download badges.",
          bounds: {
            desktop: { topPct: 71, heightPct: 22.68 },
            mobile: { topPct: 75, heightPct: 18.36 }
          }
        },
        {
          index: "07",
          nameZh: "杏粉订阅与多列页脚",
          nameEn: "Newsletter & Footer",
          layoutZh: "订阅接四列",
          layoutEn: "Form + 4-Col",
          noteZh: "实测高 636px，浅杏粉（#FFEEE6）圆角页脚集成邮件订阅输入栏与帮助、机构、关于、合作四组导航。",
          noteEn: "Measured 636px peach-tinted (#FFEEE6) rounded footer combining the newsletter signup bar with a 4-column directory.",
          bounds: {
            desktop: { topPct: 93.68, heightPct: 6.32 },
            mobile: { topPct: 93.36, heightPct: 6.64 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "天蓝插画首屏",
      nameEn: "Illustrated City Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/transit-app/sections/01-header.webp",
      noteZh: "深松绿 72px 超粗主标搭配翡翠绿胶囊按钮与手绘公交街景，瞬间建立轻快亲民的公共交通品牌印象。",
      noteEn: "72px deep-pine ExtraBold headline with emerald download pill over a playful illustrated street scene celebrating car-free transit."
    },
    {
      id: "live-buses",
      index: "02",
      nameZh: "深绿实时公交大卡",
      nameEn: "Live Bus Route Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 925px)",
      img: "/catalog/transit-app/sections/02-buses.webp",
      noteZh: "饱和深翠绿圆角卡片内嵌真实公交线路倒计时 UI，用清晰高饱和色标模拟地铁站牌视觉系统。",
      noteEn: "Rich forest-green rounded block framing live route countdown mobile mockups with bold color-coded transit line badges."
    },
    {
      id: "community",
      index: "03",
      nameZh: "明黄众包社区板块",
      nameEn: "Crowdsourced GO Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1960px)",
      img: "/catalog/transit-app/sections/03-community.webp",
      noteZh: "明快向日葵黄大块背景配合生动贴纸式通勤插画，将实时众包位置共享概念转化为温暖有趣的故事语言。",
      noteEn: "Bright sunflower-yellow rounded chapter with playful commuter illustrations turning crowdsourced tracking into warm brand storytelling."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "浅杏订阅与多列页脚",
      nameEn: "Peach Newsletter Footer",
      selector: "<footer>",
      bbox: "1440 × 636px (y: 9420px)",
      img: "/catalog/transit-app/sections/04-footer.webp",
      noteZh: "低饱和浅杏粉（#FFEEE6）收口页脚承载邮件订阅表单、应用商店下载与四列清晰站点导航。",
      noteEn: "Soft peach-blush (#FFEEE6) closing footer housing the newsletter form, app store buttons, and clean 4-column sitemap."
    }
  ],
  measuredColors: [
    { roleZh: "主画布底色", roleEn: "Canvas Warm White", cssVar: "--canvas", hex: "#FDF5F2", share: "74.2%" },
    { roleZh: "次级杏粉容器", roleEn: "Peach Surface", cssVar: "--surface", hex: "#FFEEE6", share: "22.0%" },
    { roleZh: "纯净卡片底", roleEn: "Pure Card White", cssVar: "--elevated", hex: "#FFFFFF", share: "3.3%" },
    { roleZh: "品牌主绿墨色", roleEn: "Pine Display Ink", cssVar: "--ink", hex: "#12452B", share: "0.5%" },
    { roleZh: "翡翠绿行动钮", roleEn: "Transit Emerald CTA", cssVar: "--accent", hex: "#27A559", share: "0.5%" },
    { roleZh: "深森绿专题卡", roleEn: "Forest Showcase", cssVar: "--forest", hex: "#1B6539", share: "0.5%" },
    { roleZh: "紫红路线强调", roleEn: "Magenta Line Accent", cssVar: "--magenta", hex: "#A800B0", share: "0.5%" },
    { roleZh: "薄荷浅绿底", roleEn: "Mint Highlight", cssVar: "--mint", hex: "#CFFAE7", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "800",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 72px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; color: #12452B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "800",
      lineHeight: "60px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 60px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; color: #F9F9FA;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "800",
      lineHeight: "48px (1.20)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 40px; font-weight: 800; line-height: 1.2; letter-spacing: -0.01em; color: #12452B;'
    },
    {
      level: "Route Badge Meta",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "700",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 700; line-height: 1.33; color: #073149;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翡翠绿胶囊下载按钮（Download Transit）",
      targetEn: "Emerald Pill Download CTA",
      radius: "32px",
      border: "0px none",
      shadow: "none",
      extra: "height: 56px · padding: 0 24px · bg: #27A559",
      cssSnippet: "height: 56px; padding: 0 24px; border-radius: 32px; background: #27A559; color: #FFFFFF; font-weight: 700;"
    },
    {
      targetZh: "全幅高饱和色块功能大卡",
      targetEn: "Saturated Feature Showcase Card",
      radius: "32px",
      border: "0px none",
      shadow: "none",
      extra: "padding: 56px · max-width: 1280px",
      cssSnippet: "max-width: 1280px; padding: 56px; border-radius: 32px; background: #1B6539; color: #FFFFFF;"
    },
    {
      targetZh: "浅杏粉圆角页脚容器",
      targetEn: "Peach Rounded Footer Container",
      radius: "32px",
      border: "0px none",
      shadow: "none",
      extra: "height: 636px · bg: #FFEEE6",
      cssSnippet: "min-height: 636px; border-radius: 32px; background: #FFEEE6; padding: 64px 48px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翡翠绿胶囊主按钮",
      targetEn: "Emerald Primary Pill CTA",
      restBg: "#27A559",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1B6539",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".transit-cta { background: #27A559; color: #FFFFFF; border-radius: 32px; transition: background-color 180ms ease, transform 180ms ease; }\n.transit-cta:hover { background: #1B6539; transform: translateY(-1px); }"
    },
    {
      targetZh: "浅底描边路线导航链接",
      targetEn: "Blush Surface Route Link",
      restBg: "#FFFFFF",
      restBorder: "#E8DDD6",
      restColor: "#12452B",
      hoverBg: "#CFFAE7",
      hoverBorder: "#27A559",
      hoverColor: "#12452B",
      transition: "160ms ease",
      cssSnippet: ".transit-chip { background: #FFFFFF; border: 1px solid #E8DDD6; color: #12452B; transition: all 160ms ease; }\n.transit-chip:hover { background: #CFFAE7; border-color: #27A559; }"
    }
  ]
};
