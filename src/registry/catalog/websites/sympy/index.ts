import type { CatalogBrandSpec } from "@/core/design-md";
import { sympyScrapedData } from "./scraped";
export const sympySpec: CatalogBrandSpec = {
  id: "sympy",
  slug: "sympy.org",
  name: "SymPy",
  kind: "website",
  defaultTheme: "light",
  siteUrl: "https://docs.sympy.org/latest/",
  coverImg: "/catalog/sympy/cover.jpg",
  logoUrl: "/catalog/sympy/sympy-mark.png",
  platformLabel: "Web · Scientific learning documentation",
  category: "Education",
  tags: [
    "Mathematics",
    "Scientific education",
    "Formula typography",
    "Documentation navigation",
    "Code examples"
  ],
  shortTagsZh: ["数学排版", "科学教程", "三栏文档", "代码板块"],
  shortTagsEn: ["Mathematics", "Science learning", "Three-column docs", "Code panels"],
  goodForZh: ["科学教程", "数学文档", "公式排版", "技术知识库"],
  goodForEn: ["Science tutorials", "Math documentation", "Equation typography", "Knowledge bases"],
  notForZh: ["营销首页", "数据仪表", "支付结算"],
  notForEn: ["Marketing pages", "Data dashboards", "Checkout"],
  summaryZh:
    "SymPy 1.14.0真实科学教程，森林绿左栏、白色中列和浅绿色静态示例组成鲜明的数学学习文档。两个真实页面为Calculus和Matrices，390px手机原生收起双侧栏、正文358px，MathJax实际渲染21与11个公式容器；超长代码在原生局部滚动区域内而非页面横向溢出。未执行任何Python示例，全部数学与代码来自官网固定文档。BSD及原标来源：https://uifino.com/catalog/sympy/ATTRIBUTION.txt",
  summaryEn:
    "The actual SymPy 1.14.0 scientific tutorials pair a forest-green topic sidebar, white article and pale-green static examples. Genuine Calculus and Matrices pages reflow at 390px with native hidden lateral drawers and a 358px article; MathJax renders 21 and 11 formula containers. Long examples scroll horizontally in their original local code panels, not across the page. No Python examples were executed. All math and code are from the fixed official documentation. BSD and original mark sources: https://uifino.com/catalog/sympy/ATTRIBUTION.txt",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
    mono: '"DejaVu Sans Mono", SFMono-Regular, Menlo, Consolas, Monaco, "Liberation Mono", "Lucida Console", monospace',
    tracking:
      "Normal computed tracking; mathematical glyphs in native MathJax display, source code in the original monospaced stack",
    serif: false
  },
  radiusScale: ["0px", "3.2px", "8px"],
  defaultRadius: "3.2px",
  spacingScale: [8, 10, 14, 16, 24, 28, 32, 48],
  archetype: "scientific-reference-sidebar-documentation",
  ctaLabel: "Read the tutorial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9FB",
    elevated: "#EEFFCC",
    border: "#EEEBEE",
    ink: "#000000",
    muted: "#53555B",
    accent: "#307748",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#152017",
    surface: "#1F2B20",
    elevated: "#2E3D2A",
    border: "#526A43",
    ink: "#F3F9F0",
    muted: "#BCC9B8",
    accent: "#A4D781",
    accentFg: "#182317"
  },
  rulesZh: [
    "桌面真实三栏1440px：深绿左侧栏绘制304px，中间文章x352宽736px，右目录x1136宽240px。手机390px时双侧栏原生移出视口，保留49px顶部工具条和左右16px正文边距（358px）；禁止把桌面三栏硬压成手机。",
    "白色主画布#FFFFFF、#3B5526左栏和#EEFFCC代码块保留明确颜色角色。封面实际绿色区域及文档版本菜单为真实1440×1920视口，不拉伸侧栏或伪造新版本；深色版为基于原生颜色的对比适配，本次未实际截图。",
    "标题使用实测系统无衬线栈40px/700/50px、二级32px/700/40px，矩阵三级24px/700/30px；正文16px/400/24px。源代码14px/400/16.8px等宽，原生内边距10px 14px。",
    "静态淡绿代码板真实圆角3.2px，主正文保持零卡片阴影；矩阵提示框保留原生3px左边框、8px内部间距。教程部分的实际MathJax21与11个容器全部渲染，不将真实数学排版伪称为图标。",
    "真机两页底部均存在上下篇与版权，桌面8273/9816 CSS px、手机10016/12093 CSS px。从实测h2和footer位置分段，不把侧栏滚动区当导航顶栏；手机较长示例仅在pre overflow-x:auto内原生滚动。"
  ],
  rules: [
    "Use the measured 1440px desktop arrangement: 304px dark-green sidebar, 736px article at x352, and 240px TOC at x1136. At 390px the native drawers move outside the viewport, leaving a 49px top strip and 358px article with 16px margins. Do not squeeze the desktop columns into the phone.",
    "Preserve #FFFFFF canvas, #3B5526 topic sidebar and #EEFFCC code surfaces. The cover version menu and green area come from the real 1440×1920 viewport, not a stretched sidebar or invented version. The dark palette is a contrast adaptation, not an observed dark capture.",
    "Use the measured system sans stack at 40px/700/50px for H1, 32px/700/40px for H2, and 24px/700/30px for matrix H3. Body is 16px/400/24px; code is a mono stack at 14px/400/16.8px with native padding 10px 14px.",
    "Pale-green static code panels use the actual 3.2px radius; the article is not an elevated card grid. Keep the actual matrix note 3px left stroke and 8px inset. All 21 and 11 native MathJax containers rendered on the actual tutorial pages; mathematical glyphs are not generic icons.",
    "The genuine previous/next links and copyright appear at the bottom: 8273/9816 CSS px on desktop and 10016/12093 CSS px on phone. Use actual H2 and footer positions for anatomy, not a false lateral navbar band. Long phone examples use the original pre overflow-x:auto."
  ],
  antiAiRulesZh: [
    "禁止渐变营销英雄区、浮动玻璃卡片或通用产品仪表；真实左置树导航和数学正文是视觉主体。",
    "禁止执行教程代码、截取第三方代码站或伪造数学输出；只参考固定版本的公开静态数学与代码。",
    "禁止将文档主题绿误当全页背景，也不要把淡绿代码板换成如今常见深色编辑器；来源是原始实测。",
    "禁止用桌面裁剪冒充手机，或重排、删掉原生长公式或长代码。必须保留原生代码局部横滑语义和390px自然页面。",
    "禁止更改原版SymPy标志、暗示背书或伪造文档版本菜单；文档原标BSD及完整版权必须随引用。"
  ],
  antiAiRulesEn: [
    "No generic marketing hero, floating glass cards or dashboard: the actual lateral topic tree and scientific article are the visual subject.",
    "Do not execute tutorial examples, capture unrelated code hosts or invent mathematical output. Reference only the fixed release public static mathematics and examples.",
    "Do not misapply forest green to the whole article or replace the pale-green code panels with a fashionable dark editor. These surfaces are measured.",
    "Do not crop desktop as a phone or rearrange and omit native long math or code. Preserve the genuine 390px reflow and local code scrolling.",
    "Do not redraw the original SymPy mark, imply endorsement or fabricate a documentation version menu. Preserve the original logo BSD terms and copyright."
  ],
  scraped: sympyScrapedData
};
