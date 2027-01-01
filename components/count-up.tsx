"use client"

import { useEffect, useRef } from "react"

const DURATION = 1100
const format = (value: number) => Math.round(value).toLocaleString("pt-BR")

/**
 * Número que conta de zero uma única vez, quando entra na tela. O HTML já traz
 * o valor final, que também reserva a largura: nada em volta se mexe.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    el.textContent = format(0)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, Math.max(0, (now - start) / DURATION))
          el.textContent = format(value * (1 - Math.pow(1 - progress, 4)))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: "0px 0px -60px 0px" },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = format(value)
    }
  }, [value])

  return (
    <span className="relative inline-block tabular-nums">
      <span className="opacity-0">{format(value)}</span>
      <span ref={ref} aria-hidden className="absolute inset-y-0 left-0">
        {format(value)}
      </span>
    </span>
  )
}
