import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

/* Escrito para o dono do negócio, que escaneia: o texto cabe em duas linhas. */
const SERVICES = [
  {
    title: "Site que capta orçamento",
    body: "Quem pede preço à noite recebe a estimativa na hora.",
    price: "a partir de R$ 1.200",
  },
  {
    title: "Automação do que se repete",
    body: "Avisar, lembrar e cobrar saem sozinhos. Suas horas voltam.",
    price: "a partir de R$ 1.200",
  },
  {
    title: "Sistema sob medida",
    body: "Agenda, cadastro e quem falta pagar em um lugar só.",
    price: "a partir de R$ 6.000",
  },
]

export function Services() {
  return (
    <section id="servicos" className="section">
      <div className="container-page">
        <SectionHeading label="Serviços" title="O que eu faço pelo seu negócio" />
        <div className="grid gap-5 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 80} className="h-full">
              <div className="surface flex h-full flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-tight text-ink">{service.title}</h3>
                <p className="mb-6 mt-3 text-pretty leading-relaxed text-ink-soft">{service.body}</p>
                <p className="mt-auto border-t border-line pt-4 text-lg font-semibold text-ink">{service.price}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
