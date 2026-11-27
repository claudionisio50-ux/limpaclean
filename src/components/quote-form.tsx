import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  extraOptions,
  neighborhoods,
  postWorkEstimate,
  propertyOptions,
  quoteMessage,
  serviceOptions,
  whatsappUrl,
  type Quote,
} from "@/lib/clean-business";

const initialQuote: Quote = {
  service: "Pós-obra",
  duration: "1 dia",
  property: "Casa",
  rooms: "2",
  bathrooms: "1",
  area: "",
  dirt: "Médio",
  extras: [],
  neighborhood: "Laranjeiras",
  otherNeighborhood: "",
  date: "",
  name: "",
};

export function QuoteForm() {
  const [quote, setQuote] = useState(initialQuote);
  const [sent, setSent] = useState(false);
  const isPostWork = quote.service === "Pós-obra";
  const postWorkPrice = isPostWork ? postWorkEstimate(quote.duration) : null;
  const update = (key: keyof Quote, value: string) => {
    setQuote((q) => ({
      ...q,
      [key]: value,
      ...(key === "service" ? { duration: value === "Pós-obra" ? "1 dia" : "4 horas" } : {}),
    }));
    setSent(false);
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappUrl(quoteMessage(quote)), "_blank", "noopener,noreferrer");
    setSent(true);
  }
  function selectField(label: string, key: keyof Quote, options: string[]) {
    return (
      <label className="form-field">
        <span>{label}</span>
        <select value={String(quote[key])} onChange={(e) => update(key, e.target.value)}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section id="orcamento" className="quote-section section-space">
      <div className="site-container quote-layout">
        <div className="quote-intro reveal">
          <span className="eyebrow">SEU LAR MERECE ESSE CUIDADO</span>
          <h2>
            Uma limpeza sob medida.
            <br />
            <span className="script-text">Um novo começo.</span>
          </h2>
          <p>
            Conte um pouquinho sobre seu imóvel. Rosimary e a equipe preparam um orçamento especial
            para você.
          </p>
          <ul className="quote-promises">
            <li>
              <Check />
              Orçamento sem compromisso
            </li>
            <li>
              <Check />
              Atendimento direto com a equipe
            </li>
            <li>
              <Check />O cuidado que seu imóvel merece
            </li>
          </ul>
          <div className="quote-contact">
            <MessageCircle />
            <div>
              <strong>Prefere conversar?</strong>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                Fale com a gente no WhatsApp <ArrowUpRight />
              </a>
            </div>
          </div>
          <span className="large-sparkle" aria-hidden="true">
            ✦
          </span>
        </div>
        <form className="quote-form reveal" onSubmit={submit}>
          <div className="form-heading">
            <div>
              <span className="eyebrow">RÁPIDO E SEM COMPROMISSO</span>
              <h3>Vamos cuidar do seu imóvel?</h3>
            </div>
            <ShieldCheck />
          </div>
          <div className="form-grid">
            <label className="form-field">
              <span>Tipo de serviço</span>
              <select value={quote.service} onChange={(e) => update("service", e.target.value)}>
                {serviceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            {selectField(
              isPostWork ? "Quantidade de dias" : "Duração do serviço",
              "duration",
              isPostWork
                ? [...Array.from({ length: 10 }, (_, index) => `${index + 1} ${index === 0 ? "dia" : "dias"}`), "Mais de 10 dias"]
                : ["4 horas", "6 horas", "8 horas"],
            )}
            {selectField("Tipo de imóvel", "property", propertyOptions)}
            {selectField("Quartos", "rooms", ["1", "2", "3", "4+"])}
            {selectField("Banheiros", "bathrooms", ["1", "2", "3+"])}
            <label className="form-field">
              <span>
                Metragem em m² <small>(opcional)</small>
              </span>
              <input
                type="number"
                min="1"
                max="100000"
                placeholder="Ex.: 80"
                value={quote.area}
                onChange={(e) => update("area", e.target.value)}
              />
            </label>
            {selectField("Nível de sujeira", "dirt", ["Leve", "Médio", "Pesado"])}
            <fieldset className="form-extras">
              <legend>O que mais precisa de cuidado?</legend>
              <div>
                {extraOptions.map((extra) => (
                  <label key={extra}>
                    <input
                      type="checkbox"
                      checked={quote.extras.includes(extra)}
                      onChange={(e) => {
                        setQuote((q) => ({
                          ...q,
                          extras: e.target.checked
                            ? [...q.extras, extra]
                            : q.extras.filter((x) => x !== extra),
                        }));
                        setSent(false);
                      }}
                    />
                    <span>{extra}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {selectField("Bairro / cidade", "neighborhood", neighborhoods)}
            <label className="form-field">
              <span>Data desejada</span>
              <input
                type="date"
                required
                value={quote.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </label>
            {quote.neighborhood === "Outro" && (
              <label className="form-field form-wide">
                <span>Qual bairro / cidade?</span>
                <input
                  required
                  value={quote.otherNeighborhood}
                  onChange={(e) => update("otherNeighborhood", e.target.value)}
                  placeholder="Informe seu bairro e cidade"
                />
              </label>
            )}
            <label className="form-field form-wide">
              <span>Seu nome</span>
              <input
                required
                minLength={2}
                maxLength={100}
                autoComplete="given-name"
                placeholder="Como podemos chamar você?"
                value={quote.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </label>
          </div>
          {isPostWork && (
            <div className="quote-estimate" role="status" aria-live="polite">
              <strong>{postWorkPrice ? `Valor estimado: ${postWorkPrice}` : "Orçamento sob consulta"}</strong>
              <span>Valor estimado. O orçamento final é confirmado após avaliação do imóvel.</span>
            </div>
          )}
          <Button variant="whatsapp" size="cta" className="form-submit" type="submit">
            <MessageCircle />
            {isPostWork ? "Solicitar orçamento pelo WhatsApp" : "Agendar meu horário pelo WhatsApp"}
            <ArrowUpRight />
          </Button>
          <p className="form-note">
            {isPostWork ? "Enviaremos a confirmação do valor pelo WhatsApp." : "Responderemos com o valor pelo WhatsApp em poucos minutos."}
          </p>
          {sent && (
            <p className="form-success" role="status">
              Seu orçamento está pronto no WhatsApp. Envie a mensagem para nossa equipe!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
