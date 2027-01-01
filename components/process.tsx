import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Timeline } from "@/components/timeline"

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
    <section id="como-funciona" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          title="Como funciona"
          description="Sem surpresa, por etapas. Do primeiro papo à entrega, você sabe o que vai receber e quando."
        />

        <Timeline steps={STEPS} />

        <ul className="mt-16 grid gap-x-10 gap-y-6 border-t border-line pt-10 sm:mt-20 md:grid-cols-3">
          {PROMISES.map((promise, index) => (
            <li key={promise}>
              <Reveal delay={index * 70}>
                <p className="text-pretty text-lg font-semibold leading-relaxed text-ink">{promise}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
