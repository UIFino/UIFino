export interface ChatTraceStep {
  readonly labelZh: string;
  readonly labelEn: string;
  readonly sourceZh: string;
  readonly sourceEn: string;
}

export interface ChatTurn {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly textZh: string;
  readonly textEn: string;
  readonly traceSteps?: readonly ChatTraceStep[];
}

export interface ArtifactComparisonRow {
  readonly dimensionZh: string;
  readonly dimensionEn: string;
  readonly optionAZh: string;
  readonly optionAEn: string;
  readonly optionBZh: string;
  readonly optionBEn: string;
}

export interface DeskThread {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly updatedZh: string;
  readonly updatedEn: string;
  readonly tagZh: string;
  readonly tagEn: string;
  readonly turns: readonly ChatTurn[];
  readonly artifact: {
    readonly titleZh: string;
    readonly titleEn: string;
    readonly kindZh: string;
    readonly kindEn: string;
    readonly wordCount: number;
    readonly outlineZh: readonly { readonly heading: string; readonly bullets: readonly string[] }[];
    readonly outlineEn: readonly { readonly heading: string; readonly bullets: readonly string[] }[];
    readonly tableColsZh: readonly [string, string, string];
    readonly tableColsEn: readonly [string, string, string];
    readonly tableRows: readonly ArtifactComparisonRow[];
    readonly markdownZh: string;
    readonly markdownEn: string;
  };
}

