export const content = {
  en: {
    locale: "en-US",
    title: "A Postgres that stays fast\nwhen the traffic doesn't.",
    description:
      "Tern runs serverless Postgres with read replicas in every region you pick, and scales to zero between bursts.",
    primaryAction: "Create a database",
    secondaryAction: "See the benchmarks",
    windowLabel: "Across all Tern clusters, last 5 minutes",
    regionsTitle: "Region",
    p99Label: "p99 read",
    queriesLabel: "Queries/s",
    stats: [
      { id: "p99", value: 4.8, decimals: 1, unit: "ms", label: "p99 read latency", note: "p50 is 1.2 ms" },
      { id: "qps", value: 218406, decimals: 0, unit: "/s", label: "Queries", note: "81% served by replicas" },
      { id: "wake", value: 340, decimals: 0, unit: "ms", label: "Cold start from zero", note: "median, last 24 hours" },
      { id: "branch", value: 1.9, decimals: 1, unit: "s", label: "Branch creation", note: "for a 400 GB database" }
    ],
    regions: [
      { id: "iad", name: "us-east-1", p99: 3.9, queries: "84,120" },
      { id: "fra", name: "eu-central-1", p99: 4.4, queries: "52,310" },
      { id: "sin", name: "ap-southeast-1", p99: 5.7, queries: "38,902" },
      { id: "gru", name: "sa-east-1", p99: 7.2, queries: "21,455" }
    ]
  },
  zh: {
    locale: "zh-CN",
    title: "流量再大，\nPostgres 也不慢。",
    description: "Tern 提供 Serverless Postgres，只读副本部署在你选的每个区域，流量低谷时自动缩到零。",
    primaryAction: "创建数据库",
    secondaryAction: "查看基准测试",
    windowLabel: "全部 Tern 集群，最近 5 分钟",
    regionsTitle: "区域",
    p99Label: "p99 读取",
    queriesLabel: "每秒查询",
    stats: [
      { id: "p99", value: 4.8, decimals: 1, unit: "ms", label: "p99 读取延迟", note: "p50 为 1.2 ms" },
      { id: "qps", value: 218406, decimals: 0, unit: "/秒", label: "查询量", note: "81% 由副本承接" },
      { id: "wake", value: 340, decimals: 0, unit: "ms", label: "从零冷启动", note: "最近 24 小时中位数" },
      { id: "branch", value: 1.9, decimals: 1, unit: "秒", label: "创建分支", note: "400 GB 数据库" }
    ],
    regions: [
      { id: "iad", name: "us-east-1", p99: 3.9, queries: "84,120" },
      { id: "fra", name: "eu-central-1", p99: 4.4, queries: "52,310" },
      { id: "sin", name: "ap-southeast-1", p99: 5.7, queries: "38,902" },
      { id: "gru", name: "sa-east-1", p99: 7.2, queries: "21,455" }
    ]
  }
} as const;
