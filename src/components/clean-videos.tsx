import { ArrowUpRight, MapPin, Play, Video } from "lucide-react";
import { cleanVideos } from "@/lib/clean-videos";
import { business } from "@/lib/clean-business";

export function CleanVideos() {
  return (
    <section id="videos" className="section-space videos-section" aria-labelledby="videos-title">
      <div className="site-container">
        <div className="section-heading centered reveal">
          <span className="eyebrow">BASTIDORES DE UM TRABALHO BEM-FEITO</span>
          <h2 id="videos-title">
            A Limpa Clean <span className="script-text">em ação.</span>
          </h2>
          <p>Veja um pouco do cuidado e do capricho que colocamos em cada atendimento.</p>
        </div>

        <div className="videos-grid">
          {cleanVideos.map((video, index) => (
            <article
              className={`video-card reveal${video.src ? " video-card-ready" : " video-card-placeholder"}`}
              key={video.title}
            >
              {video.src ? (
                <video
                  className="clean-video"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                  Seu navegador não consegue reproduzir este vídeo.
                </video>
              ) : (
                <div
                  className="video-placeholder"
                  role="img"
                  aria-label="Espaço reservado para adicionar o segundo vídeo"
                >
                  <span className="video-placeholder-icon">
                    <Video aria-hidden="true" />
                  </span>
                  <strong>Adicionar vídeo {String(index + 1).padStart(2, "0")}</strong>
                  <small>O próximo vídeo real pode ser colocado aqui pelo Lovable.</small>
                  <span className="video-placeholder-action">
                    <Play aria-hidden="true" /> Espaço reservado
                  </span>
                </div>
              )}
              <div className="video-card-copy">
                <div>
                  <span className="video-card-label">
                    Vídeo {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
                {video.src && (
                  <a
                    href={business.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ver a Limpa Clean no Google Maps"
                  >
                    <MapPin aria-hidden="true" />
                    Google Maps
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
