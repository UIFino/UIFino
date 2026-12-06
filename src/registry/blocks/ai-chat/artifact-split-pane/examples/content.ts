import type {
  ArtifactRevision,
  ArtifactSplitPaneLabels,
  ArtifactWorkspaceData
} from "../artifact-split-pane";

export interface ArtifactSplitBundle {
  readonly ready: ArtifactWorkspaceData;
  readonly loading: ArtifactWorkspaceData;
  readonly empty: ArtifactWorkspaceData;
  readonly error: ArtifactWorkspaceData;
  readonly labels: ArtifactSplitPaneLabels;
}

const enV3Fixed: ArtifactRevision = {
  id: "rev-v3",
  versionLabel: "v3 · Dual currency",
  filename: "0042_split_settlement_currency.sql",
  tableName: "ledger.payout_entries",
  summary: "Separates invoice currency from bank settlement currency with locked FX rate\u00A0precision.",
  rowEstimate: "Est. 1.84M rows · zero-lock",
  columns: [
    {
      name: "entry_id",
      dataType: "uuid",
      constraint: "PRIMARY KEY",
      note: "Deterministic ULID-ordered payout identifier"
    },
    {
      name: "invoice_minor",
      dataType: "bigint",
      constraint: "CHECK (> 0)",
      note: "Original billed amount in minor units"
    },
    {
      name: "settled_minor",
      dataType: "bigint",
      constraint: "NOT NULL",
      note: "Net bank settlement after Nostro wire fee"
    },
    {
      name: "fx_rate_micros",
      dataType: "numeric(14,6)",
      constraint: "NOT NULL",
      note: "Locked ECB fixing rate at clearing timestamp"
    },
    {
      name: "settled_ccy",
      dataType: "varchar(3)",
      constraint: "REFERENCES",
      note: "ISO-4217 destination clearing currency"
    }
  ],
  codeLines: [
    "ALTER TABLE ledger.payout_entries",
    "  RENAME COLUMN amount_cents TO invoice_minor;",
    "",
    "ALTER TABLE ledger.payout_entries",
    "  ADD COLUMN settled_minor bigint NOT NULL DEFAULT 0,",
    "  ADD COLUMN fx_rate_micros numeric(14,6) NOT NULL DEFAULT 1.000000,",
    "  ADD COLUMN settled_ccy varchar(3) NOT NULL DEFAULT 'EUR'",
    "    REFERENCES ref.iso_currencies (code);",
    "",
    "CREATE INDEX CONCURRENTLY idx_payout_settled_ccy",
    "  ON ledger.payout_entries (settled_ccy, cleared_at DESC);"
  ],
  diffLines: [
    { kind: "ctx", text: "TABLE ledger.payout_entries (" },
    { kind: "del", text: "  amount_cents bigint NOT NULL," },
    { kind: "del", text: "  currency varchar(3) NOT NULL DEFAULT 'USD'," },
    { kind: "add", text: "  invoice_minor bigint NOT NULL CHECK (invoice_minor > 0)," },
    { kind: "add", text: "  settled_minor bigint NOT NULL," },
    { kind: "add", text: "  fx_rate_micros numeric(14,6) NOT NULL," },
    { kind: "add", text: "  settled_ccy varchar(3) NOT NULL REFERENCES ref.iso_currencies(code)," },
    { kind: "ctx", text: "  cleared_at timestamptz NOT NULL" },
    { kind: "ctx", text: ");" }
  ]
};

const enV3Draft: ArtifactRevision = {
  ...enV3Fixed,
  columns: enV3Fixed.columns.map((c) =>
    c.name === "settled_ccy" ? { ...c, dataType: "char(3)" } : c
  ),
  codeLines: enV3Fixed.codeLines.map((l) =>
    l.includes("settled_ccy varchar(3)")
      ? "  ADD COLUMN settled_ccy char(3) NOT NULL DEFAULT 'EUR'"
      : l
  )
};

