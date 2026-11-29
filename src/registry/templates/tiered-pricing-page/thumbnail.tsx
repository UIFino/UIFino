import type { ThemeMode } from "@/core/tokens";

export function TieredPricingThumbnail({ mode }: { readonly mode: ThemeMode }) {
  const isLight = mode === "light";
  const canvas = isLight ? "#F6F9FC" : "#0A2540";
  const surface = isLight ? "#FFFFFF" : "#112F4E";
  const elevated = isLight ? "#EEF3F8" : "#163A5F";
  const border = isLight ? "#DCE4EE" : "#1E3F63";
  const ink = isLight ? "#0A2540" : "#F6F9FC";
  const muted = isLight ? "#425466" : "#9EB3C8";
  const accent = "#635BFF";
  const mint = isLight ? "#0B875B" : "#00D4B6";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3"
      style={{ backgroundColor: canvas, color: ink }}
    >
      {/* Billing Toggle Header */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] font-semibold tracking-wider" style={{ color: mint }}>
          BILLING MATRIX
        </span>
        <div
          className="flex items-center border p-0.5 text-[8px] font-mono"
          style={{ borderColor: border, backgroundColor: surface }}
        >
          <span className="px-1.5 py-0.5" style={{ color: muted }}>
            MO
          </span>
          <span className="px-1.5 py-0.5 text-white" style={{ backgroundColor: accent }}>
            YR -20%
          </span>
        </div>
      </div>

      {/* 3-Tier Cards */}
      <div className="grid grid-cols-3 border" style={{ borderColor: border }}>
        {[
          { name: "STD", price: "$0", hi: false },
          { name: "GROWTH", price: "$63", hi: true },
          { name: "SCALE", price: "$239", hi: false }
        ].map((tier, idx) => (
          <div
            key={tier.name}
            className="grid gap-1.5 px-2 py-2.5"
            style={{
              backgroundColor: tier.hi ? elevated : surface,
              borderRight: idx < 2 ? `1px solid ${border}` : undefined
            }}
          >
            <span
              className="font-mono text-[8px]"
              style={{ color: tier.hi ? mint : muted }}
            >
              {tier.name}
            </span>
            <span className="font-mono text-[11px] font-semibold tabular-nums">{tier.price}</span>
            <div className="grid gap-1 pt-1">
              <div className="h-1 w-full" style={{ backgroundColor: border }} />
              <div className="h-1 w-4/5" style={{ backgroundColor: border }} />
            </div>
            <div
              className="mt-1 h-2.5 w-full"
              style={{ backgroundColor: tier.hi ? accent : border }}
            />
          </div>
        ))}
      </div>

      {/* Metered Bar Footer */}
      <div
        className="flex items-center justify-between border px-2.5 py-1 font-mono text-[8.5px]"
        style={{ backgroundColor: surface, borderColor: border }}
      >
        <span style={{ color: muted }}>500K events add-on</span>
        <span style={{ color: mint }}>+$20/mo</span>
      </div>
    </div>
  );
}
