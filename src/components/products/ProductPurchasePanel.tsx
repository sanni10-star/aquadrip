"use client";

import { useState } from "react";
import { MessageCircle, Phone, Minus, Plus } from "lucide-react";
import type { Product } from "@/types";
import { siteConfig } from "@/config/site";
import { buildSingleProductMessage, whatsappUrl } from "@/lib/whatsapp";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

interface ProductPurchasePanelProps {
  product: Product;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);

  const productUrl = `${siteConfig.url}/produit/${product.slug}`;
  const singleWaLink = whatsappUrl(
    siteConfig.whatsapp,
    buildSingleProductMessage(product.name, {
      sku: product.sku,
      url: productUrl,
      quantity,
    })
  );

  return (
    <div className="mt-6 space-y-4">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--light)] p-6">
        <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
          Devis gratuit
        </p>
        <p className="mb-5 text-gray-700">
          Ajoutez au panier pour constituer votre projet, ou demandez ce produit seul sur WhatsApp.
        </p>

        <div className="mb-4 flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Quantité</span>
          <div className="flex items-center rounded-lg border border-gray-200 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-2 text-gray-600 hover:bg-gray-50"
              aria-label="Diminuer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2.5rem] text-center font-semibold">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-2 text-gray-600 hover:bg-gray-50"
              aria-label="Augmenter"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AddToCartButton product={product} quantity={quantity} variant="primary" />

        <a
          href={singleWaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-green-600 bg-white px-5 py-3 text-sm font-semibold text-green-700 hover:bg-green-50"
        >
          <MessageCircle className="h-4 w-4" />
          Demander uniquement cet article sur WhatsApp
        </a>

        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Phone className="h-4 w-4" />
          {siteConfig.phone}
        </a>
      </div>

      <p className="text-center text-xs text-gray-500">
        💡 Astuce : ajoutez plusieurs produits au panier pour un devis groupé et des conseils
        personnalisés sur votre projet complet.
      </p>
    </div>
  );
}
