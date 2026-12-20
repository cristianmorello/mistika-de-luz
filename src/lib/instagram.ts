export type InstagramPost = {
  id: string;
  caption: string;
  permalink: string;
  image: string;
  timestamp?: string;
  mediaType?: string;
};

export const featuredPosts: InstagramPost[] = [
  {
    id: "DgtaJt1jD0h",
    caption: "Ideas para regalar y sorprender",
    image: "/images/regalos.jpg",
    permalink: "https://www.instagram.com/mist.ikadeluz/p/DgtaJt1jD0h/",
    timestamp: "2026-12-08",
  },
  {
    id: "DejiyvOimEV",
    caption: "Carteras y detalles con personalidad",
    image: "/images/carteras.jpg",
    permalink: "https://www.instagram.com/mist.ikadeluz/p/DejiyvOimEV/",
    timestamp: "2026-10-16",
  },
  {
    id: "Defu3GeMOlK",
    caption: "Un recorrido por nuestra perfumería",
    image: "/images/perfumes.jpg",
    permalink: "https://www.instagram.com/mist.ikadeluz/p/Defu3GeMOlK/",
    timestamp: "2026-10-14",
  },
];

export function isInstagramPost(value: unknown): value is InstagramPost {
  if (!value || typeof value !== "object") return false;
  const post = value as Record<string, unknown>;
  if (
    typeof post.id !== "string" ||
    typeof post.caption !== "string" ||
    typeof post.permalink !== "string" ||
    typeof post.image !== "string"
  )
    return false;
  try {
    const link = new URL(post.permalink);
    const photo = new URL(post.image);
    return (
      link.protocol === "https:" &&
      ["www.instagram.com", "instagram.com"].includes(link.hostname) &&
      photo.protocol === "https:"
    );
  } catch {
    return false;
  }
}
