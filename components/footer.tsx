import Link from "next/link"
import { Logo } from "@/components/logo"
import { SITE } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 text-ink-soft lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" aria-label={`${SITE.name}, início`} className="self-start lg:self-auto">
          <Logo className="h-8 w-auto text-accent" />
        </Link>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={`mailto:${SITE.email}`} className="text-link py-1 font-semibold text-ink [overflow-wrap:anywhere]">
            {SITE.email}
          </a>
          {SITE.instagram && (
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-link py-1 font-semibold text-ink">
              Instagram
            </a>
          )}
          <Link href="/sobre" className="text-link py-1">
            Sobre mim
          </Link>
          <Link href="/privacidade" className="text-link py-1">
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}
