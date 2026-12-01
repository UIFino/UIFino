"use client";

import { useState } from "react";
import { Check, KeyRound, Plus, ShieldAlert, Trash2, Users } from "lucide-react";
import { ParchmentDeskShell } from "../../components/shell";

type ReasoningPreset = "deep" | "balanced" | "draft";
type MemberRole = "owner" | "analyst" | "viewer";

interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly spacesCount: number;
}

interface WorkspaceApiKey {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly prefix: string;
  readonly createdAt: string;
  readonly revoked: boolean;
}

const INITIAL_MEMBERS: readonly TeamMember[] = [
  { id: "m1", name: "Claire Lin", email: "claire@atelierdesk.co", role: "owner", spacesCount: 6 },
  { id: "m2", name: "Marcus Weber", email: "marcus@atelierdesk.co", role: "analyst", spacesCount: 4 },
  { id: "m3", name: "Sora Takahashi", email: "sora@atelierdesk.co", role: "analyst", spacesCount: 3 },
  { id: "m4", name: "Elena Rossi", email: "elena@atelierdesk.co", role: "viewer", spacesCount: 2 }
];

const INITIAL_KEYS: readonly WorkspaceApiKey[] = [
  {
    id: "key-1",
    labelZh: "研究报告自动化同步",
    labelEn: "Research Digest Sync",
    prefix: "adsk_live_94f2...c81a",
    createdAt: "2026-10-14",
    revoked: false
  },
  {
    id: "key-2",
    labelZh: "内部文档库索引写入",
    labelEn: "Knowledge Indexer",
    prefix: "adsk_live_3b19...7e04",
    createdAt: "2026-11-02",
    revoked: false
  }
];

