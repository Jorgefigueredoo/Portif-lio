import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

/* Escrito para o dono do negócio: tempo e dinheiro, nenhum termo técnico. */
const SERVICES = [
  {
    title: "Site que capta orçamento",
    body: "Quem procura você às dez da noite pede o preço na hora e já recebe uma estimativa por e-mail. A venda não vai para quem respondeu primeiro.",
  },
  {
    title: "Automação do que se repete",
    body: "Responder, avisar que ficou pronto, lembrar do horário e cobrar passam a sair sozinhos. As horas voltam para o serviço que você cobra.",
  },
  {
    title: "Sistema sob medida",
    body: "Cadastro, agenda e contas em um lugar só, do jeito que você já trabalha. Você para de caçar informação em caderno e vê o que falta receber.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 sm:py-32">
      <div className="container-page">
        <SectionHeading title="O que eu faço pelo seu negócio" />
        <div className="grid gap-5 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 80} className="h-full">
              <div className="surface h-full p-7 sm:p-8">
                <h3 className="text-balance text-2xl font-semibold leading-tight text-ink">{service.title}</h3>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">{service.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
