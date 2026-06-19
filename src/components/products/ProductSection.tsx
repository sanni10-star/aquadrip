import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllHref?: string;
  viewAllLabel?: string;
  columns?: 4 | 5 | 6;
}

export function ProductSection({
  title,
  products,
  viewAllHref,
  viewAllLabel = "Voir plus",
  columns = 4,
}: ProductSectionProps) {
  if (!products.length) return null;

  const gridCols = {
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  };

  return (
    <section className="py-10">
      <div className="container-site">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--dark)] md:text-2xl">{title}</h2>
          {viewAllHref && (
            <Link href={viewAllHref} className="text-sm font-medium text-[var(--primary)] hover:underline">
              {viewAllLabel}
            </Link>
          )}
        </div>
        <div className={`grid gap-4 ${gridCols[columns]}`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