export const INITIAL_THREADS: readonly [DeskThread, ...DeskThread[]] = [
  {
    id: "eu-pricing-memo",
    titleZh: "欧洲企业版定价与合规备忘录",
    titleEn: "EU Enterprise Pricing & Compliance Memo",
    updatedZh: "今天 10:24",
    updatedEn: "Today 10:24",
    tagZh: "方案文档",
    tagEn: "Proposal",
    turns: [
      {
        id: "t1-u1",
        role: "user",
        textZh:
          "结合 Q2 客户访谈记录，起草一份面向欧洲中型研发团队的企业版报价备忘录，重点对比「按席位年付」与「工作区阶梯包」两种模式。",
        textEn:
          "Using our Q2 customer interviews, draft an enterprise pricing memo for mid-market European teams comparing per-seat annual plans against workspace tier bundles."
      },
      {
        id: "t1-a1",
        role: "assistant",
        textZh:
          "我已汇总 Q2 的 14 份欧洲客户采购反馈，并在右侧生成结构化备忘录。核心结论：50–200 人研发组织更偏好「基础平台费 + 活跃编审席位」组合，同时将法兰克福数据驻留作为标准选项而非额外加价项。",
        textEn:
          "I synthesized 14 European procurement interviews into the structured memo on the right. Key finding: 50–200 person squads strongly prefer a base workspace fee paired with active author seats, with Frankfurt data residency included as standard.",
        traceSteps: [
          {
            labelZh: "检索 Q2 欧洲区采购访谈纪要，提取 6 项高频驳回理由",
            labelEn: "Retrieved Q2 EU buyer interviews and extracted 6 recurring procurement objections",
            sourceZh: "research/eu-q2-interviews.md",
            sourceEn: "research/eu-q2-interviews.md"
          },
          {
            labelZh: "比对当前标准年付毛利与法兰克福集群边际成本",
            labelEn: "Compared standard annual margin against Frankfurt cluster unit cost",
            sourceZh: "finance/eu-unit-economics.csv",
            sourceEn: "finance/eu-unit-economics.csv"
          },
          {
            labelZh: "生成管理层备忘录大纲、定价对比表与可导出 Markdown 稿件",
            labelEn: "Assembled executive outline, comparison matrix, and exportable Markdown draft",
            sourceZh: "artifact://eu-pricing-memo",
            sourceEn: "artifact://eu-pricing-memo"
          }
        ]
      }
    ],
    artifact: {
      titleZh: "欧洲企业版定价方案备忘录（v1.3）",
      titleEn: "EU Enterprise Pricing Memo (v1.3)",
      kindZh: "方案文档",
      kindEn: "Proposal Doc",
      wordCount: 1480,
      outlineZh: [
        {
          heading: "一、采购决策核心发现",
          bullets: [
            "法务审批周期中位数为 19 天，主要卡点集中在数据驻留条款与审计日志留存期。",
            "只读审阅者免费策略是说服产品与合规部门联合立项的关键杠杆。"
          ]
        },
        {
          heading: "二、推荐报价结构",
          bullets: [
            "起步档 50 活跃席位：每年 €14,400，内置 SAML SSO、SCIM 与法兰克福区域存储。",
            "超出席位按 €22 / 人 / 月按季结算，避免团队快速扩张期反复重签主协议。"
          ]
        },
        {
          heading: "三、试点推进节奏",
          bullets: [
            "先在 3 家德语区设计伙伴中验证标准 DPA 附件，预计下月 15 日定稿对外报价单。"
          ]
        }
      ],
      outlineEn: [
        {
          heading: "1. Procurement Discovery Summary",
          bullets: [
            "Median legal review spans 19 days, centered on EU data residency language and audit log retention.",
            "Unlimited free read-only reviewers remains the strongest lever for cross-functional buy-in."
          ]
        },
        {
          heading: "2. Recommended Commercial Structure",
          bullets: [
            "50-seat starter bundle at €14,400/year with SAML SSO, SCIM sync, and Frankfurt residency included.",
            "True-up overflow seats quarterly at €22/editor/month so growing teams avoid mid-year contract amendments."
          ]
        },
        {
          heading: "3. Rollout Milestones",
          bullets: [
            "Validate revised DPA addendum with three DACH design partners before publishing the rate card on the 15th."
          ]
        }
      ],
      tableColsZh: ["评估维度", "纯按席位年付", "平台基座 + 席位包（推荐）"],
      tableColsEn: ["Dimension", "Pure Per-Seat Annual", "Base + Seat Bundle (Recommended)"],
      tableRows: [
        {
          dimensionZh: "预算可预测性",
          dimensionEn: "Budget predictability",
          optionAZh: "随增减员波动，财务需逐月核对",
          optionAEn: "Fluctuates monthly with headcount changes",
          optionBZh: "年度基座锁定，季度集中结算差额",
          optionBEn: "Fixed annual floor with clean quarterly true-ups"
        },
        {
          dimensionZh: "合规与数据驻留",
          dimensionEn: "Compliance & residency",
          optionAZh: "作为附加项单独加价 20%",
          optionAEn: "Priced separately as a 20% add-on",
          optionBZh: "默认包含在企业基座中，缩短法务博弈",
          optionBEn: "Bundled by default, cutting legal friction"
        },
        {
          dimensionZh: "跨部门扩散阻力",
          dimensionEn: "Org-wide adoption",
          optionAZh: "审阅者需占席位，抑制分享",
          optionAEn: "Viewers consume paid seats",
          optionBZh: "审阅者永久免费，自然拉动增购",
          optionBEn: "Free viewers accelerate organic expansion"
        }
      ],
      markdownZh: `# 欧洲企业版定价方案备忘录（v1.3）\n\n## 1. 核心结论\n- 推荐采用「基础合规平台 + 活跃编审席位包」模式。\n- 法兰克福区域数据驻留默认包含，不再作为高价附加项。\n\n## 2. 阶梯基准\n| 档位 | 包含活跃席位 | 年费基准 | 合规特性 |\n| :--- | :--- | :--- | :--- |\n| Growth EU | 50 席位 | €14,400 / 年 | SAML SSO + EU 驻留 |\n| Scale EU | 150 席位 | €38,400 / 年 | SCIM + 365 天审计 |`,
      markdownEn: `# EU Enterprise Pricing Memo (v1.3)\n\n## 1. Executive Summary\n- Adopt a base compliance tier paired with active editor seat bundles.\n- Include Frankfurt data residency by default instead of an extra surcharge.\n\n## 2. Baseline Tiers\n| Tier | Active Editors | Annual Base | Governance |\n| :--- | :--- | :--- | :--- |\n| Growth EU | 50 seats | €14,400 / yr | SAML SSO + EU Residency |\n| Scale EU | 150 seats | €38,400 / yr | SCIM + 365-day Audit |`
    }
  },
  {
    id: "workspace-rbac-study",
    titleZh: "多工作区权限与知识库隔离调研",
    titleEn: "Multi-Workspace RBAC & Knowledge Isolation",
    updatedZh: "昨天 17:40",
    updatedEn: "Yesterday 17:40",
    tagZh: "调研表",
    tagEn: "Research Matrix",
    turns: [
      {
        id: "t2-u1",
        role: "user",
        textZh:
          "梳理咨询与投研团队在 AI 工作台中最关注的项目隔离边界，对比「空间级隔离」和「文档标签 ACL」的工程复杂度与客户感知。",
        textEn:
          "Map out project isolation requirements for advisory and investment teams, comparing workspace-level boundaries against document-tag ACLs."
      },
      {
        id: "t2-a1",
        role: "assistant",
        textZh:
          "已整理完咨询与投研客户的隔离模型对比。建议默认以「项目空间」作为检索硬边界（彻底阻断跨客户上下文串台），同时在空间内部用轻量角色控制编辑与导出权限。",
        textEn:
          "Compiled the isolation comparison for advisory and research squads. Recommend enforcing hard retrieval boundaries at the project-space level while keeping lightweight editor/viewer roles inside each space.",
        traceSteps: [
          {
            labelZh: "汇总 4 家投研机构的信息墙合规清单",
            labelEn: "Reviewed information-wall checklists from 4 research firms",
            sourceZh: "security/client-wall-requirements.md",
            sourceEn: "security/client-wall-requirements.md"
          },
          {
            labelZh: "对比向量检索预过滤与分空间索引隔离方案",
            labelEn: "Compared metadata pre-filtering vs partitioned space indices",
            sourceZh: "arch/retrieval-boundaries.md",
            sourceEn: "arch/retrieval-boundaries.md"
          }
        ]
      }
    ],
    artifact: {
      titleZh: "多租户知识库隔离模型调研报告",
      titleEn: "Multi-Tenant Knowledge Isolation Matrix",
      kindZh: "调研表",
      kindEn: "Research Table",
      wordCount: 1120,
      outlineZh: [
        {
          heading: "一、客户信息墙核心诉求",
          bullets: [
            "任何提问绝不允许意外召回另一客户项目的会议纪要或估值模型。",
            "离职或调岗成员退出项目空间后，相关对话与引用权限须在分钟级失效。"
          ]
        },
        {
          heading: "二、架构落地建议",
          bullets: [
            "采用「空间级硬边界 + 角色白名单」组合，检索层强制携带 workspace_id 与 space_id 双键校验。"
          ]
        }
      ],
      outlineEn: [
        {
          heading: "1. Information-Wall Requirements",
          bullets: [
            "Queries must never cross-retrieve transcripts or models belonging to another client engagement.",
            "Removing a member from a project space must revoke retrieval access within minutes."
          ]
        },
        {
          heading: "2. Recommended Architecture",
          bullets: [
            "Pair hard project-space partitions with explicit role lists, enforcing workspace_id and space_id at retrieval time."
          ]
        }
      ],
      tableColsZh: ["对比项", "文档标签 ACL", "项目空间硬隔离（推荐）"],
      tableColsEn: ["Criteria", "Document Tag ACL", "Project Space Partition (Recommended)"],
      tableRows: [
        {
          dimensionZh: "防串台确定性",
          dimensionEn: "Cross-leak guarantee",
          optionAZh: "依赖人工正确打标，漏标易引发越权",
          optionAEn: "Depends on manual tagging discipline",
          optionBZh: "物理/索引边界天然隔绝，心理安全感强",
          optionBEn: "Structural index boundary prevents accidental leaks"
        },
        {
          dimensionZh: "客户安全审计验收",
          dimensionEn: "Security audit clarity",
          optionAZh: "策略组合复杂，难以一目了然",
          optionAEn: "Complex rule overlap slows audits",
          optionBZh: "按项目空间导出成员清单，清晰直观",
          optionBEn: "Clean per-space membership roster for auditors"
        }
      ],
      markdownZh: `# 多租户知识库隔离模型调研\n\n## 推荐方案\n- 以项目空间作为默认知识检索硬边界。\n- 空间内划分 负责人 / 分析师 / 只读审阅 三档角色。`,
      markdownEn: `# Multi-Tenant Knowledge Isolation Matrix\n\n## Recommendation\n- Enforce hard retrieval boundaries per project space.\n- Use Owner / Analyst / Viewer roles within each space.`
    }
  },
  {
    id: "annual-roadmap-narrative",
    titleZh: "年度产品叙事与发布节奏提纲",
    titleEn: "Annual Product Narrative & Release Outline",
    updatedZh: "11 月 28 日",
    updatedEn: "Nov 28",
    tagZh: "结构化提纲",
    tagEn: "Outline",
    turns: [
      {
        id: "t3-u1",
        role: "user",
        textZh:
          "把明年上半年三个核心里程碑写成一页致核心客户的公开路线图叙事，克制、有质感，避免空泛口号。",
        textEn:
          "Shape our first-half milestones into a restrained, one-page customer roadmap narrative without generic hype."
      },
      {
        id: "t3-a1",
        role: "assistant",
        textZh:
          "已按「深度阅读体验 → 团队知识引用 → 可验证自动化」三条主线完成提纲，右侧可直接切至 Markdown 复制发布。",
        textEn:
          "Structured the narrative around three grounded themes: calmer reading, cited team knowledge, and verifiable workflows. Switch to Markdown on the right to copy directly.",
        traceSteps: [
          {
            labelZh: "提取 H1 研发排期主线，合并 9 项分散特性为 3 个清晰主题",
            labelEn: "Synthesized 9 H1 roadmap items into 3 coherent customer themes",
            sourceZh: "roadmap/h1-milestones.md",
            sourceEn: "roadmap/h1-milestones.md"
          }
        ]
      }
    ],
    artifact: {
      titleZh: "2027 上半年产品演进公开信提纲",
      titleEn: "H1 2027 Product Direction Narrative",
      kindZh: "结构化提纲",
      kindEn: "Structured Outline",
      wordCount: 940,
      outlineZh: [
        {
          heading: "一、回归专注的案头阅读与修订",
          bullets: [
            "推出段落级行内批注与版本对照视图，让修改 AI 草稿像编辑纸质清样一样顺手。"
          ]
        },
        {
          heading: "二、每一句结论都可回溯至原始依据",
          bullets: [
            "把引用角标直接定位到 PDF 页码与访谈时间戳，缩短复核时间。"
          ]
        }
      ],
      outlineEn: [
        {
          heading: "1. Calmer Long-Form Drafting & Redlines",
          bullets: [
            "Paragraph-level margin notes and clean diff views make revising drafts feel as deliberate as editing print proofs."
          ]
        },
        {
          heading: "2. Every Claim Linked to Primary Evidence",
          bullets: [
            "Inline footnotes resolve directly to PDF page anchors and interview timestamps so verification takes seconds."
          ]
        }
      ],
      tableColsZh: ["阶段", "交付重点", "客户可感知变化"],
      tableColsEn: ["Phase", "Primary Focus", "Customer Outcome"],
      tableRows: [
        {
          dimensionZh: "Q1 窗口",
          dimensionEn: "Q1 Window",
          optionAZh: "行内批注与产物版本对比",
          optionAEn: "Margin comments & artifact diffs",
          optionBZh: "多人共编长文零覆写冲突",
          optionBEn: "Clean multi-author document revision"
        },
        {
          dimensionZh: "Q2 窗口",
          dimensionEn: "Q2 Window",
          optionAZh: "可溯源角标与团队知识空间",
          optionAEn: "Anchored citations & shared spaces",
          optionBZh: "对外报告可直接一键核验数据来源",
          optionBEn: "One-click source verification in client memos"
        }
      ],
      markdownZh: `# 2027 上半年产品演进公开信\n\n我们将上半年重心收敛在两件事：更好的长文修订手感，以及每一句结论都可一键溯源的引用体系。`,
      markdownEn: `# H1 2027 Product Direction\n\nOur first half focuses on two essentials: calmer long-form revision tools and primary-source citations for every claim.`
    }
  }
];

