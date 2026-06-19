"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ZoomIn, Share2 } from "lucide-react";
import { Carousel } from "./Carousel";
import type { Product } from "@/types";

interface Props {
  title: string;
  products: Product[];
  viewAllHref?: string;
}

export function NewArrivalsCarousel({ title, products, viewAllHref }: Props) {
  if (!products.length) return null;

  return (
    <section className="py-10">
      <div className="container-site">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--dark)] md:text-2xl">{title}</h2>
          {viewAllHref && (
            <Link href={viewAllHref} className="text-sm font-medium text-[var(--primary)] hover:underline">
              Voir plus
            </Link>
          )}
        </div>
        <Carousel itemsPerView={6}>
          {products.map((product) => (
            <NewArrivalCard key={product.id} product={product} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}

function NewArrivalCard({ product }: { product: Product }) {
  const category = product.categories.map((c) => c.name).join(", ");
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      {product.isNew && (
        <span className="absolute left-2 top-2 z-20 rounded-full bg-green-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
          Nouveau
        </span>
      )}
      <Link href={`/produit/${product.slug}`} className="relative flex h-[230px] items-center justify-center overflow-hidden bg-transparent p-2.5 md:h-[240px]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={90}
            className="object-contain p-1.5 transition duration-300 group-hover:scale-[1.08]"
            sizes="(max-width: 640px) 50vw, 16vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-200">
            Pas d&apos;image
          </div>
        )}
        <div className="absolute right-2 top-2 z-10 flex translate-x-10 flex-col gap-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
          <button onClick={(e) => e.preventDefault()} className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md hover:bg-[var(--primary)] hover:text-white">
            <Share2 className="h-3 w-3" />
          </button>
          <button onClick={(e) => e.preventDefault()} className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md hover:bg-[var(--primary)] hover:text-white">
            <ZoomIn className="h-3 w-3" />
          </button>
          <button onClick={(e) => e.preventDefault()} className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white">
            <Heart className="h-3 w-3" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full transition-transform duration-200 group-hover:translate-y-0">
          <Link href={`/produit/${product.slug}`} className="block bg-[var(--primary)] py-2 text-center text-xs font-semibold text-white hover:bg-[var(--primary-dark)]">
            Voir le produit
          </Link>
        </div>
      </Link>
      <div className="flex flex-col gap-0.5 p-3 pb-4">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="line-clamp-2 text-xs font-medium text-gray-800 hover:text-[var(--primary)]">
            {product.name}
          </h3>
        </Link>
        {category && <p className="text-[10px] text-gray-400">{category}</p>}
      </div>
    </article>
  );
}
