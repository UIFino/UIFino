import type { CatalogScrapedData } from "@/core/design-md";

export const svgomgScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "1440px viewport split 1040.4px and 339.6px card plus margins; 390px stacked viewport",
  pages: [
    {
      id: "image",
      path: "/svgomg/",
      url: "https://jakearchibald.github.io/svgomg/",
      titleZh: "Image 图像预览状态",
      titleEn: "Image preview state",
      desktopImg: "/catalog/svgomg/pages/image-desktop.jpg",
      mobileImg: "/catalog/svgomg/pages/image-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "应用工具栏", "nameEn": "Application toolbar", "layoutZh": "双标签切换", "layoutEn": "Two tabs", "noteZh": "深靛顶栏只放菜单和 Image／Markup；Image 状态的青线标记当前视图。", "noteEn": "The indigo bar holds the menu and Image/Markup tabs; cyan underlines the active Image state.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 5.4219}, "mobile": {"topPct": 0.0, "heightPct": 5.7816}}},
        {"index": "02", "nameZh": "预览与参数区", "nameEn": "Preview and parameters", "layoutZh": "图像工作区", "layoutEn": "Image workspace", "noteZh": "桌面左侧棋盘底承载测试 SVG，右侧独立参数卡从全局设置起；手机预览占上半区。", "noteEn": "Desktop shows the fixture over the checkerboard with a separate parameter card beginning at Global settings; the phone gives the upper part to preview.", "bounds": {"desktop": {"topPct": 5.4219, "heightPct": 85.0225}, "mobile": {"topPct": 5.7816, "heightPct": 46.2715}}},
        {"index": "03", "nameZh": "结果与操作区", "nameEn": "Result and actions", "layoutZh": "悬浮操作", "layoutEn": "Floating actions", "noteZh": "桌面结果条及圆钮贴近预览右下，仍能看到设置列表底部；手机先跨分界排按钮、蓝底压缩比较，再接可滚动设置。未执行下载或复制。", "noteEn": "Desktop anchors size feedback and actions near the output corner, alongside the lower visible settings. Phone puts actions across the boundary, a blue size row, then scrollable settings. No download or copy occurred.", "bounds": {"desktop": {"topPct": 90.4444, "heightPct": 9.5556}, "mobile": {"topPct": 52.0531, "heightPct": 47.9469}}},
      ],
    },
    {
      id: "markup",
      path: "/svgomg/",
      url: "https://jakearchibald.github.io/svgomg/",
      titleZh: "Markup 标记视图状态",
      titleEn: "Markup code state",
      desktopImg: "/catalog/svgomg/pages/markup-desktop.jpg",
      mobileImg: "/catalog/svgomg/pages/markup-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "应用工具栏", "nameEn": "Application toolbar", "layoutZh": "双标签切换", "layoutEn": "Two tabs", "noteZh": "同一个工具栏切换至 Markup，代码模式才标亮这一项。", "noteEn": "The same toolbar activates Markup for this code state.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 5.4219}, "mobile": {"topPct": 0.0, "heightPct": 5.7816}}},
        {"index": "02", "nameZh": "标记与参数区", "nameEn": "Markup and parameters", "layoutZh": "代码工作区", "layoutEn": "Code workspace", "noteZh": "深色底展示实际优化后的完整 XML，按行宽折行、语法着色。桌面设置卡保留，手机代码在上半屏。", "noteEn": "The dark surface presents the actual optimized XML with highlighting and wrapping. The desktop card remains; the phone code occupies the upper workspace.", "bounds": {"desktop": {"topPct": 5.4219, "heightPct": 85.0225}, "mobile": {"topPct": 5.7816, "heightPct": 46.2715}}},
        {"index": "03", "nameZh": "结果与操作区", "nameEn": "Result and actions", "layoutZh": "悬浮操作", "layoutEn": "Floating actions", "noteZh": "输出模式变化不重置比较数值，按钮位置与设置区随视口原生排布；手机底部设置内部滚动。", "noteEn": "Changing the output view does not alter the size comparison. Native action placement and scrollable settings adapt to each viewport.", "bounds": {"desktop": {"topPct": 90.4444, "heightPct": 9.5556}, "mobile": {"topPct": 52.0531, "heightPct": 47.9469}}},
      ],
    },
  ],
  sections: [
    {"id": "toolbar", "index": "01", "nameZh": "应用工具栏", "nameEn": "Application toolbar", "selector": ".toolbar", "bbox": "1440 × 49px", "img": "/catalog/svgomg/sections/01-toolbar.jpg", "noteZh": "深靛顶栏只放菜单和 Image／Markup；Image 状态的青线标记当前视图。", "noteEn": "The indigo bar holds the menu and Image/Markup tabs; cyan underlines the active Image state."},
    {"id": "preview", "index": "02", "nameZh": "预览与参数区", "nameEn": "Preview and parameters", "selector": ".output + .settings (upper viewport)", "bbox": "1440 × 660px", "img": "/catalog/svgomg/sections/02-preview.jpg", "noteZh": "桌面左侧棋盘底承载测试 SVG，右侧独立参数卡从全局设置起；手机预览占上半区。", "noteEn": "Desktop shows the fixture over the checkerboard with a separate parameter card beginning at Global settings; the phone gives the upper part to preview."},
    {"id": "markup", "index": "03", "nameZh": "标记与参数区", "nameEn": "Markup and parameters", "selector": ".code-output + .settings (global controls)", "bbox": "1440 × 409px", "img": "/catalog/svgomg/sections/03-markup.jpg", "noteZh": "深色底展示实际优化后的完整 XML，按行宽折行、语法着色。桌面设置卡保留，手机代码在上半屏。", "noteEn": "The dark surface presents the actual optimized XML with highlighting and wrapping. The desktop card remains; the phone code occupies the upper workspace."},
    {"id": "size-actions", "index": "04", "nameZh": "结果与操作区", "nameEn": "Result and actions", "selector": ".action-button-container and adjacent card", "bbox": "1440 × 191px", "img": "/catalog/svgomg/sections/04-size-actions.jpg", "noteZh": "桌面结果条及圆钮贴近预览右下，仍能看到设置列表底部；手机先跨分界排按钮、蓝底压缩比较，再接可滚动设置。未执行下载或复制。", "noteEn": "Desktop anchors size feedback and actions near the output corner, alongside the lower visible settings. Phone puts actions across the boundary, a blue size row, then scrollable settings. No download or copy occurred."},
  ],
  measuredColors: [
    {"roleZh": "棋盘浅色", "roleEn": "Checker light", "cssVar": "measured checkerboard pixel", "hex": "#F2F2F2", "share": "31.9579%"},
    {"roleZh": "棋盘深色", "roleEn": "Checker gray", "cssVar": "measured checkerboard pixel", "hex": "#E6E6E6", "share": "32.0269%"},
    {"roleZh": "设置卡", "roleEn": "Panel", "cssVar": ".settings background-color", "hex": "#FFFFFF", "share": "19.7651%"},
    {"roleZh": "顶栏靛蓝", "roleEn": "Toolbar", "cssVar": ".toolbar background-color", "hex": "#3F51B5", "share": "5.6024%"},
    {"roleZh": "主操作青", "roleEn": "Action cyan", "cssVar": "download button background-color", "hex": "#00BCD4", "share": "0.1909%"},
    {"roleZh": "正文墨色", "roleEn": "Body text", "cssVar": ".settings color", "hex": "#000000", "share": "0.3207%"},
    {"roleZh": "卡片描边", "roleEn": "Panel border", "cssVar": "panel edge pixel", "hex": "#D7D7D7", "share": "0.1924%"},
    {"roleZh": "次级标题", "roleEn": "Muted heading", "cssVar": ".settings-sub-heading color", "hex": "#767676", "share": "0.0219%"},
  ],
  measuredTypography: [
    {"level": "Toolbar tab", "detectedFamily": "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", \"Liberation Sans\", sans-serif", "freeAlternative": "Inter", "size": "14.4px", "weight": "400", "lineHeight": "14.4px", "tracking": "normal", "cssSnippet": "font-family: system-ui; font-size: 14.4px; font-weight: 400; line-height: 14.4px;"},
    {"level": "Section heading", "detectedFamily": "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", \"Liberation Sans\", sans-serif", "freeAlternative": "Inter", "size": "14.4px", "weight": "400", "lineHeight": "18.72px", "tracking": "normal", "cssSnippet": "font-family: system-ui; font-size: 14.4px; font-weight: 400; line-height: 18.72px;"},
    {"level": "Settings label", "detectedFamily": "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", \"Liberation Sans\", sans-serif", "freeAlternative": "Inter", "size": "16px", "weight": "400", "lineHeight": "20.8px", "tracking": "normal", "cssSnippet": "font-family: system-ui; font-size: 16px; font-weight: 400; line-height: 20.8px;"},
    {"level": "Markup text", "detectedFamily": "Inconsolata, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace", "freeAlternative": "JetBrains Mono", "size": "16px", "weight": "400", "lineHeight": "24px", "tracking": "normal", "cssSnippet": "font-family: Inconsolata; font-size: 16px; font-weight: 400; line-height: 24px;"},
  ],
  measuredGeometry: [
    {"targetZh": "浮动设置卡", "targetEn": "Settings card", "radius": "2px", "border": "rgb(215, 215, 215)", "shadow": "rgba(0, 0, 0, 0.3) 0px 4px 11px 0px", "extra": "339.59 × 791.20 CSS px; padding 0px", "cssSnippet": "height: 791.20px; padding: 0px; border-radius: 2px; box-shadow: rgba(0, 0, 0, 0.3) 0px 4px 11px 0px;"},
    {"targetZh": "小圆动作", "targetEn": "Minor action", "radius": "20px", "border": "rgb(0, 0, 0)", "shadow": "rgba(0, 0, 0, 0.3) 0px 4px 11px 0px", "extra": "40.00 × 40.00 CSS px; padding 0px", "cssSnippet": "height: 40.00px; padding: 0px; border-radius: 20px; box-shadow: rgba(0, 0, 0, 0.3) 0px 4px 11px 0px;"},
    {"targetZh": "结果动作组", "targetEn": "Result actions", "radius": "0px", "border": "rgb(0, 0, 0)", "shadow": "none", "extra": "285.66 × 56.00 CSS px; padding 0px", "cssSnippet": "height: 56.00px; padding: 0px; border-radius: 0px; box-shadow: none;"},
  ],
  hoverDiffs: [
    {"targetZh": "打开 SVG", "targetEn": "Open SVG", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0.1)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "all", "cssSnippet": ".load-file:hover { background-color: rgba(0, 0, 0, 0.1); color: rgb(0, 0, 0); border-color: rgb(0, 0, 0); transform: none; }"},
    {"targetZh": "原生演示入口", "targetEn": "Demo menu item", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0.1)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "all", "cssSnippet": ".load-demo:hover { background-color: rgba(0, 0, 0, 0.1); color: rgb(0, 0, 0); border-color: rgb(0, 0, 0); transform: none; }"},
    {"targetZh": "贡献入口", "targetEn": "Contribute item", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0.1)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "all", "cssSnippet": ".menu-item[href]:hover { background-color: rgba(0, 0, 0, 0.1); color: rgb(0, 0, 0); border-color: rgb(0, 0, 0); transform: none; }"},
    {"targetZh": "背景预览钮", "targetEn": "Background preview", "restBg": "rgb(255, 255, 255)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgb(255, 255, 255)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "transform 0.1s ease-out", "cssSnippet": "button[title=\"Preview on vivid background\"]:hover { background-color: rgb(255, 255, 255); color: rgb(0, 0, 0); border-color: rgb(0, 0, 0); transform: matrix(1.15, 0, 0, 1.15, 0, 0); }"},
  ],
};
