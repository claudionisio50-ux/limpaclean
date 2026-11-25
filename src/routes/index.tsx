import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Clock3,
  Droplets,
  House,
  Instagram,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Star,
  Truck,
  UserRound,
  Wind,
  X,
  PanelsTopLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/quote-form";
import { BeforeAfter } from "@/components/before-after";
import { CleanGallery } from "@/components/clean-gallery";
import { business, whatsappUrl } from "@/lib/clean-business";

const title = "Limpa Clean | Limpeza Pós-Obra e Residencial na Serra e Vitória/ES";
const description =
  "Limpa Clean – higienização e limpeza profissional na Serra/ES. Pós-obra, pós-reforma, residencial e preparação para mudança em Laranjeiras, Jacaraípe, Cidade Pomar e Vitória. Agende pelo WhatsApp.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          additionalType: "https://schema.org/HouseCleaning",
          name: business.name,
          description,
          telephone: ["+5527999024750", "+5527996234108"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "R. Pinha, Cidade Pomar",
            addressLocality: "Serra",
            addressRegion: "ES",
            postalCode: "29169-674",
            addressCountry: "BR",
          },
          areaServed: [
            { "@type": "City", name: "Serra" },
            { "@type": "City", name: "Vitória" },
          ],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "07:00",
            closes: "18:00",
          },
          sameAs: [business.instagram],
          hasMap: business.maps,
        }),
      },
    ],
  }),
  component: Index,
});
const navigation = [
  { label: "Serviços", id: "servicos" },
  { label: "Orçamento", id: "orcamento" },
  { label: "Galeria", id: "galeria" },
  { label: "Como funciona", id: "como-funciona" },
  { label: "Depoimentos", id: "depoimentos" },
  { label: "Contato", id: "contato" },
];
const services = [
  {
    icon: Building2,
    title: "Pós-obra e pós-reforma",
    text: "Adeus ao pó fino, respingos de tinta, cimento e massa. Olá, imóvel renovado!",
  },
  {
    icon: House,
    title: "Casas, apartamentos e áreas gourmet",
    text: "Limpeza completa e detalhada para você aproveitar cada espaço do seu lar.",
  },
  {
    icon: Leaf,
    title: "Ambientes internos e externos",
    text: "Cuidado com varandas, quintais, garagens e fachadas de vidro.",
  },
  {
    icon: Truck,
    title: "Preparação para mudança",
    text: "Tudo pronto para entregar as chaves ou receber sua família com carinho.",
  },
  {
    icon: SprayCan,
    title: "Limpeza residencial do dia a dia",
    text: "Mais leveza na rotina, com um lar sempre limpo, cheiroso e acolhedor.",
  },
  {
    icon: PanelsTopLeft,
    title: "Vidros, janelas e esquadrias",
    text: "Transparência, brilho e cuidado. Um novo olhar para seus ambientes.",
  },
];
const faqs = [
  [
    "Preciso fornecer os produtos de limpeza?",
    business.cleaningProductsProvider === "team"
      ? "Não. Nossa equipe leva os produtos de limpeza para cuidar do seu imóvel com capricho."
      : "Consulte a equipe sobre os produtos de limpeza antes do atendimento.",
  ],
  [
    "Quanto tempo leva uma limpeza pós-obra?",
    "Depende do tamanho do imóvel e do nível de sujeira; informamos o prazo junto com o orçamento.",
  ],
  [
    "Quais bairros vocês atendem?",
    "Toda a Serra e Vitória. Consulte outras regiões pelo WhatsApp.",
  ],
  ["Atendem em condomínio?", "Sim, basta liberar a entrada na portaria."],
  [
    "Como faço para agendar?",
    "Pelo WhatsApp ou pelo simulador de orçamento. Nossa equipe confirma o valor e a disponibilidade do horário com você.",
  ],
];
function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Limpa Clean, início">
      <span className="brand-mark" aria-hidden="true">
        <House className="brand-house" />
        <Leaf className="brand-leaf" />
      </span>
      <span className="brand-text">
        <strong>
          Limpa <span>Clean</span>
        </strong>
        <small>HIGIENIZAÇÃO E LIMPEZA</small>
      </span>
    </a>
  );
}
function WhatsAppButton({
  children = "Agende seu horário",
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Button variant="whatsapp" size="cta" className={className} asChild>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);
  return (
    <>
      <div id="inicio" className="topbar">
        <div className="site-container">
          <span>
            <MapPin />
            Cuidando de lares na Serra e em Vitória/ES
          </span>
          <span className="topbar-hours">
            <Clock3 />
            {business.hours}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <WhatsAppButton className="header-cta" />
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Menu do celular">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <WhatsAppButton className="mobile-nav-cta" />
          </nav>
        )}
      </header>
      <main>
        <section className="hero">
          <div className="site-container hero-content">
            <span className="hero-location">
              <MapPin />
              SERRA E VITÓRIA / ES
            </span>
            <p className="hero-kicker">Minha excelência na limpeza</p>
            <h1>
              <span className="script-text">agora também</span>na sua{" "}
              <span className="obra">OBRA!</span>
            </h1>
            <p className="hero-description">
              Uma residência de alto padrão merece uma limpeza profissional à altura. Limpeza
              residencial, pós-obra e higienização na Serra e em Vitória.
            </p>
            <div className="hero-actions">
              <Button variant="whatsapp" size="cta" asChild>
                <a href="#orcamento">
                  <CalendarDays />
                  Fazer orçamento
                  <ArrowUpRight />
                </a>
              </Button>
              <Button variant="heroOutline" size="cta" asChild>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Chamar no WhatsApp
                </a>
              </Button>
            </div>
            <div className="hero-proof">
              <a href={business.maps} target="_blank" rel="noopener noreferrer">
                <span className="hero-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} />
                  ))}
                </span>
                Avaliação 5,0 no Google
              </a>
              <span>
                <MapPin />
                Atendimento na Serra e Vitória
              </span>
            </div>
          </div>
          <div className="hero-figure">
            <div className="hero-blob" aria-hidden="true">
              <span className="spark spark-1">✦</span>
              <span className="spark spark-2">✦</span>
              <span className="spark spark-3">✦</span>
            </div>
            {business.teamPhoto ? (
              <img
                className="hero-cutout"
                src={business.teamPhoto}
                alt="Rosimary e equipe Limpa Clean"
                fetchPriority="high"
              />
            ) : (
              <div className="hero-cutout hero-placeholder" role="img" aria-label="Espaço para a foto da equipe">
                <UserRound />
                <UserRound />
                <small>Foto da equipe (PNG recortado)</small>
              </div>
            )}
            <div className="hero-badge">
              Seu imóvel limpo, <span>cheiroso</span> e renovado!
              <svg viewBox="0 0 120 12" aria-hidden="true">
                <path d="M2 8 Q60 -2 118 8" />
              </svg>
            </div>
          </div>
          <div className="hero-wave" aria-hidden="true" />
        </section>
        <div className="trust-strip">
          <div className="site-container trust-items">
            <div>
              <ShieldCheck />
              Mais saúde para sua família
            </div>
            <div>
              <Leaf />
              Ambiente limpo, saudável e seguro
            </div>
            <div>
              <Sparkles />
              Qualidade e confiança
            </div>
          </div>
        </div>
        <section id="servicos" className="section-space services-section">
          <div className="site-container">
            <div className="section-heading service-heading reveal">
              <div>
                <span className="eyebrow">LIMPEZA DE VERDADE, DO CHÃO AO TETO</span>
                <h2>
                  Ideal para o seu <span className="script-text">imóvel.</span>
                </h2>
              </div>
              <p>
                De uma nova obra ao cuidado do dia a dia.
                <br />
                Temos a limpeza certa para cada momento.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card reveal" key={service.title}>
                  <div className="service-icon">
                    <service.icon />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Button variant="service" asChild>
                    <a
                      href={whatsappUrl(
                        `Olá, Limpa Clean! Gostaria de um orçamento para ${service.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Quero este serviço
                      <ArrowUpRight />
                    </a>
                  </Button>
                </article>
              ))}
            </div>
            <div className="benefits reveal">
              {[
                { icon: Droplets, label: "Remove sujeiras" },
                { icon: ShieldCheck, label: "Elimina ácaros" },
                { icon: Wind, label: "Secagem rápida" },
                { icon: House, label: "Atendimento residencial" },
              ].map((item) => (
                <div key={item.label}>
                  <span>
                    <item.icon />
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </section>
        <QuoteForm />
        <BeforeAfter />
        <CleanGallery />
        <section id="como-funciona" className="section-space">
          <div className="site-container">
            <div className="section-heading centered reveal">
              <span className="eyebrow">SIMPLES DO COMEÇO AO FIM</span>
              <h2>
                Você agenda. A gente <span className="script-text">cuida.</span>
              </h2>
              <p>Seu imóvel renovado em quatro passos.</p>
            </div>
            <div className="steps-grid">
              {[
                {
                  title: "Conte o que precisa",
                  text: "Mande uma mensagem ou preencha nosso orçamento.",
                },
                {
                  title: "Combine seu horário",
                  text: "Receba o valor e escolha o melhor dia para a limpeza.",
                },
                {
                  title: "Deixe com a gente",
                  text: "Rosimary e a equipe cuidam de tudo com muito capricho.",
                },
                {
                  title: "Aproveite seu imóvel",
                  text: "Confira cada detalhe e sinta seu lar limpo, cheiroso e renovado.",
                },
              ].map((step, index) => (
                <div className="step reveal" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="depoimentos" className="section-space reviews-section">
          <div className="site-container">
            <div className="section-heading centered reveal">
              <span className="eyebrow">CONFIANÇA QUE SE CONSTRÓI COM CUIDADO</span>
              <h2>
                Quem recebe esse cuidado, <span className="script-text">sente.</span>
              </h2>
              <p>Um espaço para as histórias dos nossos clientes.</p>
            </div>
            <div className="reviews-grid">
              {["Laranjeiras", "Jacaraípe", "Cidade Pomar"].map((neighborhood) => (
                <article className="review-card reveal" key={neighborhood}>
                  <div className="review-stars" aria-label="5 estrelas ilustrativas">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} />
                    ))}
                  </div>
                  <blockquote>“[depoimento de cliente]”</blockquote>
                  <div className="review-person">
                    <span className="review-avatar">
                      <UserRound size={17} />
                    </span>
                    <div>
                      <strong>[Nome do cliente]</strong>
                      <small>{neighborhood}, Serra/ES</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="review-note">Depoimentos ilustrativos, aguardando avaliações reais.</p>
            <div className="section-button">
              <Button variant="heroOutline" size="cta" asChild>
                <a href={business.maps} target="_blank" rel="noopener noreferrer">
                  <Star />
                  Ver avaliações no Google
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="section-space">
          <div className="site-container faq-layout">
            <div className="faq-intro reveal">
              <span className="eyebrow">PODE PERGUNTAR</span>
              <h2>
                Suas dúvidas,
                <br />
                <span className="script-text">sem complicação.</span>
              </h2>
              <p>
                A gente quer que você se sinta à vontade do primeiro contato até o último detalhe.
              </p>
              <WhatsAppButton>Ainda tem dúvidas? Fale conosco</WhatsAppButton>
            </div>
            <div className="faq-list reveal">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <Plus />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="final-call">
          <div className="site-container">
            <div>
              <span className="eyebrow">UM LAR RENOVADO COMEÇA AQUI</span>
              <h2>
                Agende seu <span>horário!</span>
              </h2>
            </div>
            <div className="final-phones">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                <span>
                  <small>FALE COM ROSIMARY</small>(27) 99902-4750
                </span>
              </a>
              <a
                href={whatsappUrl(undefined, business.secondPhone)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                <span>
                  <small>FALE COM A EQUIPE</small>(27) 99623-4108
                </span>
              </a>
            </div>
          </div>
        </section>
        <section id="contato" className="section-space">
          <div className="site-container contact-layout">
            <div className="contact-info reveal">
              <span className="eyebrow">PERTINHO DE VOCÊ</span>
              <h2>
                Vamos <span className="script-text">conversar?</span>
              </h2>
              <p>
                Será um prazer cuidar do seu imóvel. Entre em contato e conte com a Limpa Clean.
              </p>
              <div className="contact-lines">
                <a
                  className="contact-line"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle />
                  <div>
                    <strong>(27) 99902-4750</strong>
                    <span>Rosimary Diarista</span>
                  </div>
                </a>
                <a
                  className="contact-line"
                  href={whatsappUrl(undefined, business.secondPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle />
                  <div>
                    <strong>(27) 99623-4108</strong>
                    <span>Equipe Limpa Clean</span>
                  </div>
                </a>
                <a
                  className="contact-line"
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram />
                  <div>
                    <strong>@rosimarylimpeza20f</strong>
                    <span>Acompanhe nossos trabalhos</span>
                  </div>
                </a>
                <a
                  className="contact-line"
                  href={business.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin />
                  <div>
                    <strong>R. Pinha, Cidade Pomar</strong>
                    <span>
                      Serra – ES, 29169-674
                      <br />
                      Atendemos Serra e Vitória/ES
                    </span>
                  </div>
                </a>
                <div className="contact-line">
                  <Clock3 />
                  <div>
                    <strong>{business.hours}</strong>
                    <span>Agendamento pelo WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
            <iframe
              className="contact-map reveal"
              title="Localização da Limpa Clean em Cidade Pomar, Serra ES"
              src="https://maps.google.com/maps?q=R.%20Pinha%2C%20Cidade%20Pomar%2C%20Serra%20ES&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="site-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Brand />
              <p className="footer-slogan">Seu imóvel limpo, cheiroso e renovado!</p>
            </div>
            <div>
              <h4>Explore</h4>
              <div className="footer-links">
                {navigation.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4>Fale com a gente</h4>
              <div className="footer-links">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  (27) 99902-4750
                </a>
                <a
                  href={whatsappUrl(undefined, business.secondPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (27) 99623-4108
                </a>
                <a href={business.instagram} target="_blank" rel="noopener noreferrer">
                  @rosimarylimpeza20f
                </a>
              </div>
            </div>
            <div className="footer-location">
              <h4>Onde estamos</h4>
              <p className="footer-info">
                R. Pinha, Cidade Pomar
                <br />
                Serra – ES, 29169-674
                <br />
                {business.hours}
                <br />
                Atendemos Serra e Vitória/ES
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Limpa Clean – Higienização e Limpeza. Todos os direitos reservados.</span>
            <span>Feito com cuidado, como a nossa limpeza. ✦</span>
          </div>
        </div>
      </footer>
      <Button variant="whatsapp" size="icon" className="floating-whatsapp" asChild>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Limpa Clean no WhatsApp"
          title="Falar no WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
