import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SITE } from "@/lib/site"
import "./globals.css"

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

export const viewport: Viewport = { themeColor: "#fbfaf7" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={GeistSans.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
