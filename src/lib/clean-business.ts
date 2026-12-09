export const business = {
  name: "Limpa Clean – Higienização e Limpeza",
  phone: "5527999451591",
  secondPhone: "5527999451591",
  instagram: "https://www.instagram.com/mariarosimeirynevesde?gwpx=MWQ3amF4M3UyNTB3Zg==",
  facebook: "https://www.facebook.com/share/1DzyeHxPNo/",
  maps: "https://maps.app.goo.gl/xoquiwhAyLosPi8z5",
  hours: "Segunda a sábado, 7h às 18h",
  /** URL da foto recortada (PNG transparente) da equipe; null mostra o espaço reservado. */
  teamPhoto: null as string | null,
  cleaningProductsProvider: "team" as const,
};

export function whatsappUrl(
  message = "Olá, Limpa Clean! Gostaria de agendar uma limpeza e solicitar um orçamento.",
  phone = business.phone,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function postWorkEstimate(duration: string) {
  if (duration === "Mais de 10 dias") return null;
  const days = Number.parseInt(duration, 10);
  if (!Number.isInteger(days) || days < 1 || days > 10) return null;
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })
    .format(1497 + (days - 1) * 1000)
    .replace(/\u00a0/g, " ");
}

export const serviceOptions = [
  "Pós-obra",
  "Pós-reforma",
  "Residencial",
  "Limpeza completa",
  "Mudança",
  "Área gourmet",
  "Área externa",
];
export const propertyOptions = ["Casa", "Apartamento", "Cobertura", "Kitnet", "Sala comercial"];
export const neighborhoods = [
  "Laranjeiras",
  "Jacaraípe",
  "Manguinhos",
  "Colina de Laranjeiras",
  "Morada de Laranjeiras",
  "Cidade Pomar",
  "Serra Sede",
  "Carapina",
  "Feu Rosa",
  "André Carloni",
  "Vitória",
  "Outro",
];
export const extraOptions = [
  "Janelas e vidros",
  "Interior de armários",
  "Geladeira e fogão por dentro",
  "Área externa/quintal",
  "Área gourmet",
];

export type Quote = {
  service: string;
  duration: string;
  property: string;
  rooms: string;
  bathrooms: string;
  area: string;
  dirt: string;
  extras: string[];
  neighborhood: string;
  otherNeighborhood: string;
  date: string;
  name: string;
};

export function quoteMessage(q: Quote) {
  const dateParts = q.date.split("-");
  const formattedDate =
    dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}` : "A combinar";
  const lines = [
    "Olá, Limpa Clean! Gostaria de um orçamento:",
    `Serviço: ${q.service}`,
    `Duração: ${q.duration}`,
    ...(q.service === "Pós-obra"
      ? [
          `Quantidade de dias: ${q.duration}`,
          `Valor estimado: ${postWorkEstimate(q.duration) ?? "Orçamento sob consulta"}`,
        ]
      : []),
    `Imóvel: ${q.property}, ${q.rooms} ${q.rooms === "1" ? "quarto" : "quartos"}, ${q.bathrooms} ${q.bathrooms === "1" ? "banheiro" : "banheiros"}`,
    ...(q.area ? [`Metragem: ${q.area} m²`] : []),
    `Sujeira: ${q.dirt}`,
    `Extras: ${q.extras.length ? q.extras.join(", ") : "Nenhum"}`,
    `Bairro/cidade: ${q.neighborhood === "Outro" ? q.otherNeighborhood : q.neighborhood}`,
    `Data: ${formattedDate}`,
    `Nome: ${q.name.trim()}`,
  ];
  return lines.join("\n");
}
