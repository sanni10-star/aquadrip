import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { Product } from "@/types";

export function TopRatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="border-t border-[var(--border)] bg-white py-6">
      <div className="container-site">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--dark)] md:text-lg">
            Top 4 des produits notés par nos clients
          </h2>
          <Link href="/produits" className="text-sm text-[var(--primary)] underline-offset-2 hover:underline">
            Continuez vos achats
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/produit/${product.slug}`}
              className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-white p-3 transition hover:border-[var(--primary)] hover:shadow-sm"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-50">
                {product.image && (
                  <Image src={product.image} alt={product.name} fill className="object-contain p-1" sizes="64px" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-medium text-gray-800">{product.name}</p>
                {product.rating > 0 && (
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
