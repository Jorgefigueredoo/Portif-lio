import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SITE } from "@/lib/site"

const PROJECTS: {
  title: string
  description: string
  image: string
  alt: string
  width: number
  height: number
  technologies: string[]
  /** Repositório próprio. Sem ele, o link leva ao perfil. */
  repo?: string
}[] = [
  {
    title: "Beacon Navigator",
    description:
      "Aplicação completa com login Google (OAuth2), gestão de beacons e locais, perfil de usuário editável, rotas protegidas por JWT e filtros avançados.",
    image: "/images/beacon-navigator.webp",
    alt: "Logotipo do Beacon Navigator",
    width: 314,
    height: 314,
    technologies: ["Java", "Spring Boot", "React", "MySQL", "OAuth2", "JWT"],
  },
  {
    title: "Conecta Hub",
    description:
      "Plataforma para agricultores rastrearem sementes e insumos, com dados hierárquicos, regras de negócio personalizadas e relatórios. API REST que conecta fornecedores, agricultores e operadores.",
    image: "/images/ConectaHub.webp",
    alt: "Imagem do projeto Conecta Hub",
    width: 658,
    height: 468,
    technologies: ["Java", "Spring Boot", "React", "MySQL", "API REST"],
    repo: "https://github.com/Jorgefigueredoo/Back-End-ConectaHub.git",
  },
  {
    title: "Atividades Complementares",
    description:
      "Gestão de horas complementares com perfis de aluno, coordenador e administrador, envio e validação de certificados, cálculo automático de horas e aprovação em vários níveis.",
    image: "/images/atividades-complementares.webp",
    alt: "Imagem do projeto Atividades Complementares",
    width: 958,
    height: 979,
    technologies: ["Java", "Spring Boot", "React", "MySQL", "Upload de arquivos"],
  },
  {
    title: "Agendamento para Barbearia",
    description:
      "Agendamento com controle de horários, notificações automáticas e painel administrativo da agenda.",
    image: "/images/barbearia.webp",
    alt: "Imagem do projeto de agendamento para barbearia",
    width: 1400,
    height: 933,
    technologies: ["React", "JavaScript", "APIs REST"],
  },
]

export function AcademicProjects() {
  return (
    <section id="projetos" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading title="Projetos" description="Projetos acadêmicos e de estudo, com as tecnologias usadas em cada um." />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <Reveal key={project.title}>
              <article>
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 768px) 92vw, 540px"
                  className="aspect-[16/10] w-full rounded-2xl border border-line bg-panel object-contain"
                />
                <h3 className="mt-5 text-2xl font-extrabold text-ink">{project.title}</h3>
                <p className="mt-3 text-pretty text-lg leading-relaxed text-ink-soft">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.repo ?? SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-5 inline-flex items-center gap-1.5 py-1 font-medium text-ink"
                >
                  {project.repo ? "Ver código no GitHub" : "Ver meu perfil no GitHub"}
                  <span className="sr-only">: {project.title}</span>
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
