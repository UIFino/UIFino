import type { StagedStatusItem } from "../staged-status-reveal";

export const printPreflight: Record<
  "en" | "zh",
  {
    edition: string;
    heading: string;
    summary: string;
    rerun: string;
    items: readonly StagedStatusItem[];
  }
> = {
  en: {
    edition: "Monograph Vol. 4 · Offset Press Preflight",
    heading: "Print-ready plate verification",
    summary: "4 passed · 1 margin note",
    rerun: "Re-run preflight",
    items: [
      {
        id: "ink-limit",
        title: "CMYK total area coverage",
        detail: "Peak ink density checked against Munken Polar 120\u00A0gsm uncoated profile.",
        meta: "Max 284% TAC",
        statusLabel: "Passed",
        tone: "done"
      },
      {
        id: "bleed-trim",
        title: "Bleed & crop geometry",
        detail: "All 46 full-bleed photographic plates extend 3.0\u00A0mm beyond trim box.",
        meta: "224 pages",
        statusLabel: "Passed",
        tone: "done"
      },
      {
        id: "font-embed",
        title: "OpenType glyph embedding",
        detail: "Garamond Premier and JetBrains Mono subsets verified with true italic cuts.",
        meta: "14 subsets",
        statusLabel: "Passed",
        tone: "done"
      },
      {
        id: "spine-hinge",
        title: "Smyth-sewn spine allowance",
        detail: "Spread 112–113 section drawing sits 1.8\u00A0mm from the central binding fold.",
        meta: "14.2\u00A0mm spine",
        statusLabel: "Gutter tight",
        tone: "warning"
      },
      {
        id: "isbn-vector",
        title: "Colophon & ISBN-13 vector bar",
        detail: "Pure black K-channel vector bars verified across the back jacket panel.",
        meta: "978-3-908247-42-5",
        monoMeta: true,
        statusLabel: "Passed",
        tone: "done"
      }
    ]
  },
  zh: {
    edition: "《建筑专刊》第四辑 · 胶版印刷印前核验",
    heading: "印前分色与出血检查单",
    summary: "4 项通过 · 1 项中缝提示",
    rerun: "重新运行核验",
    items: [
      {
        id: "ink-limit",
        title: "CMYK 四色总墨量上限",
        detail: "按 120g 蒙肯纯质未涂布纸特性文件校核暗部油墨总覆盖率。",
        meta: "峰值 284%",
        statusLabel: "已通过",
        tone: "done"
      },
      {
        id: "bleed-trim",
        title: "出血位与裁切线尺寸",
        detail: "全书 46 幅满版建筑摄影图均已向外延展 3.0\u00A0mm 出血余量。",
        meta: "共 224 页",
        statusLabel: "已通过",
        tone: "done"
      },
      {
        id: "font-embed",
        title: "OpenType 字形子集嵌入",
        detail: "内文衬线与图表等宽字库均完整嵌入，无伪粗体或缺失生僻字。",
        meta: "14 个子集",
        statusLabel: "已通过",
        tone: "done"
      },
      {
        id: "spine-hinge",
        title: "锁线裸脊跨页折缝余量",
        detail: "第 112–113 页跨版剖面距中缝仅 1.8\u00A0mm，建议微调外移。",
        meta: "书脊 14.2\u00A0mm",
        statusLabel: "中缝偏窄",
        tone: "warning"
      },
      {
        id: "isbn-vector",
        title: "版权页与封底 ISBN 矢量条码",
        detail: "封底勒口条码确认为单黑 K100 矢量路径，无套印重影。",
        meta: "978-3-908247-42-5",
        monoMeta: true,
        statusLabel: "已通过",
        tone: "done"
      }
    ]
  }
};

export const customsTrace: Record<
  "en" | "zh",
  {
    heading: string;
    groupLabel: string;
    shipments: readonly {
      readonly id: string;
      readonly label: string;
      readonly waybillCode: string;
      readonly waybillVolume: string;
      readonly steps: readonly StagedStatusItem[];
    }[];
  }
