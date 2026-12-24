import type { CatalogScrapedData } from "@/core/design-md";

export const standardEbooksScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "Browse main: 1320px at 1440px; 302px at 390px.",
  pages: [
    {
      id: "home",
      titleZh: "馆藏检索：Jane Austen",
      titleEn: "Catalog search: Jane Austen",
      path: "/ebooks?query=jane+austen",
      url: "https://standardebooks.org/ebooks?query=jane+austen",
      desktopImg: "/catalog/standard-ebooks/pages/home-desktop.jpg",
      mobileImg: "/catalog/standard-ebooks/pages/home-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "首屏书架入口", "nameEn": "Library introduction", "layoutZh": "刊头和索引", "layoutEn": "Masthead and links", "noteZh": "出版刊头在上，检索标题与两个目录链接在下；手机保留换行导航。这个区域到筛选表单为止。", "noteEn": "The slate publisher masthead, browse title and two entry links form the introduction. The wrapped menu remains visible on mobile; the next area begins at the filter form.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 15.90634}, "mobile": {"topPct": 0.0, "heightPct": 16.59494}}},
        {"index": "02", "nameZh": "馆藏筛选", "nameEn": "Catalog filters", "layoutZh": "原生表单", "layoutEn": "Native controls", "noteZh": "主题是可见的多行选择器，关键词、排序、视图和每页条数独立可调。", "noteEn": "A multi-row subject selector sits beside keyword, sort, view and page-size inputs.", "bounds": {"desktop": {"topPct": 15.90634, "heightPct": 12.75737}, "mobile": {"topPct": 16.59494, "heightPct": 17.67079}}},
        {"index": "03", "nameZh": "检索结果", "nameEn": "Search results", "layoutZh": "图书书架", "layoutEn": "Cover grid", "noteZh": "保留搜索的七项真实结果；书名与作者是独立链接，不用封面替代文字。", "noteEn": "All seven actual results are retained, with a title and author beside each cover.", "bounds": {"desktop": {"topPct": 28.66371, "heightPct": 39.48324}, "mobile": {"topPct": 34.26573, "heightPct": 36.36364}}},
        {"index": "04", "nameZh": "分页", "nameEn": "Pagination", "layoutZh": "前后翻页", "layoutEn": "Page controls", "noteZh": "只有一页搜索结果也保留页号及前后方向标签。", "noteEn": "Even a single results page retains its numbered position and directional labels.", "bounds": {"desktop": {"topPct": 68.14695, "heightPct": 9.64877}, "mobile": {"topPct": 70.62937, "heightPct": 9.54814}}},
        {"index": "05", "nameZh": "页底索引", "nameEn": "Publication footer", "layoutZh": "分层索引", "layoutEn": "Footer links", "noteZh": "将赞助标记、社交入口和出版信息与筛选及书目分开。", "noteEn": "The sponsor, social links and publishing notice live outside the search results.", "bounds": {"desktop": {"topPct": 77.79572, "heightPct": 22.20428}, "mobile": {"topPct": 80.17751, "heightPct": 19.82249}}},
      ],
    },
    {
      id: "pride-and-prejudice",
      titleZh: "《傲慢与偏见》版本资料",
      titleEn: "Pride and Prejudice edition",
      path: "/ebooks/jane-austen/pride-and-prejudice",
      url: "https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice",
      desktopImg: "/catalog/standard-ebooks/pages/pride-and-prejudice-desktop.jpg",
      mobileImg: "/catalog/standard-ebooks/pages/pride-and-prejudice-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "首屏版本题图", "nameEn": "Edition hero", "layoutZh": "刊头与题图", "layoutEn": "Masthead and art", "noteZh": "出版刊头之后是固定 440px 的宽幅原画题图，书名及作者叠在图上。该区域止于题图底边。", "noteEn": "The publisher masthead leads into the 440px-tall painted title panel; its lower edge ends this combined opening section.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 12.37487}, "mobile": {"topPct": 0.0, "heightPct": 10.28944}}},
        {"index": "02", "nameZh": "版本资料与简介", "nameEn": "Edition overview", "layoutZh": "书目与简介", "layoutEn": "Edition summary", "noteZh": "题图之后是作品、篇幅与版本资料，接着是简介；不把书目数据叠进画面。", "noteEn": "Edition metadata and a prose description sit below the artwork and before the reading choices.", "bounds": {"desktop": {"topPct": 12.37487, "heightPct": 12.01278}, "mobile": {"topPct": 10.28944, "heightPct": 13.19826}}},
        {"index": "03", "nameZh": "阅读入口", "nameEn": "Reading options", "layoutZh": "格式分流", "layoutEn": "Format chooser", "noteZh": "按阅读器格式说明适用设备，并将在线阅读另列；本次没有下载电子书或打开正文。", "noteEn": "Ereader formats and online reading are separate choices; no download or book text was accessed.", "bounds": {"desktop": {"topPct": 24.38765, "heightPct": 24.30245}, "mobile": {"topPct": 23.4877, "heightPct": 26.54124}}},
        {"index": "04", "nameZh": "版本沿革", "nameEn": "Edition history", "layoutZh": "版本沿革", "layoutEn": "Edition history", "noteZh": "版本沿革和补充信息排在阅读入口之后，不阻断寻找格式的读者。", "noteEn": "History and technical details follow the format choices, not the other way around.", "bounds": {"desktop": {"topPct": 48.6901, "heightPct": 13.18423}, "mobile": {"topPct": 50.02894, "heightPct": 13.60348}}},
        {"index": "05", "nameZh": "来源与修订", "nameEn": "Sources and corrections", "layoutZh": "来源与校订", "layoutEn": "Source notes", "noteZh": "将转录出处、页面扫描与参与校订说明连在一起，便于追溯版本。", "noteEn": "Transcription, page scans and correction instructions make the edition traceable.", "bounds": {"desktop": {"topPct": 61.87433, "heightPct": 19.46752}, "mobile": {"topPct": 63.63242, "heightPct": 17.78581}}},
        {"index": "06", "nameZh": "相关书目", "nameEn": "Related fiction", "layoutZh": "横向推荐", "layoutEn": "Related shelf", "noteZh": "真正的相关作品书架并非固定清单；手机和桌面的推荐可以不同。", "noteEn": "The related-fiction shelf is dynamic; desktop and phone captures can show different books.", "bounds": {"desktop": {"topPct": 81.34185, "heightPct": 6.92226}, "mobile": {"topPct": 81.41823, "heightPct": 7.91607}}},
        {"index": "07", "nameZh": "出版页尾", "nameEn": "Publisher footer", "layoutZh": "外部链接", "layoutEn": "Footer links", "noteZh": "出版声明与站点链接留在相关书目之后，赞助商不被单独截为资产。", "noteEn": "Publishing links follow the related shelf. The sponsor is not isolated as a separate asset.", "bounds": {"desktop": {"topPct": 88.26411, "heightPct": 11.73589}, "mobile": {"topPct": 89.3343, "heightPct": 10.6657}}},
      ],
    },
  ],
  sections: [
    {"id": "filters", "index": "01", "nameZh": "书架检索", "nameEn": "Library search", "selector": "browse; document CSS y=141–678", "bbox": "1440 × 537px", "img": "/catalog/standard-ebooks/sections/01-filters.jpg", "noteZh": "主题是可见的多行选择器，关键词、排序、视图和每页条数独立可调。", "noteEn": "A multi-row subject selector sits beside keyword, sort, view and page-size inputs."},
    {"id": "first-row", "index": "02", "nameZh": "首排检索结果", "nameEn": "First result row", "selector": "browse; document CSS y=678–1140", "bbox": "1440 × 462px", "img": "/catalog/standard-ebooks/sections/02-first-row.jpg", "noteZh": "保留搜索的七项真实结果；书名与作者是独立链接，不用封面替代文字。", "noteEn": "All seven actual results are retained, with a title and author beside each cover."},
    {"id": "device-formats", "index": "03", "nameZh": "阅读器格式说明", "nameEn": "Ereader format guide", "selector": "book; document CSS y=1145–2067", "bbox": "1440 × 922px", "img": "/catalog/standard-ebooks/sections/03-device-formats.jpg", "noteZh": "按阅读器格式说明适用设备，并将在线阅读另列；本次没有下载电子书或打开正文。", "noteEn": "Ereader formats and online reading are separate choices; no download or book text was accessed."},
    {"id": "edition-history", "index": "04", "nameZh": "版本沿革", "nameEn": "Edition history", "selector": "book; document CSS y=2286–2717", "bbox": "1440 × 431px", "img": "/catalog/standard-ebooks/sections/04-edition-history.jpg", "noteZh": "版本沿革和补充信息排在阅读入口之后，不阻断寻找格式的读者。", "noteEn": "History and technical details follow the format choices, not the other way around."},
    {"id": "sources", "index": "05", "nameZh": "来源与校对", "nameEn": "Sources and corrections", "selector": "book; document CSS y=2905–3684", "bbox": "1440 × 779px", "img": "/catalog/standard-ebooks/sections/05-sources.jpg", "noteZh": "将转录出处、页面扫描与参与校订说明连在一起，便于追溯版本。", "noteEn": "Transcription, page scans and correction instructions make the edition traceable."},
  ],
  measuredColors: [
    {"roleZh": "纸张底色", "roleEn": "Paper", "cssVar": "--reference-paper", "hex": "#E9E7E0", "share": "65.342%"},
    {"roleZh": "刊头蓝灰", "roleEn": "Masthead", "cssVar": "--reference-masthead", "hex": "#394451", "share": "6.490%"},
    {"roleZh": "检索控件", "roleEn": "Field", "cssVar": "--reference-field", "hex": "#DDDBD4", "share": "5.235%"},
    {"roleZh": "筛选操作", "roleEn": "Filter action", "cssVar": "--reference-filter-action", "hex": "#4F9D85", "share": "0.496%"},
    {"roleZh": "正文墨色", "roleEn": "Body text", "cssVar": "--reference-body-text", "hex": "#222222", "share": "0.734%"},
    {"roleZh": "主标题", "roleEn": "Heading", "cssVar": "--reference-heading", "hex": "#333333", "share": "0.192%"},
  ],
  measuredTypography: [
    {"level": "Library heading", "detectedFamily": "League Spartan", "freeAlternative": "Archivo", "size": "44px", "weight": "700", "lineHeight": "52.8px", "tracking": "normal", "cssSnippet": "font: 700 44px/52.8px 'League Spartan';"},
    {"level": "Book title link", "detectedFamily": "Crimson Pro", "freeAlternative": "Newsreader", "size": "19.36px", "weight": "700", "lineHeight": "29.04px", "tracking": "normal", "cssSnippet": "font: 700 19.36px/29.04px 'Crimson Pro';"},
    {"level": "Reading section", "detectedFamily": "League Spartan", "freeAlternative": "Archivo", "size": "30.8px", "weight": "700", "lineHeight": "36.96px", "tracking": "1px", "cssSnippet": "font: 700 30.8px/36.96px 'League Spartan';"},
  ],
  measuredGeometry: [
    {"targetZh": "关键词输入框", "targetEn": "Keyword input", "radius": "5px", "border": "1px solid rgb(119, 119, 119)", "shadow": "rgba(255, 255, 255, 0.5) 1px 1px 0px 0px inset", "extra": "1034 × 73 CSS px; padding 22px 22px 22px 55px", "cssSnippet": "height: 73px; padding: 22px 22px 22px 55px; border-radius: 5px;"},
    {"targetZh": "主题多行框", "targetEn": "Subjects selector", "radius": "5px", "border": "1px solid rgb(119, 119, 119)", "shadow": "rgba(255, 255, 255, 0.5) 1px 1px 0px 0px inset", "extra": "220 × 197 CSS px; padding 22px", "cssSnippet": "height: 197px; padding: 22px; border-radius: 5px;"},
    {"targetZh": "筛选按钮", "targetEn": "Filter button", "radius": "5px", "border": "1px solid rgba(0, 0, 0, 0.5)", "shadow": "rgba(0, 0, 0, 0.5) 2px 2px 0px 0px, rgba(255, 255, 255, 0.5) 1px 1px 0px 0px inset", "extra": "148 × 73 CSS px; padding 22px 44px", "cssSnippet": "height: 73px; padding: 22px 44px; border-radius: 5px;"},
  ],
  hoverDiffs: [
    {"targetZh": "切换到合集", "targetEn": "Browse by collection", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(34, 34, 34)", "restColor": "rgb(34, 34, 34)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(79, 157, 133)", "hoverColor": "rgb(79, 157, 133)", "transition": "all", "cssSnippet": "nav.ebooks-navigation a:hover { background-color: rgba(0, 0, 0, 0); color: rgb(79, 157, 133); }"},
    {"targetZh": "筛选按钮", "targetEn": "Filter action", "restBg": "rgb(79, 157, 133)", "restBorder": "rgba(0, 0, 0, 0.5)", "restColor": "rgb(255, 255, 255)", "hoverBg": "rgb(98, 191, 163)", "hoverBorder": "rgba(0, 0, 0, 0.5)", "hoverColor": "rgb(255, 255, 255)", "transition": "border-color 0.5s, background-color 0.5s", "cssSnippet": "button:hover { background-color: rgb(98, 191, 163); color: rgb(255, 255, 255); }"},
  ],
};
