interface MonolithMarkProps {
  readonly size?: number;
}

export function MonolithMark({ size = 34 }: MonolithMarkProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--vid-radius)",
        backgroundColor: "var(--vid-ink)",
        color: "var(--vid-canvas)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }}
    >
      <svg
        width={Math.round(size * 0.6)}
        height={Math.round(size * 0.6)}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="6" height="18" fill="currentColor" />
        <rect x="11" y="3" width="10" height="8" fill="currentColor" />
        <rect x="11" y="13" width="10" height="8" fill="var(--vid-accent)" />
      </svg>
    </div>
  );
}
