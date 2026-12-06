import type {
  InlineDisclosureBadgeTone,
  InlineDisclosureTrailingTone
} from "../inline-disclosure-list";

interface LedgerEntrySeed {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly trailing: string;
  readonly trailingTone?: InlineDisclosureTrailingTone;
  readonly badge: string;
  readonly badgeTone: InlineDisclosureBadgeTone;
  readonly details: readonly { readonly label: string; readonly value: string; readonly mono?: boolean }[];
  readonly note?: string;
  readonly actionLabel: string;
  readonly feedbackText: string;
}

export const bankLedger: Record<
  "en" | "zh",
  {
    readonly account: string;
    readonly heading: string;
    readonly expandAll: string;
    readonly collapseAll: string;
    readonly items: readonly LedgerEntrySeed[];
  }
> = {
  en: {
    account: "Operating Treasury · USD ••4810",
    heading: "Recent settlements",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    items: [
      {
        id: "tx-kanso",
        title: "Kanso Press Ltd.",
        subtitle: "Incoming SWIFT wire · Invoice #KP-2094",
        trailing: "+$12,400.00",
        trailingTone: "positive",
        badge: "Wire credited",
        badgeTone: "neutral",
        details: [
          { label: "Value date (EST)", value: "2026-11-28 09:14", mono: true },
          { label: "Counterparty IBAN", value: "GB29 NWBK •••• 0192", mono: true },
          { label: "Exchange rate", value: "1.0000 USD" },
          { label: "Reference code", value: "FED-8841209-KP", mono: true }
        ],
        note: "Matched automatically to Q4 book distribution terms.",
        actionLabel: "Download voucher",
        feedbackText: "Downloaded PDF voucher for Kanso Press Ltd."
      },
      {
        id: "tx-atelier",
        title: "Atelier Nord Ceramics",
        subtitle: "ACH batch payout · Kiln batch #14",
        trailing: "-$4,820.00",
        badge: "ACH cleared",
        badgeTone: "neutral",
        details: [
          { label: "Value date (EST)", value: "2026-11-27 16:42", mono: true },
          { label: "Routing / Account", value: "021000021 / ••7731", mono: true },
          { label: "Approved by", value: "Clara Lindholm" },
          { label: "Ledger category", value: "Raw stoneware & glaze" }
        ],
        note: "Includes 2% early settlement discount for net-10 payment.",
        actionLabel: "Download voucher",
        feedbackText: "Downloaded PDF voucher for Atelier Nord Ceramics"
      },
      {
        id: "tx-fjord",
        title: "Fjord Sea Freight AS",
        subtitle: "SEPA instant transfer · Container OSL-419",
        trailing: "-$1,190.50",
        badge: "Customs hold",
        badgeTone: "warning",
        details: [
          { label: "Initiated (EST)", value: "2026-11-26 11:08", mono: true },
          { label: "FX conversion", value: "EUR 1,120.00 @ 1.0629" },
          { label: "Port of entry", value: "Rotterdam Waalhaven" },
          { label: "Bill of lading", value: "BOL-99301-NO", mono: true }
        ],
        note: "Awaiting counter-signed commercial invoice from customs broker.",
        actionLabel: "Upload invoice",
        feedbackText: "Opened customs invoice upload for Fjord Sea Freight AS"
      },
      {
        id: "tx-sora",
        title: "Sora Industrial Design",
        subtitle: "ACH credit · Retainer milestone 2",
        trailing: "+$6,500.00",
        trailingTone: "positive",
        badge: "Reconciled",
        badgeTone: "neutral",
        details: [
          { label: "Value date (EST)", value: "2026-11-24 14:05", mono: true },
          { label: "Originating bank", value: "First Republic ••3309" },
          { label: "Project code", value: "PRJ-LAMP-04", mono: true },
          { label: "Tax treatment", value: "Zero-rated export service" }
        ],
        actionLabel: "Download voucher",
        feedbackText: "Downloaded PDF voucher for Sora Industrial Design"
      }
    ]
  },
  zh: {
    account: "基本结算户 · CNY ••4810",
    heading: "近期银企对账流水",
    expandAll: "全部展开",
    collapseAll: "全部收起",
    items: [
      {
        id: "tx-kanso",
        title: "简素出版印务有限公司",
        subtitle: "电汇入账 · 发行结算单 #KP-2094",
        trailing: "+¥89,200.00",
        trailingTone: "positive",
        badge: "电汇入账",
        badgeTone: "neutral",
        details: [
          { label: "入账时间", value: "2026-11-28 09:14", mono: true },
          { label: "对方账号", value: "3100 6642 •••• 0192", mono: true },
          { label: "支付渠道", value: "大额实时支付系统" },
          { label: "银行流水号", value: "CNAPS-8841209", mono: true }
        ],
        note: "已自动关联第四季度馆配图书批发合同应收款。",
        actionLabel: "下载电子回单",
        feedbackText: "已下载「简素出版印务有限公司」电子回单 PDF"
      },
      {
        id: "tx-atelier",
        title: "北境器皿手作工坊",
        subtitle: "对公转账 · 第 14 窑坯体尾款",
        trailing: "-¥34,680.00",
        badge: "已清算",
        badgeTone: "neutral",
        details: [
          { label: "清算时间", value: "2026-11-27 16:42", mono: true },
          { label: "收款行号 / 尾号", value: "10236100 / ••7731", mono: true },
          { label: "复核审批人", value: "林澄" },
          { label: "核算科目", value: "原材料 · 高温陶土与灰釉" }
        ],
        note: "适用十日内早付 2% 现金折扣条款。",
        actionLabel: "下载电子回单",
        feedbackText: "已下载「北境器皿手作工坊」电子回单 PDF"
      },
      {
        id: "tx-fjord",
        title: "峡湾远洋货运代理",
        subtitle: "跨境付汇 · 货柜 OSL-419 海运费",
        trailing: "-¥8,590.50",
        badge: "报关核验",
        badgeTone: "warning",
        details: [
          { label: "提交时间", value: "2026-11-26 11:08", mono: true },
          { label: "购汇折算", value: "EUR 1,120.00 @ 7.6701" },
          { label: "目的港区", value: "鹿特丹瓦尔港区" },
          { label: "海运提单号", value: "BOL-99301-NO", mono: true }
        ],
        note: "等待报关行补传商业发票双签扫描件。",
        actionLabel: "补传商业发票",
        feedbackText: "已打开「峡湾远洋货运代理」报关单据上传面板"
      },
      {
        id: "tx-sora",
        title: "空野工业设计事务所",
        subtitle: "银企直连收款 · 灯具研发二期款",
        trailing: "+¥46,800.00",
        trailingTone: "positive",
        badge: "已勾对",
        badgeTone: "neutral",
        details: [
          { label: "入账时间", value: "2026-11-24 14:05", mono: true },
          { label: "付款行尾号", value: "招商银行 ••3309" },
          { label: "归属项目号", value: "PRJ-LAMP-04", mono: true },
          { label: "发票状态", value: "数电专票已勾选认证" }
        ],
        actionLabel: "下载电子回单",
        feedbackText: "已下载「空野工业设计事务所」电子回单 PDF"
      }
    ]
  }
};

