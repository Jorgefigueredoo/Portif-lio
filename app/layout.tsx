import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Instrument_Serif } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

/* Serifa itálica usada só nos trechos de ênfase dos títulos. */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Jorge Antonio — Automação e sistemas para negócios locais",
  description:
    "Automação de atendimento e sistemas sob medida para negócios locais em Recife: resposta fora do horário, aviso de reparo pronto, pedido de avaliação no Google e lembrete de troca.",
  openGraph: {
    title: "Jorge Antonio — Automação e sistemas para negócios locais",
    description: "Tiro do seu dia o trabalho que se repete: responder, avisar e lembrar o cliente na hora certa.",
    images: ["/images/portfolio-preview.png"],
    locale: "pt_BR",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrument.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
