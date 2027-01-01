import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const CERTIFICATIONS = [
  { title: "Java Completo", issuer: "Prof. Nélio Alves · Udemy" },
  { title: "Spring Boot Avançado (Microsserviços)", issuer: "Treina Recife" },
  { title: "Formação em Spring Boot", issuer: "DIO" },
  { title: "Java Básico", issuer: "DIO" },
  { title: "React Native", issuer: "Treina Recife" },
  { title: "Formação em Python", issuer: "DIO" },
  { title: "Python", issuer: "Fundação Bradesco" },
  { title: "JavaScript", issuer: "DIO" },
]

const EDUCATION = {
  title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
  institution: "Faculdade Senac Pernambuco",
  period: "Jan 2025 — Jun 2027",
  status: "Em curso",
  description:
    "Formação focada em desenvolvimento de software, banco de dados, engenharia de requisitos, arquitetura de sistemas e metodologias ágeis.",
}

export function Certifications() {
  return (
    <section id="formacao" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading title="Formação" />
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="surface p-7 sm:p-8">
              <p className="text-ink-soft">
                {EDUCATION.period} · {EDUCATION.status}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{EDUCATION.title}</h3>
              <p className="mt-2 text-lg text-ink">{EDUCATION.institution}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">{EDUCATION.description}</p>
            </div>
          </Reveal>
          <ul className="grid self-start border-t border-line sm:grid-cols-2 sm:gap-x-8 lg:col-span-7">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="border-b border-line py-5">
                <p className="font-medium leading-snug text-ink">{cert.title}</p>
                <p className="mt-1 text-ink-soft">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
