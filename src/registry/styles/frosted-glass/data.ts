export type StationId = "tromso-aurora" | "svalbard-ice" | "lofoten-swell";

export interface AcousticStem {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly freqBand: string;
  readonly defaultPct: number;
}

export interface ListeningStation {
  readonly id: StationId;
  readonly coords: string;
  readonly temp: string;
  readonly elevation: string;
  readonly shortZh: string;
  readonly shortEn: string;
  readonly regionZh: string;
  readonly regionEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly micArrayZh: string;
  readonly micArrayEn: string;
  readonly glowPrimaryDark: string;
  readonly glowSecondaryDark: string;
  readonly glowPrimaryLight: string;
  readonly glowSecondaryLight: string;
  readonly stems: readonly AcousticStem[];
}

export const LISTENING_STATIONS: readonly ListeningStation[] = [
  {
    id: "tromso-aurora",
    coords: "69.649° N · 18.955° E",
    temp: "-11°C",
    elevation: "42 m ASL",
    shortZh: "特罗姆瑟峡湾",
    shortEn: "Tromsø Fjord",
    regionZh: "挪威特罗姆瑟 · 夜间峡湾",
    regionEn: "Tromsø Fjord · Polar Night",
    titleZh: "静水浮冰与极光磁层微鸣",
    titleEn: "Tromsø Mirror Fjord",
    descZh:
      "架设于卡尔瓦峡湾花岗岩岸边的四胶囊球形麦克风阵列，同步收录薄冰轻撞岸石的清脆泛音与高纬度夜风。",
    descEn:
      "Recorded via a quad-capsule ambisonic sphere anchored along Kaldfjord granite ledges, capturing drifting pancake ice and calm polar air.",
    micArrayZh: "四阶球面全景声 · 96kHz / 24-bit",
    micArrayEn: "4th-Order Ambisonics · 96kHz / 24-bit",
    glowPrimaryDark: "rgba(56, 189, 248, 0.34)",
    glowSecondaryDark: "rgba(52, 211, 153, 0.24)",
    glowPrimaryLight: "rgba(14, 165, 233, 0.26)",
    glowSecondaryLight: "rgba(45, 212, 191, 0.20)",
    stems: [
      {
        id: "ice-drift",
        labelZh: "峡湾碎冰轻叩",
        labelEn: "Drifting Fjord Ice",
        freqBand: "180 Hz – 4.2 kHz",
        defaultPct: 72
      },
      {
        id: "polar-breeze",
        labelZh: "雪原低频夜风",
        labelEn: "Sub-Zero Ridge Air",
        freqBand: "42 Hz – 620 Hz",
        defaultPct: 48
      },
      {
        id: "crystal-pad",
        labelZh: "玻璃泛音共鸣",
        labelEn: "Harmonic Glass Drones",
        freqBand: "440 Hz – 8.8 kHz",
        defaultPct: 64
      }
    ]
  },
  {
    id: "svalbard-ice",
    coords: "78.223° N · 15.626° E",
    temp: "-4°C",
    elevation: "185 m ASL",
    shortZh: "斯瓦尔巴冰洞",
    shortEn: "Svalbard Ice",
    regionZh: "斯瓦尔巴群岛 · 蓝冰溶洞",
    regionEn: "Svalbard · Blue Glacier Vault",
    titleZh: "千年冰川融水滴落与冰穹混响",
    titleEn: "Svalbard Blue-Ice Vault",
    descZh:
      "深入朗伊尔城外围天然拱形蓝冰洞穴十二米，捕捉冰壁天然三秒混响中晶莹澄澈的融雪水滴节拍。",
    descEn:
      "Captured twelve meters inside a natural blue-ice cathedral outside Longyearbyen, preserving crystalline melt droplets in a three-second ice decay.",
    micArrayZh: "水下水听器 + 双耳人头麦",
    micArrayEn: "Hydrophone + Binaural Head Array",
    glowPrimaryDark: "rgba(96, 165, 250, 0.36)",
    glowSecondaryDark: "rgba(129, 140, 248, 0.26)",
    glowPrimaryLight: "rgba(56, 189, 248, 0.30)",
    glowSecondaryLight: "rgba(147, 197, 253, 0.26)",
    stems: [
      {
        id: "melt-drops",
        labelZh: "冰穹融雪水滴",
        labelEn: "Crystalline Melt Drops",
        freqBand: "640 Hz – 9.6 kHz",
        defaultPct: 82
      },
      {
        id: "sub-glacier",
        labelZh: "冰下暗河脉动",
        labelEn: "Sub-Glacial Stream",
        freqBand: "35 Hz – 480 Hz",
        defaultPct: 56
      },
      {
        id: "vault-halo",
        labelZh: "天然冰壁残响",
        labelEn: "Ice Cathedral Tail",
        freqBand: "320 Hz – 6.4 kHz",
        defaultPct: 70
      }
    ]
  },
  {
    id: "lofoten-swell",
    coords: "68.080° N · 13.375° E",
    temp: "+2°C",
    elevation: "18 m ASL",
    shortZh: "罗弗敦海岬",
    shortEn: "Lofoten Swell",
    regionZh: "罗弗敦群岛 · 花岗岩海岬",
    regionEn: "Lofoten · Granite Headland",
    titleZh: "北大西洋长周期涌浪与晨雾",
    titleEn: "Lofoten Atlantic Swell",
    descZh:
      "黎明时分面朝挪威海开阔水域，记录十秒一往复的深海涌浪漫过鹅卵石海滩时的绵长呼吸。",
    descEn:
      "Facing the open Norwegian Sea at daybreak where ten-second deep ocean swells roll steadily across wet basalt cobbles.",
    micArrayZh: "防风球宽距立体声对",
    micArrayEn: "Wide Spaced Omni Pair · 96kHz",
    glowPrimaryDark: "rgba(34, 211, 238, 0.32)",
    glowSecondaryDark: "rgba(56, 189, 248, 0.24)",
    glowPrimaryLight: "rgba(14, 165, 233, 0.24)",
    glowSecondaryLight: "rgba(99, 102, 241, 0.16)",
    stems: [
      {
        id: "deep-swell",
        labelZh: "十秒深海慢浪",
        labelEn: "Ten-Second Ocean Swell",
        freqBand: "28 Hz – 850 Hz",
        defaultPct: 78
      },
      {
        id: "cobble-wash",
        labelZh: "砾石退潮细响",
        labelEn: "Cobble Shore Undertow",
        freqBand: "900 Hz – 7.5 kHz",
        defaultPct: 62
      },
      {
        id: "mist-horn",
        labelZh: "远岸海雾泛音",
        labelEn: "Distant Horizon Air",
        freqBand: "190 Hz – 2.4 kHz",
        defaultPct: 44
      }
    ]
  }
];
