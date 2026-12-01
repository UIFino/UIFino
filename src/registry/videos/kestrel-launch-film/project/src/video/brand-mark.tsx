export function KestrelMark({ size = 32 }: { readonly size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="var(--vid-accent)"
      />
      <path
        d="M9 24.5L17.5 11.5H26.5L18 24.5H9Z"
        fill="var(--vid-accent-fg)"
      />
      <path
        d="M19.8 24.5L24.2 17.8H28L23.6 24.5H19.8Z"
        fill="var(--vid-accent-fg)"
        fillOpacity="0.58"
      />
    </svg>
  );
}
