interface MeridianMarkProps {
  readonly size?: number;
}

export function MeridianMark({ size = 32 }: MeridianMarkProps) {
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
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 18V6L12 13L20 6V18"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M4 18H20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  );
}
