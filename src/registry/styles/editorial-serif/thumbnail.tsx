import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function EditorialSerifThumbnail({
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
      {/* Top Literary Masthead Line */}
      <div
        className="flex items-center justify-between border-b pb-1.5"
        style={{ borderColor: palette.border }}
      >
        <span
          className="text-[10px] leading-none font-normal tracking-tight"
          style={{ fontFamily: p.fontDisplayCss }}
        >
          Folio &amp; Field
        </span>
        <span
          className="px-1.5 py-0.5 text-[7.5px] font-medium"
          style={{
            backgroundColor: p.accentSoft,
            color: p.accentText,
            borderRadius: p.badgeRadiusPx > 0 ? `${Math.min(4, p.badgeRadiusPx)}px` : "2px"
          }}
        >
          {isZh ? "第十四辑 · 秋季号" : "Vol. XIV · Autumn"}
        </span>
      </div>

      {/* Book-Spread Card Preview */}
      <div
        className="mt-2 grid min-h-0 flex-1 grid-cols-12 gap-2.5 overflow-hidden border p-2"
        style={{
          borderColor: palette.border,
          backgroundColor: palette.surface,
          borderRadius: p.cardRadiusPx > 0 ? `${Math.min(8, p.cardRadiusPx)}px` : "0px"
        }}
      >
        <div className="col-span-6 flex flex-col justify-between">
          <div>
            <div
              className="text-[7.5px] font-medium"
              style={{ color: p.accentText }}
            >
              {isZh ? "地中海风物手记" : "Field Essay"}
            </div>
            <div
              className="mt-1 text-[12px] leading-[1.15] font-normal"
              style={{
                fontFamily: p.fontDisplayCss,
                letterSpacing: p.letterSpacing
              }}
            >
              {isZh ? (
                <>
                  当石灰岩记住
                  <br />
                  潮汐的形状
                </>
              ) : (
                <>
                  Where Stone
                  <br />
                  Holds the Tide
                </>
              )}
            </div>
          </div>

          <div
            className="border-t pt-1 text-[7.5px]"
            style={{ borderColor: palette.border, color: palette.muted }}
          >
            {isZh ? "林书禾 · 精读 18 分钟" : "Clara Lin · 18 min read"}
          </div>
        </div>

        <div
          className="col-span-6 overflow-hidden border"
          style={{
            borderColor: palette.border,
            borderRadius: p.cardRadiusPx > 0 ? `${Math.min(6, p.cardRadiusPx)}px` : "0px"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/styles/editorial-serif/hero-sunlit-manuscript.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
