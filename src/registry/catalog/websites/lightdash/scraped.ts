import type { CatalogScrapedData } from "@/core/design-md";

export const lightdashScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1376px (1440px viewport, 32px gutters); 358px (390px viewport, 16px gutters)",
  pages: [
    {
      id: "home",
      titleZh: "方案与功能对比",
      titleEn: "Plans and capabilities",
      path: "/pricing",
      url: "https://www.lightdash.com/pricing",
      desktopImg: "/catalog/lightdash/pages/home-desktop.jpg",
      mobileImg: "/catalog/lightdash/pages/home-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "顶栏", "nameEn": "Site navigation", "layoutZh": "横向导航", "layoutEn": "Header row", "noteZh": "桌面将导航、登录与两枚行动按钮并列；手机把导航折入菜单。", "noteEn": "The desktop bar combines navigation, sign-in and actions. A compact menu replaces that row on mobile.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 1.4376}, "mobile": {"topPct": 0.0, "heightPct": 0.6357}}},
        {"index": "02", "nameZh": "三档套餐", "nameEn": "Three plans", "layoutZh": "分档比较", "layoutEn": "Plan comparison", "noteZh": "开源自托管、云端与企业三种方案并排；窄屏将原本对齐的同级内容分成纵向卡片。", "noteEn": "Self-hosted, Cloud and Enterprise sit alongside one another; a phone shows them as vertically stacked cards.", "bounds": {"desktop": {"topPct": 1.4376, "heightPct": 14.2138}, "mobile": {"topPct": 0.6357, "heightPct": 20.1153}}},
        {"index": "03", "nameZh": "功能对照", "nameEn": "Feature comparison", "layoutZh": "逐行对照", "layoutEn": "Feature matrix", "noteZh": "功能名在最左；对照列用价格、文字或紫色勾选标出每档差异。", "noteEn": "The left column names the capability. Values, words and violet ticks provide comparable answers across tiers.", "bounds": {"desktop": {"topPct": 15.6514, "heightPct": 52.5966}, "mobile": {"topPct": 20.751, "heightPct": 47.7103}}},
        {"index": "04", "nameZh": "方案问答", "nameEn": "Plan questions", "layoutZh": "双栏折叠", "layoutEn": "FAQ accordion", "noteZh": "宽屏将问题条目分为两列；在手机上同一批问题排成一列。", "noteEn": "Question rows form two columns on desktop and a single list on a phone.", "bounds": {"desktop": {"topPct": 68.248, "heightPct": 15.849}, "mobile": {"topPct": 68.4613, "heightPct": 13.4996}}},
        {"index": "05", "nameZh": "行动入口", "nameEn": "Next step", "layoutZh": "双按钮", "layoutEn": "Action pair", "noteZh": "问答之后留出独立行动区域，不在对照表中重复放置购买按钮。", "noteEn": "After the questions, a separate action area keeps competing CTAs out of the comparison rows.", "bounds": {"desktop": {"topPct": 84.097, "heightPct": 6.8644}, "mobile": {"topPct": 81.9609, "heightPct": 5.672}}},
        {"index": "06", "nameZh": "页尾链接", "nameEn": "Footer links", "layoutZh": "分组索引", "layoutEn": "Grouped links", "noteZh": "版权、产品和资源链接、订阅输入框集中在页末；此处没有填写或提交表单。", "noteEn": "Copyright, product and resource links and the newsletter field close the page. No form was filled or submitted.", "bounds": {"desktop": {"topPct": 90.9614, "heightPct": 9.0386}, "mobile": {"topPct": 87.6329, "heightPct": 12.3671}}},
      ],
    },
    {
      id: "media-kit",
      titleZh: "媒体资源包",
      titleEn: "Media kit",
      path: "/media-kit",
      url: "https://www.lightdash.com/media-kit",
      desktopImg: "/catalog/lightdash/pages/media-kit-desktop.jpg",
      mobileImg: "/catalog/lightdash/pages/media-kit-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "顶栏", "nameEn": "Site navigation", "layoutZh": "横向导航", "layoutEn": "Header row", "noteZh": "沿用同一条产品导航，入口不随资源种类重复。", "noteEn": "One shared product navigation precedes both asset families.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 2.7444}, "mobile": {"topPct": 0.0, "heightPct": 1.5348}}},
        {"index": "02", "nameZh": "媒体包引言", "nameEn": "Media kit introduction", "layoutZh": "短文引导", "layoutEn": "Intro block", "noteZh": "品牌标签、短标题和说明交代原始 SVG 和颜色的使用规则。", "noteEn": "A small brand label, short heading and lead explain how the official files and colors should be used.", "bounds": {"desktop": {"topPct": 2.7444, "heightPct": 11.3551}, "mobile": {"topPct": 1.5348, "heightPct": 7.5779}}},
        {"index": "03", "nameZh": "字标预览", "nameEn": "Wordmark specimens", "layoutZh": "明暗双列", "layoutEn": "Paired specimens", "noteZh": "亮暗两种字标样本分别包含 Preview/Code 切换、色值与下载操作。", "noteEn": "Each light or dark wordmark specimen pairs its own Preview/Code control with a color value and download actions.", "bounds": {"desktop": {"topPct": 14.0995, "heightPct": 25.0429}, "mobile": {"topPct": 9.1127, "heightPct": 22.4461}}},
        {"index": "04", "nameZh": "图标预览", "nameEn": "Icon specimens", "layoutZh": "双列对照", "layoutEn": "Paired specimens", "noteZh": "相同工具条应用于不含字标的闪电图标；小屏改为上、下两个样本框。", "noteEn": "The same specimen controls now apply to the bolt without its wordmark; the two panels stack on mobile.", "bounds": {"desktop": {"topPct": 39.1424, "heightPct": 30.4974}, "mobile": {"topPct": 31.5588, "heightPct": 24.892}}},
        {"index": "05", "nameZh": "行动入口", "nameEn": "Next step", "layoutZh": "双按钮", "layoutEn": "Action pair", "noteZh": "样本面板结束后才恢复产品行动入口，并与下一段页尾索引分开。", "noteEn": "Product CTAs resume only after the specimen area and remain separate from the footer links.", "bounds": {"desktop": {"topPct": 69.6398, "heightPct": 13.1046}, "mobile": {"topPct": 56.4508, "heightPct": 13.6931}}},
        {"index": "06", "nameZh": "页尾链接", "nameEn": "Footer links", "layoutZh": "分组索引", "layoutEn": "Grouped links", "noteZh": "与价格页共用分组页尾，联系方式与订阅表单不混入下载操作。", "noteEn": "The shared footer keeps external links and the newsletter field away from the specimen download controls.", "bounds": {"desktop": {"topPct": 82.7444, "heightPct": 17.2556}, "mobile": {"topPct": 70.1439, "heightPct": 29.8561}}},
      ],
    },
  ],
  sections: [
    {"id": "tiers", "index": "01", "nameZh": "三个套餐", "nameEn": "Three plan cards", "selector": "pricing, full-width document at CSS y=80–871", "bbox": "1440 × 791px", "img": "/catalog/lightdash/sections/01-tiers.jpg", "noteZh": "开源自托管、云端与企业三种方案并排；窄屏将原本对齐的同级内容分成纵向卡片。", "noteEn": "Self-hosted, Cloud and Enterprise sit alongside one another; a phone shows them as vertically stacked cards."},
    {"id": "matrix", "index": "02", "nameZh": "功能比较", "nameEn": "Comparison grid", "selector": "pricing, full-width document at CSS y=871–1575", "bbox": "1440 × 704px", "img": "/catalog/lightdash/sections/02-matrix.jpg", "noteZh": "功能名在最左；对照列用价格、文字或紫色勾选标出每档差异。", "noteEn": "The left column names the capability. Values, words and violet ticks provide comparable answers across tiers."},
    {"id": "questions", "index": "03", "nameZh": "方案问答", "nameEn": "Plan questions", "selector": "pricing, full-width document at CSS y=3798–4598", "bbox": "1440 × 800px", "img": "/catalog/lightdash/sections/03-questions.jpg", "noteZh": "宽屏将问题条目分为两列；在手机上同一批问题排成一列。", "noteEn": "Question rows form two columns on desktop and a single list on a phone."},
    {"id": "wordmark", "index": "04", "nameZh": "字标样本", "nameEn": "Wordmark controls", "selector": "media-kit, full-width document at CSS y=411–1141", "bbox": "1440 × 730px", "img": "/catalog/lightdash/sections/04-wordmark.jpg", "noteZh": "亮暗两种字标样本分别包含 Preview/Code 切换、色值与下载操作。", "noteEn": "Each light or dark wordmark specimen pairs its own Preview/Code control with a color value and download actions."},
    {"id": "icons", "index": "05", "nameZh": "图标样本", "nameEn": "Icon controls", "selector": "media-kit, full-width document at CSS y=1141–1870", "bbox": "1440 × 729px", "img": "/catalog/lightdash/sections/05-icons.jpg", "noteZh": "相同工具条应用于不含字标的闪电图标；小屏改为上、下两个样本框。", "noteEn": "The same specimen controls now apply to the bolt without its wordmark; the two panels stack on mobile."},
  ],
  measuredColors: [
    {"roleZh": "页面底色", "roleEn": "Canvas", "cssVar": "--reference-canvas", "hex": "#0D0D12", "share": "85.594%"},
    {"roleZh": "主按钮文字", "roleEn": "Primary button label", "cssVar": "--reference-button-label", "hex": "#FFFFFF", "share": "0.086%"},
    {"roleZh": "主要文字", "roleEn": "Primary text", "cssVar": "--reference-primary-text", "hex": "#F8FAFB", "share": "1.216%"},
    {"roleZh": "说明文字", "roleEn": "Description", "cssVar": "--reference-description", "hex": "#C1C7D0", "share": "0.590%"},
    {"roleZh": "强调紫色", "roleEn": "Violet action", "cssVar": "--reference-violet-action", "hex": "#5E4CFF", "share": "0.847%"},
    {"roleZh": "轮廓细线", "roleEn": "Hairline", "cssVar": "--reference-hairline", "hex": "#36394A", "share": "1.075%"},
  ],
  measuredTypography: [
    {"level": "Pricing title", "detectedFamily": "Britti Sans", "freeAlternative": "DM Sans", "size": "48px", "weight": "400", "lineHeight": "48px", "tracking": "-0.96px", "cssSnippet": "font: 400 48px/48px 'Britti Sans'; letter-spacing: -0.96px;"},
    {"level": "Intro lead", "detectedFamily": "inter", "freeAlternative": "Inter", "size": "16px", "weight": "400", "lineHeight": "30px", "tracking": "-0.32px", "cssSnippet": "font: 400 16px/30px 'inter'; letter-spacing: -0.32px;"},
    {"level": "Comparison label", "detectedFamily": "inter", "freeAlternative": "Inter", "size": "14px", "weight": "400", "lineHeight": "24px", "tracking": "-0.28px", "cssSnippet": "font: 400 14px/24px 'inter'; letter-spacing: -0.28px;"},
  ],
  measuredGeometry: [
    {"targetZh": "云端试用按钮", "targetEn": "Cloud tier trial link", "radius": "6px", "border": "0px solid rgb(255, 255, 255)", "shadow": "none", "extra": "122 × 44 CSS px; padding 0px 16px", "cssSnippet": "height: 44px; padding: 0px 16px; border-radius: 6px;"},
    {"targetZh": "资源下载菜单", "targetEn": "Asset format menu", "radius": "6px", "border": "1px solid rgb(54, 57, 74)", "shadow": "none", "extra": "77 × 36 CSS px; padding 0px 12px", "cssSnippet": "height: 36px; padding: 0px 12px; border-radius: 6px;"},
    {"targetZh": "样本预览标签", "targetEn": "Specimen preview tab", "radius": "0px", "border": "0px none rgb(248, 250, 251)", "shadow": "none", "extra": "74 × 36 CSS px; padding 8px 0px", "cssSnippet": "height: 36px; padding: 8px 0px; border-radius: 0px;"},
  ],
  hoverDiffs: [
    {"targetZh": "开始使用", "targetEn": "Primary action", "restBg": "rgb(94, 76, 255)", "restBorder": "rgb(255, 255, 255)", "restColor": "rgb(255, 255, 255)", "hoverBg": "rgb(72, 53, 242)", "hoverBorder": "rgb(255, 255, 255)", "hoverColor": "rgb(255, 255, 255)", "transition": "border-radius 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)", "cssSnippet": "a:hover { background-color: rgb(72, 53, 242); color: rgb(255, 255, 255); }"},
    {"targetZh": "代码标签", "targetEn": "Specimen code tab", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(129, 136, 152)", "restColor": "rgb(129, 136, 152)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(193, 199, 208)", "hoverColor": "rgb(193, 199, 208)", "transition": "color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1)", "cssSnippet": "button:hover { background-color: rgba(0, 0, 0, 0); color: rgb(193, 199, 208); }"},
  ],
};
