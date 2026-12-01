"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, SlidersHorizontal, Sparkles } from "lucide-react";
import { ParchmentDeskShell } from "../../components/shell";

type PromptScene = "all" | "proposal" | "research" | "briefing";

interface PromptTemplate {
  readonly id: string;
  readonly scene: Exclude<PromptScene, "all">;
  readonly sceneZh: string;
  readonly sceneEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly defaultProductZh: string;
  readonly defaultProductEn: string;
  readonly defaultAudienceZh: string;
  readonly defaultAudienceEn: string;
  readonly defaultFormatZh: string;
  readonly defaultFormatEn: string;
  readonly bodyZh: (vars: { product: string; audience: string; format: string }) => string;
  readonly bodyEn: (vars: { product: string; audience: string; format: string }) => string;
}

const PROMPT_TEMPLATES: readonly [PromptTemplate, ...PromptTemplate[]] = [
  {
    id: "pricing-memo",
    scene: "proposal",
    sceneZh: "产品方案",
    sceneEn: "Proposal",
    titleZh: "企业版报价与法务异议备忘录",
    titleEn: "Enterprise Pricing & Procurement Memo",
    descZh: "根据客户访谈记录提炼阶梯报价建议、毛利底线与法务高频审核点。",
    descEn: "Synthesize buyer interviews into commercial tier recommendations and procurement guardrails.",
    defaultProductZh: "Atelier Desk 企业版",
    defaultProductEn: "Atelier Desk Enterprise",
    defaultAudienceZh: "欧洲区产品与法务评审委员会",
    defaultAudienceEn: "European product & legal review committee",
    defaultFormatZh: "1 页决策摘要 + 3 列方案对比表",
    defaultFormatEn: "1-page executive memo + 3-column comparison table",
    bodyZh: ({ product, audience, format }) =>
      `请以资深产品策略分析师身份，为「${product}」起草一份面向「${audience}」的定价备忘录。\n\n输出要求：\n1. 结构形式：${format}；\n2. 优先列出 3 条来自真实访谈的采购卡点，并给出可验证的缓解方案；\n3. 措辞克制、直接，禁止空洞修饰语，每个数据结论标注来源文件。`,
    bodyEn: ({ product, audience, format }) =>
      `Act as a senior product strategist and draft a pricing memo for "${product}" addressed to "${audience}".\n\nRequirements:\n1. Format: ${format};\n2. Surface the top 3 recurring procurement objections with concrete mitigations;\n3. Keep prose restrained and verifiable, citing primary interview files for every claim.`
  },
  {
    id: "competitor-matrix",
    scene: "research",
    sceneZh: "深度调研",
    sceneEn: "Research",
    titleZh: "产品能力边界与差异化调研表",
    titleEn: "Capability Boundary & Differentiation Matrix",
    descZh: "按信息架构、权限模型、协作流与导出自由度拆解同类标杆产品。",
    descEn: "Break down benchmark products across architecture, governance, workflows, and portability.",
    defaultProductZh: "多工作区知识隔离模块",
    defaultProductEn: "Multi-Workspace Isolation Module",
    defaultAudienceZh: "产品负责人与架构评审小组",
    defaultAudienceEn: "Product leadership & architecture reviewers",
    defaultFormatZh: "5 维度结构化对比表 + 落地风险清单",
    defaultFormatEn: "5-dimension comparison matrix + rollout risk list",
    bodyZh: ({ product, audience, format }) =>
      `请围绕「${product}」完成面向「${audience}」的竞品与架构方案调研。\n\n输出要求：\n1. 交付形态：${format}；\n2. 明确指出各方案在跨客户防串台、权限回收时效与审计导出上的取舍；\n3. 末尾给出 14 天最小可行验证计划。`,
    bodyEn: ({ product, audience, format }) =>
      `Conduct a focused capability analysis on "${product}" for "${audience}".\n\nRequirements:\n1. Deliverable: ${format};\n2. Contrast each approach on cross-client isolation, offboarding speed, and audit exports;\n3. End with a concrete 14-day pilot validation plan.`
  },
  {
    id: "roadmap-letter",
    scene: "briefing",
    sceneZh: "客户沟通",
    sceneEn: "Client Brief",
    titleZh: "季度产品演进致客户公开信",
    titleEn: "Quarterly Product Direction Customer Letter",
    descZh: "把分散的研发特性归纳为 2–3 条清晰的客户价值主线，适合对外发布。",
    descEn: "Distill scattered engineering milestones into two or three grounded customer themes.",
    defaultProductZh: "案头工坊 2027 上半年路线图",
    defaultProductEn: "Atelier Desk H1 2027 Roadmap",
    defaultAudienceZh: "核心付费客户与设计伙伴",
    defaultAudienceEn: "Core paying customers & design partners",
    defaultFormatZh: "800 字社论式公开信 + 季度里程碑表",
    defaultFormatEn: "800-word editorial letter + quarterly milestone table",
    bodyZh: ({ product, audience, format }) =>
      `请为「${product}」撰写一封致「${audience}」的公开演进说明。\n\n输出要求：\n1. 篇幅与形式：${format}；\n2. 只保留 2 至 3 条客户可切身感知的变化，避免堆砌内部技术术语；\n3. 保持纸媒编辑部的沉静语调，明确标注已验证项与规划窗口。`,
    bodyEn: ({ product, audience, format }) =>
      `Write a concise direction note about "${product}" for "${audience}".\n\nRequirements:\n1. Format: ${format};\n2. Focus on 2 to 3 tangible workflow improvements instead of internal jargon;\n3. Maintain a calm editorial tone and distinguish shipped work from planned windows.`
  },
  {
    id: "interview-synthesis",
    scene: "research",
    sceneZh: "深度调研",
    sceneEn: "Research",
    titleZh: "用户深度访谈逐字稿交叉归因",
    titleEn: "User Interview Transcript Synthesis",
    descZh: "从多份访谈逐字稿中提炼高频阻塞点、原话引证与优先级排序。",
    descEn: "Extract recurring workflow blockers, verbatim quotes, and severity rankings from transcripts.",
    defaultProductZh: "长文产物协作与批注功能",
    defaultProductEn: "Long-Form Artifact Margin Notes",
    defaultAudienceZh: "设计、研究与前端核心小组",
    defaultAudienceEn: "Design, research, and frontend leads",
    defaultFormatZh: "主题归因清单 + 原始引证索引",
    defaultFormatEn: "Themed blocker list + verbatim quote index",
    bodyZh: ({ product, audience, format }) =>
      `请针对「${product}」相关访谈纪要，整理一份供「${audience}」复盘的归因简报。\n\n输出要求：\n1. 组织形式：${format}；\n2. 区分「真实高频阻碍」与「偶发个人偏好」，每条阻碍至少附带 2 句受访者原话；\n3. 给出按投入产出比排序的前 3 项近期改进建议。`,
    bodyEn: ({ product, audience, format }) =>
      `Synthesize recent user interviews on "${product}" for "${audience}".\n\nRequirements:\n1. Structure: ${format};\n2. Separate recurring structural blockers from isolated preferences, backing each with 2 verbatim quotes;\n3. Rank the top 3 near-term improvements by impact and effort.`
  }
];

