import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPurchasePanel } from "@/components/products/ProductPurchasePanel";
import { getProductBySlug, getRelatedProducts, getAllProducts } from "@/lib/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: product.name,
    description: product.shortDescription || product.name,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <div className="py-8">
      <div className="container-site">
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-[var(--primary)]">Accueil</Link>
          {product.categories[0] && (
            <>
              <span className="mx-2">/</span>
              <Link
                href={`/categorie/${product.categories[0].slug}`}
                className="hover:text-[var(--primary)]"
              >
                {product.categories[0].name}
              </Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="text-gray-800 line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-[var(--border)] bg-gray-50">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-6"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-300">Pas d&apos;image</div>
            )}
          </div>

          <div>
            {product.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categorie/${cat.slug}`}
                className="text-sm text-[var(--primary)] hover:underline"
              >
                {cat.name}
              </Link>
            ))}

            <h1 className="mt-2 text-2xl font-bold md:text-3xl">{product.name}</h1>

            {product.sku && (
              <p className="mt-1 text-sm text-gray-500">Réf: {product.sku}</p>
            )}

            {product.rating > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-amber-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  Note {product.rating.toFixed(2)} sur 5 ({product.reviewCount} avis)
                </span>
              </div>
            )}

            {product.shortDescription && (
              <p className="mt-4 text-gray-600 leading-relaxed">{product.shortDescription}</p>
            )}

            <ProductPurchasePanel product={product} />
          </div>
        </div>

        {product.description && (
          <div className="mt-12">
            <h2 className="mb-4 text-xl font-bold">Description</h2>
            <div
              className="prose-product max-w-none rounded-lg border border-[var(--border)] p-6"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {product.images.length > 1 && (
          <div className="mt-8">
            <h2 className="mb-4 text-lg font-bold">Galerie</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <div key={i} className="relative h-24 w-24 shrink-0 overflow-hidden rounded border border-[var(--border)]">
                  <Image src={img} alt="" fill className="object-contain p-1" sizes="96px" />
                </div>
              ))}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-xl font-bold">Produits similaires</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
