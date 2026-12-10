import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Armchair,
  BedDouble,
  Building2,
  CarFront,
  Check,
  Clock3,
  Droplets,
  Facebook,
  House,
  Instagram,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Sofa,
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
import { CleanVideos } from "@/components/clean-videos";
import { business, whatsappUrl } from "@/lib/clean-business";
import apartmentAsset from "@/assets/serra-apartment.asset.json";
import limpaCleanLogo from "@/assets/limpa-clean-logo-premium-clean.png";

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
          telephone: ["+5527999451591"],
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
          sameAs: [business.instagram, business.facebook],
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
  { label: "Vídeos", id: "videos" },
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
const packages = [
  {
    name: "Standard",
    price: "R$ 390",
    features: [
      "1 ou 2 profissionais",
      "4 horas de limpeza",
      "Limpeza geral da casa/apartamento",
      "Banheiro e cozinha",
    ],
  },
  {
    name: "Premium",
    price: "R$ 550",
    note: "Economize R$ 140 em relação a 6 horas no pacote personalizado",
    featured: true,
    features: [
      "2 profissionais",
      "6 horas de limpeza",
      "Limpeza geral da casa/apartamento",
      "Banheiro e cozinha",
      "Janelas e portas",
    ],
  },
  {
    name: "Personalizado",
    price: "R$ 115 por hora",
    features: ["2 profissionais", "Visita adaptada à sua necessidade", "Foco nas suas prioridades"],
  },
];
const specializedServices = [
  {
    icon: Sofa,
    title: "Sofás",
    text: "Higienização profunda para remover sujeiras, odores e ácaros dos estofados.",
  },
  {
    icon: Armchair,
    title: "Poltronas",
    text: "Cuidado especial para renovar tecidos e preservar o conforto do seu estofado.",
  },
  {
    icon: BedDouble,
    title: "Colchões",
    text: "Limpeza cuidadosa para ajudar a eliminar ácaros e melhorar a qualidade do descanso.",
  },
  {
    icon: CarFront,
    title: "Automotivo",
    text: "Higienização interna de bancos, carpetes e estofados do seu veículo.",
  },
];
const testimonials = [
  {
    name: "Franciel Trindade",
    text: "Uma pessoa bacana que atende a gente bem, faz o seu serviço com eficiência, muito atenciosa.",
    google: true,
  },
  {
    name: "Gislane Fagundes",
    text: "O serviço é excelente, mais limpo impossível, profissional super atenciosa e prestativa 👏🏽👏🏽",
    google: true,
  },
  {
    name: "Rosana Neves",
    text: "Perfeita, uma ótima profissional, super indico.",
    google: true,
  },
  {
    name: "Cliente da Limpa Clean",
    text: "Trabalho impecável, super indico eles, ótimo profissional, e entrega o que faz.",
    google: false,
  },
  {
    name: "Cliente da Limpa Clean",
    text: "Perfeita em cada detalhe 👏🏻👏🏻👏🏻👏🏻",
    google: false,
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
      <img className="brand-logo" src={limpaCleanLogo} alt="Limpa Clean — Higienização e Limpeza" />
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
  const [headerSolid, setHeaderSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setHeaderSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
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
      <header
        className={`site-header editorial-header${headerSolid || menuOpen ? " is-solid" : ""}`}
      >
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
        <section id="inicio" className="editorial-hero">
          <img
            className="editorial-image"
            src={apartmentAsset.url}
            alt="Apartamento vazio e impecável com piso brilhante e vista panorâmica inspirada na orla da Serra e no Mestre Álvaro, imagem gerada por IA"
            fetchPriority="high"
            width={1672}
            height={940}
          />
          <div className="editorial-wash" aria-hidden="true" />
          <div className="site-container editorial-content">
            <div className="editorial-copy">
              <p className="editorial-eyebrow">
                LIMPA CLEAN · PÓS-OBRA E HIGIENIZAÇÃO · SERRA E VITÓRIA/ES
              </p>
              <h1>
                <span>Sua obra termina.</span>
                <em>
                  A nossa entrega
                  <br />
                  começa.
                </em>
              </h1>
              <p className="editorial-description">
                Limpeza pós-obra, residencial e higienização para casas, apartamentos e áreas
                gourmet na Serra e em Vitória. Seu imóvel limpo, cheiroso e renovado.
              </p>
              <div className="editorial-actions">
                <Button variant="editorialPrimary" size="cta" asChild>
                  <a href="#orcamento">
                    Solicitar orçamento <ArrowRight />
                  </a>
                </Button>
                <Button variant="editorialOutline" size="cta" asChild>
                  <a
                    href={whatsappUrl("Olá, Limpa Clean! Gostaria de um orçamento.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle /> Falar no WhatsApp
                  </a>
                </Button>
              </div>
              <ul className="editorial-assurances">
                <li>
                  <Check /> Vistoria antes do serviço
                </li>
                <li>
                  <Check /> Equipe uniformizada
                </li>
                <li>
                  <Check /> Garantia de retoque
                </li>
              </ul>
            </div>
          </div>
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
        <section className="specialized-section section-space">
          <div className="site-container">
            <div className="section-heading centered specialized-heading reveal">
              <span className="eyebrow">HIGIENIZAÇÃO ESPECIALIZADA</span>
              <h2>Mais cuidado para o que faz parte da sua rotina.</h2>
              <p>
                Também renovamos estofados, colchões e interiores automotivos com cuidado e técnica.
              </p>
            </div>
            <div className="specialized-grid">
              {specializedServices.map((service) => (
                <article className="specialized-card reveal" key={service.title}>
                  <div className="specialized-icon">
                    <service.icon />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Button variant="service" asChild>
                    <a
                      href={whatsappUrl(
                        `Olá, Limpa Clean! Gostaria de um orçamento para higienização de ${service.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Solicitar orçamento <ArrowUpRight />
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="pacotes" className="packages-section section-space">
          <div className="site-container">
            <div className="section-heading centered packages-heading reveal">
              <span className="eyebrow">NOSSOS PACOTES</span>
              <h2>Escolha o pacote ideal para você</h2>
              <p>Preços claros, equipe treinada e resultado garantido.</p>
            </div>
            <div className="package-grid">
              {packages.map((pkg) => (
                <article
                  className={`package-card reveal${pkg.featured ? " package-card-featured" : ""}`}
                  key={pkg.name}
                >
                  {pkg.featured && <span className="package-badge">Mais completo</span>}
                  <div className="package-card-top">
                    <span className="package-label">Pacote</span>
                    <h3>{pkg.name}</h3>
                  </div>
                  <div className="package-price">{pkg.price}</div>
                  {pkg.note && <p className="package-note">{pkg.note}</p>}
                  <ul className="package-features">
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <Check /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="whatsapp" size="cta" className="package-cta" asChild>
                    <a
                      href={whatsappUrl(`Olá! Quero contratar o Pacote ${pkg.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Contratar este pacote
                      <ArrowUpRight />
                    </a>
                  </Button>
                </article>
              ))}
            </div>
            <p className="packages-disclaimer">
              Valores sujeitos a confirmação após avaliação do imóvel.
            </p>
          </div>
        </section>
        <QuoteForm />
        <BeforeAfter />
        <CleanGallery />
        <CleanVideos />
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
              <p>O cuidado da Limpa Clean nas palavras de quem já conhece.</p>
            </div>
            <div className="reviews-grid">
              {testimonials.map((review) => (
                <article className="review-card reveal" key={review.text}>
                  {review.google && (
                    <div className="review-stars" aria-label="5 de 5 estrelas">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} aria-hidden="true" />
                      ))}
                    </div>
                  )}
                  <blockquote>“{review.text}”</blockquote>
                  <div className="review-person">
                    <span className="review-avatar" aria-hidden="true">
                      {review.google ? review.name.charAt(0) : <UserRound size={17} />}
                    </span>
                    <div>
                      <strong>{review.name}</strong>
                      <small>
                        {review.google ? "Avaliação no Google" : "Depoimento de cliente"}
                      </small>
                    </div>
                  </div>
                </article>
              ))}
            </div>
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
                  <small>FALE COM ROSIMARY</small>(27) 99945-1591
                </span>
              </a>
              <a
                href={whatsappUrl(undefined, business.secondPhone)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                <span>
                  <small>FALE COM A EQUIPE</small>(27) 99945-1591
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
                    <strong>(27) 99945-1591</strong>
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
                    <strong>(27) 99945-1591</strong>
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
                    <strong>@mariarosimeirynevesde</strong>
                    <span>Acompanhe nossos trabalhos</span>
                  </div>
                </a>
                <a
                  className="contact-line"
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook />
                  <div>
                    <strong>Facebook</strong>
                    <span>Acompanhe a Limpa Clean</span>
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
                  (27) 99945-1591
                </a>
                <a
                  href={whatsappUrl(undefined, business.secondPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (27) 99945-1591
                </a>
                <a href={business.instagram} target="_blank" rel="noopener noreferrer">
                  @mariarosimeirynevesde
                </a>
                <a href={business.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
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
      <Button variant="editorialPrimary" size="icon" className="floating-whatsapp" asChild>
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
