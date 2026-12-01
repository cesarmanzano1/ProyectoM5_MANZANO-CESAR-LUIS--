//src/pages/ProductsPage.tsx
import { ProductList } from "../componets/ProductList";
import bannerProductosImg from "../assets/baner_productos.jpg";

export function ProductsPage() {
  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-3xl shadow-md">
        <img
          src={bannerProductosImg}
          alt="Nuestros Productos"
          className="block h-32 w-full object-cover sm:h-40"
        />
      </div>
      <ProductList />
    </section>
  );
}
