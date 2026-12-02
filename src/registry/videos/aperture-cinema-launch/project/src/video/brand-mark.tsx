/**
 * Geometric optical aperture shutter mark bound strictly to `--vid-*` tokens.
 */
export function ApertureMark({
  size = 56,
  bladeRotateDeg = 0
}: {
  readonly size?: number;
  readonly bladeRotateDeg?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="var(--vid-surface)"
        stroke="var(--vid-border)"
        strokeWidth="1.5"
      />
      <g transform={`rotate(${bladeRotateDeg.toFixed(2)} 32 32)`}>
        <circle
          cx="32"
          cy="32"
          r="18"
          stroke="var(--vid-accent)"
          strokeWidth="2.2"
          strokeDasharray="18 7"
        />
        <polygon
          points="32,18 44,25 44,39 32,46 20,39 20,25"
          stroke="var(--vid-ink)"
          strokeWidth="1.75"
          fill="var(--vid-accent-soft)"
        />
        <circle cx="32" cy="32" r="5" fill="var(--vid-accent)" />
      </g>
    </svg>
  );
}
