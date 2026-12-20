import { describe, expect, it, vi } from "vitest";
import { instagramResponse, normalizeMedia } from "../server/instagram.mjs";

const media = {
  id: "1",
  caption: "Nueva colección",
  permalink: "https://www.instagram.com/p/abc/",
  media_type: "IMAGE",
  media_url: "https://cdn.example.com/photo.jpg",
  timestamp: "2026-12-20",
};
const env = {
  INSTAGRAM_ACCESS_TOKEN: "token-de-prueba",
  INSTAGRAM_USER_ID: "12345",
};
describe("Feed de Instagram del servidor", () => {
  it("no consulta la API cuando faltan credenciales", async () => {
    const fetchMock = vi.fn();
    expect(await (await instagramResponse({}, fetchMock)).json()).toEqual({
      posts: [],
      source: "selection",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("normaliza imágenes y miniaturas de video", () => {
    expect(normalizeMedia(media)?.image).toBe(media.media_url);
    expect(
      normalizeMedia({
        ...media,
        media_type: "VIDEO",
        thumbnail_url: "https://cdn.example.com/thumbnail.jpg",
      })?.image,
    ).toContain("thumbnail");
    expect(normalizeMedia({ ...media, media_type: "VIDEO" })).toBeNull();
    expect(
      normalizeMedia({ ...media, permalink: "javascript:alert(1)" }),
    ).toBeNull();
  });
  it("devuelve contenido real sin exponer el token", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(Response.json({ data: [media] }));
    const response = await instagramResponse(env, fetchMock);
    const body = await response.text();
    expect(JSON.parse(body).posts).toHaveLength(1);
    expect(body).not.toContain(env.INSTAGRAM_ACCESS_TOKEN);
    expect(String(fetchMock.mock.calls[0][0])).not.toContain(
      env.INSTAGRAM_ACCESS_TOKEN,
    );
    expect(response.headers.get("Cache-Control")).toContain("s-maxage=900");
  });
  it.each([
    new Response("", { status: 401 }),
    Response.json({ error: "inválido" }),
  ])("mantiene la selección si Meta devuelve un error", async (result) => {
    const response = await instagramResponse(
      env,
      vi.fn().mockResolvedValue(result),
    );
    expect((await response.json()).posts).toEqual([]);
  });
  it("tolera un fallo de red y descarta IDs inválidos sin hacer solicitudes", async () => {
    expect(
      (
        await (
          await instagramResponse(
            env,
            vi.fn().mockRejectedValue(new Error("timeout")),
          )
        ).json()
      ).source,
    ).toBe("unavailable");
    const fetchMock = vi.fn();
    await instagramResponse({ ...env, INSTAGRAM_USER_ID: "../x" }, fetchMock);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
