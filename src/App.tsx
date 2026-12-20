import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Heart,
  Instagram,
  Facebook,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  business,
  categories,
  filterProducts,
  whatsappLink,
  type Category,
  type Product,
} from "./lib/business";
import InstagramFeed from "./components/InstagramFeed";
import ProductDialog from "./components/ProductDialog";

const questions = [
  [
    "¿Cómo puedo visitar el showroom?",
    "Atendemos con cita previa en Puerto Madryn. Escribinos por WhatsApp y coordinamos un día y horario para que puedas venir a conocer los productos con tranquilidad.",
  ],
  [
    "¿Están disponibles todos los productos de las fotos?",
    "Las fotos muestran una selección de nuestras publicaciones. Los modelos y la disponibilidad pueden cambiar. Consultanos y te contamos qué tenemos en este momento.",
  ],
  [
    "¿Puedo consultar antes de ir?",
    "¡Sí! Podés escribirnos por una categoría o por una selección que hayas visto. Te orientamos con los modelos, precios y formas de pago antes de coordinar tu visita.",
  ],
  [
    "¿Cómo consulto por pagos o envíos?",
    "Escribinos por WhatsApp para conocer los medios de pago, las opciones de entrega y las condiciones vigentes para tu compra.",
  ],
];

function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Mistika de Luz, inicio">
      <Sparkles size={30} strokeWidth={1} />
      <span>
        Mistika <i>de</i> Luz<small>CARTERAS · PERFUMES · ACCESORIOS</small>
      </span>
    </a>
  );
}

