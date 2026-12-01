interface SolsticeMarkProps {
  readonly size?: number;
}

export function SolsticeMark({ size = 34 }: SolsticeMarkProps) {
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
        width={Math.round(size * 0.64)}
        height={Math.round(size * 0.64)}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <path
          d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5M5.3 5.3L7.8 7.8M16.2 16.2L18.7 18.7M18.7 5.3L16.2 7.8M7.8 16.2L5.3 18.7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
