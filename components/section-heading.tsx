import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"

interface SectionHeadingProps {
  /** Texto pequeno acima do título. */
  label?: string
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-3xl sm:mb-12">
      {label && <p className="section-label">{label}</p>}
      <h2 className="text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-[2.75rem]">{title}</h2>
      {description && <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">{description}</p>}
    </Reveal>
  )
}
