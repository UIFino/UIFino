export interface RadarContact {
  readonly id: "pylon" | "beacon" | "shear" | "helipad";
  readonly callsign: string;
  readonly label: { readonly zh: string; readonly en: string };
  readonly category: { readonly zh: string; readonly en: string };
  readonly bearingDeg: number;
  readonly rangeNm: number;
  readonly relAltFt: string;
  readonly closureKt: string;
  readonly severity: "caution" | "friendly" | "advisory";
  readonly actionNote: { readonly zh: string; readonly en: string };
}

export const RADAR_CONTACTS: readonly RadarContact[] = [
  {
    id: "pylon",
    callsign: "OBS-318",
    label: { zh: "冰川垭口跨谷高压索塔", en: "Glacier Ridge Catenary Pylon" },
    category: { zh: "微直径线缆障碍", en: "Wire & Tower Hazard" },
    bearingDeg: 342,
    rangeNm: 2.8,
    relAltFt: "+140 ft",
    closureKt: "92 kt",
    severity: "caution",
    actionNote: {
      zh: "毫米波水平极化回波已锁定悬索弧垂，建议右转偏置 12° 越障爬升。",
      en: "94 GHz cross-polar return locked on span sag; offset 12° starboard and climb."
    }
  },
  {
    id: "beacon",
    callsign: "SAR-04",
    label: { zh: "科考队应急雪地信标台", en: "Field Expedition Emergency Transponder" },
    category: { zh: "搜救目标信标", en: "SAR Homing Beacon" },
    bearingDeg: 28,
    rangeNm: 4.6,
    relAltFt: "-620 ft",
    closureKt: "108 kt",
    severity: "friendly",
    actionNote: {
      zh: "406 MHz 搜救引导脉冲信噪比稳定，预计 2 分 34 秒抵达悬停作业区。",
      en: "406 MHz homing burst stable at 24 dB SNR; hover arrival in 02m 34s."
    }
  },
  {
    id: "shear",
    callsign: "WND-19",
    label: { zh: "背风坡下沉风切变锋区", en: "Leeward Rotor Downdraft Cell" },
    category: { zh: "多普勒气象回波", en: "Doppler Shear Cell" },
    bearingDeg: 74,
    rangeNm: 7.2,
    relAltFt: "+380 ft",
    closureKt: "34 kt",
    severity: "caution",
    actionNote: {
      zh: "冰晶散射多普勒测得垂直风速梯度 18 kt，航迹已规划北侧平流走廊。",
      en: "Ice-crystal Doppler velocity gradient 18 kt; lateral bypass corridor plotted."
    }
  },
  {
    id: "helipad",
    callsign: "LZ-K2",
    label: { zh: "二号冰原前进补给起降坪", en: "Forward Firn Fueling Pad LZ-K2" },
    category: { zh: "备降着陆灯阵", en: "precision Approach Pad" },
    bearingDeg: 295,
    rangeNm: 9.4,
    relAltFt: "-1,120 ft",
    closureKt: "64 kt",
    severity: "advisory",
    actionNote: {
      zh: "跑道边灯角反射器阵列清晰成图，下滑道 4.5° 净空无遮挡。",
      en: "Corner-reflector perimeter array resolved; 4.5° approach glideslope clear."
    }
  }
];

export const GAIN_MODES = [
  {
    id: "wire" as const,
    label: { zh: "线缆高敏模式", en: "Wire-Strike High Gain" },
    prfKhz: "42.0 kHz",
    clutterDb: "-18 dB",
    beamWidth: "0.45°",
    desc: {
      zh: "强化山谷高压电线、索道钢缆与无照明气象塔的毫米波窄束反射。",
      en: "Boosts cross-polarized returns for unlit powerlines, ski cables, and guyed masts."
    }
  },
  {
    id: "terrain" as const,
    label: { zh: "白化雪盲地形", en: "Whiteout Terrain Contour" },
    prfKhz: "28.5 kHz",
    clutterDb: "-32 dB",
    beamWidth: "0.80°",
    desc: {
      zh: "穿透吹雪与冻雾层生成等高安全包线，消除平光冰面高度错觉。",
      en: "Penetrates blowing snow and freezing fog to project true ground-clearance contours."
    }
  },
  {
    id: "weather" as const,
    label: { zh: "峡谷风切变测绘", en: "Canyon Rotor Doppler" },
    prfKhz: "19.2 kHz",
    clutterDb: "-24 dB",
    beamWidth: "1.20°",
    desc: {
      zh: "追踪空气中微冰晶径向速度差，提前预警背风坡涡流与冻雨带。",
      en: "Tracks airborne ice-crystal radial velocity shifts to flag leeward mountain rotors."
    }
  }
] as const;

export const SORTIE_LEGS = [
  {
    wp: "WP-ALPHA",
    sector: { zh: "格林德瓦北麓起降站", en: "Grindelwald Base Pad" },
    elev: "3,410 ft",
    wind: "310° / 14 kt",
    clearance: { zh: "净空放行", en: "CLEAR" }
  },
  {
    wp: "WP-BRAVO",
    sector: { zh: "艾格峰西侧索道走廊", en: "West Spur Cable Transit" },
    elev: "7,890 ft",
    wind: "335° / 26 kt",
    clearance: { zh: "线缆告警", en: "WIRE LOCK" }
  },
  {
    wp: "WP-CHARLIE",
    sector: { zh: "少女峰鞍部科考营地", en: "Col Research Outpost" },
    elev: "11,330 ft",
    wind: "290° / 19 kt",
    clearance: { zh: "悬停信标", en: "SAR HOMING" }
  },
  {
    wp: "WP-DELTA",
    sector: { zh: "瓦莱州冰原备降坪", en: "Valais Firn Alternate" },
    elev: "6,240 ft",
    wind: "275° / 11 kt",
    clearance: { zh: "盲降待命", en: "ILS READY" }
  }
] as const;
