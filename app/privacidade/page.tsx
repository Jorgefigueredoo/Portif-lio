import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Quais dados o formulário de orçamento coleta, para que servem, por quanto tempo ficam guardados e como pedir a exclusão.",
  alternates: { canonical: "/privacidade" },
}

const DELETE_URL = `mailto:${SITE.email}?subject=${encodeURIComponent("Excluir meus dados")}`

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      <div className="mt-4 grid gap-4 text-pretty text-lg leading-relaxed text-ink-soft">{children}</div>
    </section>
  )
}

const Email = ({ href = `mailto:${SITE.email}` }: { href?: string }) => (
  <a href={href} className="text-link font-medium [overflow-wrap:anywhere] text-ink">
    {SITE.email}
  </a>
)

export default function Privacidade() {
  return (
    <article className="container-page pb-24 pt-14 sm:pt-24">
      <div className="max-w-2xl">
        <h1 className="text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">Política de privacidade</h1>
        <p className="mt-6 text-lg text-ink-soft">Atualizada em 26 de dezembro de 2026.</p>

        <Block title="Quem cuida dos seus dados">
          <p>
            Eu, {SITE.name}, pessoa física, sou o controlador dos dados enviados por este site. Para falar comigo sobre
            eles, escreva para <Email />.
          </p>
        </Block>

        <Block title="O que é coletado">
          <p>Só o que você escreve no formulário de orçamento, mais a data do envio:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>nome e e-mail;</li>
            <li>WhatsApp, se você quiser informar;</li>
            <li>o que você precisa, qual é o seu negócio e o que mais consome seu tempo.</li>
          </ul>
          <p>
            Para barrar envio em excesso, o site também usa o endereço de internet (IP) do seu aparelho por cerca de 10
            minutos. Ele não entra na planilha. O serviço que hospeda o site pode manter registros técnicos de acesso.
          </p>
          <p>Este site não usa cookies de propaganda nem de rastreamento.</p>
        </Block>

        <Block title="Para que serve">
          <p>
            Para responder o seu pedido, montar o orçamento e continuar a conversa sobre ele. O uso depende do seu
            consentimento, dado ao marcar a caixa do formulário. Eu não vendo os seus dados nem os uso para outro fim.
          </p>
        </Block>

        <Block title="Onde ficam e por quanto tempo">
          <p>
            Os dados ficam armazenados em uma planilha e em um serviço de e-mail, ambos na internet e fornecidos por
            outras empresas.
          </p>
          <p>Eles são apagados 12 meses após o nosso último contato.</p>
        </Block>

        <Block title="Como pedir a exclusão">
          <p>
            Escreva para <Email href={DELETE_URL} /> com o assunto “Excluir meus dados”, usando o mesmo e-mail que você
            informou no formulário. Não precisa explicar o motivo nem esperar os 12 meses.
          </p>
          <p>
            Pelo mesmo endereço você pode ver o que está guardado, corrigir alguma informação ou retirar o consentimento.
          </p>
        </Block>
      </div>
    </article>
  )
}
