"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ZoomIn, Share2 } from "lucide-react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  showRating?: boolean;
}

export function ProductCard({ product, showRating = true }: ProductCardProps) {
  const category = product.categories.map((c) => c.name).join(", ");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:border-[var(--primary)] hover:shadow-lg">
      {/* Badge */}
      {product.isNew && (
        <span className="absolute left-2 top-2 z-20 rounded-full bg-green-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white shadow">
          Nouveau
        </span>
      )}

      {/* Image */}
      <Link
        href={`/produit/${product.slug}`}
        className="relative flex h-[230px] items-center justify-center overflow-hidden bg-transparent p-2.5 md:h-[240px]"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={90}
            className="object-contain p-1.5 transition duration-300 group-hover:scale-[1.08]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl text-gray-200">🛁</div>
        )}

        {/* Icônes flottantes (droite) au hover */}
        <div className="absolute right-2 top-2 z-10 flex translate-x-10 flex-col gap-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
          <button
            onClick={(e) => e.preventDefault()}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[var(--primary)] hover:text-white"
            aria-label="Partager"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => e.preventDefault()}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[var(--primary)] hover:text-white"
            aria-label="Aperçu"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => e.preventDefault()}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-red-500 hover:text-white"
            aria-label="Favoris"
          >
            <Heart className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Ajouter au panier — visible au hover desktop, toujours sur mobile */}
        <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full transition-transform duration-200 group-hover:translate-y-0 max-sm:translate-y-0">
          <AddToCartButton product={product} variant="card" />
        </div>
      </Link>

      {/* Infos produit */}
      <div className="flex flex-col gap-1 border-t border-gray-100 p-3">
        {category && (
          <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">{category}</p>
        )}
        <Link href={`/produit/${product.slug}`}>
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-gray-800 hover:text-[var(--primary)]">
            {product.name}
          </h3>
        </Link>
      </div>
    </article>
  );
}
