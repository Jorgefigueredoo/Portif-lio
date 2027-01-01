"use client"

import { useEffect, useRef } from "react"
import { Reveal } from "@/components/reveal"

type Step = { title: string; body: string }

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/**
 * Passos ligados por uma linha que se preenche com a rolagem. Ela só avança:
 * quem volta para cima encontra a linha como deixou. Sem JS ou com movimento
 * reduzido, aparece completa.
 */
export function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const markers = Array.from(list.querySelectorAll<HTMLElement>("[data-marker]"))
    const horizontal = window.matchMedia("(min-width: 768px)")
    let progress = 0
    let frame = 0

    const update = () => {
      frame = 0
      const box = list.getBoundingClientRect()
      const view = window.innerHeight
      const now = horizontal.matches
        ? clamp((view * 0.85 - box.top) / (view * 0.5))
        : clamp((view * 0.65 - box.top) / box.height)
      progress = Math.max(progress, now)

      list.style.setProperty("--progress", progress.toFixed(4))
      for (const marker of markers) {
        const dot = marker.getBoundingClientRect()
        const position = horizontal.matches ? (dot.left - box.left) / box.width : (dot.top - box.top) / box.height
        marker.dataset.on = String(progress > 0 && progress >= position)
      }
      if (progress >= 1) stop()
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const stop = () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }

    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    update()

    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <ol ref={ref} className="relative grid gap-12 md:grid-cols-3 md:gap-10">
      <li aria-hidden role="presentation" className="absolute bottom-0 left-[1.4375rem] top-0 w-0.5 bg-line md:bottom-auto md:left-0 md:right-0 md:top-[1.4375rem] md:h-0.5 md:w-auto">
        <span className="timeline-fill block h-full w-full bg-accent" />
      </li>
      {steps.map((step, index) => (
        <li key={step.title} className="relative pl-[4.5rem] md:pl-0">
          <span
            aria-hidden
            data-marker
            data-on="true"
            className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full border-2 border-line bg-page text-xl font-black text-ink-dim transition-colors duration-300 data-[on=true]:border-accent data-[on=true]:text-ink md:static"
          >
            {index + 1}
          </span>
          <Reveal delay={index * 70}>
            <h3 className="pt-2 text-[1.75rem] font-extrabold text-ink md:mt-8 md:pt-0">{step.title}</h3>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">{step.body}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
