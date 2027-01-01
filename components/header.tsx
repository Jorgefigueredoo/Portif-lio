"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { SITE } from "@/lib/site"

const NAV_ITEMS = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/#orcamento", label: "Orçamento" },
]

/** Rolagem, em pixels, a partir da qual o cabeçalho encolhe e ganha fundo. */
const COMPACT_AFTER = 80

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > COMPACT_AFTER)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50" data-compact={scrolled && !open} data-solid={scrolled || open}>
      <div className="site-header-row container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href="/" className="flex items-center gap-3.5 text-lg font-extrabold tracking-tight text-ink" onClick={() => setOpen(false)}>
          <Logo className="h-8 w-auto text-accent" />
          {SITE.name}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 text-ink-soft transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen(!open)}
          className="-mr-3 grid h-12 w-12 place-items-center text-ink md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="menu-celular" aria-label="Principal" className="border-b border-line bg-page md:hidden">
          <div className="container-page pb-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-t border-line py-4 text-xl font-semibold text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
