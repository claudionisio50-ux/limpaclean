import { business } from "./clean-business";

// Substitua cada `src` pela URL ou caminho da foto real no Lovable.
// Os links abaixo ficam como referência para abrir cada mídia no Google Maps.
const googlePhotoLinks = [
  "https://maps.app.goo.gl/xoquiwhAyLosPi8z5",
  "https://maps.app.goo.gl/H1KuYhKHY6e3dmfb6",
  "https://maps.app.goo.gl/URZgmJfxodb4hbV17",
  "https://maps.app.goo.gl/3bj3iJcB5C33rfiPA",
  "https://maps.app.goo.gl/MHxgStcpbyV6T6b76",
  "https://maps.app.goo.gl/sg9AQ59Lo1Au2FTg6",
];

export const gallery = [
  { src: "", legenda: "Foto real de um trabalho pós-obra", link: googlePhotoLinks[0] },
  { src: "", legenda: "Ambiente residencial higienizado", link: googlePhotoLinks[1] },
  { src: "", legenda: "Detalhes do acabamento", link: googlePhotoLinks[2] },
  { src: "", legenda: "Cozinha ou área gourmet renovada", link: googlePhotoLinks[3] },
  { src: "", legenda: "Vidros, janelas e esquadrias", link: googlePhotoLinks[4] },
  { src: "", legenda: "Resultado final da limpeza", link: googlePhotoLinks[5] },
];

export const galleryProfileLink = business.maps;
