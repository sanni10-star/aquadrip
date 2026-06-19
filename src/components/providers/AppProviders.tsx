"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import { FloatingCartBar } from "@/components/cart/FloatingCartBar";
import { AddedToCartToast } from "@/components/cart/AddedToCartToast";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <FloatingCartBar />
      <AddedToCartToast />
    </CartProvider>
  );
}
