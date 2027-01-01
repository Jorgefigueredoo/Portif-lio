import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SITE } from "@/lib/site"
import "./globals.css"

// O eixo opsz traz o corte Display, usado sozinho nos tamanhos grandes.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" })

const title = "Jorge Figueredo | Site, automação e sistema para negócio pequeno em Recife"
const description =
  "O site que recebe o pedido de orçamento, a automação que responde na hora e o sistema que organiza. Para negócio pequeno em Recife, Camaragibe e região."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | Jorge Figueredo" },
  description,
  openGraph: { title, description, siteName: SITE.name, locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#0B0E13" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <Header />
        <main className="pt-16 sm:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