> = {
  en: {
    heading: "Kiln crate customs clearance",
    groupLabel: "Active shipments",
    shipments: [
      {
        id: "lisbon",
        label: "Lisbon · Montreal",
        waybillCode: "AWB #LIS-51904",
        waybillVolume: "4 stoneware pallets",
        steps: [
          {
            id: "l1",
            title: "Lead-free glaze lab certificate",
            detail: "Food-contact leach report attached to commercial invoice.",
            meta: "Nov 28 · 15:10",
            statusLabel: "Cleared",
            tone: "done"
          },
          {
            id: "l2",
            title: "North Atlantic air transit",
            detail: "Arrived at Mirabel bonded warehouse; temperature log nominal.",
            meta: "Nov 30 · 19:05",
            statusLabel: "Cleared",
            tone: "done"
          },
          {
            id: "l3",
            title: "CBSA random crate inspection",
            detail: "Crate 2 opened for physical packing list verification.",
            meta: "Dec 02 · 13:40",
            statusLabel: "In inspection",
            tone: "warning"
          },
          {
            id: "l4",
            title: "Certificate of origin mismatch",
            detail: "Box 4 kiln mark missing notary seal; broker requested amended PDF.",
            meta: "Dec 02 · 16:05",
            statusLabel: "Action needed",
            tone: "error"
          },
          {
            id: "l5",
            title: "Studio courier handoff",
            detail: "Lift-gate truck queued pending customs release stamp.",
            meta: "Est. Dec 04",
            statusLabel: "Queued",
            tone: "pending"
          }
        ]
      },
      {
        id: "kyoto",
        label: "Kyoto · Copenhagen",
        waybillCode: "AWB #KIX-88412",
        waybillVolume: "6 wooden crates",
        steps: [
          {
            id: "k1",
            title: "Fumigation certificate stamped",
            detail: "ISPM-15 heat-treated cedar crating cleared at Kansai cargo terminal.",
            meta: "Nov 29 · 08:20",
            statusLabel: "Cleared",
            tone: "done"
          },
          {
            id: "k2",
            title: "Export manifest uplifted",
            detail: "Loaded onto cargo pallet ULD-4412 bound for Kastrup hub.",
            meta: "Nov 30 · 01:45",
            statusLabel: "Cleared",
            tone: "done"
          },
          {
            id: "k3",
            title: "TARIC stoneware tariff classification",
            detail: "HS 6912.00 handcrafted tableware duty assessment completed.",
            meta: "Dec 01 · 11:10",
            statusLabel: "Cleared",
            tone: "done"
          },
          {
            id: "k4",
            title: "Gallery lift-gate appointment",
            detail: "Scheduled morning unloading window at Bredgade showroom.",
            meta: "Dec 03 · 09:30",
            statusLabel: "Scheduled",
            tone: "pending"
          }
        ]
      }
    ]
  },
  zh: {
    heading: "器皿木箱跨境清关轨迹",
    groupLabel: "在途运单切换",
    shipments: [
      {
        id: "lisbon",
        label: "里斯本 · 蒙特利尔",
        waybillCode: "AWB #LIS-51904",
        waybillVolume: "共 4 托盘器皿",
        steps: [
          {
            id: "l1",
            title: "无铅食品接触釉面检测单随附",
            detail: "实验室重金属析出报告已关联电子商业发票。",
            meta: "11-28 15:10",
            statusLabel: "已放行",
            tone: "done"
          },
          {
            id: "l2",
            title: "北大西洋干线落地保税仓",
            detail: "抵达米拉贝尔机场监管仓，防震倾角标贴完好。",
            meta: "11-30 19:05",
            statusLabel: "已放行",
            tone: "done"
          },
          {
            id: "l3",
            title: "海关开箱抽检装箱单",
            detail: "2 号木箱正在配合关员核对器皿件数与原产地铭款。",
            meta: "12-02 13:40",
            statusLabel: "查验中",
            tone: "warning"
          },
          {
            id: "l4",
            title: "原产地证签章漏页",
            detail: "4 号箱底款与商会认证附件页码不符，报关行已通知补件。",
            meta: "12-02 16:05",
            statusLabel: "需补单据",
            tone: "error"
          },
          {
            id: "l5",
            title: "尾板货车预约交接",
            detail: "已排定市内专车班次，待海关放行章落定后发车。",
            meta: "预计 12-04",
            statusLabel: "排队中",
            tone: "pending"
          }
        ]
      },
      {
        id: "kyoto",
        label: "京都 · 哥本哈根",
        waybillCode: "AWB #KIX-88412",
        waybillVolume: "共 6 只熏蒸木箱",
        steps: [
          {
            id: "k1",
            title: "木质包装 ISPM-15 热处理签章",
            detail: "关西机场货站核验杉木防震外箱检疫印章通过。",
            meta: "11-29 08:20",
            statusLabel: "已放行",
            tone: "done"
          },
          {
            id: "k2",
            title: "出口舱单配载起飞",
            detail: "装入 ULD-4412 航空集装板直飞凯斯楚普货运枢纽。",
            meta: "11-30 01:45",
            statusLabel: "已放行",
            tone: "done"
          },
          {
            id: "k3",
            title: "欧盟手工日用炻器税号核定",
            detail: "按 HS 6912.00 餐茶具品类完成进口关税与增值税核定。",
            meta: "12-01 11:10",
            statusLabel: "已放行",
            tone: "done"
          },
          {
            id: "k4",
            title: "展厅尾板车卸货预约",
            detail: "已锁定上午时段送达哥本哈根展厅库房。",
            meta: "12-03 09:30",
            statusLabel: "待派送",
            tone: "pending"
          }
        ]
      }
    ]
  }
};
