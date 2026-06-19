import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { searchProducts } from "@/lib/products";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() || "";
  const results = searchProducts(query, 48);

  return (
    <div className="py-8">
      <div className="container-site">
        <h1 className="mb-6 text-2xl font-bold">
          {query ? `Résultats pour « ${query} »` : "Recherche"}
        </h1>

        {!query ? (
          <p className="text-gray-600">Entrez un terme de recherche dans la barre du haut.</p>
        ) : results.length > 0 ? (
          <>
            <p className="mb-6 text-gray-600">{results.length} produit(s) trouvé(s)</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--light)] p-12 text-center">
            <p className="text-gray-600">Aucun produit trouvé pour « {query} ».</p>
            <Link href="/produits" className="mt-4 inline-block text-[var(--primary)] hover:underline">
              Voir tous les produits
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
