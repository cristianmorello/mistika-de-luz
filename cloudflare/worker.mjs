import { instagramResponse } from "../server/instagram.mjs";

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/instagram") return env.ASSETS.fetch(request);
    if (request.method !== "GET")
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET" },
      });
    const cacheKey = new Request(`${url.origin}/api/instagram`, {
      method: "GET",
    });
    const cached = await caches.default.match(cacheKey);
    if (cached) return cached;
    const response = await instagramResponse(env);
    context.waitUntil(caches.default.put(cacheKey, response.clone()));
    return response;
  },
};
