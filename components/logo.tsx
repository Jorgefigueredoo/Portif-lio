/** Traçado oficial do monograma JF. Usado também em app/icon.svg e na imagem de compartilhamento. */
export const LOGO_PATHS = {
  hook: "M183.5 98.3a6 6 0 0 1 5.9-5.9h47.8a6 6 0 0 1 6 5.9v225.3a96 96 0 0 1-192 0h59.7a36.3 36.3 0 0 0 72.6 0Z",
  bars: [
    { x: 268.8, y: 92.4, width: 59.7, height: 316.6 },
    { x: 268.8, y: 92.4, width: 192, height: 62.7 },
    { x: 268.8, y: 227.6, width: 168.5, height: 59.7 },
  ],
} as const

export function Logo({ className = "" }: { className?: string }) {
  return (
    // O recorte tira a margem do arquivo original: o desenho ocupa a altura toda.
    <svg viewBox="51 92 410 328" fill="currentColor" aria-hidden className={className}>
      <path d={LOGO_PATHS.hook} />
      {LOGO_PATHS.bars.map((bar) => (
        <rect key={`${bar.y}-${bar.width}`} {...bar} rx={6} />
      ))}
    </svg>
  )
}
