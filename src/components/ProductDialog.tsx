import { useEffect, useRef } from "react";
import { ArrowUpRight, X, MessageCircle } from "lucide-react";
import { whatsappLink, type Product } from "../lib/business";

export default function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const reference = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!product) return;
    const dialog = reference.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [product]);
  if (!product) return null;
  return (
    <dialog
      ref={reference}
      className="product-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="product-title"
    >
      <button
        className="dialog-close icon-button"
        onClick={onClose}
        aria-label="Cerrar detalle"
      >
        <X />
      </button>
      <div className="dialog-grid">
        <img src={product.image} alt={product.name} width="640" height="640" />
        <div className="dialog-copy">
          <p className="eyebrow">{product.label}</p>
          <h2 id="product-title">{product.name}</h2>
          <p>{product.description}</p>
          <p className="availability">
            Consultá modelos, precios y disponibilidad.
          </p>
          <a
            className="button button-dark"
            href={whatsappLink(
              `Hola, vi «${product.name}» en la web de Mistika de Luz. ¿Qué opciones y precios tienen disponibles?`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Consultar por WhatsApp
          </a>
          <a
            className="text-link"
            href={`https://www.instagram.com/mist.ikadeluz/p/${product.post}/`}
            target="_blank"
            rel="noreferrer"
          >
            Ver publicación original <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </dialog>
  );
}
