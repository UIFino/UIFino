import type { CatalogScrapedData } from "@/core/design-md";

export const feverUpScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1326px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://feverup.com/",
      desktopImg: "/catalog/fever-up/pages/home-desktop.webp",
      mobileImg: "/catalog/fever-up/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "城市演艺实景首屏",
          nameEn: "City Experience Hero",
          layoutZh: "满幅搜索屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "透明顶栏叠置夜间演出/足球赛场实景之上，中央突出 48px Montserrat 白字标题与全圆角 Find your city 检索胶囊。",
          noteEn: "Transparent utility bar overlaid on vibrant live-event photography, centering a 48px Montserrat headline and rounded Find your city search pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 18.73 },
            mobile: { topPct: 0, heightPct: 14.36 }
          }
        },
        {
          index: "02",
          nameZh: "保障图标与全球精选卡",
          nameEn: "Trust Strip & Top Picks",
          layoutZh: "三列精选卡",
          layoutEn: "3-Col Showcase",
          noteZh: "紧接三项图标保障行后，在 #F2F3F3 浅雾灰画布上高饱和呈现 X Games、Candlelight Concerts 与音乐节竖幅海报。",
          noteEn: "Compact three-item trust row leading into vibrant vertical posters for X Games, Candlelight Concerts, and Music Festivals on #F2F3F3.",
          bounds: {
            desktop: { topPct: 18.73, heightPct: 26.27 },
            mobile: { topPct: 14.36, heightPct: 21.64 }
          }
        },
        {
          index: "03",
          nameZh: "热门城市海报墙与指标",
          nameEn: "Popular Cities & Proof",
          layoutZh: "五列城市卡",
          layoutEn: "5-Col Posters",
          noteZh: "五列竖幅地标海报展示 Madrid、London、New York、São Paulo 与 Paris，配合蔚蓝 See more cities 按钮与平台规模说明。",
          noteEn: "Five vertical city poster cards highlighting Madrid, London, New York, São Paulo, and Paris paired with blue CTA and global scale stats.",
          bounds: {
            desktop: { topPct: 45, heightPct: 24 },
            mobile: { topPct: 36, heightPct: 17.2 }
          }
        },
        {
          index: "04",
          nameZh: "蔚蓝应用下载推广带",
          nameEn: "Blue App Download Band",
          layoutZh: "蓝底双栏带",
          layoutEn: "Promo Banner",
          noteZh: "全宽海洋蓝（#004679 / #0079CA）通栏呈现扫码二维码、应用商店徽章与移动票夹界面预览。",
          noteEn: "Full-width ocean-blue (#004679 / #0079CA) promotional card uniting QR download code, store badges, and tilted mobile app preview.",
          bounds: {
            desktop: { topPct: 69, heightPct: 13.6 },
            mobile: { topPct: 53.2, heightPct: 12.3 }
          }
        },
        {
          index: "05",
          nameZh: "按国家索引城市目录",
          nameEn: "Explore by Country Grid",
          layoutZh: "多列文字网",
          layoutEn: "Country Index",
          noteZh: "纯白底简洁分组排列美洲、欧洲、亚太地区热门城市直达链接。",
          noteEn: "Clean white directory organizing global cities by region for quick SEO discovery and destination switching.",
          bounds: {
            desktop: { topPct: 82.6, heightPct: 8.43 },
            mobile: { topPct: 65.5, heightPct: 9.42 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑多栏全球演艺页脚",
          nameEn: "Pure Black Global Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #000000 页脚收拢品牌标识、合作方入口、下载按钮与社媒版权声明。",
          noteEn: "Full-bleed #000000 closing footer uniting the white Fever wordmark, partner links, store badges, and legal terms.",
          bounds: {
            desktop: { topPct: 91.03, heightPct: 8.97 },
            mobile: { topPct: 74.92, heightPct: 25.08 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fever-up-sec-01",
      index: "01",
      nameZh: "全幅城市演艺实景首屏",
      nameEn: "Live Event Full-Bleed Hero",
      selector: "<div>",
      bbox: "1440 × 796px (y: 0px)",
      img: "/catalog/fever-up/sections/01-div.webp",
      noteZh: "动态现场摄影营造沉浸期待感，白色 32px 圆角搜索框清晰锚定城市入口。",
      noteEn: "Atmospheric live-event hero anchoring discovery through a crisp white 32px-radius city picker pill."
    },
    {
      id: "fever-up-sec-02",
      index: "02",
      nameZh: "三大全球王牌体验海报",
      nameEn: "Top Worldwide Experiences",
      selector: "<article>",
      bbox: "1440 × 840px (y: 796px)",
      img: "/catalog/fever-up/sections/02-article.webp",
      noteZh: "以极简浅雾灰背景托起高饱和竖版演出海报，底部暗渐变确保白字锐利。",
      noteEn: "Clean soft-gray frame elevating bold vertical experience posters with crisp dark bottom text scrims."
    },
    {
      id: "fever-up-sec-03",
      index: "03",
      nameZh: "五列热门城市地标图墙",
      nameEn: "Popular Cities Poster Row",
      selector: "<section>",
      bbox: "1440 × 640px (y: 1960px)",
      img: "/catalog/fever-up/sections/03-cities.webp",
      noteZh: "五座核心城市竖幅地标卡对齐排布，配合 #0079CA 蔚蓝行动胶囊引导探索。",
      noteEn: "Five crisp landmark cards representing global hubs anchored by a bright #0079CA discovery button."
    },
    {
      id: "fever-up-sec-04",
      index: "04",
      nameZh: "海洋蓝移动应用推广横幅",
      nameEn: "Ocean Blue App Promo Band",
      selector: "<section>",
      bbox: "1440 × 570px (y: 2940px)",
      img: "/catalog/fever-up/sections/04-app-promo.webp",
      noteZh: "高对比深蓝梯度区块整合扫码下载、商店徽章与移动电子票视觉。",
      noteEn: "High-contrast blue promo banner uniting QR scan code, app store buttons, and mobile ticket UI."
    },
    {
      id: "fever-up-sec-05",
      index: "05",
      nameZh: "纯黑品牌目录与合规页脚",
      nameEn: "Pure Black Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 381px (y: 3868px)",
      img: "/catalog/fever-up/sections/05-footer.webp",
      noteZh: "紧凑 381px 纯黑底板整齐呈现主办方合作、移动端下载及全球版权声明。",
      noteEn: "Compact 381px obsidian footer organizing organizer resources, mobile links, and legal policies."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心阅读画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "74.2%"
    },
    {
      roleZh: "浅雾灰海报承托背景",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F2F3F3",
      share: "14.8%"
    },
    {
      roleZh: "深海蓝应用推广主底",
      roleEn: "Deep Ocean Blue",
      cssVar: "--brand-navy",
      hex: "#004679",
      share: "4.2%"
    },
    {
      roleZh: "纯黑页脚与暗遮罩底",
      roleEn: "Pure Black Footer",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "4.1%"
    },
    {
      roleZh: "明亮蔚蓝行动主色",
      roleEn: "Vivid Azure Accent",
      cssVar: "--brand-accent",
      hex: "#0079CA",
      share: "0.5%"
    },
    {
      roleZh: "深海墨主标题文字色",
      roleEn: "Abyssal Ink",
      cssVar: "--brand-ink",
      hex: "#031419",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Montserrat",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "56px (1.17)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.17; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Montserrat",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "600",
      lineHeight: "28px (1.17)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.17; color: #031419;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Montserrat",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #031419;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "城市检索全圆角胶囊框",
      targetEn: "City Search Pill Input",
      radius: "32px",
      border: "1px solid #CCD2D8",
      shadow: "none",
      extra: "height: 50px · bg #FAFBFB · ink #000000",
      cssSnippet:
        "height: 50px; padding: 0 20px; border-radius: 32px; background: #FAFBFB; border: 1px solid #CCD2D8; color: #000000;"
    },
    {
      targetZh: "竖版演出与城市海报卡",
      targetEn: "Vertical Experience Poster",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "bottom dark scrim · bold white label",
      cssSnippet:
        "border-radius: 12px; overflow: hidden; border: none; box-shadow: none;"
    },
    {
      targetZh: "海洋蓝全宽应用下载卡",
      targetEn: "Ocean Blue Promo Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg #004679 · QR code + badges",
      cssSnippet:
        "background: #004679; border-radius: 16px; padding: 40px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "蔚蓝城市探索行动按钮",
      targetEn: "Azure Discovery Pill",
      restBg: "#0067AD",
      restBorder: "#0067AD",
      restColor: "#FFFFFF",
      hoverBg: "#004679",
      hoverBorder: "#004679",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".fv-cta { background: #0067AD; color: #FFFFFF; border-radius: 32px; transition: background-color 180ms ease; }\n.fv-cta:hover { background: #004679; }"
    },
    {
      targetZh: "首屏城市检索输入框",
      targetEn: "Hero Search Pill Field",
      restBg: "#FAFBFB",
      restBorder: "#CCD2D8",
      restColor: "#000000",
      hoverBg: "#FFFFFF",
      hoverBorder: "#0067AD",
      hoverColor: "#031419",
      transition: "160ms ease",
      cssSnippet:
        ".fv-search { background: #FAFBFB; border: 1px solid #CCD2D8; border-radius: 32px; transition: all 160ms ease; }\n.fv-search:hover { background: #FFFFFF; border-color: #0067AD; }"
    }
  ]
};
