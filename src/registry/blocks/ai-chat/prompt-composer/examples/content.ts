import type {
  PromptAttachment,
  PromptComposerInitial,
  PromptComposerLabels,
  PromptModelOption,
  PromptStarterItem
} from "../prompt-composer";

export interface PromptComposerBundle {
  readonly models: readonly PromptModelOption[];
  readonly ready: PromptComposerInitial;
  readonly loading: PromptComposerInitial;
  readonly empty: PromptComposerInitial;
  readonly error: PromptComposerInitial;
  readonly starters: readonly PromptStarterItem[];
  readonly labels: PromptComposerLabels;
}

const enSample: PromptAttachment = {
  id: "att-wind",
  name: "Wind-Tunnel-Pressure-Tap.csv",
  size: "312 KB",
  kind: "sheet",
  pagesOrRows: "1,480 rows",
  tokens: 4620
};

const zhSample: PromptAttachment = {
  id: "att-wind",
  name: "风洞测压点位时程表.csv",
  size: "312 KB",
  kind: "sheet",
  pagesOrRows: "1,480 行",
  tokens: 4620
};

export const content: Record<"en" | "zh", PromptComposerBundle> = {
  en: {
    models: [
      { id: "sonnet-struct", name: "Sonnet 4.5", badge: "Structural review", contextWindow: "200k ctx" },
      { id: "opus-calc", name: "Opus 4.5", badge: "Deep derivation", contextWindow: "200k ctx" },
      { id: "haiku-rfi", name: "Haiku 4.5", badge: "Fast RFI draft", contextWindow: "128k ctx" }
    ],
    ready: {
      heading: "Kengo Studio · Structural Spec Assistant",
      subheading: "Cross-check timber span drawings, geotechnical logs and code clauses in one\u00A0turn",
      defaultModelId: "sonnet-struct",
      defaultPrompt:
        "Check whether the 11.4 m glulam ridge beam in West-Wing-Truss-Rev4 satisfies L/360 live-load deflection given the clay bearing values in Borehole BH-03.",
      citeStandards: true,
      baseTokens: 1200,
      attachments: [
        {
          id: "att-truss",
          name: "West-Wing-Truss-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "18 sheets",
          tokens: 13800
        },
        {
          id: "att-soil",
          name: "Soil-Borehole-BH03.csv",
          size: "184 KB",
          kind: "sheet",
          pagesOrRows: "640 rows",
          tokens: 3380
        }
      ],
      sampleAttachment: enSample
    },
    loading: {
      heading: "Kengo Studio · Structural Spec Assistant",
      subheading: "Cross-check timber span drawings, geotechnical logs and code clauses in one\u00A0turn",
      defaultModelId: "opus-calc",
      defaultPrompt:
        "Verify shear plate bolt spacing at grid node C4 against Eurocode 5 Section 8.3 fire resistance.",
      citeStandards: true,
      baseTokens: 2100,
      attachments: [
        {
          id: "att-truss",
          name: "West-Wing-Truss-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "p. 14 / 18",
          tokens: 22780
        }
      ],
      loadingNote: "Indexing vector callouts on sheet S-14 and verifying bolt edge distances…"
    },
    empty: {
      heading: "Kengo Studio · Structural Spec Assistant",
      subheading: "Attach drawings or schedules to start a code-referenced calculation\u00A0review",
      defaultModelId: "sonnet-struct",
      defaultPrompt: "",
      citeStandards: true,
      baseTokens: 0,
      attachments: [],
      sampleAttachment: enSample
    },
    error: {
      heading: "Kengo Studio · Structural Spec Assistant",
      subheading: "Cross-check timber span drawings, geotechnical logs and code clauses in one\u00A0turn",
      defaultModelId: "sonnet-struct",
      defaultPrompt:
        "Compare north facade point-cloud settlement against baseline benchmark elevations from October.",
      citeStandards: true,
      baseTokens: 1200,
      attachments: [
        {
          id: "att-truss",
          name: "West-Wing-Truss-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "18 sheets",
          tokens: 13800
        },
        {
          id: "att-las",
          name: "North-Facade-Scan-Raw.las",
          size: "412 MB",
          kind: "doc",
          pagesOrRows: "Exceeds 50 MB",
          invalid: true
        }
      ],
      sampleAttachment: enSample,
      errorTitle: "Attachment exceeds per-file upload limit",
      errorDetail:
        "North-Facade-Scan-Raw.las (412 MB) exceeds the 50 MB parser cap. Export a decimated CSV elevation grid or remove the oversized file to send your\u00A0draft."
    },
    starters: [
      {
        id: "st-deflection",
        title: "Long-span camber check",
        summary: "Verify creep factor k_def for service class 2 larch\u00A0beams",
        prompt: "Calculate final creep deflection including k_def = 0.80 for the 11.4 m larch beam."
      },
      {
        id: "st-rfi",
        title: "Draft foundation RFI",
        summary: "Summarize pier footing depth discrepancy around borehole\u00A0BH-03",
        prompt: "Draft contractor RFI #19 regarding the 450 mm weathered shale step at pier P-07."
      },
      {
        id: "st-anchor",
        title: "Baseplate anchor schedule",
        summary: "Tabulate M20 stainless rod embedment across grids\u00A0A–D",
        prompt: "Extract a markdown schedule of M20 baseplate anchor embedment depths across grids A to D."
      }
    ],
    labels: {
      placeholder: "Ask about load combinations, connection details, or draft a site RFI…",
      attach: "Attach file",
      removeAttachment: "Remove attachment",
      citeToggle: "Cite clauses",
      modelAria: "Select reasoning model",
      send: "Run check",
      stop: "Stop",
      startersHeading: "Quick engineering checks",
      sentNotice: "Queued structural specification check",
      emptyTitle: "No drawings or schedules attached yet",
      emptyDescription:
        "Attach structural PDFs, borehole CSV tables or load a starter template to begin\u00A0verification.",
      loadTemplate: "Load wind-pressure template",
      removeInvalid: "Remove oversized file",
      removeAndSend: "Remove & run check",
      retrySend: "Retry check"
    }
  },
  zh: {
    models: [
      { id: "sonnet-struct", name: "Sonnet 4.5", badge: "结构审图", contextWindow: "200k 上下文" },
      { id: "opus-calc", name: "Opus 4.5", badge: "深度验算", contextWindow: "200k 上下文" },
      { id: "haiku-rfi", name: "Haiku 4.5", badge: "联系单快拟", contextWindow: "128k 上下文" }
    ],
    ready: {
      heading: "研构事务所 · 结构规范审查台",
      subheading: "在同一输入框串联木构节点详图、地勘钻孔表与规范条文复核",
      defaultModelId: "sonnet-struct",
      defaultPrompt:
        "结合 BH-03 钻孔承载力数据，复核西翼 11.4 m 落叶松胶合脊梁在活载标准组合下是否满足 L/360 挠度限值。",
      citeStandards: true,
      baseTokens: 1200,
      attachments: [
        {
          id: "att-truss",
          name: "西翼木桁架施工图-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "共 18 张图",
          tokens: 13800
        },
        {
          id: "att-soil",
          name: "地勘钻孔柱状数据-BH03.csv",
          size: "184 KB",
          kind: "sheet",
          pagesOrRows: "640 行",
          tokens: 3380
        }
      ],
      sampleAttachment: zhSample
    },
    loading: {
      heading: "研构事务所 · 结构规范审查台",
      subheading: "在同一输入框串联木构节点详图、地勘钻孔表与规范条文复核",
      defaultModelId: "opus-calc",
      defaultPrompt: "按木结构防火构造条文复核 C4 轴网节点钢插板螺栓端距与顺纹间距。",
      citeStandards: true,
      baseTokens: 2100,
      attachments: [
        {
          id: "att-truss",
          name: "西翼木桁架施工图-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "第 14 / 18 张",
          tokens: 22780
        }
      ],
      loadingNote: "正在解析 S-14 节点详图矢量标注并核对螺栓边距参数…"
    },
    empty: {
      heading: "研构事务所 · 结构规范审查台",
      subheading: "上传结构详图或荷载统计表，开启带条文引注的工程验算",
      defaultModelId: "sonnet-struct",
      defaultPrompt: "",
      citeStandards: true,
      baseTokens: 0,
      attachments: [],
      sampleAttachment: zhSample
    },
    error: {
      heading: "研构事务所 · 结构规范审查台",
      subheading: "在同一输入框串联木构节点详图、地勘钻孔表与规范条文复核",
      defaultModelId: "sonnet-struct",
      defaultPrompt: "对比北立面十月基准水准点，核算檐口测点累计沉降差是否超出预警阈值。",
      citeStandards: true,
      baseTokens: 1200,
      attachments: [
        {
          id: "att-truss",
          name: "西翼木桁架施工图-Rev4.pdf",
          size: "2.4 MB",
          kind: "pdf",
          pagesOrRows: "共 18 张图",
          tokens: 13800
        },
        {
          id: "att-las",
          name: "北立面原始三维点云.las",
          size: "412 MB",
          kind: "doc",
          pagesOrRows: "超出 50 MB",
          invalid: true
        }
      ],
      sampleAttachment: zhSample,
      errorTitle: "单个附件体积超出解析上限",
      errorDetail:
        "「北立面原始三维点云.las」（412 MB）超出单文件 50 MB 上限，已完整保留输入草稿。请移除超限文件或一键移除并立即验算。"
    },
    starters: [
      {
        id: "st-deflection",
        title: "大跨胶合梁长期挠度验算",
        summary: "计入二类环境蠕变系数核算主梁起拱值",
        prompt: "按二类环境湿度条件计入蠕变变形系数 0.80，核算 11.4 m 落叶松主梁长期组合挠度与建议施工起拱值。"
      },
      {
        id: "st-rfi",
        title: "起草基础标高技术核定单",
        summary: "汇总 BH-03 钻孔持力层标高高差问题",
        prompt: "针对 P-07 独立基础处强风化页岩顶面下切 450 mm 情况，起草第 19 号施工技术联系单。"
      },
      {
        id: "st-anchor",
        title: "提取柱脚锚栓埋深明细表",
        summary: "整理 A–D 轴柱脚 M20 锚栓有效埋深",
        prompt: "提取 A 至 D 轴所有柱脚底板 M20 不锈钢锚栓的有效埋深与抗拔承载力明细表。"
      }
    ],
    labels: {
      placeholder: "输入荷载组合疑问、节点构造验算要求，或起草现场技术联系单…",
      attach: "添加附件",
      removeAttachment: "移除附件",
      citeToggle: "附规范条文",
      modelAria: "选择推理模型",
      send: "开始验算",
      stop: "停止生成",
      startersHeading: "常用审图指令",
      sentNotice: "已提交结构规范验算任务",
      emptyTitle: "尚未挂载图纸或数据表",
      emptyDescription: "附加 PDF 施工图、CSV 地勘表，或直接载入下方模板即可开始条文级复核。",
      loadTemplate: "载入风洞测压验算模板",
      removeInvalid: "移除超限文件",
      removeAndSend: "移除并立即验算",
      retrySend: "重新验算"
    }
  }
};
