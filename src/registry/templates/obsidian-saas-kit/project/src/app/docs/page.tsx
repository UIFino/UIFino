"use client";

import { useState } from "react";
import { BookOpen, Check, Copy } from "lucide-react";
import { ObsidianShell } from "../../components/shell";

interface DocSectionBlock {
  readonly id: string;
  readonly headingZh: string;
  readonly headingEn: string;
  readonly bodyZh: string;
  readonly bodyEn: string;
}

interface DocPageItem {
  readonly id: "quickstart" | "shortcuts" | "webhooks" | "permissions";
  readonly pathLabel: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly leadZh: string;
  readonly leadEn: string;
  readonly codeTitle: string;
  readonly code: string;
  readonly sections: readonly [DocSectionBlock, ...DocSectionBlock[]];
}

const DOC_PAGES: readonly [DocPageItem, ...DocPageItem[]] = [
  {
    id: "quickstart",
    pathLabel: "docs/quickstart.mdx",
    titleZh: "快速上手",
    titleEn: "Quickstart",
    leadZh: "两分钟内完成命令行安装、工作区授权与当前仓库迭代周期绑定。",
    leadEn: "Install the CLI, authenticate with your workspace, and link your repository in two minutes.",
    codeTitle: "terminal",
    code: `# Install Cadence CLI globally\npnpm add -g @cadence/cli\n\n# Authenticate via Passkey or browser SSO\ncadence login --passkey\n\n# Bind repository to active cycle tracking\ncadence init --team core --cycle-length 14d`,
    sections: [
      {
        id: "install",
        headingZh: "安装命令行工具",
        headingEn: "Install the CLI",
        bodyZh:
          "推荐使用 pnpm 或 Homebrew 安装官方 CLI。安装后可在任意 Git 仓库目录下快速检索分配给自己的任务，并按规范创建功能分支。",
        bodyEn:
          "Install the official CLI via pnpm or Homebrew. Once linked, you can inspect assigned cycle work and create formatted branches directly from any Git repo."
      },
      {
        id: "workspace-link",
        headingZh: "绑定工作区与 GitHub",
        headingEn: "Connect workspace & GitHub",
        bodyZh:
          "执行 cadence init 会在仓库根目录生成轻量 .cadence.json 配置文件，用于把分支名与 PR 标签自动映射至对应团队看板。",
        bodyEn:
          "Running cadence init writes a minimal .cadence.json config that maps branch prefixes and PR labels to the right team board."
      },
      {
        id: "first-cycle",
        headingZh: "开启首个双周迭代",
        headingEn: "Launch your first cycle",
        bodyZh:
          "在团队设置中启用固定周期（默认 14 天）后，系统会在每周一自动生成新一轮迭代，并把未完结任务无缝顺延。",
        bodyEn:
          "Enable fixed-length cycles (14 days by default) in team settings so unfinished issues automatically carry forward each sprint."
      }
    ]
  },
  {
    id: "shortcuts",
    pathLabel: "docs/keyboard-shortcuts.mdx",
    titleZh: "键盘快捷键",
    titleEn: "Keyboard Shortcuts",
    leadZh: "所有高频分派、筛选与视图跳转均支持单键或双键组合，支持团队级自定义映射。",
    leadEn: "Navigate views, triage incoming issues, and update priorities without lifting your hands from the keyboard.",
    codeTitle: "cadence.keymap.json",
    code: `{\n  "commandPalette": "Mod+K",\n  "createIssue": "C",\n  "goToActiveCycle": "G C",\n  "goToReleases": "G R",\n  "setPriority": "Shift+P",\n  "copyBranchName": "Shift+L"\n}`,
    sections: [
      {
        id: "global-nav",
        headingZh: "全局视图跳转（G 键前缀）",
        headingEn: "Global navigation chords (G prefix)",
        bodyZh:
          "按下 G 后紧接目标字母即可直达核心页面：G → C 打开当前迭代、G → R 打开版本时间线、G → I 返回需求收件箱。",
        bodyEn:
          "Press G followed by a destination key to switch views immediately: G -> C for Active Cycle, G -> R for Releases, and G -> I for Inbox."
      },
      {
        id: "triage-actions",
        headingZh: "需求分派与状态流转",
        headingEn: "Issue triage actions",
        bodyZh:
          "上下方向键或 J / K 移动焦点行，X 批量勾选任务，Shift + P 调整优先级，L 快速打上版本或模块标签。",
        bodyEn:
          "Move focus with arrow keys or J / K, toggle batch selection with X, set priority via Shift + P, and attach module labels with L."
      },
      {
        id: "custom-keymap",
        headingZh: "自定义键位冲突规避",
        headingEn: "Customizing key bindings",
        bodyZh:
          "在个人偏好中导入上方 JSON 片段即可覆盖默认组合键，避免与浏览器插件或系统级启动器发生快捷键冲突。",
        bodyEn:
          "Import a keymap JSON override in user preferences to remap chords cleanly around browser extensions or OS launchers."
      }
    ]
  },
  {
    id: "webhooks",
    pathLabel: "docs/webhook-events.mdx",
    titleZh: "Webhook 事件",
    titleEn: "Webhook Events",
    leadZh: "订阅需求状态变更、里程碑冻结与版本发布事件，并通过 HMAC-SHA256 签名验证请求来源。",
    leadEn: "Subscribe to issue transitions, cycle rollovers, and release approvals with HMAC-SHA256 signature verification.",
    codeTitle: "app/api/cadence/route.ts",
    code: `import crypto from "node:crypto";\n\nexport async function POST(request: Request) {\n  const rawBody = await request.text();\n  const signature = request.headers.get("x-cadence-signature") ?? "";\n  const expected = crypto\n    .createHmac("sha256", process.env.CADENCE_WEBHOOK_SECRET ?? "")\n    .update(rawBody)\n    .digest("hex");\n\n  if (signature !== expected) {\n    return new Response("Invalid signature", { status: 401 });\n  }\n  return Response.json({ received: true });\n}`,
    sections: [
      {
        id: "event-types",
        headingZh: "核心事件类型",
        headingEn: "Supported event payloads",
        bodyZh:
          "目前开放 issue.created、issue.state_changed、cycle.completed 与 release.published 四类核心事件，支持按团队过滤订阅。",
        bodyEn:
          "Subscribe per team to issue.created, issue.state_changed, cycle.completed, and release.published payloads."
      },
      {
        id: "signature-check",
        headingZh: "签名校验与密钥轮换",
        headingEn: "Signature verification & key rotation",
        bodyZh:
          "每次投递均附带 x-cadence-signature 请求头。密钥轮换期间会提供 24 小时双密钥共存窗口，确保下游服务平滑升级。",
        bodyEn:
          "Every request carries an x-cadence-signature header. During secret rotation, both old and new signing keys remain valid for 24 hours."
      },
      {
        id: "retry-policy",
        headingZh: "失败重试与事件重放",
        headingEn: "Retry backoff & replay",
        bodyZh:
          "目标端点返回非 2xx 状态时，系统按指数退避最多重试 5 次；修复服务后可在工作区后台手动一键重放失败记录。",
        bodyEn:
          "Non-2xx responses retry up to 5 times with exponential backoff, and failed deliveries can be replayed manually from workspace settings."
      }
    ]
  },
  {
    id: "permissions",
    pathLabel: "docs/team-permissions.mdx",
    titleZh: "团队权限",
    titleEn: "Team Permissions",
    leadZh: "通过工作区角色、私有团队边界与 SCIM 组织分组实现最小权限治理。",
    leadEn: "Enforce least-privilege access across workspaces using role presets, private squads, and SCIM group sync.",
    codeTitle: "policy.roles.ts",
    code: `export const WORKSPACE_ROLES = {\n  owner: ["billing", "sso", "audit_export", "manage_teams"],\n  maintainer: ["manage_cycles", "publish_releases", "edit_webhooks"],\n  member: ["create_issues", "transition_issues", "comment"],\n  viewer: ["read_roadmap", "read_changelog"]\n} as const;`,
    sections: [
      {
        id: "role-matrix",
        headingZh: "四级内置角色矩阵",
        headingEn: "Built-in role hierarchy",
        bodyZh:
          "内置所有者（Owner）、维护者（Maintainer）、研发成员（Member）与免费只读协作者（Viewer）四级角色，覆盖绝大多数研发协作分工。",
        bodyEn:
          "Four built-in roles — Owner, Maintainer, Member, and free Viewer — separate billing and security controls from day-to-day shipping."
      },
      {
        id: "private-teams",
        headingZh: "敏感项目与私有团队隔离",
        headingEn: "Private teams & scoped visibility",
        bodyZh:
          "安全响应、薪酬系统或未公开产品线可设为私有团队，仅受邀成员与指定安全审计员可检索其需求卡片和附件。",
        bodyEn:
          "Restrict security response or unannounced product tracks to private teams so only invited members can query their issues and files."
      },
      {
        id: "scim-sync",
        headingZh: "SAML SSO 与离职自动回收",
        headingEn: "SAML SSO & SCIM offboarding",
        bodyZh:
          "对接 Okta 或 Google Workspace 后，成员部门变动会自动同步至对应研发团队，账号停用时立即吊销所有活跃 CLI 令牌。",
        bodyEn:
          "Connect Okta or Google Workspace to map directory groups automatically and revoke active CLI tokens the moment a user is deactivated."
      }
    ]
  }
] as const;

