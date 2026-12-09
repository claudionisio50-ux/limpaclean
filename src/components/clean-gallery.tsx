import { ArrowUpRight, ImagePlus, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gallery, galleryProfileLink } from "@/lib/gallery";

export function CleanGallery() {
  return (
    <section id="galeria" className="section-space gallery-section" aria-labelledby="gallery-title">
      <div className="site-container">
        <div className="section-heading gallery-heading reveal">
          <div>
            <span className="eyebrow">CAPRICHO QUE DÁ PARA VER</span>
            <h2 id="gallery-title">
              Nossos <span className="script-text">trabalhos</span>
            </h2>
            <p>Em breve, esta galeria terá fotos reais dos serviços da Limpa Clean.</p>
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

        <div className="gallery-grid work-gallery-grid">
          {gallery.map((item, index) => (
            <a
              key={`${item.legenda}-${index}`}
              className={`gallery-photo reveal${item.src ? " gallery-photo-ready" : " gallery-placeholder"}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.legenda}. Abrir no Google Maps.`}
            >
              {item.src ? (
                <>
                  <img src={item.src} alt={item.legenda} loading="lazy" />
                  <span className="gallery-overlay">
                    <span>{item.legenda}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </>
              ) : (
                <span className="gallery-placeholder-content">
                  <ImagePlus aria-hidden="true" />
                  <strong>Adicionar foto {String(index + 1).padStart(2, "0")}</strong>
                  <small>{item.legenda}</small>
                  <span className="gallery-placeholder-link">
                    Abrir referência no Google <ArrowUpRight aria-hidden="true" />
                  </span>
                </span>
              )}
            </a>
          ))}
        </div>

        <div className="gallery-bottom">
          <span>
            As imagens podem ser inseridas depois diretamente no Lovable, substituindo cada espaço
            reservado.
          </span>
          <Button variant="heroOutline" size="cta" asChild>
            <a href={galleryProfileLink} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              Ver todas no Google
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
