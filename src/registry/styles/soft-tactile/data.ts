import type { LocalizedText } from "@/core/styles";

export type ZoneId = "pavilion" | "gallery" | "study" | "bedroom";
export type SceneId = "morning" | "focus" | "dusk" | "sleep";
export type AirflowStage = 1 | 2 | 3 | 4;

export interface ClimateZoneSpec {
  readonly id: ZoneId;
  readonly name: LocalizedText;
  readonly floorArea: LocalizedText;
  readonly baseTempC: number;
  readonly humidityPct: number;
  readonly co2Ppm: number;
  readonly noiseDba: number;
  readonly kelvin: number;
}

export const CLIMATE_ZONES: readonly ClimateZoneSpec[] = [
  {
    id: "gallery",
    name: { zh: "起居主厅", en: "Living Gallery" },
    floorArea: { zh: "南向挑高 · 64 m²", en: "South Double-Height · 64 m²" },
    baseTempC: 22.5,
    humidityPct: 48,
    co2Ppm: 435,
    noiseDba: 21,
    kelvin: 4000
  },
  {
    id: "study",
    name: { zh: "静音书房", en: "Quiet Study" },
    floorArea: { zh: "西侧木作间 · 24 m²", en: "West Timber Study · 24 m²" },
    baseTempC: 21.0,
    humidityPct: 46,
    co2Ppm: 410,
    noiseDba: 18,
    kelvin: 4400
  },
  {
    id: "pavilion",
    name: { zh: "茶室东厢", en: "Tea Pavilion" },
    floorArea: { zh: "庭院连廊 · 18 m²", en: "Courtyard Veranda · 18 m²" },
    baseTempC: 23.0,
    humidityPct: 52,
    co2Ppm: 398,
    noiseDba: 19,
    kelvin: 3200
  },
  {
    id: "bedroom",
    name: { zh: "北向主卧", en: "North Suite" },
    floorArea: { zh: "内庭静区 · 32 m²", en: "Inner Courtyard · 32 m²" },
    baseTempC: 19.5,
    humidityPct: 50,
    co2Ppm: 390,
    noiseDba: 17,
    kelvin: 2700
  }
];

export interface TactileScenePreset {
  readonly id: SceneId;
  readonly label: LocalizedText;
  readonly detail: LocalizedText;
  readonly tempDelta: number;
  readonly airflow: AirflowStage;
  readonly kelvin: number;
}

export const TACTILE_SCENES: readonly TactileScenePreset[] = [
  {
    id: "morning",
    label: { zh: "晨间焕新", en: "Morning Purge" },
    detail: { zh: "大风量置换新风 · 清朗昼光", en: "Fresh-air flush · 4600K" },
    tempDelta: -0.5,
    airflow: 3,
    kelvin: 4600
  },
  {
    id: "focus",
    label: { zh: "恒温专注", en: "Studio Focus" },
    detail: { zh: "平衡层流送风 · 自然天光", en: "Laminar flow · 4000K" },
    tempDelta: 0,
    airflow: 2,
    kelvin: 4000
  },
  {
    id: "dusk",
    label: { zh: "日落柔温", en: "Dusk Warmth" },
    detail: { zh: "微幅升温暖意 · 琥珀漫射", en: "Radiant warmth · 3000K" },
    tempDelta: 1.0,
    airflow: 2,
    kelvin: 3000
  },
  {
    id: "sleep",
    label: { zh: "深睡静风", en: "Night Whisper" },
    detail: { zh: "17 分贝超静音 · 零蓝光夜灯", en: "17 dBA silent · 2400K" },
    tempDelta: -1.5,
    airflow: 1,
    kelvin: 2400
  }
];

export interface CeramicHardwareUnit {
  readonly id: string;
  readonly modelCode: string;
  readonly title: LocalizedText;
  readonly finishSpec: LocalizedText;
  readonly dimensions: string;
  readonly priceCny: number;
  readonly priceUsd: number;
}

export const CERAMIC_HARDWARE_UNITS: readonly CeramicHardwareUnit[] = [
  {
    id: "sora-c2",
    modelCode: "SORA C2",
    title: {
      zh: "双联哑光素瓷温湿新风主控台",
      en: "Dual-Gang Matte Porcelain Climate Console"
    },
    finishSpec: {
      zh: "1200°C 素烧硅酸铝陶瓷面板 · 霍尔磁编阳极铝旋钮",
      en: "Kiln-fired matte aluminosilicate ceramic · Hall-effect aluminum dial"
    },
    dimensions: "172 × 86 × 11 mm",
    priceCny: 5680,
    priceUsd: 790
  },
  {
    id: "sora-c1",
    modelCode: "SORA C1",
    title: {
      zh: "单联房间微浮雕键帽分控器",
      en: "Single-Gang Tactile Keycap Room Controller"
    },
    finishSpec: {
      zh: "四键人体工学微凹陶瓷键帽 · 内嵌温湿与二氧化碳探头",
      en: "Four 12px sculpted ceramic keycaps · Built-in NDIR CO₂ sensor"
    },
    dimensions: "86 × 86 × 11 mm",
    priceCny: 3280,
    priceUsd: 460
  },
  {
    id: "sora-s4",
    modelCode: "SORA S4",
    title: {
      zh: "磁吸平嵌微孔环境感知模块",
      en: "Flush Magnetic Micro-Louvre Air Sensor"
    },
    finishSpec: {
      zh: "墙面齐平隐形安装 · 实时监测 PM2.5、VOC 与露点温度",
      en: "Flush plaster-in mount · Tracks PM2.5, VOC & dew-point margin"
    },
    dimensions: "86 × 86 × 6 mm",
    priceCny: 1480,
    priceUsd: 210
  }
];
