//src/pages/HomePage.tsx
import { Link } from "react-router-dom";
import banerInicioImg from "../assets/baner_inicio.jpg";
import carritoImg from "../assets/carrito.png";
import cestoImg from "../assets/cesto.png";
import gaseosasImg from "../assets/gaseosas.png";
import golosinasImg from "../assets/golosinas.png";
import { ProductList } from "../componets/ProductList";

const CATEGORIES = [
  {
    id: "gaseosas",
    name: "Gaseosas",
    image: gaseosasImg,
    description: "Bebidas cola, lima limón, naranjas y aguas saborizadas.",
  },
  {
    id: "golosinas",
    name: "Golosinas",
    image: golosinasImg,
    description: "Chocolates, alfajores, caramelos, chicles y galletitas.",
  },
  {
    id: "mercaderia",
    name: "Mercadería",
    image: cestoImg,
    description: "Almacén diario: yerba, aceite, arroz, fideos y harinas.",
  },
];
export function HomePage() {
  return (
    <div className="space-y-8">
      {/* Banner principal con botón compacto más abajo */}
      <section className="relative overflow-hidden rounded-3xl shadow-md">
        <img
          src={banerInicioImg}
          alt="Bienvenido a Supermercado Pague Menos"
          className="block h-auto min-h-[210px] w-full object-cover"
        />

        <div className="absolute bottom-2.5 left-5 sm:bottom-3.5 sm:left-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#0066cc] px-4 py-1.5 text-xs font-bold text-white shadow-md transition-all hover:scale-105 hover:bg-[#0052a3] sm:px-5 sm:py-2 sm:text-sm"
          >
            <img
              src={carritoImg}
              alt=""
              className="h-4 w-4 object-contain"
            />
            <span>Ver productos</span>
            <span className="text-sm leading-none">›</span>
          </Link>
        </div>
      </section>

      {/* Tarjetas de categorías */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.id}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-xs backdrop-blur-xs transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-14 w-14 shrink-0 object-contain transition-transform group-hover:scale-110"
              />
              <div>
                <h2 className="text-lg font-extrabold text-[var(--text)]">
                  {cat.name}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {cat.description}
                </p>
              </div>
            </div>

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-sm font-bold text-[#0066cc] transition-colors group-hover:bg-[#0066cc] group-hover:text-white">
              ›
            </span>
          </Link>
        ))}
      </section>

      <ProductList showFilters={false} limitItems={5} />
    </div>
  );
}