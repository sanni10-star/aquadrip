"use client";

import Link from "next/link";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/config/site";
import { buildCartMessage, whatsappUrl } from "@/lib/whatsapp";

export function FloatingCartBar() {
  const { items, count } = useCart();

  if (count === 0) return null;

  const waLink = whatsappUrl(
    siteConfig.whatsapp,
    buildCartMessage(items, siteConfig.name)
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
      <div className="container-site flex items-center gap-3">
        <Link
          href="/panier"
          className="flex flex-1 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-800"
        >
          <ShoppingBag className="h-5 w-5 text-[var(--primary)]" />
          <span>
            Panier <strong>({count})</strong>
          </span>
        </Link>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
