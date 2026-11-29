import { HeroTelemetry } from "../components/hero-telemetry";
import { ProtocolBento } from "../components/protocol-bento";
import { ObsidianShell } from "../components/shell";

const TRUSTED_TEAMS = ["VERCEL", "STRIPE", "RAYCAST", "RESEND", "RETENTION", "PLANETSCALE"] as const;

export function ObsidianHomeView({
  mode = "dark",
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ObsidianShell activePath="/" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <HeroTelemetry isZh={isZh} onNavigate={onNavigate} />

      {/* Monochrome Partner Signal Strip */}
      <section className="border-b border-[var(--obs-border)] bg-[var(--obs-surface)]/40">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--obs-muted)]">
            {isZh ? "超过 12,000+ 工程团队正在生产环境运行" : "RUNNING IN PRODUCTION AT"}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {TRUSTED_TEAMS.map((team) => (
              <span
                key={team}
                className="font-mono text-xs font-semibold tracking-widest text-[var(--obs-muted)]"
              >
                {team}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProtocolBento isZh={isZh} />
    </ObsidianShell>
  );
}

export default function HomePage() {
  return <ObsidianHomeView />;
}
