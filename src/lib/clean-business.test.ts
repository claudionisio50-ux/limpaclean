import { describe, expect, it } from "vitest";
import { business, quoteMessage, whatsappUrl, type Quote } from "./clean-business";

const quote: Quote = {
  service: "Pós-obra",
  duration: "4 horas",
  property: "Apartamento",
  rooms: "2",
  bathrooms: "1",
  area: "85",
  dirt: "Pesado",
  extras: ["Janelas e vidros"],
  neighborhood: "Laranjeiras",
  otherNeighborhood: "",
  date: "2026-12-05",
  name: "Ana",
};
describe("Orçamento da Limpa Clean", () => {
  it("usa o WhatsApp principal em orçamentos e serviços", () => {
    expect(new URL(whatsappUrl(quoteMessage(quote))).pathname).toBe("/5527999451591");
    expect(new URL(whatsappUrl("Quero Pós-obra")).searchParams.get("text")).toBe("Quero Pós-obra");
  });
  it("inclui respostas, extras, metragem e data formatada sem calcular preço", () => {
    expect(quoteMessage(quote)).toContain("Imóvel: Apartamento, 2 quartos, 1 banheiro");
    expect(quoteMessage(quote)).toContain("Duração: 4 horas");
    expect(quoteMessage(quote)).toContain("Data: 05/12/2026");
    expect(quoteMessage(quote)).toContain("Extras: Janelas e vidros");
    expect(quoteMessage(quote)).toContain("Bairro/cidade: Laranjeiras");
    expect(quoteMessage(quote)).toContain("Metragem: 85 m²");
    expect(quoteMessage(quote)).not.toMatch(/R\$|preço|total:/i);
  });
  it("não exige metragem e inclui bairro alternativo", () => {
    const message = quoteMessage({
      ...quote,
      area: "",
      neighborhood: "Outro",
      otherNeighborhood: "Jardim Camburi",
      extras: [],
    });
    expect(message).not.toContain("Metragem:");
    expect(message).toContain("Bairro/cidade: Jardim Camburi");
    expect(message).toContain("Extras: Nenhum");
  });
  it("mantém o horário confirmado de segunda a sábado", () => {
    expect(business.hours).toBe("Segunda a sábado, 7h às 18h");
  });
  it("a equipe fornece os produtos de limpeza", () => {
    expect(business.cleaningProductsProvider).toBe("team");
  });
});
