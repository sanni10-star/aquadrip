"use client";

import { ShoppingCart, Check } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  variant?: "card" | "primary" | "compact";
  className?: string;
}

export function AddToCartButton({
  product,
  quantity = 1,
  variant = "primary",
  className = "",
}: AddToCartButtonProps) {
  const { addItem, isInCart } = useCart();
  const inCart = isInCart(product.id);

  const base =
    variant === "card"
      ? "flex w-full items-center justify-center gap-1.5 bg-[var(--secondary)] py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-[var(--secondary-dark)]"
      : variant === "compact"
        ? "inline-flex items-center gap-1.5 rounded-lg bg-[var(--secondary)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--secondary-dark)]"
        : "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--secondary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--secondary-dark)] transition";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product, quantity);
      }}
      className={`${base} ${className}`}
      aria-label={`Ajouter ${product.name} au panier`}
    >
      {inCart ? (
        <>
          <Check className="h-4 w-4" />
          {variant === "compact" ? "Ajouté" : "Ajouté au panier"}
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" />
          {variant === "compact" ? "Panier" : "Ajouter au panier"}
        </>
      )}
    </button>
  );
}
