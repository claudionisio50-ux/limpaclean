import { business } from "./clean-business";
import woodFloor from "@/assets/piso-madeira.webp.asset.json";
import kitchenDetail from "@/assets/cozinha-inox.webp.asset.json";
import sinkDetail from "@/assets/pia-inox.webp.asset.json";
import glassDetail from "@/assets/vidros-esquadrias.webp.asset.json";
import porcelainFloor from "@/assets/piso-porcelanato.webp.asset.json";
import postWorkCampaign from "@/assets/limpa-clean-pos-obra.webp.asset.json";

export const gallery = [
  {
    src: woodFloor.url,
    legenda: "Piso de madeira renovado",
    categoria: "Pisos & acabamentos",
    layout: "feature",
    width: 1448,
    height: 1086,
  },
  {
    src: kitchenDetail.url,
    legenda: "Cozinha em cada detalhe",
    categoria: "Higienização",
    layout: "detail",
    width: 1536,
    height: 1024,
  },
  {
    src: sinkDetail.url,
    legenda: "Inox com brilho natural",
    categoria: "Cozinha",
    layout: "portrait",
    width: 792,
    height: 1280,
  },
  {
    src: glassDetail.url,
    legenda: "Vidros e esquadrias",
    categoria: "Detalhes",
    layout: "portrait",
    width: 790,
    height: 1280,
  },
  {
    src: postWorkCampaign.url,
    legenda: "Cuidado em cada etapa",
    categoria: "Limpa Clean",
    layout: "campaign",
    width: 928,
    height: 1152,
  },
  {
    src: porcelainFloor.url,
    legenda: "Piso limpo, ambiente leve",
    categoria: "Pós-obra",
    layout: "wide",
    width: 1448,
    height: 1086,
  },
] as const;

export const galleryProfileLink = business.maps;
