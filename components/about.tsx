import type React from "react"
import { MessagesSquare, Server, GraduationCap } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const STATS = [
  { value: "06", label: "projetos no portfólio" },
  { value: "08", label: "certificações concluídas" },
  { value: "04", label: "experiências em tecnologia" },
  { value: "2027", label: "conclusão em ADS — Senac" },
]

const FOCUS: { Icon: typeof Server; title: string; body: React.ReactNode }[] = [
  {
    Icon: MessagesSquare,
    title: "Conversa de dono para dono",
    body: (
      <>
        Você explica a rotina do seu jeito e eu traduzo em automação. Nada de termo técnico na conversa: o que
        importa é <strong className="font-medium text-ink">quanto tempo e quanto cliente</strong> você deixa de
        perder.
      </>
    ),
  },
  {
    Icon: Server,
    title: "Estrutura própria",
    body: (
      <>
        As automações rodam em <strong className="font-medium text-ink">servidor que eu mesmo administro</strong>,
        sem depender de conta gratuita de terceiros que pode mudar de regra de uma hora para outra.
      </>
    ),
  },
  {
    Icon: GraduationCap,
    title: "Base técnica de verdade",
    body: (
      <>
        Formação em Análise e Desenvolvimento de Sistemas, <strong className="font-medium text-ink">Aluno Destaque
        na Residência do Porto Digital</strong> e experiência construindo sistemas completos com Java, Spring Boot e
        React.
      </>
    ),
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="04"
          label="Sobre"
          title={
            <>
              Quem faz o <span className="accent-serif">seu projeto.</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Declaração de abertura */}
          <Reveal className="lg:col-span-7">
            <p className="text-pretty text-2xl font-medium leading-[1.35] tracking-tight text-ink sm:text-[2rem]">
              Sou desenvolvedor em Recife e monto{" "}
              <span className="text-tone-accent">automações e sistemas para negócios pequenos</span>. Cuido de tudo,
              da primeira conversa ao ajuste depois de entregue, e você fala direto comigo.
            </p>
          </Reveal>

          {/* Números */}
          <div className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-3xl border border-line bg-line lg:col-span-5">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className="h-full">
                <div className="flex h-full flex-col justify-between gap-6 bg-page p-5 sm:p-7">
                  <span className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{stat.value}</span>
                  <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink-dim">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Três frentes */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 sm:mt-20">
          {FOCUS.map(({ Icon, title, body }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <div className="group h-full bg-page p-7 transition-colors duration-500 hover:bg-panel sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line text-ink transition-colors duration-500 group-hover:border-tone-accent/60 group-hover:text-tone-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-ink-dim">0{index + 1}</span>
                </div>
                <h3 className="mt-10 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
