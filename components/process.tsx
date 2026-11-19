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
  "Respondo as mensagens em até 1 dia útil.",
]

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="02"
          label="Como funciona"
          title={
            <>
              Sem surpresa, <span className="accent-serif">por etapas.</span>
            </>
          }
          description="Do primeiro papo à automação rodando, você sabe o que vai receber e quando."
        />

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 100} className="h-full">
                <div className="flex h-full flex-col bg-page p-7 sm:p-9">
                  <span className="text-5xl font-semibold tracking-tight text-tone-accent sm:text-6xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-10 text-xl font-semibold text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <ul className="mt-12 grid gap-x-10 gap-y-5 sm:mt-16 md:grid-cols-2">
          {PROMISES.map((promise, index) => (
            <li key={promise}>
              <Reveal delay={index * 60}>
                <p className="flex items-start gap-3 text-pretty text-lg leading-relaxed text-ink">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-tone-live/15 text-tone-live">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {promise}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
