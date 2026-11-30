import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function NeoBrutalismThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const hardShadowColor = p.mode === "light" ? "#111111" : palette.accent;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between p-3"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Top Bar: Brand Stamp + Rotated Yellow Sticker */}
      <div className="flex items-center justify-between gap-2">
        <span
          className="px-2 py-0.5 font-mono text-[8.5px] font-extrabold tracking-[0.08em] uppercase"
          style={{
            backgroundColor: palette.ink,
            color: palette.canvas,
            borderRadius: `${p.badgeRadiusPx}px`
          }}
        >
          KLAXON
        </span>
        <span
          className="-rotate-2 px-1.5 py-0.5 font-mono text-[8px] font-extrabold"
          style={{
            backgroundColor: "#FFD600",
            color: "#111111",
            border: "2px solid #111111",
            boxShadow: "2px 2px 0px #111111",
            borderRadius: `${p.badgeRadiusPx}px`
          }}
        >
          {isZh ? "¥1,699" : "$239"}
        </span>
      </div>

      {/* Main Offset-Shadow Poster Card */}
      <div
        className="grid flex-1 my-2 grid-cols-[1.08fr_0.92fr] overflow-hidden"
        style={{
          backgroundColor: palette.surface,
          border: `2px solid ${palette.border}`,
          borderRadius: `${p.cardRadiusPx}px`,
          boxShadow: `4px 4px 0px ${hardShadowColor}`
        }}
      >
        <div className="flex flex-col justify-between p-2.5">
          <div
            className="text-[13px] leading-[1.12] font-extrabold tracking-[-0.03em]"
            style={{ fontFamily: p.fontDisplayCss }}
          >
            {isZh ? (
              <>
                硬边撞色，
                <br />
                清脆手感。
              </>
            ) : (
              <>
                Loud Ink.
                <br />
                Real Snap.
              </>
            )}
          </div>

          <span
            className="inline-flex w-fit items-center px-2 py-0.5 text-[8.5px] font-extrabold"
            style={{
              backgroundColor: p.actionBg,
              color: p.actionFg,
              border: `1.5px solid ${palette.border}`,
              boxShadow: `2px 2px 0px ${hardShadowColor}`,
              borderRadius: `${p.ctrlRadiusPx}px`
            }}
          >
            {isZh ? "立即抢购 →" : "Grab Now →"}
          </span>
        </div>

        {/* Yellow Framed Product Studio Photo */}
        <div
          className="relative overflow-hidden border-l-2"
          style={{
            borderColor: palette.border,
            backgroundColor: "#FDD50A"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/styles/neo-brutalism/hero-synth-deck.png"
            alt=""
            className="h-full w-full scale-110 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
