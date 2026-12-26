import type { Metadata } from "next"
import Image from "next/image"
import { AcademicProjects } from "@/components/academic-projects"
import { Certifications } from "@/components/certifications"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre mim e trajetória técnica",
  description: "Trajetória, tecnologias, formação e projetos de Jorge Figueredo, desenvolvedor em Recife.",
  alternates: { canonical: "/sobre" },
}

export default function Sobre() {
  return (
    <>
      <section className="container-page grid gap-10 pb-16 pt-14 sm:pt-24 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">
            Sobre mim e trajetória técnica
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            Sou Jorge Figueredo, desenvolvedor em Recife. Estudo Análise e Desenvolvimento de Sistemas no Senac e trabalho
            com Java, Spring Boot e React.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium text-ink">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-link py-1">
              GitHub
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-link py-1">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="aspect-[4/5] w-48 overflow-hidden rounded-2xl border border-line md:col-span-4 md:w-full md:max-w-xs md:justify-self-end">
          <Image
            src="/images/jorge-profile.webp"
            alt="Jorge Figueredo sorrindo, de terno azul e camisa branca"
            width={1000}
            height={1333}
            priority
            sizes="(max-width: 768px) 340px, 560px"
            className="h-full w-full origin-[50%_17%] scale-[1.75] object-cover"
          />
        </div>
      </section>
      <Experience />
      <Skills />
      <Certifications />
      <AcademicProjects />
    </>
  )
}