const SCENES: readonly {
  readonly id: PromptScene;
  readonly zh: string;
  readonly en: string;
}[] = [
  { id: "all", zh: "全部场景", en: "All" },
  { id: "proposal", zh: "产品方案", en: "Proposals" },
  { id: "research", zh: "深度调研", en: "Research" },
  { id: "briefing", zh: "客户沟通", en: "Client Brief" }
];

export function ParchmentPromptsView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [scene, setScene] = useState<PromptScene>("all");
  const [selectedId, setSelectedId] = useState<string>(PROMPT_TEMPLATES[0].id);
  const [customProduct, setCustomProduct] = useState("");
  const [customAudience, setCustomAudience] = useState("");
  const [customFormat, setCustomFormat] = useState("");
  const [copied, setCopied] = useState(false);

  const visibleTemplates = useMemo(() => {
    if (scene === "all") return PROMPT_TEMPLATES;
    return PROMPT_TEMPLATES.filter((item) => item.scene === scene);
  }, [scene]);

  const activeTemplate =
    visibleTemplates.find((item) => item.id === selectedId) ??
    visibleTemplates[0] ??
    PROMPT_TEMPLATES[0];

  const resolvedVars = {
    product:
      customProduct.trim() ||
      (isZh ? activeTemplate.defaultProductZh : activeTemplate.defaultProductEn),
    audience:
      customAudience.trim() ||
      (isZh ? activeTemplate.defaultAudienceZh : activeTemplate.defaultAudienceEn),
    format:
      customFormat.trim() ||
      (isZh ? activeTemplate.defaultFormatZh : activeTemplate.defaultFormatEn)
  };

  const assembledPrompt = isZh
    ? activeTemplate.bodyZh(resolvedVars)
    : activeTemplate.bodyEn(resolvedVars);

  const handleSelectTemplate = (tpl: PromptTemplate) => {
    setSelectedId(tpl.id);
    setCustomProduct("");
    setCustomAudience("");
    setCustomFormat("");
    setCopied(false);
  };

  const handleCopyPrompt = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(assembledPrompt).catch(() => {});
    }
  };

  return (
    <ParchmentDeskShell activePath="/prompts" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto max-w-[1280px] px-4 py-8 @sm:px-6 @lg:py-10">
        {/* Header & Scene Filter */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--tpl-border)] pb-6">
          <div className="grid gap-1.5">
            <span className="text-xs font-medium text-[var(--tpl-accent)]">
              {isZh ? "提示词工坊" : "Prompt workshop"}
            </span>
            <h1
              className="text-3xl font-medium tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-4xl"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? "按变量实时拼装团队标准提示词" : "Compose reusable team prompts with live variables"}
            </h1>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label={isZh ? "按场景筛选提示词" : "Filter prompt templates by scene"}
          >
            {SCENES.map((item) => {
              const active = item.id === scene;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScene(item.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent-soft)] text-[var(--tpl-accent)]"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left Template List + Right Variable Composer */}
        <div className="mt-6 grid grid-cols-1 gap-6 @4xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Template Selector Cards */}
          <div className="grid content-start gap-3">
            {visibleTemplates.map((tpl) => {
              const selected = tpl.id === activeTemplate.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`grid cursor-pointer gap-2 rounded-[var(--tpl-radius)] border p-4 text-left transition-colors ${
                    selected
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-surface)] ring-1 ring-[var(--tpl-accent)]/25"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-surface)] hover:bg-[var(--tpl-elevated)]/55"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[var(--tpl-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--tpl-ink)]">
                      {isZh ? tpl.sceneZh : tpl.sceneEn}
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                  </div>
                  <h2
                    className="text-base font-medium text-[var(--tpl-ink)]"
                    style={{ fontFamily: "var(--tpl-font-display)" }}
                  >
                    {isZh ? tpl.titleZh : tpl.titleEn}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                    {isZh ? tpl.descZh : tpl.descEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Variable Inputs + Live Assembled Preview */}
          <div className="grid content-between gap-5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 @sm:p-6">
            <div className="grid gap-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tpl-border)] pb-3.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--tpl-ink)]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--tpl-accent)]" />
                  <span>{isZh ? "填写模板变量（实时生效）" : "Template variables (live preview)"}</span>
                </div>
                <span className="text-[11px] text-[var(--tpl-muted)]">
                  {isZh ? "留空则使用默认示例" : "Leave blank for defaults"}
                </span>
              </div>

              <div className="grid gap-3 @sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)]">
                  <span>{isZh ? "产品或项目主题" : "Product or topic"}</span>
                  <input
                    type="text"
                    value={customProduct}
                    onChange={(e) => setCustomProduct(e.target.value)}
                    placeholder={
                      isZh ? activeTemplate.defaultProductZh : activeTemplate.defaultProductEn
                    }
                    className="rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-2 text-xs text-[var(--tpl-ink)] outline-none focus:border-[var(--tpl-accent)]"
                  />
                </label>

                <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)]">
                  <span>{isZh ? "目标读者对象" : "Target audience"}</span>
                  <input
                    type="text"
                    value={customAudience}
                    onChange={(e) => setCustomAudience(e.target.value)}
                    placeholder={
                      isZh ? activeTemplate.defaultAudienceZh : activeTemplate.defaultAudienceEn
                    }
                    className="rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-2 text-xs text-[var(--tpl-ink)] outline-none focus:border-[var(--tpl-accent)]"
                  />
                </label>

                <label className="grid gap-1.5 text-xs text-[var(--tpl-muted)] @sm:col-span-2">
                  <span>{isZh ? "期望输出结构" : "Output structure"}</span>
                  <input
                    type="text"
                    value={customFormat}
                    onChange={(e) => setCustomFormat(e.target.value)}
                    placeholder={
                      isZh ? activeTemplate.defaultFormatZh : activeTemplate.defaultFormatEn
                    }
                    className="rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3 py-2 text-xs text-[var(--tpl-ink)] outline-none focus:border-[var(--tpl-accent)]"
                  />
                </label>
              </div>

              {/* Live Assembled Prompt Sheet */}
              <div className="grid gap-2">
                <span className="text-xs font-medium text-[var(--tpl-ink)]">
                  {isZh ? "实时拼装结果" : "Assembled prompt preview"}
                </span>
                <pre
                  className="overflow-x-auto whitespace-pre-wrap rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-4 text-xs leading-relaxed text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-mono)" }}
                >
                  {assembledPrompt}
                </pre>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--tpl-border)] pt-4">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--tpl-ok)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--tpl-muted)]" />
                )}
                <span>
                  {copied
                    ? isZh
                      ? "已复制提示词"
                      : "Prompt copied"
                    : isZh
                      ? "一键复制提示词"
                      : "Copy prompt"}
                </span>
              </button>

              <Link
                href="/"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("/");
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
              >
                <span>{isZh ? "载入对话席" : "Load into chat"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ParchmentDeskShell>
  );
}

export default function PromptsPage() {
  return <ParchmentPromptsView />;
}
