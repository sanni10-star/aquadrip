import { ProductCard } from "@/components/products/ProductCard";
import { getAllProducts } from "@/lib/products";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Tous les produits",
  description: `Catalogue complet des produits ${siteConfig.name}.`,
};

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <div className="py-8">
      <div className="container-site">
        <h1 className="mb-2 text-2xl font-bold md:text-3xl">Tous les produits</h1>
        <p className="mb-8 text-gray-600">{products.length} produits</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
