/* Desenhados com as peças da logo: barras grossas de canto quase reto e o
   gancho em quarto de círculo. Sem contorno, uma cor só. */

const ICON = { viewBox: "0 0 56 56", fill: "currentColor", "aria-hidden": true } as const

/** Página: topo, coluna e blocos. */
export function SiteIcon({ className }: { className?: string }) {
  return (
    <svg {...ICON} className={className}>
      <rect x="2" y="6" width="52" height="9" rx="1" />
      <path d="M2 20a1 1 0 0 1 1-1h19a1 1 0 0 1 1 1v30H18A16 16 0 0 1 2 34Z" />
      <rect x="28" y="19" width="26" height="9" rx="1" />
      <rect x="28" y="41" width="18" height="9" rx="1" />
    </svg>
  )
}

/** Ciclo: dois ganchos que se alimentam. */
export function AutomationIcon({ className }: { className?: string }) {
  return (
    <svg {...ICON} className={className}>
      <path d="M6 28A22 22 0 0 1 28 6h5V1.4a1 1 0 0 1 1.7-.7l9 9.1a1 1 0 0 1 0 1.4l-9 9.1a1 1 0 0 1-1.7-.7V15h-5a13 13 0 0 0-13 13v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Z" />
      <path d="M50 28a22 22 0 0 1-22 22h-5v4.6a1 1 0 0 1-1.7.7l-9-9.1a1 1 0 0 1 0-1.4l9-9.1a1 1 0 0 1 1.7.7V41h5a13 13 0 0 0 13-13v-1a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1Z" />
    </svg>
  )
}

/** Módulos que se encaixam. */
export function SystemIcon({ className }: { className?: string }) {
  return (
    <svg {...ICON} className={className}>
      <rect x="4" y="4" width="22" height="22" rx="1" />
      <path d="M30 5a1 1 0 0 1 1-1h5a16 16 0 0 1 16 16v5a1 1 0 0 1-1 1H31a1 1 0 0 1-1-1Z" />
      <path d="M4 31a1 1 0 0 1 1-1h20a1 1 0 0 1 1 1v20a1 1 0 0 1-1 1h-5A16 16 0 0 1 4 36Z" />
      <rect x="30" y="30" width="22" height="9" rx="1" />
      <rect x="30" y="43" width="22" height="9" rx="1" />
    </svg>
  )
}
