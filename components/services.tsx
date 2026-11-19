import Link from "next/link"
import { ArrowUpRight, BellRing, LayoutDashboard, MessageCircle, RefreshCw, ShieldCheck, Smartphone, Star } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

type Service = { Icon: typeof Star; title: string; pain: string; solution: string }

/* Escrito para o dono do negócio: cada item começa pelo que ele perde hoje
   e termina no que passa a acontecer sozinho. Sem termo técnico. */
const GROUPS: { label: string; note: string; services: Service[] }[] = [
  {
    label: "Para qualquer negócio",
    note: "Funciona em loja, clínica, oficina, salão — onde houver cliente mandando mensagem.",
    services: [
      {
        Icon: MessageCircle,
        title: "Resposta fora do horário",
        pain: "Quem manda mensagem às 21h e fica sem resposta fecha com quem respondeu primeiro.",
        solution:
          "Toda mensagem que chega depois do expediente recebe resposta na hora, com a informação que o cliente procura e o próximo passo. Você vê tudo de manhã.",
      },
      {
        Icon: Star,
        title: "Avaliação no Google",
        pain: "Cliente satisfeito quase nunca lembra de avaliar, e é a nota no Google que traz cliente novo do bairro.",
        solution:
          "Depois da entrega, o cliente recebe o pedido de avaliação no momento certo, com o link direto para a página da sua empresa.",
      },
    ],
  },
  {
    label: "Para loja de celular",
    note: "Assistência técnica e venda de aparelhos novos e seminovos.",
    services: [
      {
        Icon: BellRing,
        title: "Status do reparo",
        pain: "Horas por dia respondendo “já tá pronto?” no balcão e no WhatsApp.",
        solution:
          "O cliente é avisado a cada etapa: aparelho recebido, em reparo, pronto para retirar. Sua equipe para de responder a mesma pergunta.",
      },
      {
        Icon: RefreshCw,
        title: "Lembrete de troca",
        pain: "Quem comprou um aparelho com você há dois anos vai trocar. A dúvida é em qual loja.",
        solution:
          "Entre 18 e 24 meses depois da compra, o cliente recebe uma oferta de troca da sua loja antes de sair procurando em outra.",
      },
      {
        Icon: ShieldCheck,
        title: "Consulta de restrição na compra de seminovo",
        pain: "Um aparelho com restrição comprado por engano é o valor inteiro perdido.",
        solution:
          "Antes de fechar a compra de um usado, a consulta de restrição do IMEI é feita e fica registrada junto com a compra.",
      },
    ],
  },
]

function ServiceCard({ Icon, title, pain, solution }: Service) {
  return (
    <div className="group flex h-full flex-col bg-page p-7 transition-colors duration-500 hover:bg-panel sm:p-9">
      <span className="grid h-11 w-11 place-items-center rounded-xl border border-line text-ink transition-colors duration-500 group-hover:border-tone-accent/60 group-hover:text-tone-accent">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-8 text-xl font-semibold leading-snug text-ink sm:text-2xl">{title}</h3>

      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-tone-accent">Hoje</p>
      <p className="mt-2 text-pretty leading-relaxed text-ink">{pain}</p>

      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-tone-live">Com a automação</p>
      <p className="mt-2 text-pretty leading-relaxed text-ink-soft">{solution}</p>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="01"
          label="Serviços"
          title={
            <>
              O que sai da <span className="accent-serif">sua mão.</span>
            </>
          }
          description="Automações que tiram da rotina o trabalho que se repete todo dia, e que custa dinheiro quando fica sem fazer."
        />

        <div className="flex flex-col gap-14 sm:gap-20">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <Reveal>
                <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{group.label}</h3>
                  <p className="text-sm text-ink-dim">{group.note}</p>
                </div>
              </Reveal>
              <div
                className={`grid gap-px overflow-hidden rounded-3xl border border-line bg-line ${
                  group.services.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"
                }`}
              >
                {group.services.map((service, index) => (
                  <Reveal key={service.title} delay={index * 90} className="h-full">
                    <ServiceCard {...service} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}

          {/* Sistemas sob medida: o passo seguinte, quando automação não basta. */}
          <Reveal>
            <div className="surface grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line text-tone-accent">
                  <LayoutDashboard className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-ink sm:text-3xl">Sistemas sob medida</h3>
                <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-ink-soft">
                  Quando a planilha e o WhatsApp não dão mais conta: um sistema próprio, com cadastro, painel e
                  relatórios, feito para o jeito que o seu negócio já funciona.
                </p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <Link href="#projects" className="btn-ghost w-full sm:w-auto">
                  Ver sistemas que já construí <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex max-w-2xl items-start gap-3 text-pretty text-lg leading-relaxed text-ink">
                <Smartphone className="mt-1 h-5 w-5 shrink-0 text-tone-accent" />
                Tem oficina, clínica, salão ou outro tipo de negócio? A lógica é a mesma: achar onde o tempo se perde
                todo dia. Me conta o seu caso.
              </p>
              <Link href="#contact" className="btn-primary shrink-0">
                Falar sobre o meu negócio <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
