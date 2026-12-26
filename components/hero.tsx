import Link from "next/link"

/* COPY PROVISÓRIA: o Jorge ainda vai revisar o título e o subtítulo. */
const TITLE = "O cliente pediu orçamento. Em quanto tempo ele tem resposta?"
const SUBTITLE =
  "Eu construo o site que capta, a automação que responde e o sistema que organiza. Para negócio pequeno, em Recife e região."

export function Hero() {
  return (
    <section className="container-page pb-16 pt-14 sm:pb-24 sm:pt-24">
      <h1 className="max-w-5xl text-balance text-[2.6rem] font-semibold leading-[1.04] text-ink sm:text-6xl lg:text-[5.25rem]">
        {TITLE}
      </h1>
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:mt-8 sm:text-xl">{SUBTITLE}</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/#orcamento" className="btn-primary">
          Pedir orçamento
        </Link>
        <Link href="/#trabalhos" className="btn-ghost">
          Ver trabalhos
        </Link>
      </div>
    </section>
  )
}
