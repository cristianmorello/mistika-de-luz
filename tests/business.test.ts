import { describe, expect, it } from "vitest";
import { filterProducts, products, whatsappLink } from "../src/lib/business";
import { isInstagramPost } from "../src/lib/instagram";

describe("Consultas y colección", () => {
  it("dirige una consulta con acentos al WhatsApp confirmado", () => {
    const url = new URL(whatsappLink("¿Qué carteras tienen?"));
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/5492976215391");
    expect(url.searchParams.get("text")).toBe("¿Qué carteras tienen?");
  });
  it("filtra por categoría y búsqueda sin distinguir mayúsculas", () => {
    expect(
      filterProducts("perfumes", "FRAGANCIAS").map((item) => item.id),
    ).toEqual(["fragancias"]);
    expect(filterProducts("todas", "   ")).toHaveLength(products.length);
    expect(filterProducts("carteras", "no-existe")).toEqual([]);
  });
});

describe("Contenido externo de Instagram", () => {
  const valid = {
    id: "1",
    caption: "Nuevo",
    permalink: "https://www.instagram.com/p/abc/",
    image: "https://scontent.cdninstagram.com/photo.jpg",
  };
  it("acepta publicaciones seguras", () =>
    expect(isInstagramPost(valid)).toBe(true));
  it("rechaza respuestas vacías, enlaces ajenos e imágenes inseguras", () => {
    for (const input of [
      null,
      {},
      { ...valid, permalink: "https://example.com/p/abc" },
      { ...valid, image: "javascript:alert(1)" },
    ])
      expect(isInstagramPost(input)).toBe(false);
  });
});
