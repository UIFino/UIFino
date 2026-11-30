import type { StyleSpecimenUniverse, UiStyleSpec } from "./types";

/**
 * Resolves the brand-coherent Kitchen Sink specimen dataset for a style.
 * Crafted styles supply their own `specimenUniverse` matching their signature
 * brand story; prototype styles receive a clean, neutral editorial studio fallback.
 */
export function resolveStyleSpecimenUniverse(style: UiStyleSpec): StyleSpecimenUniverse {
  if (style.specimenUniverse) {
    return style.specimenUniverse;
  }

  return {
    brandMark: style.name.toUpperCase(),
    wallSubtitle: {
      zh: `${style.nameZh} · 全量基础组件墙`,
      en: `${style.name} · Full Component Kit`
    },
    heroCardTitle: { zh: `${style.nameZh}标准版式套组`, en: `${style.name} Starter Kit` },
    heroCardMeta: {
      zh: `${style.defaultRadius}px 圆角 · ${style.fonts.display}`,
      en: `${style.defaultRadius}px radius · ${style.fonts.display}`
    },
    heroCardValue: "v2.4",
    displayHeadline: {
      zh: "克制秩序里的清晰层级。",
      en: "Clarity forged through disciplined rhythm."
    },
    bodySample: {
      zh: "统一控制标题跨度、正文行高、表单聚焦轮廓与表格数字对齐，让同一套视觉语言在复杂界面中依然保持呼吸感。",
      en: "Consistent type contrast, calm line height, crisp input focus states, and tabular alignment keep dense interfaces effortless to scan."
    },
    quoteSample: {
      zh: "好的界面系统在细节里保持一致，让使用者把注意力完全留给眼前的任务。",
      en: "A dependable interface system stays quiet in the details so people stay focused on the work in front of them."
    },
    kpis: [
      { label: { zh: "当前版本", en: "Release" }, value: "2.4.0" },
      { label: { zh: "组件覆盖", en: "Primitives" }, value: "32" },
      { label: { zh: "明暗对比", en: "Contrast" }, value: "AAA" }
    ],
    primaryCta: { zh: "保存设置", en: "Save Changes" },
    secondaryCta: { zh: "导出配置", en: "Export Spec" },
    dangerCta: { zh: "删除记录", en: "Delete Item" },
    searchPlaceholder: { zh: "搜索项目、成员或归档记录…", en: "Search projects, members, or records…" },
    inputLabel: { zh: "工作区标识", en: "Workspace Handle" },
    inputDefaultValue: `${style.slug}-studio`,
    inputValidText: { zh: "标识可用", en: "Handle available" },
    inputInvalidText: { zh: "请填写至少 4 位字母或数字", en: "Use at least 4 letters or digits" },
    selectLabel: { zh: "默认发布环境", en: "Target Channel" },
    selectOptions: [
      { zh: "生产环境 · 正式发布", en: "Production · Stable" },
      { zh: "预发环境 · 团队评审", en: "Staging · Review" },
      { zh: "预览分支 · 本地验证", en: "Preview · Local" }
    ],
    sliderLabel: { zh: "界面密度系数", en: "Spacing Density" },
    sliderUnit: "%",
    stepperLabel: { zh: "并行协作席位", en: "Active Seats" },
    switches: [
      { zh: "启用双因素硬件密钥保护", en: "Require hardware security keys" },
      { zh: "版本更新后自动发送邮件摘要", en: "Send weekly release digest emails" }
    ],
    checkboxes: [
      { zh: "同步导出深色与浅色两套变量", en: "Export both Dark and Light tokens" },
      { zh: "保留等宽数字对齐规则", en: "Enforce tabular numeral alignment" }
    ],
    radioOptions: [
      {
        title: { zh: "标准团队版", en: "Team Standard" },
        meta: { zh: "适合 5–20 人日常协作", en: "Built for 5–20 collaborators" }
      },
      {
        title: { zh: "独立专属部署", en: "Dedicated Studio" },
        meta: { zh: "独立数据与自定义审计策略", en: "Isolated storage & custom audits" }
      }
    ],
    tabs: [
      {
        label: { zh: "概览", en: "Overview" },
        summary: {
          zh: "查看当前工作区的活跃成员、最近一次发布快照与权限配置状态。",
          en: "Inspect active collaborators, latest published snapshot, and workspace permissions."
        }
      },
      {
        label: { zh: "成员权限", en: "Members" },
        summary: {
          zh: "支持按角色分配只读、编辑与管理员权限，变更后实时生效。",
          en: "Assign viewer, editor, or owner permissions with instant audit logging."
        }
      },
      {
        label: { zh: "变更记录", en: "Activity" },
        summary: {
          zh: "按时间倒序保留近 90 天全部发布与配置变更记录，支持随时回看。",
          en: "Full 90-day timeline of releases and configuration updates ready for review."
        }
      }
    ],
    breadcrumbs: [
      { zh: "工作区", en: "Workspace" },
      { zh: "品牌项目", en: "Projects" },
      { zh: style.nameZh, en: style.name }
    ],
    commandItems: [
      { label: { zh: "新建项目空间", en: "Create New Project" }, shortcut: "⌘N" },
      { label: { zh: "邀请团队协作者", en: "Invite Collaborator" }, shortcut: "⌘I" },
      { label: { zh: "导出完整配置包", en: "Export Config Bundle" }, shortcut: "⇧E" }
    ],
    alerts: {
      info: { zh: "当前工作区已同步至最新规范版本，可放心继续编辑。", en: "Workspace is synced to the latest revision." },
      success: { zh: "所有检查项已通过，新配置已生效。", en: "All verification checks passed and changes are live." },
      warning: { zh: "本月配额已使用 82%，建议提前评估扩容计划。", en: "Monthly quota reached 82%—review upcoming capacity." },
      error: { zh: "归档校验未通过，请检查必填字段后重试。", en: "Validation failed—fix required fields before saving." }
    },
    toastTitle: { zh: "配置快照已保存", en: "Snapshot Saved" },
    toastDesc: { zh: "修订版本 #248 已写入历史记录，随时可一键回滚。", en: "Revision #248 recorded and ready for instant rollback." },
    progressLabel: { zh: "本季度交付进度", en: "Quarter Milestone" },
    progressValue: 74,
    filterChips: [
      { zh: "已审核", en: "Verified" },
      { zh: "高优先", en: "Priority" },
      { zh: "本周期", en: "Active Cycle" },
      { zh: "双语支持", en: "Bilingual" }
    ],
    statusTags: [
      { zh: "运行正常", en: "Operational" },
      { zh: "同步中", en: "Syncing" },
      { zh: "已归档", en: "Archived" }
    ],
    avatars: ["ZL", "MK", "SY", "AR"],
    tableHeaders: {
      code: { zh: "编号", en: "ID" },
      item: { zh: "条目名称", en: "Item" },
      group: { zh: "所属分组", en: "Group" },
      status: { zh: "状态", en: "Status" },
      metric: { zh: "数值", en: "Metric" }
    },
    tableRows: [
      {
        code: "PRJ-104",
        name: { zh: "主站视觉升级", en: "Flagship Redesign" },
        category: { zh: "品牌官网", en: "Marketing" },
        status: "active",
        statusLabel: { zh: "进行中", en: "Active" },
        metric: "98.4%"
      },
      {
        code: "PRJ-109",
        name: { zh: "移动端结账流", en: "Mobile Checkout" },
        category: { zh: "核心交易", en: "Commerce" },
        status: "pending",
        statusLabel: { zh: "待评审", en: "In Review" },
        metric: "64.0%"
      },
      {
        code: "PRJ-112",
        name: { zh: "多语言帮助中心", en: "Localized Docs" },
        category: { zh: "文档体系", en: "Docs" },
        status: "active",
        statusLabel: { zh: "已发布", en: "Shipped" },
        metric: "100%"
      },
      {
        code: "PRJ-118",
        name: { zh: "旧版接口迁移", en: "Legacy API Sunset" },
        category: { zh: "基础设施", en: "Platform" },
        status: "warning",
        statusLabel: { zh: "需关注", en: "Attention" },
        metric: "38.2%"
      }
    ],
    dialogTitle: { zh: "确认发布当前修订版？", en: "Publish this revision?" },
    dialogBody: {
      zh: "发布后将立即更新线上预览链接，原有历史快照会完整保留在版本库中。",
      en: "Publishing updates the live preview URL immediately while keeping prior snapshots intact."
    },
    dialogConfirm: { zh: "确认发布", en: "Publish Now" },
    tooltipTrigger: { zh: "快捷键说明", en: "Shortcut Info" },
    tooltipContent: { zh: "按 ⌘K 可随时唤起全局命令面板", en: "Press ⌘K anywhere to open command search" },
    calendarMonth: { zh: "2026 年 12 月", en: "December 2026" },
    accordionItems: [
      {
        title: { zh: "如何导出并在现有项目中复用？", en: "How do I export into an existing project?" },
        body: {
          zh: "可直接复制顶部样式变量或协议文档，粘贴进项目样式入口即可统一生效。",
          en: "Copy the generated CSS variables or DESIGN.md protocol directly into your project tokens."
        }
      },
      {
        title: { zh: "深色与浅色模式是否同步校准？", en: "Are Dark and Light modes calibrated together?" },
        body: {
          zh: "两套色阶均经过可读性对比度核验，切换明暗模式无需手动重调按钮与边框色。",
          en: "Both palettes pass accessibility contrast checks so toggling themes needs zero manual overrides."
        }
      },
      {
        title: { zh: "圆角档位如何联动所有零件？", en: "How do radius stops cascade across controls?" },
        body: {
          zh: "卡片、输入框、按钮与微徽章按固定比例联动缩放，避免大小圆角失调。",
          en: "Cards, inputs, buttons, and pills scale proportionally from one single base stop."
        }
      }
    ]
  };
}
