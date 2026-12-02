import {
  BRAND_MATRIX_CELLS,
  STATIC_DARK_HEX,
  STATIC_TONE_HEX
} from "@/components/shell/brand-mark";
import type { SeoCardCopy } from "@/core/seo";

export const SOCIAL_CARD_SIZE = { width: 1200, height: 630 } as const;

const MATRIX_ROWS: readonly (0 | 1 | 2)[] = [0, 1, 2];

/** Long asset names step down in size so they never wrap past two lines. */
function titleFontSize(title: string): number {
  if (title.length > 44) {
    return 52;
  }
  if (title.length > 26) {
    return 62;
  }
  return 76;
}

function BrandMatrix({ cell }: { readonly cell: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: cell / 3 }}>
      {MATRIX_ROWS.map((rowIdx) => (
        <div key={rowIdx} style={{ display: "flex", gap: cell / 3 }}>
          {BRAND_MATRIX_CELLS.filter((matrixCell) => matrixCell.row === rowIdx).map(
            (matrixCell) => (
              <div
                key={matrixCell.col}
                style={{
                  width: cell,
                  height: cell,
                  backgroundColor: STATIC_TONE_HEX[matrixCell.tone]
                }}
              />
            )
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * 1200×630 Open Graph card rendered by `next/og` (Satori): every element with
 * several children must be `display: flex`, and only plain hex colors work.
 * Copy is English-only so the bundled Latin font covers every glyph.
 */
export function SocialCard({ copy }: { readonly copy: SeoCardCopy }) {
  const accent = copy.accent ?? STATIC_DARK_HEX.accent;

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: STATIC_DARK_HEX.canvas,
        color: STATIC_DARK_HEX.primary,
        padding: 40
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          border: `1px solid ${STATIC_DARK_HEX.hairline}`,
          backgroundColor: STATIC_DARK_HEX.surface,
          padding: "56px 64px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <BrandMatrix cell={12} />
            <div style={{ fontSize: 30, letterSpacing: -0.5 }}>uifino</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: STATIC_DARK_HEX.subtle
            }}
          >
            {copy.kicker}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", width: 72, height: 8, backgroundColor: accent }} />
          <div
            style={{
              display: "flex",
              fontSize: titleFontSize(copy.title),
              lineHeight: 1.08,
              letterSpacing: -1.5
            }}
          >
            {copy.title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.42,
              color: STATIC_DARK_HEX.body,
              maxWidth: 980
            }}
          >
            {copy.subtitle}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: STATIC_DARK_HEX.subtle }}>
          uifino.com
        </div>
      </div>
    </div>
  );
}