export function ParchmentSettingsView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [reasoning, setReasoning] = useState<ReasoningPreset>("deep");
  const [memoryCrossThread, setMemoryCrossThread] = useState(true);
  const [citeFootnotes, setCiteFootnotes] = useState(true);
  const [strictSpaceWall, setStrictSpaceWall] = useState(true);

  const [members, setMembers] = useState<readonly TeamMember[]>(INITIAL_MEMBERS);
  const [keys, setKeys] = useState<readonly WorkspaceApiKey[]>(INITIAL_KEYS);
  const [confirmRevokeId, setConfirmRevokeId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const cycleRole = (memberId: string) => {
    const order: readonly MemberRole[] = ["owner", "analyst", "viewer"];
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const nextIndex = (order.indexOf(m.role) + 1) % order.length;
        const nextRole = order[nextIndex] ?? "analyst";
        return { ...m, role: nextRole };
      })
    );
  };

  const handleGenerateKey = () => {
    const seq = keys.length + 1;
    const hex = (1000 + seq * 317).toString(16);
    const created: WorkspaceApiKey = {
      id: `key-${Date.now()}`,
      labelZh: `自定义集成密钥 #${seq}`,
      labelEn: `Integration Key #${seq}`,
      prefix: `adsk_live_${hex}...9a2f`,
      createdAt: "2026-12-01",
      revoked: false
    };
    setKeys((prev) => [created, ...prev]);
    setNotice(
      isZh
        ? `已生成新密钥 ${created.prefix}，请及时妥善保管。`
        : `Created new API key ${created.prefix}. Store it securely.`
    );
  };

  const handleConfirmRevoke = (keyId: string) => {
    const target = keys.find((k) => k.id === keyId);
    setKeys((prev) => prev.map((k) => (k.id === keyId ? { ...k, revoked: true } : k)));
    setConfirmRevokeId(null);
    if (target) {
      setNotice(
        isZh
          ? `已吊销密钥 ${target.prefix}，关联调用即刻失效。`
          : `Revoked key ${target.prefix}. Active requests are now blocked.`
      );
    }
  };

  const roleLabel = (role: MemberRole) => {
    if (role === "owner") return isZh ? "工作区负责人" : "Owner";
    if (role === "analyst") return isZh ? "核心研究员" : "Analyst";
    return isZh ? "只读审阅" : "Viewer";
  };

  return (
    <ParchmentDeskShell activePath="/settings" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto max-w-[1040px] px-4 py-8 @sm:px-6 @lg:py-10">
        <div className="grid gap-1.5 border-b border-[var(--tpl-border)] pb-6">
          <span className="text-xs font-medium text-[var(--tpl-accent)]">
            {isZh ? "工作区偏好与治理" : "Workspace settings"}
          </span>
          <h1
            className="text-3xl font-medium tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-4xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? "推理模式、团队角色与接口密钥" : "Reasoning defaults, team roles, and API keys"}
          </h1>
        </div>

        {notice ? (
          <div
            role="status"
            className="mt-5 flex items-center justify-between gap-3 rounded-[var(--tpl-radius)] border border-[var(--tpl-ok)]/40 bg-[var(--tpl-ok)]/10 px-4 py-2.5 text-xs text-[var(--tpl-ink)]"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 shrink-0 text-[var(--tpl-ok)]" />
              <span>{notice}</span>
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="cursor-pointer text-[11px] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
            >
              {isZh ? "关闭" : "Dismiss"}
            </button>
          </div>
        ) : null}

        <div className="mt-6 grid gap-6">
          {/* Section 1: Reasoning & Memory Switches */}
          <div className="grid gap-5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 @sm:p-6">
            <div className="grid gap-1">
              <h2
                className="text-lg font-medium text-[var(--tpl-ink)]"
                style={{ fontFamily: "var(--tpl-font-display)" }}
              >
                {isZh ? "默认推理深度与上下文记忆" : "Default reasoning & context memory"}
              </h2>
              <p className="text-xs text-[var(--tpl-muted)]">
                {isZh
                  ? "控制新建对话席时的推理展开策略与知识库引用边界。"
                  : "Configure how new threads plan research steps and retain workspace memory."}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 @2xl:grid-cols-3">
              {(
                [
                  {
                    id: "deep" as const,
                    zh: "深度推理优先",
                    en: "Deep Reasoning",
                    descZh: "完整展开多步检索轨迹与交叉验证，适合定价、法务与投研文档。",
                    descEn: "Full multi-step retrieval traces and cross-checks for memos and research."
                  },
                  {
                    id: "balanced" as const,
                    zh: "均衡协作",
                    en: "Balanced",
                    descZh: "兼顾响应速度与引用完整度，适合日常需求评审与周报起草。",
                    descEn: "Balanced speed and citation depth for daily product reviews."
                  },
                  {
                    id: "draft" as const,
                    zh: "快速起草",
                    en: "Fast Draft",
                    descZh: "精简推理步骤，适合头脑风暴与多版本短文案改写。",
                    descEn: "Minimal overhead for quick outlines and short-form edits."
                  }
                ] as const
              ).map((preset) => {
                const active = reasoning === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setReasoning(preset.id)}
                    className={`grid cursor-pointer gap-1.5 rounded-[calc(var(--tpl-radius)-2px)] border p-3.5 text-left transition-colors ${
                      active
                        ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent-soft)]/50"
                        : "border-[var(--tpl-border)] bg-[var(--tpl-canvas)] hover:bg-[var(--tpl-elevated)]/60"
                    }`}
                  >
                    <span className="text-xs font-semibold text-[var(--tpl-ink)]">
                      {isZh ? preset.zh : preset.en}
                    </span>
                    <span className="text-[11px] leading-relaxed text-[var(--tpl-muted)]">
                      {isZh ? preset.descZh : preset.descEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[var(--tpl-border)] border-t border-[var(--tpl-border)]">
              {(
                [
                  {
                    id: "mem",
                    checked: memoryCrossThread,
                    onToggle: () => setMemoryCrossThread((v) => !v),
                    titleZh: "同项目空间跨会话记忆",
                    titleEn: "Cross-thread project memory",
                    descZh: "允许新会话继承同一项目空间内已确认的术语口径与背景设定。",
                    descEn: "Allow new threads in the same project space to inherit approved terminology."
                  },
                  {
                    id: "cite",
                    checked: citeFootnotes,
                    onToggle: () => setCiteFootnotes((v) => !v),
                    titleZh: "导出产物自动附带来源脚注",
                    titleEn: "Append primary-source footnotes on export",
                    descZh: "复制 Markdown 或归档产物时保留原始访谈文件与页码引用。",
                    descEn: "Keep source file references whenever copying Markdown or archiving memos."
                  },
                  {
                    id: "wall",
                    checked: strictSpaceWall,
                    onToggle: () => setStrictSpaceWall((v) => !v),
                    titleZh: "严格项目空间检索隔离",
                    titleEn: "Strict project-space retrieval boundary",
                    descZh: "禁止检索其他客户空间资料，保障多项目并行研究的合规边界。",
                    descEn: "Prevent retrieval across separate client spaces to uphold information walls."
                  }
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="grid gap-0.5">
                    <span className="text-xs font-medium text-[var(--tpl-ink)]">
                      {isZh ? item.titleZh : item.titleEn}
                    </span>
                    <span className="text-[11px] text-[var(--tpl-muted)]">
                      {isZh ? item.descZh : item.descEn}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.checked}
                    aria-label={isZh ? item.titleZh : item.titleEn}
                    onClick={item.onToggle}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      item.checked ? "bg-[var(--tpl-accent)]" : "bg-[var(--tpl-border)]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-[var(--tpl-accent-fg)] transition-transform ${
                        item.checked ? "translate-x-[18px]" : "translate-x-[3px]"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Team Members Role Table */}
          <div className="grid gap-4 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 @sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-[var(--tpl-accent)]" />
                <h2
                  className="text-lg font-medium text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-display)" }}
                >
                  {isZh ? "团队成员与角色权限" : "Team members & roles"}
                </h2>
              </div>
              <span className="text-[11px] text-[var(--tpl-muted)]">
                {isZh ? "点击角色徽章可即时轮换权限" : "Click any role pill to cycle permissions"}
              </span>
            </div>

            <div className="overflow-x-auto rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/65 text-[var(--tpl-muted)]">
                    <th className="px-3.5 py-2.5 font-medium">{isZh ? "成员" : "Member"}</th>
                    <th className="px-3.5 py-2.5 font-medium">{isZh ? "已加入空间" : "Spaces"}</th>
                    <th className="px-3.5 py-2.5 text-right font-medium">
                      {isZh ? "当前角色" : "Role"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tpl-border)]">
                  {members.map((member) => (
                    <tr key={member.id} className="bg-[var(--tpl-surface)]">
                      <td className="px-3.5 py-3">
                        <div className="font-medium text-[var(--tpl-ink)]">{member.name}</div>
                        <div className="text-[11px] text-[var(--tpl-muted)]">{member.email}</div>
                      </td>
                      <td
                        className="px-3.5 py-3 tabular-nums text-[var(--tpl-muted)]"
                        style={{ fontFamily: "var(--tpl-font-mono)" }}
                      >
                        {member.spacesCount}
                      </td>
                      <td className="px-3.5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => cycleRole(member.id)}
                          className="cursor-pointer rounded-full border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
                        >
                          {roleLabel(member.role)}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: API Keys Generate & Revoke */}
          <div className="grid gap-4 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-5 @sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-[var(--tpl-accent)]" />
                <h2
                  className="text-lg font-medium text-[var(--tpl-ink)]"
                  style={{ fontFamily: "var(--tpl-font-display)" }}
                >
                  {isZh ? "工作区 API 密钥" : "Workspace API keys"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleGenerateKey}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-accent)] px-3.5 py-1.5 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isZh ? "生成新密钥" : "Create API key"}</span>
              </button>
            </div>

            <div className="divide-y divide-[var(--tpl-border)] rounded-[calc(var(--tpl-radius)-2px)] border border-[var(--tpl-border)]">
              {keys.map((item) => {
                const confirming = confirmRevokeId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 bg-[var(--tpl-canvas)]/55 px-4 py-3 text-xs"
                  >
                    <div className="grid gap-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-medium ${
                            item.revoked
                              ? "text-[var(--tpl-muted)] line-through"
                              : "text-[var(--tpl-ink)]"
                          }`}
                        >
                          {isZh ? item.labelZh : item.labelEn}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                            item.revoked
                              ? "bg-[var(--tpl-elevated)] text-[var(--tpl-muted)]"
                              : "bg-[var(--tpl-ok)]/15 text-[var(--tpl-ok)]"
                          }`}
                        >
                          {item.revoked
                            ? isZh
                              ? "已吊销"
                              : "Revoked"
                            : isZh
                              ? "活跃"
                              : "Active"}
                        </span>
                      </div>
                      <div
                        className="flex flex-wrap items-center gap-3 text-[11px] tabular-nums text-[var(--tpl-muted)]"
                        style={{ fontFamily: "var(--tpl-font-mono)" }}
                      >
                        <span>{item.prefix}</span>
                        <span>
                          {isZh ? `创建于 ${item.createdAt}` : `Created ${item.createdAt}`}
                        </span>
                      </div>
                    </div>

                    {item.revoked ? null : confirming ? (
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--tpl-danger)]">
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span>{isZh ? "确认吊销？" : "Confirm revoke?"}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleConfirmRevoke(item.id)}
                          className="cursor-pointer rounded bg-[var(--tpl-danger)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-accent-fg)]"
                        >
                          {isZh ? "确认" : "Revoke"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRevokeId(null)}
                          className="cursor-pointer rounded border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2.5 py-1 text-[11px] text-[var(--tpl-muted)]"
                        >
                          {isZh ? "取消" : "Cancel"}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmRevokeId(item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[calc(var(--tpl-radius)-3px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-danger)] transition-colors hover:border-[var(--tpl-danger)]"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>{isZh ? "吊销密钥" : "Revoke"}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </ParchmentDeskShell>
  );
}

export default function SettingsPage() {
  return <ParchmentSettingsView />;
}
