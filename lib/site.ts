/** Dados de contato e identidade, usados na página, na metadata e no JSON-LD. */
export const SITE = {
  url: "https://www.jorgefigueredo.com.br",
  name: "Jorge Figueredo",
  email: "jorgefigueredo.contato@gmail.com",
  phone: "+5581973324911",
  phoneLabel: "(81) 97332-4911",
  city: "Camaragibe e Recife, PE",
  /** Endereço completo do perfil. Vazio, o link não aparece no rodapé. */
  instagram: "" as string,
  github: "https://github.com/Jorgefigueredoo",
  linkedin: "https://www.linkedin.com/in/jorge-antonio-282874303/",
} as const

export const WHATSAPP_URL = `https://wa.me/${SITE.phone.slice(1)}?text=${encodeURIComponent(
  "Oi, Jorge! Vi seu site e queria um orçamento para o meu negócio.",
)}`
