import type { CatalogScrapedData } from "@/core/design-md";

export const openhabScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "1440px viewport with 260px rail + 1180px main; 390px single column",
  pages: [
    {
      id: "equipment",
      path: "/equipment/",
      url: "https://demo.openhab.org/equipment/",
      titleZh: "Equipment 公开设备类别",
      titleEn: "Equipment classes",
      desktopImg: "/catalog/openhab/pages/equipment-desktop.jpg",
      mobileImg: "/catalog/openhab/pages/equipment-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "顶部动作区", "nameEn": "Top action row", "layoutZh": "工具入口", "layoutEn": "Tool entry points", "noteZh": "桌面左侧栏持续可见，内容顶部动作按钮保留；手机顶栏折叠侧栏。没有打开工具或编辑。", "noteEn": "The desktop dock persists beside the top actions, while the phone condenses it to a menu. No tools or editing were opened.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 4.2222}, "mobile": {"topPct": 0.0, "heightPct": 4.5024}}},
        {"index": "02", "nameZh": "日期与标题", "nameEn": "Date and title", "layoutZh": "标题区域", "layoutEn": "Title region", "noteZh": "页面日期与 Equipment 标题在内容区左对齐；下方留白在标题与卡网格间。", "noteEn": "Date and Equipment title align to the left, with intentional space before the card grid.", "bounds": {"desktop": {"topPct": 4.2222, "heightPct": 8.8889}, "mobile": {"topPct": 4.5024, "heightPct": 9.4786}}},
        {"index": "03", "nameZh": "设备类别网格", "nameEn": "Equipment class grid", "layoutZh": "响应式分类", "layoutEn": "Responsive cards", "noteZh": "设备纯色折叠卡只显示类别；桌面灯具、门窗、空调等三列排列，手机首屏显示前四项。没有展开任何卡。", "noteEn": "Folded colored cards show category titles only. Desktop groups lights, doors and HVAC in three columns; the phone sees the first four. No card was opened.", "bounds": {"desktop": {"topPct": 13.1111, "heightPct": 82.0}, "mobile": {"topPct": 13.981, "heightPct": 80.8057}}},
        {"index": "04", "nameZh": "固定分类导航", "nameEn": "Fixed category tabs", "layoutZh": "四项底栏", "layoutEn": "Four bottom tabs", "noteZh": "底部四项固定导航标出当前 Equipment。卡网格可以在其上方单独滚动，不代表完整设备表。", "noteEn": "Four fixed tabs highlight Equipment. The card grid scrolls independently above them rather than representing an entire device list.", "bounds": {"desktop": {"topPct": 95.1111, "heightPct": 4.8889}, "mobile": {"topPct": 94.7867, "heightPct": 5.2133}}},
      ],
    },
    {
      id: "properties",
      path: "/properties/",
      url: "https://demo.openhab.org/properties/",
      titleZh: "Properties 公开属性类别",
      titleEn: "Property classes",
      desktopImg: "/catalog/openhab/pages/properties-desktop.jpg",
      mobileImg: "/catalog/openhab/pages/properties-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "顶部动作区", "nameEn": "Top action row", "layoutZh": "工具入口", "layoutEn": "Tool entry points", "noteZh": "保持原站的固定工作区壳和手机折叠菜单；未触发任何管理动作。", "noteEn": "The fixed application shell and collapsible phone menu remain unchanged. No administrative action was triggered.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 4.2222}, "mobile": {"topPct": 0.0, "heightPct": 4.5024}}},
        {"index": "02", "nameZh": "日期与标题", "nameEn": "Date and title", "layoutZh": "标题区域", "layoutEn": "Title region", "noteZh": "同一应用页面标题换为 Properties，日期仍然在上。", "noteEn": "The title changes to Properties under the same date heading.", "bounds": {"desktop": {"topPct": 4.2222, "heightPct": 8.8889}, "mobile": {"topPct": 4.5024, "heightPct": 9.4786}}},
        {"index": "03", "nameZh": "属性类别网格", "nameEn": "Property class grid", "layoutZh": "响应式分类", "layoutEn": "Responsive cards", "noteZh": "空调、能源、供暖、湿度等是属性类别名称，不是传感器实测值。桌面三列，手机只显示上部单列卡。", "noteEn": "Airconditioning, Energy, Heating and Humidity are category labels, not sensor readings. Desktop uses columns; the phone shows the top part of one stack.", "bounds": {"desktop": {"topPct": 13.1111, "heightPct": 82.0}, "mobile": {"topPct": 13.981, "heightPct": 80.8057}}},
        {"index": "04", "nameZh": "固定分类导航", "nameEn": "Fixed category tabs", "layoutZh": "四项底栏", "layoutEn": "Four bottom tabs", "noteZh": "底部固定标签只切换视图，当前高亮 Properties；未展开属性明细。", "noteEn": "The bottom tabs navigate between views and highlight Properties. No property details were opened.", "bounds": {"desktop": {"topPct": 95.1111, "heightPct": 4.8889}, "mobile": {"topPct": 94.7867, "heightPct": 5.2133}}},
      ],
    },
  ],
  sections: [
    {"id": "shell-title", "index": "01", "nameZh": "日期与标题", "nameEn": "Date and title", "selector": ".navbar and large title region", "bbox": "1440 × 118px", "img": "/catalog/openhab/sections/01-shell-title.jpg", "noteZh": "页面日期与 Equipment 标题在内容区左对齐；下方留白在标题与卡网格间。", "noteEn": "Date and Equipment title align to the left, with intentional space before the card grid."},
    {"id": "first-classes", "index": "02", "nameZh": "设备类别网格", "nameEn": "Equipment class grid", "selector": ".model-cards-section first two rows", "bbox": "1440 × 338px", "img": "/catalog/openhab/sections/02-first-classes.jpg", "noteZh": "设备纯色折叠卡只显示类别；桌面灯具、门窗、空调等三列排列，手机首屏显示前四项。没有展开任何卡。", "noteEn": "Folded colored cards show category titles only. Desktop groups lights, doors and HVAC in three columns; the phone sees the first four. No card was opened."},
    {"id": "next-classes", "index": "03", "nameZh": "设备类别网格", "nameEn": "Equipment class grid", "selector": ".model-cards-section third and fourth rows", "bbox": "1440 × 338px", "img": "/catalog/openhab/sections/03-next-classes.jpg", "noteZh": "设备纯色折叠卡只显示类别；桌面灯具、门窗、空调等三列排列，手机首屏显示前四项。没有展开任何卡。", "noteEn": "Folded colored cards show category titles only. Desktop groups lights, doors and HVAC in three columns; the phone sees the first four. No card was opened."},
    {"id": "property-groups", "index": "04", "nameZh": "属性类别网格", "nameEn": "Property class grid", "selector": ".model-cards-section first two rows", "bbox": "1440 × 338px", "img": "/catalog/openhab/sections/04-property-groups.jpg", "noteZh": "空调、能源、供暖、湿度等是属性类别名称，不是传感器实测值。桌面三列，手机只显示上部单列卡。", "noteEn": "Airconditioning, Energy, Heating and Humidity are category labels, not sensor readings. Desktop uses columns; the phone shows the top part of one stack."},
    {"id": "property-lower", "index": "05", "nameZh": "属性类别网格", "nameEn": "Property class grid", "selector": ".model-cards-section third and fourth rows", "bbox": "1440 × 338px", "img": "/catalog/openhab/sections/05-property-lower.jpg", "noteZh": "空调、能源、供暖、湿度等是属性类别名称，不是传感器实测值。桌面三列，手机只显示上部单列卡。", "noteEn": "Airconditioning, Energy, Heating and Humidity are category labels, not sensor readings. Desktop uses columns; the phone shows the top part of one stack."},
    {"id": "bottom-tabs", "index": "06", "nameZh": "固定分类导航", "nameEn": "Fixed category tabs", "selector": ".toolbar.tabbar", "bbox": "1440 × 44px", "img": "/catalog/openhab/sections/06-bottom-tabs.jpg", "noteZh": "底部固定标签只切换视图，当前高亮 Properties；未展开属性明细。", "noteEn": "The bottom tabs navigate between views and highlight Properties. No property details were opened."},
  ],
  measuredColors: [
    {"roleZh": "浅灰画布", "roleEn": "Canvas", "cssVar": "--f7-page-bg-color", "hex": "#F3F4F6", "share": "15.6921%"},
    {"roleZh": "左轨灰白", "roleEn": "Rail", "cssVar": "measured rail pixel", "hex": "#F5F5F5", "share": "12.7529%"},
    {"roleZh": "底栏浅色", "roleEn": "Bottom bar", "cssVar": "--f7-bars-bg-color", "hex": "#F7F7F8", "share": "3.8104%"},
    {"roleZh": "灯具黄色", "roleEn": "Lighting yellow", "cssVar": "--f7-color-yellow", "hex": "#FFCC00", "share": "15.0506%"},
    {"roleZh": "门窗蓝色", "roleEn": "Opening blue", "cssVar": "--f7-color-blue", "hex": "#2196F3", "share": "15.2065%"},
    {"roleZh": "空调红色", "roleEn": "HVAC red", "cssVar": "--f7-color-red", "hex": "#FF3B30", "share": "3.8855%"},
    {"roleZh": "媒体青色", "roleEn": "Media teal", "cssVar": "--f7-color-teal", "hex": "#009688", "share": "7.6250%"},
    {"roleZh": "中性灰", "roleEn": "Neutral gray", "cssVar": "measured card pixel", "hex": "#8E8E93", "share": "8.0804%"},
    {"roleZh": "标题墨黑", "roleEn": "Primary ink", "cssVar": "--f7-text-color", "hex": "#000000", "share": "0.3949%"},
    {"roleZh": "标题反白", "roleEn": "White title", "cssVar": "measured white text", "hex": "#FFFFFF", "share": "3.0838%"},
    {"roleZh": "操作橙", "roleEn": "Action orange", "cssVar": "--f7-theme-color", "hex": "#E64A19", "share": "0.0074%"},
  ],
  measuredTypography: [
    {"level": "Large page title", "detectedFamily": "-apple-system, system-ui, Helvetica, Arial, sans-serif", "freeAlternative": "Inter", "size": "26px", "weight": "700", "lineHeight": "25.48px", "tracking": "normal", "cssSnippet": "font-family: system-ui, sans-serif; font-size: 26px; font-weight: 700; line-height: 25.48px; letter-spacing: normal;"},
    {"level": "Date label", "detectedFamily": "-apple-system, system-ui, Helvetica, Arial, sans-serif", "freeAlternative": "Inter", "size": "10.6667px", "weight": "400", "lineHeight": "10.4533px", "tracking": "1px", "cssSnippet": "font-family: system-ui, sans-serif; font-size: 10.6667px; font-weight: 400; line-height: 10.4533px; letter-spacing: 1px;"},
    {"level": "Category heading", "detectedFamily": "-apple-system, system-ui, Helvetica, Arial, sans-serif", "freeAlternative": "Inter", "size": "24px", "weight": "700", "lineHeight": "36px", "tracking": "normal", "cssSnippet": "font-family: system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 36px; letter-spacing: normal;"},
    {"level": "Bottom tab", "detectedFamily": "-apple-system, system-ui, Helvetica, Arial, sans-serif", "freeAlternative": "Inter", "size": "12px", "weight": "500", "lineHeight": "12px", "tracking": "normal", "cssSnippet": "font-family: system-ui, sans-serif; font-size: 12px; font-weight: 500; line-height: 12px; letter-spacing: normal;"},
  ],
  measuredGeometry: [
    {"targetZh": "桌面类别卡", "targetEn": "Desktop card", "radius": "8px", "border": "rgb(0, 0, 0)", "shadow": "rgba(0, 0, 0, 0.2) 0px 10px 20px 0px", "extra": "340 × 150 CSS px; padding 0px", "cssSnippet": "height: 150px; padding: 0px; border-radius: 8px; box-shadow: rgba(0, 0, 0, 0.2) 0px 10px 20px 0px;"},
    {"targetZh": "手机类别卡", "targetEn": "Phone card", "radius": "8px", "border": "rgb(0, 0, 0)", "shadow": "rgba(0, 0, 0, 0.2) 0px 10px 20px 0px", "extra": "370 × 150 CSS px; padding 0px", "cssSnippet": "height: 150px; padding: 0px; border-radius: 8px; box-shadow: rgba(0, 0, 0, 0.2) 0px 10px 20px 0px;"},
    {"targetZh": "底栏导航", "targetEn": "Bottom bar", "radius": "0px", "border": "rgb(0, 0, 0)", "shadow": "none", "extra": "1180 × 44 CSS px; padding 0px", "cssSnippet": "height: 44px; padding: 0px; border-radius: 0px; box-shadow: none;"},
  ],
  hoverDiffs: [
    {"targetZh": "EMS侧栏入口", "targetEn": "EMS navigation", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0.03)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "background-color, color", "cssSnippet": "a[href=\"/page/EMS\"]:hover { background-color: rgba(0, 0, 0, 0.03); color: rgb(0, 0, 0); }"},
    {"targetZh": "Charts侧栏入口", "targetEn": "Charts navigation", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0.03)", "hoverBorder": "rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "background-color, color", "cssSnippet": "a[href=\"/page/chart_tabs\"]:hover { background-color: rgba(0, 0, 0, 0.03); color: rgb(0, 0, 0); }"},
  ],
};
