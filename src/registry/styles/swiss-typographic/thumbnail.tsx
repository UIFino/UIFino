import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function SwissTypographicThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-3 py-2.5 select-none"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Signature 2px Swiss Horizontal Top Rule + Header */}
      <div
        className="flex items-center justify-between border-t-2 border-b pt-1.5 pb-1"
        style={{
          borderTopColor: palette.ink,
          borderBottomColor: palette.border
        }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-2 w-2 shrink-0"
            style={{ backgroundColor: p.signalBg }}
          />
          <span
            className="font-mono text-[8px] font-bold tracking-tight uppercase"
            style={{ fontFamily: p.fontDisplayCss }}
          >
            WERKHAUS BASEL
          </span>
        </div>
        <span
          className="px-1 py-0.5 font-mono text-[7.5px] font-bold tabular-nums"
          style={{
            backgroundColor: p.signalBg,
            color: p.signalFg,
            borderRadius: p.badgeRadiusPx > 0 ? `${Math.min(4, p.badgeRadiusPx)}px` : "0px"
          }}
        >
          1926—2026
        </span>
      </div>

      {/* Asymmetric 5:7 Editorial Poster Grid */}
      <div className="my-1.5 grid min-h-0 flex-1 grid-cols-12 gap-2">
        <div className="col-span-5 flex flex-col justify-between py-0.5">
          <div>
            <div
              className="font-mono text-[10px] leading-none font-bold tracking-tighter tabular-nums"
              style={{ color: palette.accent }}
            >
              {isZh ? "420 件藏品" : "420 WORKS"}
            </div>
            <div
              className="mt-1 text-[12px] leading-[1.08] font-bold tracking-tight"
              style={{
                fontFamily: p.fontDisplayCss,
                letterSpacing: p.letterSpacing
              }}
            >
              {isZh ? (
                <>
                  形式与尺度
                  <br />
                  现代构造展
                </>
              ) : (
                <>
                  Form &amp;
                  <br />
                  Measure
                </>
              )}
            </div>
          </div>

          <div
            className="border-t pt-1 font-mono text-[7.5px] leading-tight"
            style={{ borderColor: palette.border, color: palette.muted }}
          >
            {isZh ? "巴塞尔主馆 · CHF 24" : "NORTH WING · CHF 24"}
          </div>
        </div>

        <div
          className="col-span-7 overflow-hidden border"
          style={{
            borderColor: palette.border,
            borderRadius: p.cardRadiusPx > 0 ? `${Math.min(6, p.cardRadiusPx)}px` : "0px"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/styles/swiss-typographic/hero-concrete-atrium.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
