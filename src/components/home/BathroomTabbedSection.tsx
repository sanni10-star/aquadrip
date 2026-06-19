"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ZoomIn, Share2 } from "lucide-react";
import type { Product } from "@/types";

const TABS = [
  { label: "Robinetterie", slugs: ["mitigeur-lavabo", "mitigeur-de-douche", "robinetterie", "corps-encastrable", "mitigeur-baignoire", "mitigeur-bidet", "robinet"] },
  { label: "Sanitaire",    slugs: ["cuvette-suspendue", "bloc-wc-a-poser", "lavabo", "vasque-a-poser", "bidet-a-poser", "sanitaire", "bac-a-laver", "baignoire"] },
  { label: "Douches",      slugs: ["colonnes-de-douche", "cabines-de-douche", "siphon-de-sol", "pommes-de-douche", "receveur", "douche"] },
  { label: "Miroirs",      slugs: ["miroir"] },
];

interface Props {
  allProducts: Product[];
  viewAllHref: string;
}

export function BathroomTabbedSection({ allProducts, viewAllHref }: Props) {
  const [activeTab, setActiveTab] = useState(0);

  const displayed = allProducts
    .filter((p) =>
      p.categories.some((c) =>
        TABS[activeTab].slugs.some((s) => c.slug.includes(s))
      )
    )
    .slice(0, 10);

  return (
    <div className="rounded-xl bg-white p-5">
      {/* Titre + onglets */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-[var(--dark)] md:text-xl">
          Notre sélection salle de bains
        </h2>
        <div className="flex items-center gap-4">
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              className={`text-sm font-medium transition ${
                i === activeTab
                  ? "text-[var(--primary)] underline underline-offset-4"
                  : "text-gray-600 hover:text-[var(--primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grille */}
      {displayed.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {displayed.map((product) => (
            <BathroomCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-sm text-gray-400">
          Aucun produit dans cette catégorie.
        </div>
      )}
    </div>
  );
}

function BathroomCard({ product }: { product: Product }) {
  const category = product.categories.map((c) => c.name).join(", ");
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      {product.isNew && (
        <span className="absolute left-2 top-2 z-20 rounded-full bg-green-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
          Nouveau
        </span>
      )}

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
            sizes="(max-width: 640px) 50vw, 20vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-200">Pas d&apos;image</div>
        )}
        {/* Icônes hover */}
        <div className="absolute right-2 top-2 z-10 flex translate-x-10 flex-col gap-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
          <button onClick={(e) => e.preventDefault()} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md hover:bg-[var(--primary)] hover:text-white">
            <Share2 className="h-3.5 w-3.5" />
          </button>
          <button onClick={(e) => e.preventDefault()} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md hover:bg-[var(--primary)] hover:text-white">
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button onClick={(e) => e.preventDefault()} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white">
            <Heart className="h-3.5 w-3.5" />
          </button>
        </div>
        {/* Bouton bas */}
        <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full transition-transform duration-200 group-hover:translate-y-0">
          <Link href={`/produit/${product.slug}`} className="block bg-[var(--primary)] py-2.5 text-center text-xs font-semibold text-white hover:bg-[var(--primary-dark)]">
            Voir le produit
          </Link>
        </div>
      </Link>

      <div className="flex flex-col gap-0.5 p-3 pb-4">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-gray-800 hover:text-[var(--primary)]">
            {product.name}
          </h3>
        </Link>
        {category && <p className="text-xs text-gray-400">{category}</p>}
      </div>
    </article>
  );
}