const enV2: ArtifactRevision = {
  id: "rev-v2",
  versionLabel: "v2 · Base ledger",
  filename: "0041_init_payout_entries.sql",
  tableName: "ledger.payout_entries",
  summary: "Initial single-currency payout ledger prior to cross-border SEPA/SWIFT\u00A0split.",
  rowEstimate: "1.84M rows",
  columns: [
    {
      name: "entry_id",
      dataType: "uuid",
      constraint: "PRIMARY KEY",
      note: "Primary payout row identifier"
    },
    {
      name: "amount_cents",
      dataType: "bigint",
      constraint: "NOT NULL",
      note: "Combined gross settlement amount"
    },
    {
      name: "currency",
      dataType: "varchar(3)",
      constraint: "DEFAULT 'USD'",
      note: "Single billing currency code"
    }
  ],
  codeLines: [
    "CREATE TABLE ledger.payout_entries (",
    "  entry_id uuid PRIMARY KEY,",
    "  amount_cents bigint NOT NULL,",
    "  currency varchar(3) NOT NULL DEFAULT 'USD',",
    "  cleared_at timestamptz NOT NULL",
    ");"
  ],
  diffLines: [
    { kind: "add", text: "CREATE TABLE ledger.payout_entries (" },
    { kind: "add", text: "  entry_id uuid PRIMARY KEY," },
    { kind: "add", text: "  amount_cents bigint NOT NULL" },
    { kind: "add", text: ");" }
  ]
};

const zhV3Fixed: ArtifactRevision = {
  id: "rev-v3",
  versionLabel: "v3 · 双币种清分版",
  filename: "0042_split_settlement_currency.sql",
  tableName: "ledger.payout_entries",
  summary: "拆分原币种账单金额与银行实收清算金额，锁定六位小数牌价精度与并发索引。",
  rowEstimate: "约 184 万行 · 无锁变更",
  columns: [
    {
      name: "entry_id",
      dataType: "uuid",
      constraint: "PRIMARY KEY",
      note: "按时间序排列的清分流水主键"
    },
    {
      name: "invoice_minor",
      dataType: "bigint",
      constraint: "CHECK (> 0)",
      note: "原币种账单最小辅币单位金额"
    },
    {
      name: "settled_minor",
      dataType: "bigint",
      constraint: "NOT NULL",
      note: "扣除代理行电报费后的实收清算额"
    },
    {
      name: "fx_rate_micros",
      dataType: "numeric(14,6)",
      constraint: "NOT NULL",
      note: "交割时刻锁定的六位精度折算汇率"
    },
    {
      name: "settled_ccy",
      dataType: "varchar(3)",
      constraint: "REFERENCES",
      note: "ISO-4217 最终入账币种代码"
    }
  ],
  codeLines: enV3Fixed.codeLines,
  diffLines: enV3Fixed.diffLines
};

const zhV3Draft: ArtifactRevision = {
  ...zhV3Fixed,
  columns: zhV3Fixed.columns.map((c) =>
    c.name === "settled_ccy" ? { ...c, dataType: "char(3)" } : c
  ),
  codeLines: enV3Draft.codeLines
};

const zhV2: ArtifactRevision = {
  id: "rev-v2",
  versionLabel: "v2 · 单币种初版",
  filename: "0041_init_payout_entries.sql",
  tableName: "ledger.payout_entries",
  summary: "跨境多币种拆分前的单币种出款底表结构。",
  rowEstimate: "184 万行",
  columns: [
    {
      name: "entry_id",
      dataType: "uuid",
      constraint: "PRIMARY KEY",
      note: "清分流水唯一标识"
    },
    {
      name: "amount_cents",
      dataType: "bigint",
      constraint: "NOT NULL",
      note: "未拆分的账单结算总额"
    },
    {
      name: "currency",
      dataType: "varchar(3)",
      constraint: "DEFAULT 'USD'",
      note: "单一计价币种代码"
    }
  ],
  codeLines: enV2.codeLines,
  diffLines: enV2.diffLines
};

