import { AuthCard, type AuthMode } from "../../components/auth-card";
import { BrandTrustPanel } from "../../components/brand-trust-panel";

export function PasskeyAuthView({
  mode,
  isZh = false,
  initialAuthMode = "passkey",
  highlightedSection
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly initialAuthMode?: AuthMode;
  readonly highlightedSection?: string;
}) {
  return (
    <div
      data-tpl-kit="passkey-auth-page"
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="@container flex min-h-screen items-center justify-center bg-[var(--tpl-canvas)] px-4 py-8 text-[var(--tpl-ink)] antialiased transition-colors duration-200 @sm:px-6 @lg:py-12"
      style={{ fontFamily: "var(--tpl-font-body)" }}
    >
      <div className="grid w-full max-w-[1040px] grid-cols-1 overflow-hidden rounded-[calc(var(--tpl-radius)+4px)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
        <AuthCard isZh={isZh} initialMode={initialAuthMode} />
        <BrandTrustPanel isZh={isZh} highlighted={highlightedSection === "trust"} />
      </div>
    </div>
  );
}

export default function PasskeyAuthPage() {
  return <PasskeyAuthView />;
}
