import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-3xl sm:mb-16">
      <h2 className="title-section">{title}</h2>
      {description && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">{description}</p>}
    </Reveal>
  )
}
