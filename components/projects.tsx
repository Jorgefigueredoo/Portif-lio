import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

type Work = { title: string; body: string; image: string; alt: string; url: string }

const WORKS: Work[] = [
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
  {
    title: "Mirante 18",
    body: "Quem compra na planta escolhe o andar e vê a vista de lá, sem depender de visita para se decidir.",
    image: "/images/trabalhos/mirante-18.webp",
    alt: "Prédio Mirante 18 em três dimensões ao entardecer, com a lista de andares e preços ao lado",
    url: "https://edificio-3d-seven.vercel.app",
  },
]

/* Quarta peça: quando o site de energia solar estiver no ar, acrescente um
   item em WORKS e troque o valor abaixo por null. */
const NEXT_WORK: { title: string; body: string } | null = {
  title: "Energia solar",
  body: "A próxima peça está em construção.",
}

function WorkCard({ title, body, image, alt, url }: Work) {
  return (
    <article>
      <a href={url} target="_blank" rel="noopener noreferrer" className="group block rounded-2xl">
        <Image
          src={image}
          alt={alt}
          width={1280}
          height={800}
          sizes="(max-width: 768px) 92vw, 540px"
          className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
        />
        <p className="mt-5 text-ink-soft">Demonstração</p>
        <h3 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">{title}</h3>
        <p className="mt-3 text-pretty text-lg leading-relaxed text-ink-soft">{body}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 py-1 text-lg font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
          Abrir o site <ArrowUpRight aria-hidden className="h-5 w-5" />
          <span className="sr-only">(abre em outra aba)</span>
        </span>
      </a>
    </article>
  )
}

export function Projects() {
  return (
    <section id="trabalhos" className="section">
      <div className="container-page">
        <SectionHeading label="Para ver e abrir" title="Trabalhos" description="Peças que eu construí para mostrar como fica." />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {WORKS.map((work) => (
            <Reveal key={work.title}>
              <WorkCard {...work} />
            </Reveal>
          ))}
          {NEXT_WORK && (
            <Reveal>
              <div className="flex aspect-[16/10] flex-col justify-end rounded-2xl border border-dashed border-ink-dim p-7">
                <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{NEXT_WORK.title}</h3>
                <p className="mt-2 text-lg text-ink-soft">{NEXT_WORK.body}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
