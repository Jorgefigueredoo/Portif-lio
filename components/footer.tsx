import Link from "next/link"
import { SITE, WHATSAPP_URL } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-line bg-panel-2">
      <div className="container-page py-14 sm:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-base font-normal tracking-normal text-ink-soft">WhatsApp</h2>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-1 inline-block py-1 text-xl font-medium text-ink"
            >
              {SITE.phoneLabel}
            </a>
          </div>
          <div>
            <h2 className="text-base font-normal tracking-normal text-ink-soft">E-mail</h2>
            <a
              href={`mailto:${SITE.email}`}
              className="text-link mt-1 inline-block py-1 text-lg font-medium text-ink [overflow-wrap:anywhere] sm:text-xl"
            >
              {SITE.email}
            </a>
          </div>
          <div>
            <h2 className="text-base font-normal tracking-normal text-ink-soft">Onde eu atendo</h2>
            <p className="mt-1 py-1 text-xl font-medium text-ink">{SITE.city}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE.name}. Site feito por mim.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/sobre" className="text-link py-1">
              Sobre mim e trajetória técnica
            </Link>
            <Link href="/privacidade" className="text-link py-1">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
