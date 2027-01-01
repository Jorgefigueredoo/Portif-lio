"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { Logo } from "@/components/logo"

/* ============================================================
   O produto funcionando, em oito segundos: formulário, e-mail, planilha.

   O HTML já sai do servidor no quadro final (POSTER). É o que aparece na
   primeira pintura, sem JS e com prefers-reduced-motion. Depois disso uma
   única função, render(t), escreve o estado de tudo a partir do tempo.

   Dados fictícios. O texto do e-mail acompanha o que a automação envia.
   ============================================================ */

const LEAD = { need: "Automação", business: "Marcenaria", email: "marina@exemplo.com", time: "21:47" }
const SECONDS = 11

const ROWS = [
  { time: "18:20", business: "Oficina mecânica", need: "Site", reply: "12s" },
  { time: "19:05", business: "Estúdio de foto", need: "Automação", reply: "9s" },
  { time: "20:32", business: "Vidraçaria", need: "Site", reply: "11s" },
]

const CAPTIONS = ["Alguém pede orçamento", "A resposta sai sozinha", "E o pedido fica anotado"]

/** Linha do tempo em milissegundos. De ROW_END a RESET é a pausa. */
const T = {
  need: 250,
  business: 450,
  email: 1300,
  press: 2350,
  card: 2750,
  row: 4300,
  rowEnd: 5600,
  reset: 7650,
  end: 8000,
}
const POSTER = T.rowEnd
/** O laço entra no fim da pausa: o quadro da primeira pintura emenda no recomeço. */
const ENTRY = T.reset - 500

const seg = (t: number, start: number, duration: number) => Math.min(1, Math.max(0, (t - start) / duration))
const easeOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
const typed = (text: string, progress: number) => text.slice(0, Math.round(text.length * progress))

type Part =
  | "form" | "need" | "business" | "email" | "businessBox" | "emailBox" | "businessCaret" | "emailCaret"
  | "button" | "buttonLabel" | "card" | "seconds" | "row" | "flash" | "caption"

function createRenderer(root: HTMLElement) {
  const el = {} as Record<Part, HTMLElement>
  root.querySelectorAll<HTMLElement>("[data-part]").forEach((node) => {
    el[node.dataset.part as Part] = node
  })

  const text = (part: Part, value: string) => {
    if (el[part].textContent !== value) el[part].textContent = value
  }
  const field = (name: "business" | "email", active: boolean, blinkOn: boolean) => {
    el[`${name}Box`].dataset.active = String(active)
    el[`${name}Caret`].style.opacity = active && blinkOn ? "1" : "0"
  }

  return (t: number) => {
    const leaving = seg(t, T.reset, 250)

    // 1. O formulário se preenche.
    const businessProgress = seg(t, T.business, 600)
    const emailProgress = seg(t, T.email, 850)
    text("need", t >= T.need ? LEAD.need : "Escolha uma opção")
    text("business", typed(LEAD.business, businessProgress))
    text("email", typed(LEAD.email, emailProgress))
    const blinkOn = t % 400 < 240
    field("business", t < T.email - 100, blinkOn || (businessProgress > 0 && businessProgress < 1))
    field("email", t >= T.email - 100 && t < T.press, blinkOn || (emailProgress > 0 && emailProgress < 1))

    // 2. O botão é pressionado.
    const press = Math.sin(Math.PI * seg(t, T.press, 320))
    el.button.style.transform = `scale(${1 - 0.06 * press})`
    el.button.style.opacity = String(1 - 0.35 * press)
    text("buttonLabel", t >= T.press + 160 ? "Enviado" : "Pedir orçamento")

    // 3. O e-mail sobe com o cronômetro correndo.
    const rise = easeOut(seg(t, T.card, 700))
    el.card.style.transform = `translate3d(0, ${(1 - rise + leaving * leaving) * 112}%, 0)`
    text("seconds", String(Math.round(SECONDS * seg(t, T.card, 1250))))
    el.form.style.opacity = String(1 - 0.7 * rise - 0.3 * leaving)

    // 4. A linha entra na planilha com o clarão verde.
    el.row.style.opacity = String(seg(t, T.row, 180) * (1 - leaving))
    el.flash.style.opacity = String(seg(t, T.row, 120) * (1 - 0.8 * seg(t, T.row + 350, 900)) * (1 - leaving))

    text("caption", CAPTIONS[t < T.card ? 0 : t < T.row ? 1 : 2])
  }
}

function FakeField({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[11px] leading-4 text-ink-dim lg:text-sm lg:leading-5">{label}</p>
      {children}
    </div>
  )
}

const BOX =
  "mt-0.5 flex h-8 items-center overflow-hidden whitespace-nowrap rounded-lg border border-line bg-page px-2.5 text-[13px] text-ink data-[active=true]:border-ink-dim lg:mt-1.5 lg:h-12 lg:px-3.5 lg:text-base"
const CARET = "ml-px h-[1.15em] w-[2px] shrink-0 bg-ink opacity-0"
const ROW = "relative grid h-6 grid-cols-[3.25rem_1fr_6rem_3.5rem] items-center px-3 text-xs lg:h-9 lg:grid-cols-[4.25rem_1fr_7rem_4.5rem] lg:px-5 lg:text-[15px]"

