import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import before from "@/assets/before.asset.json";
import after from "@/assets/after.asset.json";

function Comparison({ detail = false }: { detail?: boolean }) {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  return (
    <div className={`comparison ${detail ? "comparison-detail" : ""}`} ref={frame}>
      <img
        src={after.url}
        alt={
          detail
            ? "Detalhe do piso limpo, imagem ilustrativa"
            : "Cozinha após a limpeza, imagem ilustrativa"
        }
        loading="lazy"
      />
      <img
        className="comparison-before"
        src={before.url}
        alt="Mesmo ambiente antes da limpeza, imagem ilustrativa"
        loading="lazy"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <span className="comparison-label before-label">ANTES</span>
      <span className="comparison-label after-label">DEPOIS</span>
      <div className="comparison-divider" style={{ left: `${position}%` }}>
        <span>
          <ChevronsLeftRight />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={detail ? "Comparar detalhes antes e depois" : "Comparar cozinha antes e depois"}
      />
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section className="section-space results-section">
      <div className="site-container">
        <div className="section-heading centered reveal">
          <span className="eyebrow">MAIS DO QUE LIMPAR. TRANSFORMAR.</span>
          <h2>
            O resultado fala <span className="script-text">por si.</span>
          </h2>
          <p>O cuidado aparece em cada detalhe.</p>
        </div>
        <div className="comparison-grid">
          <div className="reveal">
            <Comparison />
            <h3>
              Do jeito que fica. <span>Do jeito que merece.</span>
            </h3>
          </div>
          <div className="reveal">
            <Comparison detail />
            <h3>
              Detalhes que fazem. <span>Toda a diferença.</span>
            </h3>
          </div>
        </div>
        <p className="illustration-note">Comparações ilustrativas.</p>
      </div>
    </section>
  );
}
