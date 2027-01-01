import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const EXPERIENCES: {
  title: string
  company: string
  period: string
  location: string
  highlight?: string
  description: string[]
}[] = [
  {
    title: "Analista de Inovação",
    company: "Prefeitura do Recife · SEPLAN",
    period: "Atual",
    location: "Recife, PE",
    description: [
      "Atuação na Secretaria de Planejamento e Gestão, contribuindo com tecnologia e inovação na gestão pública da cidade.",
    ],
  },
  {
    title: "Participante — CampusMobile 2026",
    company: "Instituto NET Claro Embratel / LSI-TEC",
    period: "Jan — Fev 2026",
    location: "São Paulo, SP",
    description: [
      "Programa intensivo de inovação focado em soluções mobile para o agronegócio.",
      "Desenvolvimento colaborativo de MVP com apresentação para banca avaliadora técnica.",
      "Networking com profissionais do ecossistema de startups e empresas de tecnologia.",
      "Aplicação prática de metodologias ágeis e ferramentas de gestão de projetos.",
    ],
  },
  {
    title: "Residência no Porto Digital",
    company: "Liferay",
    period: "Ago — Dez 2025",
    location: "Recife, PE",
    highlight: "Aluno Destaque da Residência",
    description: [
      "Desenvolvimento de uma solução web completa em squad: front-end em HTML, CSS e JavaScript e back-end em Java com Spring Boot.",
      "Liderei o back-end da aplicação, implementando autenticação JWT para validação e segurança dos dados.",
      "Deploy com Vercel no front-end, Render no back-end e PostgreSQL como banco de dados.",
      "Experiência altamente colaborativa, com forte aprendizado técnico e resolução de problemas reais.",
    ],
  },
  {
    title: "Estagiário de Suporte Técnico",
    company: "2D Telecom",
    period: "Jun 2024 — Jun 2025",
    location: "Recife, PE",
    description: [
      "Atendimento técnico a empresas com resolução de incidentes de conectividade.",
      "Diagnóstico e troubleshooting de redes, melhorando o tempo de resposta a chamados.",
      "Suporte presencial e remoto, desenvolvendo comunicação técnica.",
      "Documentação de processos e criação de base de conhecimento para a equipe.",
    ],
  },
]

export function Experience() {
  return (
    <section id="trajetoria" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading title="Trajetória" description="Do suporte técnico à inovação no setor público." />
        <ol className="border-b border-line">
          {EXPERIENCES.map((exp) => (
            <li key={exp.title}>
              <Reveal>
                <article className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
                  <div className="text-ink-soft md:col-span-3">
                    <p className="font-medium text-ink">{exp.period}</p>
                    <p className="mt-1">{exp.location}</p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-2xl font-extrabold text-ink">{exp.title}</h3>
                    <p className="mt-1 text-lg text-ink-soft">{exp.company}</p>
                    {exp.highlight && <p className="mt-3 font-medium text-ink">{exp.highlight}</p>}
                    <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft">
                      {exp.description.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
