import { describe, expect, it } from "vitest";
import { cleanVideos } from "./clean-videos";

describe("Vídeos da seção A Limpa Clean em ação", () => {
  it("tem dois cards com vídeo real, sem espaço reservado", () => {
    expect(cleanVideos).toHaveLength(2);
    expect(cleanVideos.every((video) => video.src.length > 0)).toBe(true);
  });

  it("usa o vídeo enviado pela equipe no segundo card", () => {
    expect(cleanVideos[1]?.src).toBe(
      "/__l5e/assets-v1/dd5152cf-2703-499f-b57a-c7a44c156804/limpa-clean-trabalho-02.mp4",
    );
  });
});
