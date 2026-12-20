export const business = {
  name: "Mistika de Luz",
  phone: "5492976215391",
  displayPhone: "+54 9 2976 21-5391",
  instagram: "https://www.instagram.com/mist.ikadeluz/",
  facebook: "https://www.facebook.com/mistika.tienda54",
  address: "Mitre 1132",
  city: "Puerto Madryn, Chubut",
  maps: "https://www.google.com/maps/search/?api=1&query=Mitre%201132%2C%20Puerto%20Madryn%2C%20Chubut",
};

export function whatsappLink(
  message = "Hola, me gustaría coordinar una visita al showroom de Mistika de Luz.",
) {
  return `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`;
}

export type Category = "todas" | "carteras" | "perfumes" | "accesorios";
export type Product = {
  id: string;
  category: Exclude<Category, "todas">;
  name: string;
  description: string;
  image: string;
  post: string;
  label: string;
};

export const products: Product[] = [
  {
    id: "carteras",
    category: "carteras",
    name: "Carteras con personalidad",
    description:
      "Texturas, estampados y detalles para acompañarte todos los días. Consultanos por los modelos disponibles.",
    image: "/images/carteras.jpg",
    post: "DejiyvOimEV",
    label: "Carteras y bolsos",
  },
  {
    id: "bolsos",
    category: "carteras",
    name: "Tu próximo favorito",
    description:
      "Una selección de bolsos y carteras para descubrir en el showroom y elegir con calma.",
    image: "/images/bolsos.jpg",
    post: "DegJraAiZO1",
    label: "Carteras y bolsos",
  },
  {
    id: "perfumes",
    category: "perfumes",
    name: "Una fragancia para vos",
    description:
      "Perfumería para regalar o encontrar ese aroma que te identifica. Preguntanos por las opciones actuales.",
    image: "/images/perfumes.jpg",
    post: "Defu3GeMOlK",
    label: "Perfumería",
  },
  {
    id: "fragancias",
    category: "perfumes",
    name: "Aromas que quedan",
    description:
      "Descubrí nuestra selección de fragancias. Te ayudamos a conocer las alternativas antes de tu visita.",
    image: "/images/fragancias.jpg",
    post: "Deftm0DMSB0",
    label: "Perfumería",
  },
  {
    id: "accesorios",
    category: "accesorios",
    name: "Pequeños grandes detalles",
    description:
      "Accesorios y complementos para sumar a tu estilo. Consultá por las piezas de nuestra selección.",
    image: "/images/accesorios.jpg",
    post: "Defv0spsVfX",
    label: "Accesorios",
  },
  {
    id: "coleccion",
    category: "accesorios",
    name: "Algo lindo para regalar",
    description:
      "Carteras, perfumes y complementos: contanos qué estás buscando y te orientamos con las opciones disponibles.",
    image: "/images/coleccion.jpg",
    post: "DegFDmliWiK",
    label: "Ideas para regalar",
  },
];

export const categories = [
  {
    id: "carteras" as const,
    name: "Carteras y bolsos",
    description: "Para llevar un poco de vos.",
    image: "/images/carteras.jpg",
    number: "01",
  },
  {
    id: "perfumes" as const,
    name: "Perfumes",
    description: "Tu esencia, en un frasco.",
    image: "/images/perfumes.jpg",
    number: "02",
  },
  {
    id: "accesorios" as const,
    name: "Accesorios y regalos",
    description: "El detalle hace la diferencia.",
    image: "/images/accesorios.jpg",
    number: "03",
  },
];

export function filterProducts(category: Category, query: string) {
  const normalized = query.trim().toLocaleLowerCase("es");
  return products.filter(
    (product) =>
      (category === "todas" || product.category === category) &&
      `${product.name} ${product.label} ${product.description}`
        .toLocaleLowerCase("es")
        .includes(normalized),
  );
}
