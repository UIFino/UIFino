export const content = {
  en: {
    title: "Answers, not dashboards",
    description: "Plotline turns raw product events into retention, funnels and cohorts your whole team can read.",
    retention: {
      title: "Retention without the spreadsheet",
      description: "Weekly cohorts plotted against the plan you shipped them on.",
      metric: "Week 8 retention",
      axis: ["Week 0", "Week 8"],
      value: "41.6%",
      delta: "+3.2 pts",
      series: [
        { label: "Team", points: [100, 74, 61, 55, 50, 47, 44, 42, 41.6] },
        { label: "Free", points: [100, 58, 41, 33, 28, 25, 22, 20, 19] }
      ]
    },
    query: {
      title: "Ask in plain language",
      description: "Plotline writes the query, shows it, and lets you edit it.",
      prompt: "Who invited a teammate within a day of signing up?",
      sql: "SELECT COUNT(DISTINCT user_id)\nFROM invites\nWHERE delay_hours <= 24",
      rows: [
        { label: "Invited in 24h", value: "2,418" },
        { label: "Signed up", value: "9,730" },
        { label: "Rate", value: "24.9%" },
        { label: "Median time to invite", value: "3.2 h" }
      ],
      run: "Run"
    },
    funnel: {
      title: "Funnels that find the leak",
      description: "Every step shows who made it and where the rest went.",
      steps: [
        { label: "Visited pricing", count: "12,480", share: 100 },
        { label: "Started trial", count: "4,310", share: 35 },
        { label: "Connected data", count: "2,196", share: 18 },
        { label: "Invited a teammate", count: "1,052", share: 8 }
      ]
    },
    alerts: {
      title: "Alerts on the numbers that matter",
      description: "Get pinged in Slack when a metric leaves its normal range.",
      rules: [
        { label: "Signups drop 20% day over day", on: true },
        { label: "Checkout errors above 2%", on: true },
        { label: "API p95 above 800 ms", on: true },
        { label: "New enterprise lead", on: false }
      ]
    },
    cohorts: {
      title: "Cohorts your team can reuse",
      description: "Save a segment once and use it in every chart.",
      items: [
        { name: "Power users", detail: "Maya Chen · 5+ sessions a week", size: "1,204", owner: "Maya Chen" },
        { name: "At risk", detail: "Diego Alvarez · no login in 14 days", size: "866", owner: "Diego Alvarez" },
        { name: "Trial to paid", detail: "Priya Nair · upgraded within 30 days", size: "512", owner: "Priya Nair" },
        { name: "Annual plans", detail: "Jonas Weber · billed yearly", size: "308", owner: "Jonas Weber" }
      ]
    }
  },
  zh: {
    title: "给答案，不堆看板",
    description: "Plotline 把原始产品事件变成全团队都看得懂的留存、漏斗和人群。",
    retention: {
      title: "不用表格的留存分析",
      description: "按套餐拆开的每周留存曲线。",
      metric: "第 8 周留存",
      axis: ["第 0 周", "第 8 周"],
      value: "41.6%",
      delta: "+3.2 个百分点",
      series: [
        { label: "团队版", points: [100, 74, 61, 55, 50, 47, 44, 42, 41.6] },
        { label: "免费版", points: [100, 58, 41, 33, 28, 25, 22, 20, 19] }
      ]
    },
    query: {
      title: "用大白话提问",
      description: "Plotline 自动写好查询，展示出来，你也可以改。",
      prompt: "注册后一天内邀请了同事的有多少人？",
      sql: "SELECT COUNT(DISTINCT user_id)\nFROM invites\nWHERE delay_hours <= 24",
      rows: [
        { label: "24 小时内邀请", value: "2,418" },
        { label: "注册人数", value: "9,730" },
        { label: "占比", value: "24.9%" },
        { label: "邀请耗时中位数", value: "3.2 小时" }
      ],
      run: "运行"
    },
    funnel: {
      title: "一眼找到流失点",
      description: "每一步都显示走到这里的人数，以及其余的人去了哪。",
      steps: [
        { label: "访问定价页", count: "12,480", share: 100 },
        { label: "开始试用", count: "4,310", share: 35 },
        { label: "接入数据", count: "2,196", share: 18 },
        { label: "邀请同事", count: "1,052", share: 8 }
      ]
    },
    alerts: {
      title: "关键指标异常就提醒",
      description: "指标离开正常范围时，在 Slack 里通知你。",
      rules: [
        { label: "注册量日环比下降 20%", on: true },
        { label: "结账错误率超过 2%", on: true },
        { label: "接口 p95 超过 800 毫秒", on: true },
        { label: "出现新的企业线索", on: false }
      ]
    },
    cohorts: {
      title: "可复用的人群",
      description: "保存一次，所有图表都能直接用。",
      items: [
        { name: "活跃用户", detail: "陈美雅 · 每周 5 次以上", size: "1,204", owner: "陈美雅" },
        { name: "流失风险", detail: "迪亚戈 · 14 天未登录", size: "866", owner: "迪亚戈" },
        { name: "试用转付费", detail: "普里娅 · 30 天内升级", size: "512", owner: "普里娅" },
        { name: "年付客户", detail: "约纳斯 · 按年付费", size: "308", owner: "约纳斯" }
      ]
    }
  }
} as const;