function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(
        localStorage.getItem("mistika-favorites") || "[]",
      );
      return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });
  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id];
      try {
        localStorage.setItem("mistika-favorites", JSON.stringify(next));
      } catch {
        /* La selección sigue funcionando durante esta visita. */
      }
      return next;
    });
  }
  return { favorites, toggleFavorite };
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<Category>("todas");
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { favorites, toggleFavorite } = useFavorites();
  const visibleProducts = filterProducts(category, query).filter(
    (product) => !onlyFavorites || favorites.includes(product.id),
  );

  function selectCategory(next: Category) {
    setCategory(next);
    setQuery("");
    setOnlyFavorites(false);
  }

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="announcement">
        <span>Un espacio para elegir con calma.</span>
        <span>
          <MapPin size={12} /> Puerto Madryn <b>·</b> Atención con cita previa
        </span>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav
            id="mobile-navigation"
            className={menuOpen ? "main-nav open" : "main-nav"}
            aria-label="Navegación principal"
          >
            {[
              ["#coleccion", "La colección"],
              ["#novedades", "Novedades"],
              ["#showroom", "Nuestro espacio"],
            ].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="header-contact"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              Coordiná tu visita <ArrowUpRight size={16} />
            </a>
            <button
              className="icon-button mobile-menu"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav className="social-strip container" aria-label="Redes y contacto">
          <a
            className="social-channel social-whatsapp"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} />
            <span>
              WhatsApp<small>Consultas y visitas</small>
            </span>
            <ArrowUpRight size={15} />
          </a>
          <a
            className="social-channel social-instagram"
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={19} />
            <span>
              Instagram<small>@mist.ikadeluz</small>
            </span>
            <ArrowUpRight size={15} />
          </a>
          <a
            className="social-channel social-facebook"
            href={business.facebook}
            target="_blank"
            rel="noreferrer"
          >
            <Facebook size={19} />
            <span>
              Facebook<small>Mistika de Luz</small>
            </span>
            <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main id="contenido">
        <section className="hero container" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="tiny-line" /> TU ESTILO. TU ESENCIA.
            </p>
            <h1>
              Detalles que
              <br />
              hablan <em>de vos.</em>
            </h1>
            <p className="hero-description">
              Una cartera que te acompaña. Un perfume que te identifica. Ese
              pequeño detalle que hace especial lo cotidiano.
            </p>
            <div className="hero-buttons">
              <a href="#coleccion" className="button button-dark">
                Descubrí la colección <ArrowUpRight size={18} />
              </a>
              <a href="#showroom" className="hero-secondary">
                Conocé el showroom <ArrowRight size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="small-star">✧</span>
              <span>
                Carteras, perfumes y accesorios
                <br />
                <b>elegidos para vos, en Puerto Madryn.</b>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img
                src="/images/carteras.jpg"
                alt="Selección de carteras publicada por Mistika de Luz en Instagram"
                width="640"
                height="640"
                fetchPriority="high"
              />
              <span className="image-label">LA SELECCIÓN MISTIKA</span>
            </div>
            <div className="hero-seal">
              <Sparkles size={23} strokeWidth={1} />
              <span>
                Un detalle.
                <br />
                <i>
                  Muchas formas
                  <br />
                  de brillar.
                </i>
              </span>
            </div>
            <span className="hero-image-index">
              01 — CARTERAS CON PERSONALIDAD
            </span>
          </div>
          <a
            className="scroll-cue"
            href="#coleccion"
            aria-label="Explorar la colección"
          >
            <ArrowDown size={16} /> DESLIZÁ Y DESCUBRÍ
          </a>
        </section>
        <div className="values-strip">
          <div className="container">
            <span>
              <Sparkles size={17} /> Detalles con personalidad
            </span>
            <span>
              <CalendarDays size={17} /> Un momento para elegir
            </span>
            <span>
              <MessageCircle size={17} /> Atención cercana por WhatsApp
            </span>
          </div>
        </div>
        <section
          className="category-section section-pad container"
          id="categorias"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">EL UNIVERSO MISTIKA</p>
              <h2>
                Encontrá eso que
                <br />
                <em>va con vos.</em>
              </h2>
            </div>
            <p className="section-description">
              Para todos los días, para una ocasión especial
              <br className="desktop-break" /> o simplemente porque sí.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((item) => (
              <a
                href="#coleccion"
                className={`category-card category-${item.id}`}
                key={item.id}
                onClick={() => selectCategory(item.id)}
              >
                <div className="category-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    width="640"
                    height="640"
                    loading="lazy"
                  />
                  <span className="category-number">{item.number}</span>
                  <span className="category-arrow">
                    <ArrowUpRight size={24} />
                  </span>
                </div>
                <div className="category-caption">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="collection-section section-pad" id="coleccion">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">UNA SELECCIÓN PARA DESCUBRIR</p>
                <h2>
                  La <em>colección.</em>
                </h2>
              </div>
              <a
                className="text-link"
                href={whatsappLink(
                  "Hola, me gustaría conocer las opciones disponibles de Mistika de Luz.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Te ayudamos a elegir <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="collection-toolbar">
              <div
                className="filter-tabs"
                role="group"
                aria-label="Filtrar por categoría"
              >
                {[{ id: "todas", name: "Todo" }, ...categories].map((item) => (
                  <button
                    key={item.id}
                    className={
                      category === item.id ? "filter active" : "filter"
                    }
                    aria-pressed={category === item.id}
                    onClick={() => selectCategory(item.id as Category)}
                  >
                    {item.id === "accesorios" ? "Accesorios" : item.name}
                  </button>
                ))}
              </div>
              <div className="collection-tools">
                <label className="search-field">
                  <Search size={16} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    type="search"
                    aria-label="Buscar en la colección"
                    placeholder="¿Qué estás buscando?"
                  />
                </label>
                <button
                  className={`favorites-filter icon-button ${onlyFavorites ? "selected" : ""}`}
                  aria-label="Mostrar mis favoritos"
                  aria-pressed={onlyFavorites}
                  onClick={() => setOnlyFavorites(!onlyFavorites)}
                >
                  <Heart
                    size={18}
                    fill={onlyFavorites ? "currentColor" : "none"}
                  />
                  <span>{favorites.length}</span>
                </button>
              </div>
            </div>
            <p className="results-count" aria-live="polite">
              {onlyFavorites ? "Tus favoritos" : "Nuestra selección"} ·{" "}
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "selección" : "selecciones"}
            </p>
            <div className="products-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <button
                      className="product-open"
                      onClick={() => setSelectedProduct(product)}
                      aria-label={`Ver ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        width="640"
                        height="640"
                        loading="lazy"
                      />
                      <span>
                        Descubrí más <ArrowUpRight size={16} />
                      </span>
                    </button>
                    <button
                      className={`favorite-button ${favorites.includes(product.id) ? "saved" : ""}`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={`${favorites.includes(product.id) ? "Quitar" : "Guardar"} ${product.name} ${favorites.includes(product.id) ? "de" : "en"} favoritos`}
                      aria-pressed={favorites.includes(product.id)}
                    >
                      <Heart
                        size={17}
                        fill={
                          favorites.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>
                  <p className="product-category">{product.label}</p>
                  <button
                    className="product-title"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.name}
                    <ArrowUpRight size={18} />
                  </button>
                  <a
                    className="product-consult"
                    href={whatsappLink(
                      `Hola, me interesa «${product.name}». ¿Podrían contarme qué modelos y precios tienen disponibles?`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Consultar disponibilidad <ArrowRight size={14} />
                  </a>
                </article>
              ))}
            </div>
            {!visibleProducts.length && (
              <div className="empty-state">
                <Search size={30} strokeWidth={1} />
                <h3>
                  {onlyFavorites
                    ? "Todavía no hay favoritos en esta selección."
                    : "Probemos con otra búsqueda."}
                </h3>
                <p>También podés contarnos por WhatsApp qué estás buscando.</p>
                <button
                  className="text-link"
                  onClick={() => selectCategory("todas")}
                >
                  Ver toda la colección <ArrowRight size={16} />
                </button>
              </div>
            )}
            <p className="collection-note">
              Las imágenes pertenecen a nuestras publicaciones. Consultanos por
              modelos, precios y disponibilidad actual.
            </p>
          </div>
        </section>
        <section
          className="showroom-section section-pad container"
          id="showroom"
        >
          <div className="showroom-location">
            <p className="eyebrow">
              <MapPin size={17} /> NUESTRO SHOWROOM
            </p>
            <h3>{business.address}</h3>
            <p className="location-city">{business.city}</p>
            <div className="visit-information">
              <CalendarDays size={23} strokeWidth={1.5} />
              <div>
                <strong>Tu visita, con cita previa</strong>
                <p>
                  Escribinos para coordinar el día y el horario antes de venir.
                </p>
              </div>
            </div>
            <a
              className="button button-dark"
              href={business.maps}
              target="_blank"
              rel="noreferrer"
            >
              Ver cómo llegar <ArrowUpRight size={18} />
            </a>
            <a
              className="location-contact"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              {business.displayPhone}
            </a>
          </div>
          <div className="showroom-copy">
            <p className="eyebrow">TE ESPERAMOS EN NUESTRO ESPACIO</p>
            <h2>
              Elegí sin apuro.
              <br />
              <em>Sentite en casa.</em>
            </h2>
            <p>
              Hay cosas que se disfrutan más de cerca. Ver los detalles,
              descubrir un aroma, encontrar ese regalo.
            </p>
            <p>
              En nuestro showroom te atendemos con cita previa, para que tengas
              tu momento y podamos ayudarte a elegir.
            </p>
            <div className="showroom-details">
              <div>
                <MapPin size={19} />
                <span>
                  <b>{business.address}</b>
                  <small>{business.city}</small>
                </span>
              </div>
              <div>
                <CalendarDays size={19} />
                <span>
                  <b>Atención con cita previa</b>
                  <small>Coordinamos el día y horario por WhatsApp.</small>
                </span>
              </div>
            </div>
            <a
              className="button button-dark"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              Quiero coordinar una visita <ArrowUpRight size={18} />
            </a>
            <a
              className="text-link map-link"
              href={business.maps}
              target="_blank"
              rel="noreferrer"
            >
              Ver ubicación <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <InstagramFeed />
        <section
          className="how-section section-pad container"
          id="como-comprar"
        >
          <div>
            <p className="eyebrow">ASÍ DE SIMPLE</p>
            <h2>
              De un “me encanta”
              <br />
              <em>a un “es para mí”.</em>
            </h2>
          </div>
          <div className="how-steps">
            {[
              [
                "01",
                "Explorá y elegí",
                "Recorré las categorías o nuestras novedades. Guardá con un corazón lo que te guste.",
              ],
              [
                "02",
                "Escribinos",
                "Consultá modelos, precios y disponibilidad. Te ayudamos a encontrar lo que buscás.",
              ],
              [
                "03",
                "Coordiná tu visita",
                "Elegimos un día y horario para que vengas al showroom.",
              ],
            ].map(([number, title, description]) => (
              <div className="how-step" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="faq-section container">
          <div>
            <p className="eyebrow">ANTES DE TU VISITA</p>
            <h2>
              Quizás te
              <br />
              <em>preguntes…</em>
            </h2>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="contact-banner container">
          <Sparkles size={28} strokeWidth={1} />
          <h2>
            ¿Buscamos algo <em>para vos?</em>
          </h2>
          <p>
            Una consulta, una idea de regalo o tu próxima visita.
            <br />
            Estamos del otro lado.
          </p>
          <a
            className="button button-cream"
            href={whatsappLink(
              "Hola, estoy mirando la web de Mistika de Luz y quisiera hacer una consulta.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Hablemos por WhatsApp{" "}
            <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div>
            <Brand />
            <p>
              Detalles que hablan de vos.
              <br />
              Desde Puerto Madryn, con mucho cariño.
            </p>
          </div>
          <div>
            <h3>Descubrí</h3>
            <a href="#coleccion">La colección</a>
            <a href="#novedades">Novedades</a>
            <a href="#showroom">El showroom</a>
          </div>
          <div>
            <h3>Conectemos</h3>
            <a href={business.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={13} />
            </a>
            <a href={business.facebook} target="_blank" rel="noreferrer">
              Facebook <ArrowUpRight size={13} />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={13} />
            </a>
          </div>
          <div>
            <h3>Encontranos</h3>
            <p>
              {business.address}
              <br />
              {business.city}
            </p>
            <span className="appointment-label">
              <Check size={13} /> Con cita previa
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Mistika de Luz</span>
          <span className="demo-note">
            Versión de muestra · Información a confirmar con el showroom.
          </span>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Consultar a Mistika de Luz por WhatsApp"
      >
        <MessageCircle size={24} />
        <span>¿Te ayudamos?</span>
      </a>
      <ProductDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
