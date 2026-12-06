export interface HorologyCalibre {
  readonly id: "vj09" | "vj14" | "vj21";
  readonly refCode: string;
  readonly name: { readonly zh: string; readonly en: string };
  readonly complication: { readonly zh: string; readonly en: string };
  readonly frequency: string;
  readonly jewels: { readonly zh: string; readonly en: string };
  readonly powerReserve: { readonly zh: string; readonly en: string };
  readonly thicknessMm: string;
  readonly allocationCny: number;
  readonly allocationChf: number;
  readonly note: { readonly zh: string; readonly en: string };
}

export const HOROLOGY_CALIBRES: readonly HorologyCalibre[] = [
  {
    id: "vj09",
    refCode: "CALIBRE VJ-09",
    name: { zh: "汝拉星空 · 偏心月相陀飞轮", en: "Nocturne Céleste · Flying Tourbillon" },
    complication: { zh: "一分钟飞行陀飞轮 · 122 年精密月相", en: "60s Flying Tourbillon · 122-Year Moonphase" },
    frequency: "21,600 vph (3 Hz)",
    jewels: { zh: "33 颗红宝石轴承", en: "33 Ruby Jewels" },
    powerReserve: { zh: "78 小时双发条盒", en: "78h Twin Barrel" },
    thicknessMm: "4.20 mm",
    allocationCny: 428000,
    allocationChf: 52000,
    note: {
      zh: "夹板采用未经电镀的 18K 香槟金手工倒角抛光，蓝钢螺钉经 290°C 明火烤蓝。",
      en: "Solid 18k champagne-gold bridges hand-beveled with anglage and flame-blued steel screws."
    }
  },
  {
    id: "vj14",
    refCode: "CALIBRE VJ-14",
    name: { zh: "山谷回响 · 双追针导柱轮计时", en: "Vallée Rattrapante · Split-Seconds Chrono" },
    complication: { zh: "双导柱轮水平离合 · 瞬跳三十分钟盘", en: "Dual Column-Wheel Rattrapante" },
    frequency: "28,800 vph (4 Hz)",
    jewels: { zh: "41 颗红宝石轴承", en: "41 Ruby Jewels" },
    powerReserve: { zh: "65 小时动力储存", en: "65h Power Reserve" },
    thicknessMm: "5.65 mm",
    allocationCny: 365000,
    allocationChf: 44500,
    note: {
      zh: "双追针钳口经镜面黑抛处理，每一次启动、分段停秒均呈现丝滑清脆的机械段落感。",
      en: "Black-polished steel split-seconds clamps deliver crisp zero-stutter chronograph actuation."
    }
  },
  {
    id: "vj21",
    refCode: "CALIBRE VJ-21",
    name: { zh: "极夜玑镂 · 超薄微型摆陀小三针", en: " Guilloché Minuit · Ultra-Thin Micro-Rotor" },
    complication: { zh: "950 铂金偏心珍珠陀 · 手工玫瑰车床表盘", en: "Platinum Micro-Rotor · Hand-Guilloché Dial" },
    frequency: "25,200 vph (3.5 Hz)",
    jewels: { zh: "29 颗红宝石轴承", en: "29 Ruby Jewels" },
    powerReserve: { zh: "96 小时四日链", en: "96h Four-Day Reserve" },
    thicknessMm: "2.95 mm",
    allocationCny: 248000,
    allocationChf: 29800,
    note: {
      zh: "整枚机芯厚度不足三毫米，表盘由百年古董玫瑰引擎车床逐圈手工镌刻深海波纹。",
      en: "Under 3 mm thin, paired with a midnight-blue dial engine-turned by hand on a 1910 rose lathe."
    }
  }
];

export const REGULATION_POSITIONS = [
  {
    id: "dialUp" as const,
    label: { zh: "表盘朝上（CH）", en: "Dial Up (CH)" },
    rateSec: "+0.3 s/d",
    amplitudeDeg: "294°",
    beatErrMs: "0.1 ms"
  },
  {
    id: "crownDown" as const,
    label: { zh: "表冠朝下（9H）", en: "Crown Down (9H)" },
    rateSec: "-0.2 s/d",
    amplitudeDeg: "281°",
    beatErrMs: "0.2 ms"
  },
  {
    id: "thermal" as const,
    label: { zh: "8°C 至 38°C 温差复测", en: "8°C–38°C Thermal Cycle" },
    rateSec: "+0.1 s/d",
    amplitudeDeg: "288°",
    beatErrMs: "0.1 ms"
  }
] as const;

export const CASE_BESPOKE_OPTIONS = [
  {
    id: "rose" as const,
    label: { zh: "18K 香槟玫瑰金 · 美洲深蓝鳄皮带", en: "18k Champagne Gold · Navy Alligator" },
    deltaCny: 0,
    deltaChf: 0
  },
  {
    id: "platinum" as const,
    label: { zh: "950 缎面铂金 · 手工小牛皮折叠扣", en: "950 Brushed Platinum · Calfskin Deployant" },
    deltaCny: 48000,
    deltaChf: 6000
  }
] as const;
