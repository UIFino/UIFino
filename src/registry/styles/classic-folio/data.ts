export interface FolioVolume {
  readonly id: "sidereus" | "horologium" | "opticks";
  readonly latinTitle: string;
  readonly title: { readonly zh: string; readonly en: string };
  readonly author: { readonly zh: string; readonly en: string };
  readonly year: string;
  readonly pages: { readonly zh: string; readonly en: string };
  readonly clothTone: string;
  readonly spineLabel: string;
  readonly priceCny: number;
  readonly priceUsd: number;
  readonly synopsis: { readonly zh: string; readonly en: string };
  readonly dropCap: string;
  readonly excerpt: { readonly zh: string; readonly en: string };
  readonly marginalia: readonly {
    readonly marker: string;
    readonly note: { readonly zh: string; readonly en: string };
  }[];
}

export const FOLIO_VOLUMES: readonly FolioVolume[] = [
  {
    id: "sidereus",
    latinTitle: "Sidereus Nuncius",
    title: {
      zh: "星际信使：木卫四星与月面山脉手稿",
      en: "Sidereus Nuncius: Starry Messenger"
    },
    author: {
      zh: "伽利略·伽利莱 著 · 帕多瓦底本新译",
      en: "Galileo Galilei · Venice 1610 Facsimile & Translation"
    },
    year: "1610 / 2026",
    pages: { zh: "248 页 · 含 14 幅铜版蚀刻星图", en: "248 pp · 14 Copperplate Lunar Plates" },
    clothTone: "#1F293D",
    spineLabel: "ALDINE · VOL. IV",
    priceCny: 320,
    priceUsd: 48,
    synopsis: {
      zh: "以一比一复刻威尼斯初版铜版月相蚀刻画，收录望远镜倍率推算原稿与佛罗伦萨书信校勘。",
      en: "Restores the original Venetian copperplate lunar wash drawings alongside newly typeset optical notes."
    },
    dropCap: "夜",
    excerpt: {
      zh: "夜幕初垂时，我将新磨制的双透镜筒对准上弦月明暗交界线。那里并非亚里士多德学派假想的光滑球体，而是犬牙交错的环形山脊——晨光先照亮孤峰顶端，恰似阿尔卑斯山谷尚未散尽阴影时的金顶。",
      en: "Turning the newly ground lead-glass tube toward the lunar terminator, I beheld no polished crystalline sphere, but jagged amphitheaters catching early sunlight exactly like Alpine peaks above shadowed valleys."
    },
    marginalia: [
      {
        marker: "†",
        note: {
          zh: "帕多瓦手稿原注：物镜口径 37 毫米，实测角分辨率约 12 角秒。",
          en: "Padua folio note: 37 mm aperture objective stopped down to curb chromatic fringe."
        }
      },
      {
        marker: "‡",
        note: {
          zh: "本版采用 120g 纯棉无酸道林纸双色套印，星图折页可完全平摊展开。",
          en: "Printed duotone on 120gsm mould-made cotton paper with Smythe-sewn flat-lay spine."
        }
      }
    ]
  },
  {
    id: "horologium",
    latinTitle: "Horologium Oscillatorium",
    title: {
      zh: "钟摆计时论：摆线等时性与航海经度",
      en: "Horologium Oscillatorium: On Pendulum Motion"
    },
    author: {
      zh: "克里斯蒂安·惠更斯 著 · 海牙科学院藏本",
      en: "Christiaan Huygens · Paris 1673 Royal Printing"
    },
    year: "1673 / 2026",
    pages: { zh: "312 页 · 附黄铜擒纵机构拉页", en: "312 pp · Fold-out Escapement Geometry" },
    clothTone: "#5B1E28",
    spineLabel: "ALDINE · VOL. VII",
    priceCny: 360,
    priceUsd: 54,
    synopsis: {
      zh: "完整重排渐屈线几何证明与双颊摆线夹板机械制图，见证精密机械与微积分前夜的交汇。",
      en: "Pairs Huygens' cycloidal cheek geometry with crisp redrawn mechanical plates and Latin-English apparatus."
    },
    dropCap: "若",
    excerpt: {
      zh: "若仅任重锤沿圆弧自由摆动，大幅摆动所需周期必略长于微幅摆动；唯有以两条旋轮线黄铜弧片轻束丝悬，无论船身在风浪中倾斜几许，钟摆每一次往复皆严守同一节律。",
      en: "A simple circular arc betrays isochronism at wide swings; yet bounded between two cycloidal brass cheeks, the suspended bob completes every oscillation in invariant measure across rolling seas."
    },
    marginalia: [
      {
        marker: "†",
        note: {
          zh: "巴黎皇家印书局原刻本第 47 页木刻版画经三百倍显微扫描重修。",
          en: "Woodcut diagrams on p. 47 restored line-by-line from the Leiden observatory copy."
        }
      },
      {
        marker: "‡",
        note: {
          zh: "书口三面施 22K 哑光金箔压边，防潮耐藏。",
          en: "Three-edge 22k matte gilt burnishing protects cotton signatures against coastal humidity."
        }
      }
    ]
  },
  {
    id: "opticks",
    latinTitle: "Tractatus de Lumine",
    title: {
      zh: "光与棱镜手稿：冰洲石双折射实验录",
      en: "Treatise on Light & Iceland Spar Prisms"
    },
    author: {
      zh: "伊拉斯谟·巴托林 等著 · 哥本哈根选编",
      en: "Erasmus Bartholin & Isaac Newton · Curated Anthology"
    },
    year: "1669 / 2026",
    pages: { zh: "280 页 · 双色光谱几何插页", en: "280 pp · Two-Color Spectral Ray Plates" },
    clothTone: "#4A432A",
    spineLabel: "ALDINE · VOL. IX",
    priceCny: 340,
    priceUsd: 52,
    synopsis: {
      zh: "汇集十七世纪暗室棱镜分光手记与方解石寻常光、非常光几何作图，重现光学奠基现场。",
      en: "Brings together dark-chamber prism experiments and calcite double-refraction geometric ray tracings."
    },
    dropCap: "百",
    excerpt: {
      zh: "百叶窗仅留一孔细如银针的日光，穿过三棱玻璃投向对面亚麻白墙，原本浑然无色的光束竟延展为长逾五倍的绚烂色带；再置一块第二棱镜于其后，单色之光便不再发生二度分解。",
      en: "Admitting a sunbeam through a pinhole shutter across a darkened chamber, the flint glass prism elongated white light fivefold—and a second crucial prism proved a pure ray suffers no further splitting."
    },
    marginalia: [
      {
        marker: "†",
        note: {
          zh: "插图全部采用朱砂红与炭黑双专色石版风格精印。",
          en: "Ray diagrams printed in vermilion and lampblack registration on heavy rag stock."
        }
      },
      {
        marker: "‡",
        note: {
          zh: "随书附赠压印编号藏书票与书脊丝绒书签带。",
          en: "Includes letterpress numbered ex-libris bookplate and woven silk ribbon marker."
        }
      }
    ]
  }
];

export const BINDING_TIERS = [
  {
    id: "linen" as const,
    label: { zh: "亚麻布面精装本", en: "Belgian Linen Hardcover" },
    deltaCny: 0,
    deltaUsd: 0,
    spec: {
      zh: "120g 纯棉象牙道林纸 · 锁线圆脊平摊",
      en: "120gsm ivory cotton paper · Smyth-sewn flat spine"
    }
  },
  {
    id: "slipcase" as const,
    label: { zh: "烫金函套典藏本", en: "Gilt-Edged Slipcase Edition" },
    deltaCny: 140,
    deltaUsd: 22,
    spec: {
      zh: "三面 22K 哑光金口 · 附重磅卡纸防尘函套",
      en: "22k gilt edges · Custom archival board slipcase"
    }
  },
  {
    id: "vellum" as const,
    label: { zh: "编号手工半羊皮本", en: "Numbered Quarter-Vellum" },
    deltaCny: 360,
    deltaUsd: 56,
    spec: {
      zh: "限印三百册 · 手工烫印藏书编号与黄铜书签",
      en: "Edition of 300 · Hand-numbered colophon & brass marker"
    }
  }
] as const;
