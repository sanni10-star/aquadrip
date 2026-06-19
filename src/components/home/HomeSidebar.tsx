"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";

interface SidebarProps {
  recentProducts: Product[];
  blogArticles: { title: string; slug: string; image?: string }[];
}

export function HomeSidebar({ recentProducts, blogArticles }: SidebarProps) {
  return (
    <aside className="hidden w-[260px] shrink-0 space-y-5 lg:block">
      {/* Récemment consultés */}
      {recentProducts.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <h3 className="mb-4 text-sm font-bold text-[var(--dark)]">Récemment consultés</h3>
          <div className="divide-y divide-gray-100">
            {recentProducts.slice(0, 4).map((product) => (
              <Link
                key={product.id}
                href={`/produit/${product.slug}`}
                className="group flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      quality={85}
                      className="object-contain p-1.5 transition group-hover:scale-[1.05]"
                      sizes="60px"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-semibold leading-snug text-gray-800 group-hover:text-[var(--primary)]">
                    {product.name}
                  </p>
                  {product.categories?.[0]?.name && (
                    <p className="mt-0.5 text-[11px] text-gray-400">{product.categories[0].name}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Les conseils de nos experts */}
      {blogArticles.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <h3 className="mb-4 text-sm font-bold text-[var(--dark)]">Les conseils de nos experts</h3>
          <div className="divide-y divide-gray-100">
            {blogArticles.slice(0, 5).map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="relative h-[50px] w-[50px] shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      quality={85}
                      className="object-cover"
                      sizes="50px"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-lg">📰</div>
                  )}
                </div>
                <p className="line-clamp-3 text-xs font-medium leading-snug text-gray-700 group-hover:text-[var(--primary)]">
                  {article.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
