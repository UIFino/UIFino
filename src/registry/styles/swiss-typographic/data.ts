export type ArchiveCategory = "all" | "architecture" | "acoustics" | "horology";

export interface ArchiveExhibit {
  readonly id: string;
  readonly accession: string;
  readonly year: string;
  readonly category: Exclude<ArchiveCategory, "all">;
  readonly categoryZh: string;
  readonly categoryEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly creatorZh: string;
  readonly creatorEn: string;
  readonly materialZh: string;
  readonly materialEn: string;
  readonly dimensions: string;
  readonly hallZh: string;
  readonly hallEn: string;
  readonly noteZh: string;
  readonly noteEn: string;
  readonly imageSrc: string;
}

export const ARCHIVE_EXHIBITS: readonly ArchiveExhibit[] = [
  {
    id: "turntable-sk4",
    accession: "WB-1958-14",
    year: "1958",
    category: "acoustics",
    categoryZh: "声学器物",
    categoryEn: "Acoustic Object",
    titleZh: "TP-60 铝制直臂黑胶唱机原型",
    titleEn: "TP-60 Brushed Aluminum Turntable",
    creatorZh: "Hans Gugelot & 苏黎世高工声学组",
    creatorEn: "Hans Gugelot & ETH Acoustic Studio",
    materialZh: "阳极拉丝铝板、冷轧折弯白钢、朱砂配重锤",
    materialEn: "Anodized sheet aluminum, folded white steel, vermilion counterweight",
    dimensions: "380 × 290 × 112 mm",
    hallZh: "北翼二层 · 声学馆",
    hallEn: "North Wing · Hall B2",
    noteZh: "摒弃当时流行的雕花木箱家具外壳，将唱盘、直切唱臂与三枚无字铝键严格排布于正交比例网格之上。",
    noteEn:
      "Stripped away ornate wooden cabinet disguises, aligning platter, straight tonearm, and three unlabelled aluminum keys on a strict orthogonal grid.",
    imageSrc: "/styles/swiss-typographic/object-turntable.png"
  },
  {
    id: "pavilion-basel",
    accession: "WB-1964-08",
    year: "1964",
    category: "architecture",
    categoryZh: "建筑模型",
    categoryEn: "Architecture",
    titleZh: "莱茵河畔悬挑展览亭 1:50 木构模型",
    titleEn: "Rhine Cantilever Pavilion 1:50 Model",
    creatorZh: "Fritz Haller & 索洛图恩钢构事务所",
    creatorEn: "Fritz Haller & Solothurn Steel Practice",
    materialZh: "天然椴木板、哑光白卡、车削铝柱与朱砂核心筒",
    materialEn: "Natural basswood, museum board, turned aluminum columns",
    dimensions: "640 × 480 × 195 mm",
    hallZh: "东翼一层 · 构造馆",
    hallEn: "East Wing · Hall A1",
    noteZh: "以标准 1.20 米工业模数柱网支撑无梁平屋顶，唯一涂以朱砂红的螺旋楼梯筒承担全馆垂直动线锚点。",
    noteEn:
      "Built on a 1.20 m structural column grid supporting a flat cantilevered roof, punctuated solely by a vermilion spiral stair core.",
    imageSrc: "/styles/swiss-typographic/object-pavilion-model.png"
  },
  {
    id: "atrium-lightwell",
    accession: "WB-1996-03",
    year: "1996",
    category: "architecture",
    categoryZh: "建筑模型",
    categoryEn: "Architecture",
    titleZh: "巴塞尔铸字厂改造天光中庭与折板雕塑",
    titleEn: "Basel Foundry Skylight Atrium & Folded Steel",
    creatorZh: "Clara Vetter · 巴塞尔市政建筑署",
    creatorEn: "Clara Vetter · Basel Civic Architecture",
    materialZh: "木模清水混凝土、磨砂夹胶天窗、哑光红漆钢板",
    materialEn: "Board-formed concrete, frosted skylight grid, painted steel",
    dimensions: "18.4 × 12.0 × 9.6 m",
    hallZh: "中央天光井 · 一层",
    hallEn: "Central Lightwell · Ground",
    noteZh: "保留 1958 年铸字车间锯齿屋面采光角，引入漫射北向天光洗亮素混凝土墙面与几何折板雕塑。",
    noteEn:
      "Preserves the 1958 type-foundry north skylight geometry, washing raw concrete planes and folded vermilion steel in shadowless daylight.",
    imageSrc: "/styles/swiss-typographic/hero-concrete-atrium.png"
  },
  {
    id: "master-pulse-clock",
    accession: "WB-1953-22",
    year: "1953",
    category: "horology",
    categoryZh: "精密计时",
    categoryEn: "Horology",
    titleZh: "联邦铁路母钟跳秒同步机芯原件",
    titleEn: "Federal Railway Master Pulse Movement",
    creatorZh: "Hans Hilfiker · 伯尔尼信号工坊",
    creatorEn: "Hans Hilfiker · Bern Signal Works",
    materialZh: "拉丝铝合金外圈、钢化白玻与朱砂圆盘秒针",
    materialEn: "Spun aluminum bezel, tempered white dial, vermilion paddle hand",
    dimensions: "Ø 400 × 78 mm",
    hallZh: "西翼二层 · 视觉系统馆",
    hallEn: "West Wing · Hall C2",
    noteZh: "每分钟第 58.5 秒秒针停顿等待母钟电脉冲统一释放，定义了瑞士公共空间精确守时的视觉图腾。",
    noteEn:
      "Pauses for 1.5 seconds at the top of every minute awaiting the master electrical impulse, defining Swiss civic punctuality.",
    imageSrc: "/styles/swiss-typographic/object-turntable.png"
  }
];

export interface SymposiumTalk {
  readonly id: string;
  readonly date: string;
  readonly time: string;
  readonly speakerZh: string;
  readonly speakerEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly hallZh: string;
  readonly hallEn: string;
}

export const SYMPOSIUM_TALKS: readonly SymposiumTalk[] = [
  {
    id: "talk-grid",
    date: "2026.12.06",
    time: "14:00",
    speakerZh: "Prof. Martin Ruegg · 苏黎世艺术大学",
    speakerEn: "Prof. Martin Ruegg · ZHdK Zürich",
    titleZh: "从铅字排印架到流体屏幕：瑞士数学网格的百年迁徙",
    titleEn: "From Lead Type Cases to Fluid Screens: A Century of Modular Grids",
    hallZh: "地下一层报告厅",
    hallEn: "Auditorium B1"
  },
  {
    id: "talk-concrete",
    date: "2026.12.13",
    time: "16:30",
    speakerZh: "Elena Kaufmann · 巴塞尔建筑档案馆",
    speakerEn: "Elena Kaufmann · Basel Architecture Archive",
    titleZh: "天光、比例与素混凝土：莱茵河工业遗产改造实录",
    titleEn: "Daylight, Proportion & Raw Concrete: Adapting Rhine Industrial Heritage",
    hallZh: "北翼中庭长廊",
    hallEn: "North Atrium Gallery"
  },
  {
    id: "talk-industrial",
    date: "2026.12.20",
    time: "15:00",
    speakerZh: "Lukas Meyer · 本展主策展人",
    speakerEn: "Dr. Lukas Meyer · Chief Curator",
    titleZh: "克制的器物：为什么好设计从不需要多余的说明标签",
    titleEn: "Restrained Objects: Why Honest Instruments Need Zero Decoration",
    hallZh: "二层声学馆现场导览",
    hallEn: "Hall B2 Curatorial Tour"
  }
];
