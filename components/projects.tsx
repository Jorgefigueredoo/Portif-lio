import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

type Work = { title: string; body: string; image: string; alt: string; url: string }

/* A primeira peça da lista aparece em destaque. */
const WORKS: Work[] = [
  {
    title: "Mirante 18",
    body: "Quem compra na planta escolhe o andar e vê a vista de lá, sem depender de visita para se decidir.",
    image: "/images/trabalhos/mirante-18.webp",
    alt: "Prédio Mirante 18 em três dimensões ao entardecer, com a lista de andares e preços ao lado",
    url: "https://edificio-3d-seven.vercel.app",
  },
  {
    title: "Fisioterapia Pedro Santos",
    body: "Quem precisa de fisioterapia em casa entende o atendimento e marca a consulta sem ter que ligar para perguntar.",
    image: "/images/trabalhos/fisioterapia-pedro-santos.webp",
    alt: "Página inicial do site de fisioterapia em casa, com a foto do fisioterapeuta de jaleco e o botão Agende uma Consulta",
    url: "https://fisioterapiapedrosantos.vercel.app/",
  },
  {
    title: "Oficina Vórtex",
    body: "O motorista vê por dentro do carro o que a oficina revisa e entende o valor do serviço antes de perguntar o preço.",
    image: "/images/trabalhos/oficina-vortex.webp",
    alt: "Página inicial da Oficina Vórtex, com um carro cinza de perfil e a frase A gente mostra o que faz",
    url: "https://oficina-ten.vercel.app",
  },
]

/* Quarta peça: quando o site de energia solar estiver no ar, acrescente um
   item em WORKS e troque o valor abaixo por null. */
const NEXT_WORK: { title: string; body: string } | null = {
  title: "Energia solar",
  body: "A próxima peça está em construção.",
}

function WorkCard({ title, body, image, alt, url, featured = false }: Work & { featured?: boolean }) {
  return (
    <article>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group block rounded-2xl ${featured ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10" : ""}`}
      >
        <div className={`overflow-hidden rounded-2xl border border-line ${featured ? "lg:col-span-8" : ""}`}>
          <Image
            src={image}
            alt={alt}
            width={1280}
            height={800}
            sizes={featured ? "(max-width: 1024px) 92vw, 800px" : "(max-width: 768px) 92vw, 600px"}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.02]"
          />
        </div>
        <div className={featured ? "mt-6 lg:col-span-4 lg:mt-0 lg:pb-2" : "mt-6"}>
          <p className="text-ink-soft">Demonstração</p>
          <h3 className={`mt-2 font-extrabold text-ink ${featured ? "text-3xl sm:text-5xl" : "text-3xl"}`}>{title}</h3>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">{body}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 py-1 text-lg font-semibold text-ink underline decoration-ink-dim decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-accent">
            Abrir o site <ArrowUpRight aria-hidden className="h-5 w-5" />
            <span className="sr-only">(abre em outra aba)</span>
          </span>
        </div>
      </a>
    </article>
  )
}

export function Projects() {
  const [first, ...others] = WORKS

  return (
    <section id="trabalhos" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading title="Trabalhos" description="Peças que eu construí para mostrar como fica." />
        <Reveal>
          <WorkCard {...first} featured />
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-14 sm:mt-20 md:grid-cols-2">
          {others.map((work, index) => (
            <Reveal key={work.title} delay={index * 70}>
              <WorkCard {...work} />
            </Reveal>
          ))}
        </div>
        {NEXT_WORK && (
          <Reveal className="mt-14 sm:mt-20">
            <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-line p-6 sm:flex-row sm:items-baseline sm:gap-6 sm:p-8">
              <h3 className="text-2xl font-extrabold text-ink">{NEXT_WORK.title}</h3>
              <p className="text-lg text-ink-soft">{NEXT_WORK.body}</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
