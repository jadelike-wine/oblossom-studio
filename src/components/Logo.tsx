export function BlossomMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <path
        d="M16 6c2.6 2.8 4 5.4 4 8 0-2.6 1.4-5.2 4-8-2.6 0-4.4.6-4 1.8.4-1.2-1.4-1.8-4-1.8 2.6 2.8 4 5.4 4 8 0-2.6 1.4-5.2 4-8"
        stroke="var(--c-copper)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9 20.5c2.2-1.6 4.4-1.4 7 .8 2.6-2.2 4.8-2.4 7-.8-2.2 1.6-4.4 1.4-7-.8-2.6 2.2-4.8 2.4-7 .8Z"
        fill="var(--c-copper)"
        opacity="0.9"
      />
      <circle cx="16" cy="15" r="2.2" fill="var(--c-sage)" />
    </svg>
  );
}
