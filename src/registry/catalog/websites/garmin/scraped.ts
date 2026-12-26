import type { CatalogScrapedData } from "@/core/design-md";

export const garminScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.garmin.com/",
      desktopImg: "/catalog/garmin/pages/home-desktop.webp",
      mobileImg: "/catalog/garmin/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "紧凑白底主导航栏",
          nameEn: "Compact White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "65px 极简白底顶栏搭配 1px #D8D8D8 底线，精准收容字标、业务分类与搜索账户图标。",
          noteEn: "65px crisp white header bordered by `1px #D8D8D8`, organizing wordmark, verticals, and utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.12 },
            mobile: { topPct: 0, heightPct: 1.12 }
          }
        },
        {
          index: "02",
          nameZh: "户外跑表满幅轮播屏",
          nameEn: "Flagship Watch Hero",
          layoutZh: "满幅横幅主屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "冷蓝跑步机实景与硬朗直角描边按钮凸显专业耐力运动仪表基因。",
          noteEn: "High-energy sports photography framed by crisp 0px-radius outlined action buttons.",
          bounds: {
            desktop: { topPct: 2.12, heightPct: 14.82 },
            mobile: { topPct: 1.12, heightPct: 12.21 }
          }
        },
        {
          index: "03",
          nameZh: "重点表款与横向陈列",
          nameEn: "Featured Watch Carousel",
          layoutZh: "横幅加五列款",
          layoutEn: "Banner + 5 Watches",
          noteZh: "高尔夫旗舰表主推带下紧跟白底无框五列腕表实拍横滑橱窗。",
          noteEn: "Dark golf-watch showcase leading directly into a clean borderless five-column hardware strip.",
          bounds: {
            desktop: { topPct: 16.94, heightPct: 19.93 },
            mobile: { topPct: 13.33, heightPct: 10.56 }
          }
        },
        {
          index: "04",
          nameZh: "活动与指南四栏图卡",
          nameEn: "Events & Guide Grid",
          layoutZh: "四列图文导购",
          layoutEn: "4-Col Guide Row",
          noteZh: "白底居中排布选表助手、入门专题、优惠活动与官方商城优势卡片。",
          noteEn: "Centered four-column guide cards connecting watch finders, tutorials, campaigns, and store perks.",
          bounds: {
            desktop: { topPct: 36.87, heightPct: 23.33 },
            mobile: { topPct: 23.89, heightPct: 39.05 }
          }
        },
        {
          index: "05",
          nameZh: "三列最新资讯卡片带",
          nameEn: "Latest News Strip",
          layoutZh: "三列细框资讯",
          layoutEn: "3-Col News Cards",
          noteZh: "极简直角描边卡片整齐陈列品牌发布、健康项目与导航产品动态。",
          noteEn: "Flat rectangular bordered cards summarizing product launches, wellness updates, and press notes.",
          bounds: {
            desktop: { topPct: 60.2, heightPct: 16.77 },
            mobile: { topPct: 62.94, heightPct: 21.98 }
          }
        },
        {
          index: "06",
          nameZh: "居中邮件订阅条",
          nameEn: "Centered Newsletter Bar",
          layoutZh: "浅灰居中表单",
          layoutEn: "Signup Strip",
          noteZh: "简洁黑白表单条引导用户订阅固件更新与新品发布资讯。",
          noteEn: "Sparse monochrome subscription band capturing release notifications and firmware alerts.",
          bounds: {
            desktop: { topPct: 76.97, heightPct: 9.09 },
            mobile: { topPct: 84.92, heightPct: 5.16 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑工业感多列页脚",
          nameEn: "Pure Black Sitemap Footer",
          layoutZh: "黑底四列页脚",
          layoutEn: "Dark Footer",
          noteZh: "#000000 纯黑幕布展开客服、公司、平台与合作四列链接及社交图标。",
          noteEn: "High-contrast #000000 sitemap indexing support, corporate, platform, and partner links.",
          bounds: {
            desktop: { topPct: 86.06, heightPct: 13.94 },
            mobile: { topPct: 90.08, heightPct: 9.92 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "garmin-sec-01",
      index: "01",
      nameZh: "紧凑白底主导航栏",
      nameEn: "Compact Top Navbar",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/garmin/sections/01-header.webp",
      noteZh: "65px 极简白底顶栏配合 1px #D8D8D8 分隔线，清晰归拢六大硬件垂直类目。",
      noteEn: "Sharp 65px utility bar separating hardware verticals with a crisp 1px #D8D8D8 rule."
    },
    {
      id: "garmin-sec-02",
      index: "02",
      nameZh: "旗舰运动表轮播主屏",
      nameEn: "Endurance Hero Banner",
      selector: "<section>",
      bbox: "1440 × 455px (y: 65px)",
      img: "/catalog/garmin/sections/02-section.webp",
      noteZh: "宽幅冷调赛事影像承托硬朗无圆角字标与直角描边按钮。",
      noteEn: "Wide athletic campaign frame punctuated by crisp 0px-radius outlined typography."
    },
    {
      id: "garmin-sec-03",
      index: "03",
      nameZh: "暗调主推表与产品横滑",
      nameEn: "Watch Lineup Strip",
      selector: "<section>",
      bbox: "1440 × 612px (y: 520px)",
      img: "/catalog/garmin/sections/03-section.webp",
      noteZh: "纯黑棚拍表盘特写承接干净白底五列硬件型号横向对比。",
      noteEn: "Studio watch silhouettes cleanly aligned across a stark white horizontal lineup."
    },
    {
      id: "garmin-sec-04",
      index: "04",
      nameZh: "四列场景导购与活动卡",
      nameEn: "Guide & Campaign Grid",
      selector: "<section>",
      bbox: "1440 × 716px (y: 1132px)",
      img: "/catalog/garmin/sections/04-section.webp",
      noteZh: "严格等距的四列图卡有序呈现选购工具、入门教学与直营保障。",
      noteEn: "Uniform four-column grid bundling product finders, onboarding guides, and store benefits."
    },
    {
      id: "garmin-sec-05",
      index: "05",
      nameZh: "三列直角新闻动态区",
      nameEn: "Press & News Row",
      selector: "<section>",
      bbox: "1440 × 515px (y: 1848px)",
      img: "/catalog/garmin/sections/05-section.webp",
      noteZh: "零阴影 0px 直角线框卡片克制罗列最新软硬件发布公告。",
      noteEn: "Shadowless 0px-corner press cards presenting concise launch announcements."
    },
    {
      id: "garmin-sec-06",
      index: "06",
      nameZh: "极简居中订阅表单条",
      nameEn: "Email Signup Band",
      selector: "<section>",
      bbox: "1440 × 279px (y: 2363px)",
      img: "/catalog/garmin/sections/06-section.webp",
      noteZh: "单行输入与纯黑提交箭头图标收束中段内容，无缝过渡黑底页脚。",
      noteEn: "Minimal inline signup input preceding the stark #000000 footer block."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--gm-canvas",
      hex: "#FFFFFF",
      share: "93.3%"
    },
    {
      roleZh: "纯墨黑页脚与按钮色",
      roleEn: "Pure Black Ink & Footer",
      cssVar: "--gm-black",
      hex: "#000000",
      share: "6.6%"
    },
    {
      roleZh: "浅灰细描边与分隔线",
      roleEn: "Crisp Hairline Border",
      cssVar: "--gm-border",
      hex: "#D8D8D8",
      share: "0.1%"
    },
    {
      roleZh: "深炭黑次级标题文字",
      roleEn: "Charcoal Heading Ink",
      cssVar: "--gm-ink",
      hex: "#1A1A1A",
      share: "0.0%"
    },
    {
      roleZh: "中性灰卡片填充底色",
      roleEn: "Neutral Panel Gray",
      cssVar: "--gm-surface",
      hex: "#F4F4F4",
      share: "0.0%"
    },
    {
      roleZh: "冷静说明文字深灰",
      roleEn: "Muted Slate Gray",
      cssVar: "--gm-muted",
      hex: "#595959",
      share: "0.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Superscripts-Oswald",
      freeAlternative: "Archivo",
      size: "40px",
      weight: "400",
      lineHeight: "50px (1.25)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 40px; font-weight: 700; line-height: 1.25; letter-spacing: 0.02em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Superscripts-Oswald",
      freeAlternative: "Archivo",
      size: "20px",
      weight: "400",
      lineHeight: "25px (1.25)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.25; letter-spacing: 0.04em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Superscripts-Roboto",
      freeAlternative: "Inter",
      size: "14.4px",
      weight: "400",
      lineHeight: "21px (1.46)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.46; letter-spacing: 0.04em; color: #000000;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "锐利直角主行动按钮",
      targetEn: "Sharp Rectangular CTA",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · crisp 0px corner",
      cssSnippet:
        "height: 40px; padding: 0 20px; border-radius: 0px; background: #000000; color: #FFFFFF; font-weight: 600; letter-spacing: 0.06em;"
    },
    {
      targetZh: "零阴影细框资讯卡片",
      targetEn: "Hairline News Card",
      radius: "0px",
      border: "1px solid #D8D8D8",
      shadow: "none",
      extra: "flat industrial framing",
      cssSnippet:
        "padding: 20px; border-radius: 0px; border: 1px solid #D8D8D8; background: #FFFFFF; box-shadow: none;"
    },
    {
      targetZh: "直角邮件订阅输入框",
      targetEn: "Square Newsletter Input",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · #FFFFFF fill",
      cssSnippet:
        "height: 40px; padding: 0 12px; border-radius: 0px; border: 1px solid #000000; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "锐利直角主行动按钮",
      targetEn: "Primary Rectangular CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".gm-btn { background: #000000; color: #FFFFFF; border-radius: 0px; transition: background-color 180ms ease; }\n.gm-btn:hover { background: #333333; }"
    },
    {
      targetZh: "零阴影细框资讯卡片",
      targetEn: "Hairline Press Card",
      restBg: "#FFFFFF",
      restBorder: "#D8D8D8",
      restColor: "#000000",
      hoverBg: "#F4F4F4",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "border-color 180ms ease, background-color 180ms ease",
      cssSnippet:
        ".gm-card { background: #FFFFFF; border: 1px solid #D8D8D8; }\n.gm-card:hover { background: #F4F4F4; border-color: #000000; }"
    }
  ]
};
