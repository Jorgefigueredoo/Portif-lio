import { Check } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const STEPS = [
  {
    title: "Diagnóstico",
    body: "Uma conversa de uma hora sobre a rotina do seu negócio. Você recebe uma página com o que vale automatizar primeiro e quanto isso custa hoje. Se fechar o projeto, o valor do diagnóstico é abatido.",
  },
  {
    title: "Implantação em etapas",
    body: "Entrego por partes e você aprova cada uma antes da seguinte. O pagamento acompanha as entregas: você só paga pelo que já viu funcionando.",
  },
  {
    title: "Acompanhamento",
    body: "Uma mensalidade de manutenção cobre o monitoramento e os ajustes do dia a dia, para a automação continuar funcionando quando a rotina mudar.",
  },
]

const PROMISES = [
  "Você não precisa entender de tecnologia. Fala da sua rotina e a parte técnica fica comigo.",
  "Sempre que possível, a automação se encaixa no que você já usa, sem trocar de ferramenta.",
  "Você fala direto com quem faz, sem intermediário.",
]

export function Process() {
  return (
    <section id="como-funciona" className="border-y border-line section bg-panel-2">
      <div className="container-page">
        <SectionHeading
          label="Passo a passo"
          title="Como funciona"
          description="Sem surpresa, por etapas. Do primeiro papo à entrega, você sabe o que vai receber e quando."
        />

        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 80}>
                <span aria-hidden className="text-5xl font-semibold tracking-tight text-ink">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-3 text-pretty text-lg leading-relaxed text-ink-soft">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <ul className="mt-12 grid items-start gap-x-8 gap-y-5 border-t border-line pt-8 md:grid-cols-3">
          {PROMISES.map((promise) => (
            <li key={promise} className="flex items-start gap-3 text-pretty text-lg leading-relaxed text-ink">
              <Check aria-hidden className="mt-1.5 h-5 w-5 shrink-0 text-accent" />
              {promise}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
