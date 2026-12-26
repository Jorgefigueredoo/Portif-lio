/* Texto do e-mail de exemplo do hero. Mantenha igual ao que a automação envia. */
const EMAIL = {
  from: "Jorge Figueredo",
  initials: "JF",
  time: "há 40 segundos",
  subject: "Seu orçamento — Site que capta",
  body: [
    "Esta resposta é automática — ela saiu sozinha, segundos depois do seu envio.",
    "Pelo que você marcou, a faixa costuma ficar a partir de R$ 1.200.",
  ],
}

export function EmailMockup() {
  return (
    <figure
      data-mockup
      aria-label="Exemplo do e-mail que chega depois do pedido de orçamento"
      className="surface rotate-2 p-5 shadow-[0_24px_48px_-24px_rgb(var(--txt)/0.35)] sm:p-7"
    >
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-semibold text-page">
          {EMAIL.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug text-ink">{EMAIL.from}</p>
          <p className="text-sm text-ink-dim">{EMAIL.time}</p>
        </div>
      </div>
      <p className="mt-5 text-pretty text-lg font-semibold leading-snug text-ink">{EMAIL.subject}</p>
      <div className="mt-3 space-y-3 text-pretty leading-relaxed text-ink-dim">
        {EMAIL.body.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </figure>
  )
}
