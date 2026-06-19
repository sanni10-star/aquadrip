"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function AddedToCartToast() {
  const { lastAdded, clearLastAdded, count } = useCart();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(clearLastAdded, 4000);
    return () => clearTimeout(timer);
  }, [lastAdded, clearLastAdded]);

  if (!lastAdded) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-2xl md:bottom-6">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
          <Check className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900">Ajouté au panier</p>
          <p className="mt-0.5 line-clamp-2 text-xs text-gray-600">{lastAdded.name}</p>
          <Link
            href="/panier"
            onClick={clearLastAdded}
            className="mt-2 inline-block text-xs font-semibold text-[var(--primary)] hover:underline"
          >
            Voir mon panier ({count} article{count > 1 ? "s" : ""})
          </Link>
        </div>
        <button
          type="button"
          onClick={clearLastAdded}
          className="shrink-0 text-gray-400 hover:text-gray-600"
          aria-label="Fermer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