export function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const render = createRenderer(root)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let last = 0
    let time = ENTRY
    let onScreen = false
    let ready = false

    const tick = (now: number) => {
      // Limita o salto para a cena não pular quando a aba volta do fundo.
      time = (time + Math.min(now - last, 64)) % T.end
      last = now
      render(time)
      frame = requestAnimationFrame(tick)
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      if (reduced.matches) {
        time = ENTRY
        render(POSTER)
      } else if (ready && onScreen) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    // Só anda depois de o título estar na tela com a fonte certa, e só quando visível.
    let timer = 0
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      timer = window.setTimeout(() => {
        ready = true
        sync()
      }, 300)
    })
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    observer.observe(root)
    reduced.addEventListener("change", sync)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced.removeEventListener("change", sync)
    }
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Exemplo: uma pessoa pede orçamento pelo site, recebe a resposta por e-mail em ${SECONDS} segundos e o pedido aparece anotado na planilha.`}
      className="surface select-none overflow-hidden [contain:layout_paint]"
    >
      <div aria-hidden className="flex h-7 items-center justify-between px-3 text-xs lg:h-12 lg:px-5 lg:text-[15px]">
        <span data-part="caption" className="font-semibold text-ink">
          {CAPTIONS[2]}
        </span>
        <span className="text-ink-dim">exemplo</span>
      </div>

      <div aria-hidden className="relative h-[6.75rem] overflow-hidden border-t border-line lg:h-[19rem]">
        <div data-part="form" className="grid grid-cols-2 gap-x-2.5 gap-y-2 p-3 lg:gap-4 lg:p-5" style={{ opacity: 0.3 }}>
          <FakeField label="O que você precisa" className="hidden lg:block">
            <div className={BOX}>
              <span data-part="need">{LEAD.need}</span>
            </div>
          </FakeField>
          <FakeField label="Qual é o seu negócio">
            <div data-part="businessBox" className={BOX}>
              <span data-part="business">{LEAD.business}</span>
              <span data-part="businessCaret" className={CARET} />
            </div>
          </FakeField>
          <FakeField label="Seu e-mail" className="lg:col-span-2">
            <div data-part="emailBox" className={BOX}>
              <span data-part="email">{LEAD.email}</span>
              <span data-part="emailCaret" className={CARET} />
            </div>
          </FakeField>
          <div
            data-part="button"
            className="col-span-2 grid h-7 place-items-center rounded-lg bg-ink text-[13px] font-semibold text-page lg:mt-1 lg:h-12 lg:text-base"
          >
            <span data-part="buttonLabel">Enviado</span>
          </div>
        </div>

        <div
          data-part="card"
          className="absolute inset-x-2 bottom-0 top-2 flex flex-col rounded-t-xl bg-ink px-3.5 pt-2.5 text-page will-change-transform lg:inset-x-5 lg:top-5 lg:rounded-t-2xl lg:px-6 lg:pt-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5 lg:gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-page text-ink lg:h-11 lg:w-11">
                <Logo className="h-3 lg:h-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-[13px] font-semibold lg:text-base">Jorge Figueredo</p>
                <p className="truncate text-[11px] text-page/70 lg:text-sm">para {LEAD.email}</p>
              </div>
            </div>
            <p className="shrink-0 text-right text-[2.5rem] font-black tabular-nums leading-[0.85] tracking-[-0.05em] lg:text-[4.5rem]">
              <span data-part="seconds">{SECONDS}</span>s
            </p>
          </div>
          <p className="mt-2 text-[15px] font-extrabold leading-tight tracking-tight lg:mt-5 lg:text-2xl">
            Seu orçamento — {LEAD.need}
          </p>
          <p className="mt-0.5 truncate text-xs text-page/75 lg:mt-3 lg:whitespace-normal lg:text-base lg:leading-relaxed">
            <span className="hidden lg:inline">Esta resposta é automática — ela saiu sozinha. </span>
            <span className="hidden lg:inline">Pelo que você marcou, a</span>
            <span className="lg:hidden">A</span> faixa costuma ficar a partir de R$ 1.200.
          </p>
          <p className="mt-3 hidden text-base text-page/75 lg:block">Eu te respondo pessoalmente até o próximo dia útil.</p>
        </div>
      </div>

      <div aria-hidden className="relative border-t border-line bg-page">
        <div className={`${ROW} text-ink-dim`}>
          <span>Hora</span>
          <span>Negócio</span>
          <span>Precisa</span>
          <span className="text-right">Resposta</span>
        </div>
        {ROWS.map((row, index) => (
          <div key={row.time} className={`${ROW} border-t border-line text-ink-dim ${index > 0 ? "hidden lg:grid" : ""}`}>
            <span className="tabular-nums">{row.time}</span>
            <span>{row.business}</span>
            <span>{row.need}</span>
            <span className="text-right tabular-nums">{row.reply}</span>
          </div>
        ))}
        <div className="relative border-t border-line">
          <div data-part="flash" className="absolute inset-0 bg-positive/30" style={{ opacity: 0.2 }} />
          <div data-part="row" className={`${ROW} font-semibold text-ink`}>
            <span className="tabular-nums">{LEAD.time}</span>
            <span>{LEAD.business}</span>
            <span>{LEAD.need}</span>
            <span className="text-right tabular-nums text-positive">{SECONDS}s</span>
          </div>
        </div>
      </div>
    </div>
  )
}
