import Link from "next/link"
import { CountUp } from "@/components/count-up"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { AutomationIcon, SiteIcon, SystemIcon } from "@/components/service-icons"

/* Escrito para o dono do negócio, que escaneia: o texto cabe em duas linhas. */
const SERVICES = [
  {
    icon: SiteIcon,
    title: "Site",
    complement: "que capta orçamento",
    body: "Quem pede preço à noite recebe a estimativa na hora.",
    price: 1200,
  },
  {
    icon: AutomationIcon,
    title: "Automação",
    complement: "do que se repete",
    body: "Avisar, lembrar e cobrar saem sozinhos. Suas horas voltam.",
    price: 1200,
  },
  {
    icon: SystemIcon,
    title: "Sistema",
    complement: "sob medida",
    body: "Agenda, cadastro e quem falta pagar em um lugar só.",
    price: 6000,
  },
]

export function Services() {
  return (
    <section id="servicos" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading title="O que eu faço pelo seu negócio" />
        <div className="grid gap-5 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, complement, body, price }, index) => (
            <Reveal key={title} delay={index * 70} className="h-full">
              <article className="service-card surface relative flex h-full flex-col p-6 sm:p-8">
                <Icon className="h-14 w-14 text-ink" />
                <h3 className="mt-8 text-[2rem] font-extrabold text-ink sm:mt-12 sm:text-4xl">
                  {/* O link cobre o card inteiro. */}
                  <Link href="/#orcamento" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-ink">
                    {title} <span className="block text-xl font-semibold leading-snug tracking-tight text-ink-soft sm:text-2xl">{complement}</span>
                  </Link>
                </h3>
                <p className="mb-8 mt-4 max-w-sm text-pretty text-lg leading-relaxed text-ink-soft">{body}</p>
                <p className="mt-auto text-ink-soft">
                  a partir de
                  <span className="mt-1 block text-5xl font-black leading-none tracking-[-0.03em] text-accent">
                    <span className="text-2xl font-extrabold">R$</span> <CountUp value={price} />
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
