"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { CountUp } from "@/components/count-up"
import { Reveal } from "@/components/reveal"
import { HONEYPOT, LIMITS, NEEDS, validateLead, type LeadErrors, type LeadValues } from "@/lib/lead"
import { WHATSAPP_URL } from "@/lib/site"

type Status = "idle" | "sending" | "success"

const EMPTY: LeadValues = {
  precisa: "",
  negocio: "",
  tempo: "",
  nome: "",
  email: "",
  whatsapp: "",
  consentimento: false,
}

const NETWORK_ERROR = "Não consegui enviar agora. O que você escreveu continua aqui: tente de novo ou me chame no WhatsApp."

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} className="text-pretty font-semibold leading-snug text-danger">
      {children}
    </p>
  )
}

function Field({ name, label, error, children }: { name: string; label: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div className="form-row">
      <label htmlFor={name} className="text-lg font-semibold text-ink">
        {label}
      </label>
      {children}
      <ErrorText id={`${name}-erro`}>{error}</ErrorText>
    </div>
  )
}

export function LeadForm() {
  const [values, setValues] = useState<LeadValues>(EMPTY)
  const [errors, setErrors] = useState<LeadErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [failure, setFailure] = useState("")
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  const update = <K extends keyof LeadValues>(name: K, value: LeadValues[K]) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const showErrors = (found: LeadErrors) => {
    setErrors(found)
    const first = (Object.keys(EMPTY) as (keyof LeadValues)[]).find((name) => found[name])
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "sending") return
    setFailure("")

    const { errors: found } = validateLead(values)
    if (Object.keys(found).length > 0) return showErrors(found)

    const trap = new FormData(event.currentTarget).get(HONEYPOT)
    setStatus("sending")
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT]: trap }),
      })
      if (response.ok) return setStatus("success")

      const data = (await response.json().catch(() => ({}))) as { message?: string; errors?: LeadErrors }
      setStatus("idle")
      if (data.errors) showErrors(data.errors)
      setFailure(data.message ?? NETWORK_ERROR)
    } catch {
      setStatus("idle")
      setFailure(NETWORK_ERROR)
    }
  }

  /** Liga o campo ao estado e à mensagem de erro dele. */
  const bind = (name: Exclude<keyof LeadValues, "consentimento">) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event: { target: { value: string } }) => update(name, event.target.value),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
  })

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="surface p-7 outline-none sm:p-10">
        <p className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          Pronto. A resposta já está indo para o seu e-mail.
        </p>
        {values.whatsapp && <p className="mt-4 text-xl text-ink-soft">Te chamo por lá também.</p>}
      </div>
    )
  }

  return (
    // method="post" evita que um envio antes do JS carregar ponha os dados no endereço da página.
    <form ref={formRef} onSubmit={submit} method="post" action="/api/lead" noValidate className="surface grid gap-6 p-6 sm:p-10">
      <Field name="precisa" label="O que você precisa" error={errors.precisa}>
        <select {...bind("precisa")} required className="field">
          <option value="" disabled>
            Escolha uma opção
          </option>
          {NEEDS.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </Field>

      <Field name="negocio" label="Qual é o seu negócio" error={errors.negocio}>
        <input {...bind("negocio")} required maxLength={LIMITS.negocio} placeholder="Ex.: oficina mecânica" className="field" />
      </Field>

      <Field name="tempo" label="O que mais consome seu tempo hoje" error={errors.tempo}>
        <textarea
          {...bind("tempo")}
          required
          rows={2}
          maxLength={LIMITS.tempo}
          placeholder="Ex.: responder preço"
          className="field"
        />
      </Field>

      <Field name="nome" label="Nome" error={errors.nome}>
        <input {...bind("nome")} required maxLength={LIMITS.nome} autoComplete="name" className="field" />
      </Field>

      <Field name="email" label="Para onde eu mando o orçamento" error={errors.email}>
        <input
          {...bind("email")}
          required
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          placeholder="Seu e-mail"
          className="field"
        />
      </Field>

      <Field
        name="whatsapp"
        label={
          <>
            WhatsApp <span className="font-medium text-ink-soft">(opcional)</span>
          </>
        }
        error={errors.whatsapp}
      >
        <input
          {...bind("whatsapp")}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          maxLength={LIMITS.whatsapp}
          placeholder="(81) 90000-0000"
          className="field"
        />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT}>Deixe em branco</label>
        <input id={HONEYPOT} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consentimento"
            name="consentimento"
            type="checkbox"
            required
            checked={values.consentimento}
            onChange={(event) => update("consentimento", event.target.checked)}
            aria-invalid={errors.consentimento ? true : undefined}
            aria-describedby={errors.consentimento ? "consentimento-erro" : undefined}
            className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-ink"
          />
          <label htmlFor="consentimento" className="text-pretty leading-relaxed text-ink-soft">
            Aceito que meus dados sejam usados para responder este pedido, como explica a{" "}
            <Link href="/privacidade" target="_blank" className="text-link text-ink">
              política de privacidade
            </Link>
            .
          </label>
        </div>
        <div className="mt-2 pl-9">
          <ErrorText id="consentimento-erro">{errors.consentimento}</ErrorText>
        </div>
      </div>

      <div role="alert">
        {failure && (
          <div className="rounded-xl border-2 border-danger bg-page p-5">
            <p className="text-lg text-ink">{failure}</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-2 inline-block py-1 text-lg font-medium text-ink"
            >
              Chamar no WhatsApp
            </a>
          </div>
        )}
      </div>

      <button type="submit" aria-disabled={status === "sending"} className="btn-primary w-full aria-disabled:cursor-wait">
        {status === "sending" && (
          <span aria-hidden className="h-5 w-5 animate-spin rounded-full border-[3px] border-page/30 border-t-page" />
        )}
        {status === "sending" ? "Enviando..." : "Pedir orçamento"}
      </button>
    </form>
  )
}

const AFTER_SUBMIT = [
  "Você envia",
  "A resposta chega no seu e-mail",
  "Eu te respondo pessoalmente até o próximo dia útil",
]

export function LeadSection() {
  return (
    <section id="orcamento" className="section border-t border-line">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="title-section">Peça o seu orçamento</h2>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
              Preencha e veja quanto tempo a resposta leva. É assim que um pedido pode funcionar no seu negócio.
            </p>
            <p className="mt-10 text-lg text-ink-soft">
              Resposta em menos de
              <span className="mt-1 block text-7xl font-black leading-none tracking-[-0.04em] text-ink sm:text-8xl">
                <CountUp value={60} />
                <span className="ml-2 text-3xl font-extrabold tracking-tight">segundos</span>
              </span>
            </p>
            <ol className="mt-10 max-w-md space-y-3 border-t border-line pt-6 text-lg leading-relaxed text-ink-soft">
              {AFTER_SUBMIT.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span aria-hidden className="w-4 shrink-0 font-extrabold text-ink">
                    {index + 1}
                  </span>
                  <span className="text-balance">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal delay={70} className="relative lg:col-span-7">
          <LeadForm />
        </Reveal>
      </div>
    </section>
  )
}
