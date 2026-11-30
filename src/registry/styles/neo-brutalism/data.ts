export interface BrutalProductItem {
  readonly id: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly tagZh: string;
  readonly tagEn: string;
  readonly specZh: string;
  readonly specEn: string;
  readonly priceCny: number;
  readonly priceUsd: number;
  readonly posterBg: string;
  readonly imageSrc?: string;
}

export const KLAXON_PRODUCTS: readonly BrutalProductItem[] = [
  {
    id: "dial-dock",
    nameZh: "KNOB-XL 桌面巨型旋钮座",
    nameEn: "KNOB-XL Rotary Macro Dock",
    tagZh: "剪辑调色神器",
    tagEn: "TIMELINE SCRUBBER",
    specZh: "滚花阳极氧化铝大旋钮 + 4 颗热插拔机械键，磁吸底座稳如秤砣。",
    specEn: "Weighted CNC dial with 256-step optical detents and 4 hot-swap macro keys.",
    priceCny: 649,
    priceUsd: 89,
    posterBg: "#BAE6FD",
    imageSrc: "/styles/neo-brutalism/card-rotary-dock.png"
  },
  {
    id: "clear-ears",
    nameZh: "MON-02 透明腔体监听耳机",
    nameEn: "MON-02 Clear Frame Monitors",
    tagZh: "双阻抗直推",
    tagEn: "40MM BERYLLIUM",
    specZh: "烟熏透明聚碳酸酯耳壳直露纯铜音圈，附赠亮橙海绵耳罩与防缠绕双绞线。",
    specEn: "Smoky polycarbonate shells with exposed copper coils and extra orange foam pads.",
    priceCny: 899,
    priceUsd: 129,
    posterBg: "#D9F99D",
    imageSrc: "/styles/neo-brutalism/card-clear-ears.png"
  },
  {
    id: "snap-pad",
    nameZh: "PAD-4 口袋快剪四键小键盘",
    nameEn: "PAD-4 Pocket Shortcut Pad",
    tagZh: "点按下方琴键试手",
    tagEn: "CLICK KEYS TO TEST",
    specZh: "预设撤回、剪切、静音与截图四枚高频快捷键，网页直连三秒改键。",
    specEn: "Pre-mapped to Cut, Undo, Mute, and Snap with zero-install browser remapping.",
    priceCny: 329,
    priceUsd: 45,
    posterBg: "#DDD6FE"
  }
];

export interface SwitchFeelOption {
  readonly id: "tactile" | "clicky" | "silent";
  readonly labelZh: string;
  readonly labelEn: string;
  readonly force: string;
  readonly swatch: string;
  readonly noteZh: string;
  readonly noteEn: string;
}

export const SWITCH_FEELS: readonly SwitchFeelOption[] = [
  {
    id: "tactile",
    labelZh: "段落橘轴",
    labelEn: "Tactile Orange",
    force: "55g",
    swatch: "#FF6B1A",
    noteZh: "确认感极强，回弹干脆利落",
    noteEn: "Sharp tactile bump, snappy return"
  },
  {
    id: "clicky",
    labelZh: "清脆柠黄轴",
    labelEn: "Clicky Lemon",
    force: "48g",
    swatch: "#FFD600",
    noteZh: "扭力弹簧发声，如同老式打字机",
    noteEn: "Crisp click-bar acoustic snap"
  },
  {
    id: "silent",
    labelZh: "静音冰蓝轴",
    labelEn: "Silent Ice",
    force: "42g",
    swatch: "#7DD3FC",
    noteZh: "硅胶缓冲触底，深夜工作室不扰人",
    noteEn: "Dampened bottom-out for late nights"
  }
];
