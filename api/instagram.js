import { instagramResponse } from "../server/instagram.mjs";

export const config = { runtime: "edge" };

export default function handler(request) {
  if (request.method !== "GET")
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET" },
    });
  return instagramResponse(process.env);
}
