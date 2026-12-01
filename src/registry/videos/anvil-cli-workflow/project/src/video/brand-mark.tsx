interface AnvilMarkProps {
  readonly size?: number;
}

export function AnvilMark({ size = 32 }: AnvilMarkProps) {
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
          d="M4 6H20L17 12H7L4 6Z"
          fill="currentColor"
        />
        <path
          d="M8 14H16L18 19H6L8 14Z"
          fill="currentColor"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
}