export type ArtifactCategory = "all" | "proposal" | "research" | "outline";

export interface LibraryArtifactItem {
  readonly id: string;
  readonly category: Exclude<ArtifactCategory, "all">;
  readonly categoryZh: string;
  readonly categoryEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly updatedZh: string;
  readonly updatedEn: string;
  readonly words: number;
  readonly citations: number;
  readonly summaryZh: string;
  readonly summaryEn: string;
  readonly contentZh: string;
  readonly contentEn: string;
}

export const ARTIFACT_LIBRARY: readonly [LibraryArtifactItem, ...LibraryArtifactItem[]] = [
  {
    id: "art-eu-memo",
    category: "proposal",
    categoryZh: "方案文档",
    categoryEn: "Proposal",
    titleZh: "欧洲企业版定价方案备忘录（v1.3）",
    titleEn: "EU Enterprise Pricing Memo (v1.3)",
    updatedZh: "2026-12-01",
    updatedEn: "2026-12-01",
    words: 1480,
    citations: 14,
    summaryZh: "对比纯席位年付与平台基座打包模型，给出德语区试点报价与 DPA 标准条款建议。",
    summaryEn: "Compares pure per-seat billing against bundled enterprise floors with DACH pilot pricing.",
    contentZh:
      "一、核心建议\n面向 50–200 人欧洲产品研发团队，采用「年度合规平台基座 + 活跃编审席位包」模式，将法兰克福区域存储与 SAML SSO 纳入基础配置。\n\n二、商业测算\n50 席位起步档 €14,400/年，季度弹性结算超出席位（€22/人/月），审阅者永久免费以加速组织内部扩散。\n\n三、下一步动作\n于本月 15 日前完成 3 家设计伙伴的 DPA 附件审阅并定稿标准报价单。",
    contentEn:
      "1. Recommendation\nFor 50–200 seat European product teams, offer a bundled compliance base plus active editor seats with Frankfurt residency and SAML SSO included.\n\n2. Commercial Model\nStart at €14,400/year for 50 editors with €22/month quarterly true-ups and free read-only viewers to encourage org-wide review.\n\n3. Next Steps\nFinalize the revised DPA addendum with three design partners ahead of the 15th."
  },
  {
    id: "art-rbac-matrix",
    category: "research",
    categoryZh: "调研表",
    categoryEn: "Research Table",
    titleZh: "多租户知识库隔离模型调研报告",
    titleEn: "Multi-Tenant Knowledge Isolation Matrix",
    updatedZh: "2026-11-30",
    updatedEn: "2026-11-30",
    words: 1120,
    citations: 9,
    summaryZh: "针对投研与咨询机构信息墙诉求，对比文档标签 ACL 与项目空间硬隔离的安全与审计成本。",
    summaryEn: "Evaluates document-tag ACLs versus hard project-space partitions for advisory information walls.",
    contentZh:
      "一、风险对比\n文档级手工标签容易在高频协作中出现漏标，导致跨客户上下文串台；项目空间级硬隔离在向量检索层强制校验 workspace_id 与 space_id，审计链路更清晰。\n\n二、权限分级\n每个项目空间内置三档角色：空间负责人（管理成员与导出）、分析师（读写与提问）、审阅者（只读查看产物）。",
    contentEn:
      "1. Risk Comparison\nManual document tags are prone to omission during fast client engagements. Project-space partitions enforce workspace_id and space_id at retrieval time with straightforward auditability.\n\n2. Role Model\nEach space ships with Owner (membership & exports), Analyst (authoring & chat), and Viewer (read-only artifacts)."
  },
  {
    id: "art-h1-narrative",
    category: "outline",
    categoryZh: "结构化提纲",
    categoryEn: "Outline",
    titleZh: "2027 上半年产品演进公开信提纲",
    titleEn: "H1 2027 Product Direction Narrative",
    updatedZh: "2026-11-28",
    updatedEn: "2026-11-28",
    words: 940,
    citations: 6,
    summaryZh: "将上半年九项研发交付归纳为「案头修订体验」与「可溯源引用体系」两条主线。",
    summaryEn: "Distills nine H1 engineering milestones into calmer long-form revision and verifiable citations.",
    contentZh:
      "一、行内批注与版本对比\n围绕真实审稿流程，支持在产物面板中逐段批注、对比历史修订版本并一键接受修改。\n\n二、页码级可溯源引用\n所有引用角标均可直接跳转至原始 PDF 页码或访谈段落，确保每份对外报告经得起复核。",
    contentEn:
      "1. Margin Notes & Revision Diffs\nEnable paragraph-level margin feedback, clean side-by-side diffs, and one-click revision acceptance inside the artifact sheet.\n\n2. Anchored Primary Citations\nEvery footnote resolves straight to the underlying PDF page or transcript timestamp for fast stakeholder verification."
  },
  {
    id: "art-onboarding-playbook",
    category: "proposal",
    categoryZh: "方案文档",
    categoryEn: "Proposal",
    titleZh: "新入职研究团队 14 天导入手册",
    titleEn: "14-Day Research Team Onboarding Playbook",
    updatedZh: "2026-11-24",
    updatedEn: "2026-11-24",
    words: 1650,
    citations: 11,
    summaryZh: "帮助 20 人以上研究与策划团队在两周内完成历史文档导入、提示词沉淀与周报模板迁移。",
    summaryEn: "Step-by-step rollout plan for migrating team knowledge spaces, prompt presets, and weekly briefs.",
    contentZh:
      "第 1–3 天：建立核心项目空间并同步过去两季度的关键调研纪要与产品评审文档。\n第 4–7 天：将团队最常用的 5 份周报与竞品简报沉淀为带变量的标准提示词模板。\n第 8–14 天：组织一次全员案例复盘，校准引用核验规范并开放只读协作者席位。",
    contentEn:
      "Days 1–3: Provision core project spaces and ingest the last two quarters of primary memos.\nDays 4–7: Convert the team's top five recurring briefs into parameterized prompt templates.\nDays 8–14: Run a live review workshop to align on citation checks and invite read-only reviewers."
  },
  {
    id: "art-citation-benchmark",
    category: "research",
    categoryZh: "调研表",
    categoryEn: "Research Table",
    titleZh: "长文档引用准确率人工抽检记录",
    titleEn: "Long-Document Citation Accuracy Audit",
    updatedZh: "2026-11-19",
    updatedEn: "2026-11-19",
    words: 890,
    citations: 18,
    summaryZh: "对 60 份财报与行业白皮书摘要进行人工复核，记录分块窗口大小对引用准确度的影响。",
    summaryEn: "Manual audit of 60 financial and policy summaries measuring chunk window impact on citation accuracy.",
    contentZh:
      "抽检结论：采用按章节标题边界切分（600–900 字重叠窗口）相比固定长度切分，跨段表格引用完整度显著提升，且大幅减少上下文截断带来的误读。",
    contentEn:
      "Audit finding: Heading-aware chunking (600–900 token windows with overlap) substantially improves table attribution fidelity compared to fixed-length slicing."
  },
  {
    id: "art-qbr-outline",
    category: "outline",
    categoryZh: "结构化提纲",
    categoryEn: "Outline",
    titleZh: "季度客户业务复盘会（QBR）议程骨架",
    titleEn: "Quarterly Business Review Agenda Skeleton",
    updatedZh: "2026-11-14",
    updatedEn: "2026-11-14",
    words: 760,
    citations: 5,
    summaryZh: "45 分钟高密度复盘议程结构：活跃产出回看、阻塞项清单与下季度联合目标。",
    summaryEn: "45-minute executive review template covering delivered outputs, friction points, and next-quarter goals.",
    contentZh:
      "00–10 分钟：回顾本季度已沉淀的高复用产物与团队采用情况。\n10–25 分钟：逐项拆解当前审批与知识检索中的 3 个具体卡点。\n25–45 分钟：锁定下季度 2 个联合验证场景与时间节点。",
    contentEn:
      "00–10 min: Review high-leverage team artifacts delivered this quarter.\n10–25 min: Walk through three concrete friction points in review and retrieval.\n25–45 min: Lock two joint next-quarter initiatives with clear owners."
  }
];
