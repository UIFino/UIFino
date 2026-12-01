import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ObsidianShell } from "../components/shell";
import { WorkflowPillars } from "../components/workflow-pillars";
import { WorkspaceHero } from "../components/workspace-hero";

const PARTNER_TEAMS = [
  "NORTHSTAR",
  "KESTREL",
  "MONOLITH",
  "FIELDWORK",
  "VEKTOR",
  "STRATA"
] as const;

export function ObsidianHomeView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ObsidianShell activePath="/" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <WorkspaceHero isZh={isZh} onNavigate={onNavigate} />

      {/* Monochrome Using-Teams Strip (Zero Vanity Numbers) */}
      <section className="border-b border-[var(--tpl-border)] bg-[var(--tpl-surface)]/55">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-4 py-5 @sm:px-6">
          <span className="text-xs text-[var(--tpl-muted)]">
            {isZh
              ? "产品与工程团队用于日常迭代与发布协作"
              : "Trusted by focused product and engineering teams"}
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {PARTNER_TEAMS.map((team) => (
              <span
                key={team}
                className="text-xs font-semibold tracking-[0.14em] text-[var(--tpl-muted)]"
                style={{ fontFamily: "var(--tpl-font-mono)" }}
              >
                {team}
              </span>
            ))}
          </div>
        </div>
      </section>

      <WorkflowPillars isZh={isZh} />

      {/* Restrained Closing Action Band */}
      <section className="border-t border-[var(--tpl-border)]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-4 py-10 @sm:px-6">
          <div className="grid gap-1">
            <h2 className="text-lg font-medium tracking-[-0.02em] text-[var(--tpl-ink)]">
              {isZh ? "从下一次迭代开始建立清晰节拍" : "Bring calm cadence to your next cycle"}
            </h2>
            <p className="text-xs text-[var(--tpl-muted)]">
              {isZh
                ? "免费体验完整看板与命令行工具，随时导入现有 GitHub 仓库。"
                : "Start free with full keyboard workflows and two-way GitHub sync."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/login"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/login");
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-[var(--tpl-radius)] bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{isZh ? "创建工作区" : "Create workspace"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/pricing"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/pricing");
                }
              }}
              className="rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] px-4 py-2 text-xs font-medium text-[var(--tpl-ink)] transition-colors hover:bg-[var(--tpl-elevated)]"
            >
              {isZh ? "比较套餐方案" : "Compare plans"}
            </Link>
          </div>
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function HomePage() {
  return <ObsidianHomeView />;
}
