import { useState } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { gallery } from "@/lib/gallery";
import { business } from "@/lib/clean-business";

export function CleanGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : gallery[selected];
  return (
    <section id="galeria" className="section-space gallery-section">
      <div className="site-container">
        <div className="section-heading gallery-heading reveal">
          <div>
            <span className="eyebrow">CAPRICHO QUE DÁ PARA VER</span>
            <h2>
              Nossos <span className="script-text">trabalhos</span>
            </h2>
            <p>Acompanhe no Instagram @mariarosimeirynevesde.</p>
          </div>
          <a
            className="instagram-handle"
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram />
            @mariarosimeirynevesde
            <ArrowUpRight />
          </a>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <Button
              key={item.src}
              variant="ghost"
              className="gallery-photo reveal"
              onClick={() => setSelected(index)}
              aria-label={`Abrir foto: ${item.legenda}`}
            >
              <img src={item.src} alt={item.legenda} loading="lazy" />
              <span className="gallery-overlay">
                <Instagram />
                <span>{item.legenda}</span>
                <ArrowUpRight />
              </span>
            </Button>
          ))}
        </div>
        <div className="gallery-bottom">
          <span>Ambientes ilustrativos. Em breve, fotos reais dos nossos trabalhos.</span>
          <Button variant="heroOutline" size="cta" asChild>
            <a href={business.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram />
              Seguir no Instagram
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        <Dialog
          open={photo !== undefined}
          onOpenChange={(open) => {
            if (!open) setSelected(null);
          }}
        >
          <DialogContent className="photo-lightbox">
            {photo && (
              <>
                <DialogTitle>{photo.legenda}</DialogTitle>
                <img src={photo.src} alt={photo.legenda} />
                <DialogDescription>
                  Imagem ilustrativa de ambiente e cuidado profissional.
                </DialogDescription>
                <Button variant="whatsapp" size="cta" asChild>
                  <a href={photo.link} target="_blank" rel="noopener noreferrer">
                    <Instagram />
                    Ver no Instagram
                    <ArrowUpRight />
                  </a>
                </Button>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
