import Link from "next/link"
import { HeroDemo } from "@/components/hero-demo"

const TITLE = ["O cliente pediu orçamento.", "Em quanto tempo ele tem resposta?"]
const SUBTITLE =
  "Eu construo o site que capta, a automação que responde e o sistema que organiza. Para negócio pequeno, em Recife e região."

export function Hero() {
  return (
    <section className="container-page hero-grid pb-[var(--section-space)] pt-1 sm:pt-8 lg:min-h-[min(calc(100svh-5rem),54rem)] lg:py-10">
      <h1 className="title-hero">
        {TITLE[0]} <span className="sm:block">{TITLE[1]}</span>
      </h1>
      <div>
        <p className="mt-4 max-w-xl text-balance leading-snug text-ink-soft sm:mt-7 sm:text-xl sm:leading-relaxed">{SUBTITLE}</p>
        <div className="mt-4 flex gap-3 sm:mt-9">
          <Link href="/#orcamento" className="btn-primary flex-1 whitespace-nowrap px-4 sm:flex-none sm:px-7">
            Pedir orçamento
          </Link>
          <Link href="/#trabalhos" className="btn-ghost flex-1 whitespace-nowrap px-4 sm:flex-none sm:px-7">
            Ver trabalhos
          </Link>
        </div>
      </div>
      <div className="mt-4 sm:mt-10 lg:mt-0">
        <HeroDemo />
      </div>
    </section>
  )
}
