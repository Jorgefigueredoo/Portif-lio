import type { Metadata } from "next"
import { Hero } from "@/components/hero"
import { LeadSection } from "@/components/lead-form"
import { Process } from "@/components/process"
import { Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { SITE } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#negocio`,
  name: SITE.name,
  description:
    "Site que recebe pedido de orçamento, automação que responde e sistema que organiza, para negócio pequeno em Recife e região.",
  url: SITE.url,
  image: `${SITE.url}/opengraph-image`,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Camaragibe",
    addressRegion: "PE",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Recife" },
    { "@type": "City", name: "Camaragibe" },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Hero />
      <LeadSection />
      <Services />
      <Process />
      <Projects />
    </>
  )
}