export const cameraService = {
  en: {
    heading: "Optical lab service & calibration",
    subheading: "Authorized bench calibration procedures and turnaround windows",
    items: [
      {
        id: "shutter-cal",
        title: "Leaf shutter timing & spring tension",
        subtitle: "Central lens shutters from 1 s to 1/1000 s",
        trailing: "4 business days",
        badge: "Included",
        badgeTone: "positive" as const,
        details: [
          { label: "Test tolerance", value: "±0.08 EV (1s–1/1000s)" },
          { label: "Lubricant spec", value: "Moebius synthetic oil" },
          { label: "Parts warranty", value: "24 months certificate" },
          { label: "Bench fee", value: "$185 flat per lens" }
        ],
        note: "Includes laser photo-transistor timing chart before and after service."
      },
      {
        id: "flange-collimation",
        title: "Body flange & rangefinder collimation",
        subtitle: "Mount parallelism shimmed to 0.005 mm",
        trailing: "3 business days",
        badge: "Precision",
        badgeTone: "neutral" as const,
        details: [
          { label: "Autocollimator", value: "Trioptics 600 mm bench" },
          { label: "Shim increments", value: "0.005 mm brass foil" },
          { label: "Sensor plane", value: "Checked at 4 corners" },
          { label: "Bench fee", value: "$140 body only" }
        ]
      },
      {
        id: "courier-cover",
        title: "Insured two-way studio courier",
        subtitle: "Pelican flight case dispatched prior to intake",
        trailing: "Next-day air",
        details: [
          { label: "Declared value", value: "Up to $18,000 per case" },
          { label: "Humidity pack", value: "45% RH two-way silica" },
          { label: "Signature rule", value: "Direct adult signature" },
          { label: "Round-trip fee", value: "$48 continental" }
        ]
      }
    ]
  },
  zh: {
    heading: "中画幅光学检修与标定规程",
    subheading: "实验室级镜间快门保养、法兰距准直与寄修保障",
    items: [
      {
        id: "shutter-cal",
        title: "镜间叶片快门测速与发条张力调校",
        subtitle: "覆盖 1 秒至 1/1000 秒全档位机械及电磁镜间快门",
        trailing: "4 个工作日",
        badge: "整机含此项",
        badgeTone: "positive" as const,
        details: [
          { label: "全档位误差", value: "控制在 ±0.08 EV 以内" },
          { label: "润滑脂标准", value: "瑞士 Moebius 合成油" },
          { label: "质保期限", value: "24 个月签章质保" },
          { label: "单项工时费", value: "¥1,280 / 支镜头" }
        ],
        note: "随附调校前后光电传感器实测快门曲线对比单。"
      },
      {
        id: "flange-collimation",
        title: "机身法兰距与黄斑无穷远平行度准直",
        subtitle: "卡口平面四角垫片微调精度至 0.005 mm",
        trailing: "3 个工作日",
        badge: "光学精密级",
        badgeTone: "neutral" as const,
        details: [
          { label: "准直仪基准", value: "600 mm 平行光管台架" },
          { label: "垫片步进", value: "0.005 mm 精密黄铜箔" },
          { label: "焦平面复核", value: "中心与四角五点联测" },
          { label: "单项工时费", value: "¥960 / 台机身" }
        ]
      },
      {
        id: "courier-cover",
        title: "双向保价恒湿防护箱寄修",
        subtitle: "预约后先行寄出定制内衬防护硬箱",
        trailing: "次日达航空件",
        details: [
          { label: "单箱保价上限", value: "¥120,000 足额承保" },
          { label: "箱内控湿", value: "45% RH 双向调湿包" },
          { label: "签收规则", value: "本人凭验证码当面拆封" },
          { label: "往返运费", value: "¥160 全国一口价" }
        ]
      }
    ]
  }
} as const;