export function ObsidianDocsView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [activeDocId, setActiveDocId] = useState<DocPageItem["id"]>("quickstart");
  const [activeSectionId, setActiveSectionId] = useState<string>(DOC_PAGES[0].sections[0].id);
  const [copied, setCopied] = useState(false);

  const activeDoc = DOC_PAGES.find((item) => item.id === activeDocId) ?? DOC_PAGES[0];

  const handleSelectDoc = (doc: DocPageItem) => {
    setActiveDocId(doc.id);
    setActiveSectionId(doc.sections[0].id);
    setCopied(false);
  };

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(activeDoc.code).catch(() => {});
    }
  };

  return (
    <ObsidianShell activePath="/docs" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto grid max-w-[1120px] grid-cols-1 gap-6 px-4 py-10 @sm:px-6 @2xl:grid-cols-[200px_minmax(0,1fr)] @4xl:grid-cols-[200px_minmax(0,1fr)_184px] @4xl:gap-8">
        {/* Left Documentation Directory Tree */}
        <aside className="border-b border-[var(--tpl-border)] pb-4 @2xl:border-r @2xl:border-b-0 @2xl:pr-5 @2xl:pb-0">
          <div className="mb-2.5 text-[11px] font-medium text-[var(--tpl-muted)]">
            {isZh ? "文档目录" : "Documentation"}
          </div>
          <nav
            className="flex flex-wrap gap-1 @2xl:grid"
            aria-label={isZh ? "开发文档目录" : "Documentation topics"}
          >
            {DOC_PAGES.map((doc) => {
              const active = doc.id === activeDoc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleSelectDoc(doc)}
                  className={`cursor-pointer rounded-[var(--tpl-radius)] px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--tpl-elevated)] text-[var(--tpl-ink)] ring-1 ring-[var(--tpl-border)]"
                      : "text-[var(--tpl-muted)] hover:bg-[var(--tpl-surface)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? doc.titleZh : doc.titleEn}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Center Article Body & Copyable Code Block */}
        <article className="min-w-0 grid content-start gap-6">
          <div className="grid gap-2 border-b border-[var(--tpl-border)] pb-5">
            <div
              className="inline-flex items-center gap-1.5 text-[11px] text-[var(--tpl-accent)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{activeDoc.pathLabel}</span>
            </div>
            <h1
              className="text-2xl font-medium tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-3xl"
              style={{ fontFamily: "var(--tpl-font-display)" }}
            >
              {isZh ? activeDoc.titleZh : activeDoc.titleEn}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--tpl-muted)] @sm:text-sm">
              {isZh ? activeDoc.leadZh : activeDoc.leadEn}
            </p>
          </div>

          {/* Copyable Code Snippet Frame */}
          <div className="overflow-hidden rounded-[calc(var(--tpl-radius)+2px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/60 px-3.5 py-2">
              <span
                className="text-[11px] text-[var(--tpl-muted)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {activeDoc.codeTitle}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--tpl-ink)] transition-colors hover:border-[var(--tpl-accent)]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-[var(--tpl-ok)]" />
                ) : (
                  <Copy className="h-3 w-3 text-[var(--tpl-muted)]" />
                )}
                <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}</span>
              </button>
            </div>
            <pre
              className="overflow-x-auto bg-[var(--tpl-canvas)] p-4 text-xs leading-relaxed text-[var(--tpl-ink)]"
              style={{ fontFamily: "var(--tpl-font-mono)" }}
            >
              {activeDoc.code}
            </pre>
          </div>

          {/* Structured Subsections */}
          <div className="grid gap-4">
            {activeDoc.sections.map((sec) => {
              const highlighted = activeSectionId === sec.id;
              return (
                <section
                  key={sec.id}
                  id={`doc-${sec.id}`}
                  className={`grid gap-1.5 rounded-[var(--tpl-radius)] border p-4 transition-colors ${
                    highlighted
                      ? "border-[var(--tpl-accent)] bg-[var(--tpl-surface)]"
                      : "border-[var(--tpl-border)] bg-[var(--tpl-surface)]/55"
                  }`}
                >
                  <h2 className="text-sm font-medium text-[var(--tpl-ink)]">
                    {isZh ? sec.headingZh : sec.headingEn}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
                    {isZh ? sec.bodyZh : sec.bodyEn}
                  </p>
                </section>
              );
            })}
          </div>
        </article>

        {/* Right On-This-Page Index */}
        <aside className="hidden @4xl:block">
          <div className="sticky top-20 grid gap-2 border-l border-[var(--tpl-border)] pl-4">
            <div className="text-[11px] font-medium text-[var(--tpl-muted)]">
              {isZh ? "本页小节" : "On this page"}
            </div>
            <div className="grid gap-1">
              {activeDoc.sections.map((sec) => {
                const active = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setActiveSectionId(sec.id);
                      document
                        .getElementById(`doc-${sec.id}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                    }}
                    className={`cursor-pointer py-1 text-left text-xs transition-colors ${
                      active
                        ? "font-medium text-[var(--tpl-accent)]"
                        : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                    }`}
                  >
                    {isZh ? sec.headingZh : sec.headingEn}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </section>
    </ObsidianShell>
  );
}

export default function DocsPage() {
  return <ObsidianDocsView />;
}
