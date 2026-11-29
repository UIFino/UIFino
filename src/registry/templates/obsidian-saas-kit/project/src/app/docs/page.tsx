"use client";

import { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";
import { ObsidianShell } from "../../components/shell";

const DOC_SECTIONS = [
  {
    id: "quickstart",
    titleEn: "Quickstart CLI",
    titleZh: "快速开始",
    leadEn: "Initialize the local sync daemon and bind your TypeScript workspace in under 30 seconds.",
    leadZh: "30 秒内在现有 TypeScript 工程初始化本地增量同步与命令行绑定。",
    code: `# Install CLI & connect workspace\nnpm install -g @obsidian/cli\nobsidian auth login --passkey\nobsidian sync init --target ./src/generated/sync.ts`
  },
  {
    id: "graphql",
    titleEn: "Typed SDK Queries",
    titleZh: "强类型查询 SDK",
    leadEn: "Query local SQLite snapshots with zero network roundtrips and strict schema inference.",
    leadZh: "面向本地 WAL 快照的强类型查询接口，默认零网络延迟。",
    code: `import { createObsidianClient } from "@obsidian/sdk";\n\nconst client = createObsidianClient({ region: "auto" });\nconst activeCycle = await client.cycles.current({ includeIssues: true });\nconsole.log(activeCycle.completedRatio);`
  },
  {
    id: "webhooks",
    titleEn: "Edge Webhooks",
    titleZh: "边缘签名 Webhook",
    leadEn: "Verify HMAC-SHA256 webhook signatures cleanly in Next.js Route Handlers or Workers.",
    leadZh: "在服务端路由中直接验证 HMAC-SHA256 回调签名并触发下游构建流。",
    code: `export async function POST(req: Request) {\n  const sig = req.headers.get("x-obsidian-signature") ?? "";\n  const verified = verifySignature(await req.text(), sig);\n  return Response.json({ ok: verified });\n}`
  }
] as const;

export function ObsidianDocsView({
  mode = "dark",
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  const [activeId, setActiveId] = useState<(typeof DOC_SECTIONS)[number]["id"]>("quickstart");
  const [copied, setCopied] = useState(false);

  const activeDoc = DOC_SECTIONS.find((d) => d.id === activeId) ?? DOC_SECTIONS[0];

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(activeDoc.code).catch(() => {});
    }
  };

  return (
    <ObsidianShell activePath="/docs" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <section className="mx-auto grid max-w-[1120px] grid-cols-1 px-5 py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
        {/* Left Navigation Tree */}
        <aside className="mb-6 border-b border-[var(--obs-border)] pb-4 md:mb-0 md:border-r md:border-b-0 md:pr-5">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--obs-muted)]">
            {isZh ? "开发者参考" : "REFERENCE"}
          </div>
          <div className="grid gap-1">
            {DOC_SECTIONS.map((item) => {
              const active = item.id === activeDoc.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`flex cursor-pointer items-center justify-between border-r-2 px-2.5 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? "border-[var(--obs-accent)] bg-[var(--obs-elevated)] font-medium text-[var(--obs-ink)]"
                      : "border-transparent text-[var(--obs-muted)] hover:text-[var(--obs-ink)]"
                  }`}
                >
                  <span>{isZh ? item.titleZh : item.titleEn}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Documentation Content */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--obs-accent)]">
            <FileCode2 className="h-3.5 w-3.5" />
            <span>docs/{activeDoc.id}.mdx</span>
          </div>
          <h1 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[var(--obs-ink)]">
            {isZh ? activeDoc.titleZh : activeDoc.titleEn}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[var(--obs-muted)] sm:text-sm">
            {isZh ? activeDoc.leadZh : activeDoc.leadEn}
          </p>

          <div className="mt-6 border border-[var(--obs-border)] bg-[var(--obs-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--obs-border)] px-3.5 py-2">
              <span className="font-mono text-[11px] text-[var(--obs-muted)]">snippet.ts</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--obs-border)] bg-[var(--obs-canvas)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--obs-ink)] hover:border-[var(--obs-accent)]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-[var(--obs-ok)]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
              </button>
            </div>
            <pre className="overflow-x-auto bg-[var(--obs-canvas)]/60 p-4 font-mono text-xs leading-relaxed text-[var(--obs-ink)]">
              {activeDoc.code}
            </pre>
          </div>
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function DocsPage() {
  return <ObsidianDocsView />;
}
