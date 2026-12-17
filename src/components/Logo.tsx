// Logo LM: o mesmo desenho do ícone da aba (public/favicon.svg).
// Usa "currentColor", então a cor vem do CSS e acompanha o tema.
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="currentColor" />
      <path
        d="M13 17 V47 H30 V17 L40.5 32 L51 17 V47"
        fill="none"
        stroke="var(--on-accent)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