export const content: Record<"en" | "zh", ArtifactSplitBundle> = {
  en: {
    ready: {
      title: "PgLedger · Schema Migration Workbench",
      subtitle: "PostgreSQL 16 zero-downtime migration authoring",
      defaultRevisionId: "rev-v3",
      revisions: [enV3Fixed, enV2],
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Split payout_entries so JPY zero-decimal invoices and EUR bank settlements store separate minor units plus a 6-decimal FX\u00A0rate.",
          timestamp: "14:08"
        },
        {
          id: "m2",
          role: "assistant",
          text: "Generated migration 0042 renaming amount_cents to invoice_minor, adding settled_minor and fx_rate_micros numeric(14,6), and building a concurrent\u00A0index.",
          timestamp: "14:09",
          linkedRevisionId: "rev-v3",
          linkedLabel: "v3 · Dual currency"
        }
      ]
    },
    loading: {
      title: "PgLedger · Schema Migration Workbench",
      subtitle: "PostgreSQL 16 zero-downtime migration authoring",
      defaultRevisionId: "rev-v3",
      revisions: [enV3Fixed, enV2],
      loadingStep: "Checking lock queue safety and generating backfill batch script…",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Add a batched backfill procedure for rows cleared prior to\u00A0Q4.",
          timestamp: "14:12"
        }
      ]
    },
    empty: {
      title: "PgLedger · Schema Migration Workbench",
      subtitle: "Describe a table change or pick a prompt to inspect schema, SQL and\u00A0diffs",
      defaultRevisionId: "rev-v3",
      revisions: [enV3Fixed, enV2],
      messages: [],
      starters: [
        {
          id: "s1",
          label: "Split invoice and settlement currencies on payout_entries",
          prompt: "Split payout_entries into invoice_minor and settled_minor with numeric(14,6) FX rate."
        },
        {
          id: "s2",
          label: "Add concurrent partial index for queued SEPA batches",
          prompt: "Create a concurrent partial index on payout_entries where status = 'queued'."
        }
      ]
    },
    error: {
      title: "PgLedger · Schema Migration Workbench",
      subtitle: "PostgreSQL 16 zero-downtime migration authoring",
      defaultRevisionId: "rev-v3",
      revisions: [enV3Draft, enV2],
      fixedRevision: enV3Fixed,
      errorLine: 7,
      errorTitle: "Dry-run check failed on staging replica",
      errorDetail:
        "Line 7: foreign key target ref.iso_currencies(code) uses varchar(3) while settled_ccy was declared char(3). Align column type to varchar(3) before\u00A0promoting.",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Validate 0042_split_settlement_currency.sql against the staging\u00A0replica.",
          timestamp: "14:15"
        },
        {
          id: "m2",
          role: "assistant",
          text: "Staging dry-run caught a character type mismatch on line 7 of the migration\u00A0script.",
          timestamp: "14:15",
          linkedRevisionId: "rev-v3",
          linkedLabel: "v3 · Dual currency"
        }
      ]
    },
    labels: {
      previewTab: "Schema",
      codeTab: "SQL",
      diffTab: "Diff",
      revisionAria: "Select artifact revision",
      copyCode: "Copy",
      copiedCode: "Copied",
      colField: "Column",
      colType: "Type",
      colRule: "Constraint",
      colNote: "Purpose",
      promptPlaceholder: "Ask to refine indexes, constraints or backfill steps…",
      sendPrompt: "Update",
      userRole: "Engineer",
      assistantRole: "Schema Agent",
      justNow: "Just now",
      replyAck: "Updated migration artifact and re-verified table constraints.",
      emptyTitle: "No migration artifact generated yet",
      emptyDescription:
        "Select a starter prompt or describe a schema change to preview columns, SQL DDL and line\u00A0diffs.",
      emptyAction: "Load sample migration",
      fixAction: "Change to varchar(3) & re-verify"
    }
  },
  zh: {
    ready: {
      title: "账本库 · 分户账表结构迁移台",
      subtitle: "PostgreSQL 16 在线无锁 DDL 演进与字段比对",
      defaultRevisionId: "rev-v3",
      revisions: [zhV3Fixed, zhV2],
      messages: [
        {
          id: "m1",
          role: "user",
          text: "把出款流水表拆分为原币种账单金额与银行实收清算金额，兼容日元零小数位，并补六位精度汇率字段。",
          timestamp: "14:08"
        },
        {
          id: "m2",
          role: "assistant",
          text: "已生成 0042 号迁移脚本：将原金额重命名为 invoice_minor，新增 settled_minor 与 numeric(14,6) 汇率列，并采用 CONCURRENTLY 在线创建币种索引。",
          timestamp: "14:09",
          linkedRevisionId: "rev-v3",
          linkedLabel: "v3 · 双币种清分版"
        }
      ]
    },
    loading: {
      title: "账本库 · 分户账表结构迁移台",
      subtitle: "PostgreSQL 16 在线无锁 DDL 演进与字段比对",
      defaultRevisionId: "rev-v3",
      revisions: [zhV3Fixed, zhV2],
      loadingStep: "正在校验锁等待超时阈值并生成历史存量分批回填脚本…",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "补充第四季度之前存量单币种流水的分批回填存储过程。",
          timestamp: "14:12"
        }
      ]
    },
    empty: {
      title: "账本库 · 分户账表结构迁移台",
      subtitle: "选择示例指令或直接描述表结构演进需求，即时预览字段定义、SQL 与行级变更",
      defaultRevisionId: "rev-v3",
      revisions: [zhV3Fixed, zhV2],
      messages: [],
      starters: [
        {
          id: "s1",
          label: "拆分出款流水表的账单原币与实收清算币种",
          prompt: "将 payout_entries 拆分为账单辅币额与实收清算额，并加上六位小数折算汇率。"
        },
        {
          id: "s2",
          label: "为待清算跨境批次追加在线部分索引",
          prompt: "在 payout_entries 上针对待发报状态建立 CONCURRENTLY 在线局部索引。"
        }
      ]
    },
    error: {
      title: "账本库 · 分户账表结构迁移台",
      subtitle: "PostgreSQL 16 在线无锁 DDL 演进与字段比对",
      defaultRevisionId: "rev-v3",
      revisions: [zhV3Draft, zhV2],
      fixedRevision: zhV3Fixed,
      errorLine: 7,
      errorTitle: "预发从库演练校验未通过",
      errorDetail:
        "第 7 行外键引用冲突：目标字典表 ref.iso_currencies(code) 为 varchar(3)，当前新增列 settled_ccy 声明为 char(3)，请改为 varchar(3) 后重跑。",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "在预发只读克隆库上试跑 0042 号双币种迁移脚本。",
          timestamp: "14:15"
        },
        {
          id: "m2",
          role: "assistant",
          text: "预发演练捕获到第 7 行币种外键列字符类型不一致，可直接一键改为 varchar(3) 并复核。",
          timestamp: "14:15",
          linkedRevisionId: "rev-v3",
          linkedLabel: "v3 · 双币种清分版"
        }
      ]
    },
    labels: {
      previewTab: "表结构",
      codeTab: "SQL",
      diffTab: "变更对比",
      revisionAria: "切换产物版本",
      copyCode: "复制",
      copiedCode: "已复制",
      colField: "字段名",
      colType: "数据类型",
      colRule: "约束条件",
      colNote: "业务说明",
      promptPlaceholder: "输入索引优化、约束补充或存量回填要求…",
      sendPrompt: "更新产物",
      userRole: "研发工程师",
      assistantRole: "迁移助手",
      justNow: "刚刚",
      replyAck: "已同步更新迁移产物并完成字段约束复核。",
      emptyTitle: "尚未生成迁移产物",
      emptyDescription: "选择示例指令或输入表结构修改要求，将同步展示字段字典、SQL 源码与行级差异。",
      emptyAction: "载入双币种迁移示例",
      fixAction: "改为 varchar(3) 并重验"
    }
  }
};
