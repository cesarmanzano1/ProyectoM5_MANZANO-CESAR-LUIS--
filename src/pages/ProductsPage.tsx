//src/pages/ProductsPage.tsx
import { NuestrosProductosBanner } from "../componets/NuestrosProductosBanner";
import { ProductList } from "../componets/ProductList";

export function ProductsPage() {
  return (
    <section className="space-y-6">
      <NuestrosProductosBanner />
      <ProductList />
    </section>
  );
}
