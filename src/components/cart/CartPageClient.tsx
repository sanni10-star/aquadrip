"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/config/site";
import { buildCartMessage, buildSingleProductMessage, whatsappUrl } from "@/lib/whatsapp";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import type { Product } from "@/types";

const PROJECT_KITS = [
  {
    title: "Kit salle de bain",
    desc: "Mitigeur, vasque, accessoires",
    href: "/categorie/salle-de-bain",
  },
  {
    title: "Kit cuisine",
    desc: "Évier, robinet, évacuation",
    href: "/categorie/robinetterie",
  },
  {
    title: "Kit chauffage",
    desc: "Chauffe-eau, radiateurs, accessoires",
    href: "/categorie/chauffage",
  },
] as const;

const AOV_MILESTONES = [3, 5, 8];

export function CartPageClient() {
  const { items, count, updateQuantity, removeItem, clearCart } = useCart();
  const [note, setNote] = useState("");
  const [upsellProducts, setUpsellProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!items.length) {
      setUpsellProducts([]);
      return;
    }
    import("@/lib/products").then(({ getUpsellProductsForCart }) => {
      setUpsellProducts(getUpsellProductsForCart(items.map((i) => i.id), 8));
    });
  }, [items]);

  const nextMilestone = AOV_MILESTONES.find((m) => count < m);
  const progress = nextMilestone
    ? Math.min(100, Math.round((count / nextMilestone) * 100))
    : 100;

  const message = buildCartMessage(items, siteConfig.name);
  const fullMessage = note.trim() ? `${message}\n\nNote : ${note.trim()}` : message;
  const waLink = whatsappUrl(siteConfig.whatsapp, fullMessage);

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--light)]">
          <ShoppingBag className="h-10 w-10 text-[var(--primary)]" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Votre panier est vide</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-600">
          Parcourez nos catégories et ajoutez les produits qui vous intéressent. Envoyez ensuite
          votre sélection complète sur WhatsApp pour un devis personnalisé.
        </p>
        <Link
          href="/produits"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--primary-dark)]"
        >
          Découvrir nos produits
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Mon panier devis</h1>
          <p className="mt-1 text-gray-600">
            {count} article{count > 1 ? "s" : ""} sélectionné{count > 1 ? "s" : ""} — sans paiement en
            ligne
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-gray-500 hover:text-red-600"
        >
          Vider le panier
        </button>
      </div>

      {/* Barre progression AOV */}
      {nextMilestone && (
        <div className="mb-8 rounded-xl border border-[var(--secondary)]/30 bg-gradient-to-r from-amber-50 to-orange-50 p-5">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[var(--secondary)]" />
            <p className="font-semibold text-gray-900">
              Plus votre sélection est complète, plus votre devis sera précis !
            </p>
          </div>
          <p className="mt-1 text-sm text-gray-600">
            Ajoutez encore{" "}
            <strong>{nextMilestone - count} article{nextMilestone - count > 1 ? "s" : ""}</strong>{" "}
            pour constituer un projet complet ({nextMilestone} articles recommandés).
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--secondary)] to-[var(--sun)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Liste articles */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <Link
                href={`/produit/${item.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50"
              >
                {item.image ? (
                  <Image src={item.image} alt={item.name} fill className="object-contain p-1" sizes="96px" />
                ) : (
                  <div className="flex h-full items-center justify-center text-2xl">🛁</div>
                )}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  href={`/produit/${item.slug}`}
                  className="line-clamp-2 font-semibold text-gray-900 hover:text-[var(--primary)]"
                >
                  {item.name}
                </Link>
                {item.sku && <p className="mt-0.5 text-xs text-gray-500">Réf. {item.sku}</p>}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-lg border border-gray-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50"
                      aria-label="Diminuer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50"
                      aria-label="Augmenter"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={whatsappUrl(
                        siteConfig.whatsapp,
                        buildSingleProductMessage(item.name, {
                          sku: item.sku,
                          quantity: item.quantity,
                          url: `${siteConfig.url}/produit/${item.slug}`,
                        })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-green-700 hover:underline"
                    >
                      Demander seul
                    </a>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                      aria-label="Retirer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Récap + WhatsApp */}
        <div className="space-y-4">
          <div className="sticky top-28 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Envoyer ma sélection</h2>
            <p className="mt-2 text-sm text-gray-600">
              Votre liste sera envoyée sur WhatsApp. Notre équipe vous répondra avec les prix et la
              disponibilité.
            </p>

            <div className="mt-4 rounded-lg bg-[var(--light)] p-4 text-sm">
              <p className="font-medium text-gray-800">
                {count} article{count > 1 ? "s" : ""} dans votre panier
              </p>
              <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-xs text-gray-600">
                {items.map((item) => (
                  <li key={item.id} className="line-clamp-1">
                    • {item.name}
                    {item.quantity > 1 ? ` x${item.quantity}` : ""}
                  </li>
                ))}
              </ul>
            </div>

            <label className="mt-4 block text-sm font-medium text-gray-700">
              Message optionnel
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Ex : livraison à Marrakech, projet rénovation salle de bain..."
                className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
              />
            </label>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-green-700"
            >
              <MessageCircle className="h-5 w-5" />
              Envoyer {count} article{count > 1 ? "s" : ""} sur WhatsApp
            </a>

            <p className="mt-3 text-center text-xs text-gray-500">
              Pas de paiement en ligne — devis gratuit et sans engagement
            </p>
          </div>

          {/* Kits projet AOV */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-gray-900">Compléter votre projet</h3>
            <p className="mt-1 text-xs text-gray-600">
              Explorez nos univers pour ne rien oublier
            </p>
            <ul className="mt-3 space-y-2">
              {PROJECT_KITS.map((kit) => (
                <li key={kit.title}>
                  <Link
                    href={kit.href}
                    className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2.5 text-sm hover:border-[var(--primary)] hover:bg-[var(--light)]"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{kit.title}</p>
                      <p className="text-xs text-gray-500">{kit.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Upsell produits */}
      {upsellProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-2 text-xl font-bold">Souvent ajoutés avec votre sélection</h2>
          <p className="mb-6 text-sm text-gray-600">
            Complétez votre commande avec ces produits complémentaires
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {upsellProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
              >
                <Link
                  href={`/produit/${product.slug}`}
                  className="relative flex h-36 items-center justify-center bg-gray-50 p-2"
                >
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                      sizes="200px"
                    />
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-3">
                  <Link
                    href={`/produit/${product.slug}`}
                    className="line-clamp-2 flex-1 text-xs font-semibold text-gray-800 hover:text-[var(--primary)]"
                  >
                    {product.name}
                  </Link>
                  <div className="mt-2">
                    <AddToCartButton product={product} variant="compact" className="w-full" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
