import Link from "next/link"
import { EmailMockup } from "@/components/email-mockup"

/* COPY PROVISÓRIA: o Jorge ainda vai revisar o título e o subtítulo. */
const TITLE = "O cliente pediu orçamento. Em quanto tempo ele tem resposta?"
const SUBTITLE =
  "Eu construo o site que capta, a automação que responde e o sistema que organiza. Para negócio pequeno, em Recife e região."

export function Hero() {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          {/* No desktop o título precisa caber em três linhas ao lado do e-mail. */}
          <h1 className="max-w-[13em] text-balance text-[2.6rem] font-semibold leading-[1.04] text-ink sm:text-[3.25rem] lg:text-[2.9rem] xl:text-[3.25rem]">
            {TITLE}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">{SUBTITLE}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/#orcamento" className="btn-primary">
              Pedir orçamento
            </Link>
            <Link href="/#trabalhos" className="btn-ghost">
              Ver trabalhos
            </Link>
          </div>
        </div>
        <div className="max-w-md lg:max-w-none">
          <EmailMockup />
        </div>
      </div>
    </section>
  )
}
