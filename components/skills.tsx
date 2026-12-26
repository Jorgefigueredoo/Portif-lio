import { SectionHeading } from "@/components/section-heading"

const CATEGORIES: { title: string; skills: string[] }[] = [
  {
    title: "Back-end",
    skills: ["Java", "Spring Boot", "APIs REST", "OAuth2", "JWT", "MySQL / SQL", "PostgreSQL"],
  },
  {
    title: "Front-end & Mobile",
    skills: ["React", "React Native", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Design responsivo"],
  },
  {
    title: "DevOps & Deploy",
    skills: ["Docker", "Deploy de aplicações", "CI/CD básico", "Vercel", "Render", "Git & GitHub"],
  },
  {
    title: "Integrações",
    skills: ["Integração de sistemas", "Consumo de APIs externas", "Webhooks & callbacks", "Autenticação OAuth2/JWT"],
  },
  {
    title: "Ferramentas",
    skills: ["VS Code", "Figma", "Google Colab", "ChatGPT / IA", "v0", "Lovable"],
  },
  {
    title: "Soft skills",
    skills: [
      "Mentalidade de crescimento",
      "Proatividade",
      "Adaptabilidade",
      "Comunicação técnica",
      "Trabalho em equipe",
      "Resolução de problemas",
      "Resiliência",
    ],
  },
]

export function Skills() {
  return (
    <section id="stack" className="border-y border-line bg-panel-2 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading title="Stack" description="Tecnologias e práticas da formação e do dia a dia de projeto." />
        <dl>
          {CATEGORIES.map(({ title, skills }) => (
            <div key={title} className="grid gap-4 border-t border-line py-7 md:grid-cols-12 md:gap-8">
              <dt className="text-xl font-semibold text-ink md:col-span-3">{title}</dt>
              <dd className="flex flex-wrap gap-2 md:col-span-9">
                {skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
