import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { gallery, galleryProfileLink } from "@/lib/gallery";

export function CleanGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : (gallery[selectedIndex] ?? null);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + gallery.length) % gallery.length,
    );
  };
  const showNext = () => {
    setSelectedIndex((current) => (current === null ? null : (current + 1) % gallery.length));
  };

  return (
    <section id="galeria" className="section-space gallery-section" aria-labelledby="gallery-title">
      <div className="site-container">
        <div className="section-heading gallery-heading reveal">
          <div>
            <span className="eyebrow">CAPRICHO QUE DÁ PARA VER</span>
            <h2 id="gallery-title">
              Nossos <span className="script-text">trabalhos</span>
            </h2>
            <p>
              Texturas, brilho e cuidado em uma seleção de detalhes que valorizam cada ambiente.
            </p>
          </div>
          <a
            className="instagram-handle gallery-google-link"
            href={galleryProfileLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin aria-hidden="true" />
            Ver no Google Maps
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="magazine-issue reveal" aria-hidden="true">
          <span>PORTFÓLIO LIMPA CLEAN</span>
          <span>EDIÇÃO 01 · SERRA & VITÓRIA</span>
        </div>

        <div className="magazine-grid">
          {gallery.map((item, index) => (
            <article
              key={item.src}
              className={`magazine-card magazine-card--${item.layout} reveal`}
            >
              <button
                type="button"
                className="magazine-media"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ampliar imagem: ${item.legenda}`}
              >
                <img
                  src={item.src}
                  alt={item.legenda}
                  loading="lazy"
                  width={item.width}
                  height={item.height}
                />
                <span className="magazine-expand" aria-hidden="true">
                  <Expand />
                  Ampliar
                </span>
              </button>
              <div className="magazine-caption">
                <span className="magazine-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <span className="magazine-category">{item.categoria}</span>
                  <h3>{item.legenda}</h3>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </article>
          ))}

          <aside className="magazine-quote reveal">
            <Sparkles aria-hidden="true" />
            <p>A beleza mora nos <em>detalhes.</em></p>
            <span>
              Do piso aos vidros, o cuidado com cada superfície devolve leveza e revela o melhor do
              ambiente.
            </span>
          </aside>
        </div>

        <div className="gallery-bottom">
          <span>Limpeza e higienização com atenção a cada acabamento.</span>
          <Button variant="heroOutline" size="cta" asChild>
            <a href={galleryProfileLink} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              Ver avaliações no Google
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent className="magazine-lightbox">
          {selected && selectedIndex !== null && (
            <>
              <div className="magazine-lightbox-heading">
                <span>
                  {String(selectedIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                </span>
                <DialogTitle>{selected.legenda}</DialogTitle>
                <DialogDescription>{selected.categoria}</DialogDescription>
              </div>
              <img
                src={selected.src}
                alt={selected.legenda}
                width={selected.width}
                height={selected.height}
              />
              <div className="magazine-lightbox-controls">
                <Button type="button" variant="heroOutline" onClick={showPrevious}>
                  <ChevronLeft aria-hidden="true" />
                  Anterior
                </Button>
                <Button type="button" variant="heroOutline" onClick={showNext}>
                  Próxima
                  <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
