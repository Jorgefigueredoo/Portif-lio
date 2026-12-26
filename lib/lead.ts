/** Regras do formulário de orçamento, iguais no navegador e no servidor. */

export const NEEDS = ["Site", "Automação", "Sistema", "Não sei ainda"] as const

export type LeadValues = {
  precisa: string
  negocio: string
  tempo: string
  nome: string
  email: string
  whatsapp: string
  consentimento: boolean
}

export type LeadErrors = Partial<Record<keyof LeadValues, string>>

/** Campo invisível: pessoa não vê, robô preenche. */
export const HONEYPOT = "assunto_extra"

export const LIMITS = { negocio: 120, tempo: 500, nome: 80, email: 254, whatsapp: 25 } as const

/**
 * Texto livre vai parar em planilha e em e-mail. Tirar `< >` evita HTML no
 * e-mail, e tirar `= + - @` do começo evita que a planilha leia como fórmula.
 */
function cleanText(value: unknown, max: number) {
  if (typeof value !== "string") return ""
  return value
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .replace(/^[=+\-@\s]+/, "")
    .trim()
    .slice(0, max)
}

export function validateLead(input: Record<string, unknown>): { values: LeadValues; errors: LeadErrors } {
  const values: LeadValues = {
    precisa: typeof input.precisa === "string" ? input.precisa : "",
    negocio: cleanText(input.negocio, LIMITS.negocio),
    tempo: cleanText(input.tempo, LIMITS.tempo),
    nome: cleanText(input.nome, LIMITS.nome),
    email: typeof input.email === "string" ? input.email.trim().toLowerCase() : "",
    whatsapp: typeof input.whatsapp === "string" ? input.whatsapp.replace(/\D/g, "") : "",
    consentimento: input.consentimento === true,
  }

  const errors: LeadErrors = {}
  if (!(NEEDS as readonly string[]).includes(values.precisa)) errors.precisa = "Escolha uma das opções."
  if (values.negocio.length < 2) errors.negocio = "Me diga qual é o seu negócio."
  if (values.tempo.length < 3) errors.tempo = "Conte em poucas palavras o que mais toma seu tempo."
  if (values.nome.length < 2) errors.nome = "Escreva o seu nome."
  if (!values.email) errors.email = "Preciso do seu e-mail para mandar o orçamento."
  else if (values.email.length > LIMITS.email || !/^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(values.email))
    errors.email = "Confira o e-mail. O formato é nome@exemplo.com."

  // Opcional, mas se vier precisa ter DDD: 10 ou 11 dígitos, com ou sem o 55.
  const typedWhatsapp = typeof input.whatsapp === "string" && input.whatsapp.trim() !== ""
  if (typedWhatsapp && !/^(55)?\d{10,11}$/.test(values.whatsapp))
    errors.whatsapp = "Confira o número com DDD, ou deixe em branco."

  if (!values.consentimento) errors.consentimento = "Marque para eu poder usar seus dados e responder."
  return { values, errors }
}
