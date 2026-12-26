import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <h2 className="text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">{title}</h2>
      {description && <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">{description}</p>}
    </Reveal>
  )
}
