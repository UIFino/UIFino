export type TypefaceId = "kern-sans" | "kern-serif" | "kern-mono";

export interface TypefaceRelease {
  readonly id: TypefaceId;
  readonly name: string;
  readonly subZh: string;
  readonly subEn: string;
  readonly stylesCountZh: string;
  readonly stylesCountEn: string;
  readonly glyphsCount: string;
  readonly fontCss: string;
  readonly sampleZh: string;
  readonly sampleEn: string;
}

export const TYPEFACE_RELEASES: readonly TypefaceRelease[] = [
  {
    id: "kern-sans",
    name: "Kern Grotesk VF",
    subZh: "无衬线几何屏显可变字族",
    subEn: "Neo-Grotesk Variable Sans",
    stylesCountZh: "9 档字重 + 无级可变轴",
    stylesCountEn: "9 weights + variable axis",
    glyphsCount: "9,420 glyphs",
    fontCss: "var(--font-sans)",
    sampleZh: "纯粹黑白灰阶里的字形骨骼 Ag 0194",
    sampleEn: "Pure Grayscale Architecture Ag 0194"
  },
  {
    id: "kern-serif",
    name: "Kern Display Serif",
    subZh: "高对比现代标题与正文衬线体",
    subEn: "High-Contrast Editorial Serif",
    stylesCountZh: "常规与意大利斜体成对",
    stylesCountEn: "Roman & true italic cuts",
    glyphsCount: "8,160 glyphs",
    fontCss: "var(--font-serif)",
    sampleZh: "刀锋笔画与留白呼吸的平衡 Rg 1968",
    sampleEn: "Sharp Strokes & Calm Counterforms 1968"
  },
  {
    id: "kern-mono",
    name: "Kern Tabular Mono",
    subZh: "零歧义工程代码与制表等宽体",
    subEn: "Zero-Ambiguity Coding Mono",
    stylesCountZh: "支持编程连字与斜杠零",
    stylesCountEn: "Coding ligatures & slashed zero",
    glyphsCount: "4,850 glyphs",
    fontCss: "var(--font-mono)",
    sampleZh: "等宽单元格对齐 0O1lI [2026.12]",
    sampleEn: "Fixed-Pitch Precision 0O1lI [2026.12]"
  }
];

export interface GlyphSpecimen {
  readonly char: string;
  readonly unicode: string;
  readonly metricNoteZh: string;
  readonly metricNoteEn: string;
}

export const GLYPH_SPECIMENS: readonly GlyphSpecimen[] = [
  {
    char: "A",
    unicode: "U+0041",
    metricNoteZh: "顶点内侧掏空微墨阱，防止小字号油墨堆积发糊。",
    metricNoteEn: "Subtle apex ink-trap prevents optical clogging at 10px print sizes."
  },
  {
    char: "g",
    unicode: "U+0067",
    metricNoteZh: "经典双层闭环下延耳笔，增强长段落横向视线引导。",
    metricNoteEn: "Double-storey loop counter anchors horizontal eye-tracking in dense prose."
  },
  {
    char: "&",
    unicode: "U+0026",
    metricNoteZh: "保留文艺复兴手写连字骨架，收笔利落水平切齐。",
    metricNoteEn: "Retains chancery calligraphic spine finished with crisp horizontal terminals."
  },
  {
    char: "0",
    unicode: "U+0030",
    metricNoteZh: "严格 600 单位等宽字身，与大写字母 O 拉开清晰曲率差。",
    metricNoteEn: "Strict 600-unit tabular advance width clearly distinguished from uppercase O."
  },
  {
    char: "永",
    unicode: "U+6C38",
    metricNoteZh: "中宫适度收紧，撇捺末端去喇叭口修饰，适配高分屏渲染。",
    metricNoteEn: "Balanced internal counter-space with crisp unornamented stroke terminals."
  },
  {
    char: "界",
    unicode: "U+754C",
    metricNoteZh: "横竖笔画粗细比 1:1.12，多横等距留白通透不显黑团。",
    metricNoteEn: "Uniform horizontal air-channels prevent dark density patches in CJK blocks."
  }
];

export interface LicenseFormat {
  readonly id: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly baseCny: number;
  readonly baseUsd: number;
}

export const LICENSE_FORMATS: readonly LicenseFormat[] = [
  {
    id: "desktop",
    nameZh: "桌面设计印艺授权",
    nameEn: "Desktop & Print License",
    descZh: "安装于本机用于书籍装帧、海报与品牌标志输出",
    descEn: "Local workstation install for books, identity, and print",
    baseCny: 1800,
    baseUsd: 260
  },
  {
    id: "webfont",
    nameZh: "网页全站自托管授权",
    nameEn: "Self-Hosted Webfont",
    descZh: "交付 WOFF2 可变子集文件，不限月度页面浏览量",
    descEn: "WOFF2 variable subsets with uncapped monthly pageviews",
    baseCny: 2200,
    baseUsd: 320
  },
  {
    id: "app",
    nameZh: "移动与桌面软件内嵌",
    nameEn: "Mobile & Desktop App",
    descZh: "允许打包进 iOS、Android 与原生客户端安装包",
    descEn: "Bundle directly inside native iOS, Android, and desktop apps",
    baseCny: 2600,
    baseUsd: 380
  }
];
