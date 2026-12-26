import { NextResponse } from "next/server"
import { HONEYPOT, validateLead } from "@/lib/lead"

export const runtime = "nodejs"
export const maxDuration = 15

const MAX_BODY = 10_000
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

/**
 * Contador por IP na memória da instância. Segura insistência comum, mas cada
 * instância do servidor tem o seu: o limite rígido é a regra do Firewall da
 * Vercel descrita no README.
 */
const hits = new Map<string, { count: number; resetAt: number }>()

function secondsToWait(ip: string) {
  const now = Date.now()
  for (const [key, hit] of hits) if (hit.resetAt <= now) hits.delete(key)

  const hit = hits.get(ip)
  if (!hit) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return 0
  }
  if (hit.count >= MAX_PER_WINDOW) return Math.ceil((hit.resetAt - now) / 1000)
  hit.count += 1
  return 0
}

const fail = (status: number, message: string, extra: object = {}, headers?: HeadersInit) =>
  NextResponse.json({ ok: false, message, ...extra }, { status, headers })

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail(415, "Não consegui ler o envio. Recarregue a página e tente de novo.")

  const raw = await request.text()
  if (raw.length > MAX_BODY) return fail(413, "O texto ficou grande demais. Resuma um pouco e tente de novo.")

  let body: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("formato")
    body = parsed as Record<string, unknown>
  } catch {
    return fail(400, "Não consegui ler o envio. Recarregue a página e tente de novo.")
  }

  // Robô recebe "deu certo" e não descobre que foi barrado.
  if (body[HONEYPOT]) return NextResponse.json({ ok: true })

  const { values, errors } = validateLead(body)
  if (Object.keys(errors).length > 0) return fail(422, "Confira os campos marcados.", { errors })

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local"
  const wait = secondsToWait(ip)
  if (wait > 0) {
    const minutes = Math.ceil(wait / 60)
    return fail(
      429,
      `Recebi vários envios seguidos daqui. Espere ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e tente de novo, ou me chame no WhatsApp.`,
      {},
      { "Retry-After": String(wait) },
    )
  }

  const url = process.env.LEAD_WEBHOOK_URL
  const token = process.env.LEAD_WEBHOOK_TOKEN
  const failed = "Não consegui enviar agora. O que você escreveu continua aqui: tente de novo ou me chame no WhatsApp."
  if (!url || !token) {
    console.error("[lead] LEAD_WEBHOOK_URL ou LEAD_WEBHOOK_TOKEN não configurada")
    return fail(503, failed)
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-token": token },
      body: JSON.stringify({
        // Horário do Recife, em formato que a planilha entende como data.
        data_entrada: new Date().toLocaleString("sv-SE", { timeZone: "America/Recife" }),
        ...values,
      }),
      cache: "no-store",
      redirect: "manual", // não leva o token para outro endereço
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) throw new Error(`webhook respondeu ${response.status}`)
  } catch (error) {
    // Só o motivo vai para o log, nunca os dados de quem preencheu.
    console.error("[lead] falha no envio:", error instanceof Error ? error.message : "desconhecida")
    return fail(502, failed)
  }

  return NextResponse.json({ ok: true })
}
