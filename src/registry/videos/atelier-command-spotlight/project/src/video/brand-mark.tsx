interface AtelierMarkProps {
  readonly size?: number;
}

export function AtelierMark({ size = 32 }: AtelierMarkProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--vid-radius)",
        backgroundColor: "var(--vid-accent)",
        color: "var(--vid-accent-fg)",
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
        <path
          d="M12 3L21 19H16.6L12 10.6L7.4 19H3L12 3Z"
          fill="currentColor"
        />
        <rect x="9.5" y="15.5" width="5" height="3.5" fill="currentColor" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
