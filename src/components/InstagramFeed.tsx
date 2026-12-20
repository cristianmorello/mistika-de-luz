import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import { business, products } from "../lib/business";
import {
  featuredPosts,
  isInstagramPost,
  type InstagramPost,
} from "../lib/instagram";

export default function InstagramFeed() {
  const [posts, setPosts] = useState<InstagramPost[]>(featuredPosts);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/instagram", { signal: controller.signal })
      .then(async (response) => {
        if (
          !response.ok ||
          !response.headers.get("content-type")?.includes("application/json")
        )
          return;
        const body: unknown = await response.json();
        if (
          typeof body !== "object" ||
          !body ||
          !("posts" in body) ||
          !Array.isArray(body.posts)
        )
          return;
        const collectionPosts = new Set(
          products.map((product) => product.post),
        );
        const validPosts = body.posts
          .filter(isInstagramPost)
          .filter((post) => {
            const shortcode = new URL(post.permalink).pathname
              .split("/")
              .filter(Boolean)
              .at(-1);
            return !shortcode || !collectionPosts.has(shortcode);
          })
          .slice(0, 6);
        if (validPosts.length) setPosts(validPosts);
      })
      .catch((error) => {
        if (error.name !== "AbortError")
          console.info("Se mantiene la selección de Instagram disponible.");
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="instagram-section section-pad" id="novedades">
      <div className="section-heading container">
        <div>
          <p className="eyebrow">
            <Instagram size={14} /> DESDE NUESTRO INSTAGRAM
          </p>
          <h2>
            Lo nuevo, lo lindo,
            <br />
            <em>lo que llega.</em>
          </h2>
        </div>
        <a
          className="text-link"
          href={business.instagram}
          target="_blank"
          rel="noreferrer"
        >
          Seguí a @mist.ikadeluz <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="instagram-grid container">
        {posts.map((post) => (
          <a
            className="instagram-card"
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noreferrer"
          >
            <div className="instagram-photo">
              <img
                src={post.image}
                alt={
                  post.caption.slice(0, 140) || "Publicación de Mistika de Luz"
                }
                loading="lazy"
                width="640"
                height="640"
                onError={(event) => {
                  if (
                    !event.currentTarget.src.endsWith(
                      "/images/instagram-fallback.svg",
                    )
                  ) {
                    event.currentTarget.src = "/images/instagram-fallback.svg";
                  }
                }}
              />
              <span className="instagram-icon">
                <Instagram size={19} />
              </span>
            </div>
            <div className="instagram-caption">
              <span>
                {post.caption.slice(0, 100) ||
                  "Descubrí esta novedad en Instagram"}
              </span>
              <ArrowUpRight size={20} />
            </div>
          </a>
        ))}
      </div>
      <p className="section-note container">
        Una selección de publicaciones de nuestra cuenta. Encontrá más novedades
        y disponibilidad en Instagram.
      </p>
    </section>
  );
}
